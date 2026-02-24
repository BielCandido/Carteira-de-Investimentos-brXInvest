package br.edu.ufop.web.carteirainvestimentos.controller;

import br.edu.ufop.web.carteirainvestimentos.model.AssetType;
import br.edu.ufop.web.carteirainvestimentos.dto.InvestmentDTO;
import br.edu.ufop.web.carteirainvestimentos.dto.SummaryDTO;
import br.edu.ufop.web.carteirainvestimentos.service.InvestmentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/investments")
@CrossOrigin(origins = "*")
public class InvestmentController {

    @Autowired
    private InvestmentService service;

    @PostMapping
    public ResponseEntity<InvestmentDTO> create(@Valid @RequestBody InvestmentDTO dto) {
        return ResponseEntity.ok(service.save(dto));
    }

    @GetMapping
    public ResponseEntity<List<InvestmentDTO>> getAll(@RequestParam(required = false) AssetType type) {
        if (type != null) {
            return ResponseEntity.ok(service.findByType(type));
        }
        return ResponseEntity.ok(service.findAll());
    }

    // Endpoint para atualizar apenas o preço (Variável de mercado)
    @PatchMapping("/{id}/price")
    public ResponseEntity<InvestmentDTO> updatePrice(@PathVariable Long id, @RequestBody Map<String, BigDecimal> body) {
        BigDecimal newPrice = body.get("currentPrice");
        return ResponseEntity.ok(service.updatePrice(id, newPrice));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InvestmentDTO> update(@PathVariable Long id, @Valid @RequestBody InvestmentDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/summary")
    public ResponseEntity<SummaryDTO> getSummary() {
        return ResponseEntity.ok(service.getSummary());
    }
}