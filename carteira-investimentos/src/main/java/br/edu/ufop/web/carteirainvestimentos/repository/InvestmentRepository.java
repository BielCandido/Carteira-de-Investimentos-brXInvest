package br.edu.ufop.web.carteirainvestimentos.repository;

import br.edu.ufop.web.carteirainvestimentos.model.AssetType;
import br.edu.ufop.web.carteirainvestimentos.model.Investment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InvestmentRepository extends JpaRepository<Investment, Long> {

    // Esse é o método customizado que vai resolver o requisito 3 do professor: "Filtrar ativos por tipo"
    List<Investment> findByType(AssetType type);
}