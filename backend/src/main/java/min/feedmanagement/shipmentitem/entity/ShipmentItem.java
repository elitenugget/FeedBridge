package min.feedmanagement.shipmentitem.entity;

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

@Entity
@Table(name = "shipment_items")
@Getter
@Setter
@NoArgsConstructor
public class ShipmentItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    // 출하 품목 ID
    @Column(name = "shipment_item_id")
    @JsonProperty("shipment_item_id")
    private Long shipmentItemId;

    // 출하 ID
    @Column(name = "shipment_id", nullable = false)
    @JsonProperty("shipment_id")
    private Long shipmentId;

    // 주문 품목 ID
    @Column(name = "order_item_id", nullable = false)
    @JsonProperty("order_item_id")
    private Long orderItemId;

    // 로트 ID
    @Column(name = "lot_id", nullable = false)
    @JsonProperty("lot_id")
    private Long lotId;

    // 출하 수량(kg)
    @Column(name = "shipped_qty_kg", precision = 12, scale = 2, nullable = false)
    @JsonProperty("shipped_qty_kg")
    private BigDecimal shippedQtyKg;

    // 재고 이동 ID
    @Column(name = "movement_id", unique = true)
    @JsonProperty("movement_id")
    private Long movementId;
}
