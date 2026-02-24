package br.edu.ufop.web.carteirainvestimentos.dto;

import br.edu.ufop.web.carteirainvestimentos.model.AssetType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.PastOrPresent;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class InvestmentDTO {

    private Long id;

    @NotNull(message = "O tipo do ativo (ACAO, CRIPTO, etc) é obrigatório")
    private AssetType type;

    @NotBlank(message = "O símbolo do ativo (ex: BBAS3) não pode estar em branco")
    private String symbol;

    @NotNull(message = "A quantidade é obrigatória")
    @Positive(message = "A quantidade deve ser um número maior que zero")
    private Integer quantity;

    @NotNull(message = "O preço de compra é obrigatório")
    @PositiveOrZero(message = "O preço de compra não pode ser negativo")
    private BigDecimal purchasePrice;

    @NotNull(message = "A data de compra é obrigatória")
    @PastOrPresent(message = "A data de compra não pode ser uma data futura")
    private LocalDate purchaseDate;

    @PositiveOrZero(message = "O preço atual não pode ser negativo")
    private BigDecimal currentPrice;

    // Campo calculado que enviaremos para o Frontend
    private BigDecimal profitLoss;
    private BigDecimal totalValue;
}