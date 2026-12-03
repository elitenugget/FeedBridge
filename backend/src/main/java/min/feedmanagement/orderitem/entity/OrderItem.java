package min.feedmanagement.orderitem.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
public class OrderItem {

    // 주문 품목 식별자
    @Id
    // 기본키 값을 데이터베이스의 IDENTITY 방식으로 자동 생성한다.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_item_id", nullable = false)
    @JsonProperty("order_item_id")
    private Long orderItemId;

    // 주문 식별자
    @Column(name = "order_id", nullable = false)
    @JsonProperty("order_id")
    private Long orderId;

    // 상품 식별자
    @Column(name = "product_id", nullable = false)
    @JsonProperty("product_id")
    private Long productId;

    // 주문 수량(kg)
    @Column(name = "ordered_qty_kg", nullable = false, precision = 12, scale = 2)
    @JsonProperty("ordered_qty_kg")
    private BigDecimal orderedQtyKg;
}
