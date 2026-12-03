package min.feedmanagement.stockmovement.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class StockMovementDto {

    private Long movement_id;
    private Long lot_id;
    private BigDecimal quantity_delta_kg;
    private String idempotency_key;
    private String reason;
    private LocalDateTime occurred_at;
}
