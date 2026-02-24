package br.edu.ufop.web.carteirainvestimentos.service;

import br.edu.ufop.web.carteirainvestimentos.dto.InvestmentDTO;
import br.edu.ufop.web.carteirainvestimentos.dto.SummaryDTO;
import br.edu.ufop.web.carteirainvestimentos.model.AssetType;
import br.edu.ufop.web.carteirainvestimentos.model.Investment;
import br.edu.ufop.web.carteirainvestimentos.repository.InvestmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class InvestmentService {

    @Autowired
    private InvestmentRepository repository;

    // 1. Cadastrar
    public InvestmentDTO save(InvestmentDTO dto) {
        Investment entity = toEntity(dto);
        // Ao cadastrar, o preço atual inicial é o preço de compra
        if (entity.getCurrentPrice() == null) {
            entity.setCurrentPrice(entity.getPurchasePrice());
        }
        Investment savedEntity = repository.save(entity);
        return toDTO(savedEntity);
    }

    // 2. Listar todos
    public List<InvestmentDTO> findAll() {
        return repository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // 3. Filtrar por tipo
    public List<InvestmentDTO> findByType(AssetType type) {
        return repository.findByType(type).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // 4. Atualizar (Completo)
    public InvestmentDTO update(Long id, InvestmentDTO dto) {
        Investment existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ativo não encontrado"));

        existing.setType(dto.getType());
        existing.setSymbol(dto.getSymbol());
        existing.setQuantity(dto.getQuantity());
        existing.setPurchasePrice(dto.getPurchasePrice());
        existing.setCurrentPrice(dto.getCurrentPrice()); // Permite atualizar o preço atual
        existing.setPurchaseDate(dto.getPurchaseDate());

        return toDTO(repository.save(existing));
    }

    // 4.1 Atualizar apenas o Preço (Para a simulação variável)
    public InvestmentDTO updatePrice(Long id, BigDecimal newPrice) {
        Investment entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ativo não encontrado"));
        entity.setCurrentPrice(newPrice);
        return toDTO(repository.save(entity));
    }

    // 5. Deletar
    public void delete(Long id) {
        repository.deleteById(id);
    }

    // 6. Resumo da Carteira (Atualizado para considerar Preço Atual)
    public SummaryDTO getSummary() {
        List<Investment> allInvestments = repository.findAll();
        SummaryDTO summary = new SummaryDTO();

        summary.setAssetCount(allInvestments.size());

        // Total investido agora considera o Valor de Mercado (Preço Atual * Quantidade)
        BigDecimal totalInvested = allInvestments.stream()
                .map(inv -> {
                    BigDecimal price = inv.getCurrentPrice() != null ? inv.getCurrentPrice() : inv.getPurchasePrice();
                    return price.multiply(new BigDecimal(inv.getQuantity()));
                })
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        summary.setTotalInvested(totalInvested);

        Map<AssetType, BigDecimal> totalByType = allInvestments.stream()
                .collect(Collectors.groupingBy(
                        Investment::getType,
                        Collectors.mapping(
                                inv -> {
                                    BigDecimal price = inv.getCurrentPrice() != null ? inv.getCurrentPrice() : inv.getPurchasePrice();
                                    return price.multiply(new BigDecimal(inv.getQuantity()));
                                },
                                Collectors.reducing(BigDecimal.ZERO, BigDecimal::add)
                        )
                ));
        summary.setTotalByType(totalByType);

        return summary;
    }

    // --- MÉTODOS AUXILIARES DE CONVERSÃO COM CÁLCULOS ---
    private InvestmentDTO toDTO(Investment entity) {
        InvestmentDTO dto = new InvestmentDTO();
        dto.setId(entity.getId());
        dto.setType(entity.getType());
        dto.setSymbol(entity.getSymbol());
        dto.setQuantity(entity.getQuantity());
        dto.setPurchasePrice(entity.getPurchasePrice());
        dto.setPurchaseDate(entity.getPurchaseDate());

        // Garante que o currentPrice nunca venha nulo para o Frontend
        BigDecimal current = entity.getCurrentPrice() != null ? entity.getCurrentPrice() : entity.getPurchasePrice();
        dto.setCurrentPrice(current);

        // LÓGICA DE NEGÓCIO: Lucro/Prejuízo = (Atual - Compra) * Quantidade
        BigDecimal diff = current.subtract(entity.getPurchasePrice());
        dto.setProfitLoss(diff.multiply(new BigDecimal(entity.getQuantity())));

        // Valor total atual na carteira
        dto.setTotalValue(current.multiply(new BigDecimal(entity.getQuantity())));

        return dto;
    }

    private Investment toEntity(InvestmentDTO dto) {
        Investment entity = new Investment();
        entity.setId(dto.getId());
        entity.setType(dto.getType());
        entity.setSymbol(dto.getSymbol());
        entity.setQuantity(dto.getQuantity());
        entity.setPurchasePrice(dto.getPurchasePrice());
        entity.setCurrentPrice(dto.getCurrentPrice());
        entity.setPurchaseDate(dto.getPurchaseDate());
        return entity;
    }
}