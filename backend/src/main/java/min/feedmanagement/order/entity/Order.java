package min.feedmanagement.order.entity;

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

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
public class Order {

    // 주문 식별자
    @Id
    // 기본키 값을 데이터베이스의 IDENTITY 방식으로 자동 생성한다.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_id", nullable = false)
    @JsonProperty("order_id")
    private Long orderId;

    // 농장 식별자
    @Column(name = "farm_id", nullable = false)
    @JsonProperty("farm_id")
    private Long farmId;

    // 주문 시각
    @Column(name = "ordered_at")
    @JsonProperty("ordered_at")
    private LocalDateTime orderedAt;

    // 예상 배송일
    @Column(name = "expected_delivery_date", nullable = false)
    @JsonProperty("expected_delivery_date")
    private LocalDate expectedDeliveryDate;

    // 주문 상태
    @Column(name = "order_status", nullable = false, length = 20)
    @JsonProperty("order_status")
    private String orderStatus;

    // 데이터 출처
    @Column(name = "data_source", nullable = false, length = 20)
    @JsonProperty("data_source")
    private String dataSource;

    // 생성 시각
    @Column(name = "created_at", nullable = false)
    @JsonProperty("created_at")
    private LocalDateTime createdAt;

    // 수정 시각
    @Column(name = "updated_at")
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
