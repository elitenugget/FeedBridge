package min.feedmanagement.stockmovement.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_movements")
@Getter
@Setter
@NoArgsConstructor
public class StockMovement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    // 재고 이동 ID
    @Column(name = "movement_id")
    @JsonProperty("movement_id")
    private Long movementId;

    // 로트 ID
    @Column(name = "lot_id", nullable = false)
    @JsonProperty("lot_id")
    private Long lotId;

    // 재고 증감 수량(kg)
    @Column(name = "quantity_delta_kg", precision = 12, scale = 2, nullable = false)
    @JsonProperty("quantity_delta_kg")
    private BigDecimal quantityDeltaKg;

    // 중복 처리 방지 키
    @Column(name = "idempotency_key", length = 100, nullable = false, unique = true)
    @JsonProperty("idempotency_key")
    private String idempotencyKey;

    // 재고 변경 사유
    @Column(name = "reason", length = 255)
    @JsonProperty("reason")
    private String reason;

    // 재고 이동 발생 일시
    @Column(name = "occurred_at", nullable = false)
    @JsonProperty("occurred_at")
    private LocalDateTime occurredAt;
}
