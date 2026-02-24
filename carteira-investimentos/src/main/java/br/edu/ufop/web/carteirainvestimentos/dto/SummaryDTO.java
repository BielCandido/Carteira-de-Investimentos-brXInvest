package br.edu.ufop.web.carteirainvestimentos.dto;

import br.edu.ufop.web.carteirainvestimentos.model.AssetType;
import lombok.Data;
import java.math.BigDecimal;
import java.util.Map;

@Data
public class SummaryDTO {
    private BigDecimal totalInvested;
    private Map<AssetType, BigDecimal> totalByType;
    private Integer assetCount;
}