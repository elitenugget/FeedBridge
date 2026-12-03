package min.feedmanagement.product.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
public class Product {

    // 상품 식별자
    @Id
    // 기본키 값을 데이터베이스의 IDENTITY 방식으로 자동 생성한다.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "product_id", nullable = false)
    @JsonProperty("product_id")
    private Long productId;

    // 사업자 식별자
    @Column(name = "business_id", nullable = false)
    @JsonProperty("business_id")
    private Long businessId;

    // 상품 코드
    @Column(name = "product_code", nullable = false, length = 30)
    @JsonProperty("product_code")
    private String productCode;

    // 상품명
    @Column(name = "product_name", nullable = false, length = 100)
    @JsonProperty("product_name")
    private String productName;

    // 축종
    @Column(name = "livestock_type", nullable = false, length = 30)
    @JsonProperty("livestock_type")
    private String livestockType;

    // 사육 단계
    @Column(name = "feeding_stage", nullable = false, length = 30)
    @JsonProperty("feeding_stage")
    private String feedingStage;

    // 포장 중량(kg)
    @Column(name = "package_weight_kg", nullable = false, precision = 10, scale = 2)
    @JsonProperty("package_weight_kg")
    private BigDecimal packageWeightKg;

    // 안전 재고량(kg)
    @Column(name = "safety_stock_kg", nullable = false, precision = 12, scale = 2)
    @JsonProperty("safety_stock_kg")
    private BigDecimal safetyStockKg;

    // 공급 상태
    @Column(name = "supply_status", nullable = false, length = 20)
    @JsonProperty("supply_status")
    private String supplyStatus;

    // 공급 차단 사유
    @Column(name = "supply_block_reason", length = 255)
    @JsonProperty("supply_block_reason")
    private String supplyBlockReason;

    // 공급 상태 변경 시각
    @Column(name = "supply_status_changed_at", nullable = false)
    @JsonProperty("supply_status_changed_at")
    private LocalDateTime supplyStatusChangedAt;

    // 활성 여부
    @Column(name = "is_active", nullable = false, length = 1)
    @JsonProperty("is_active")
    private String isActive;

    // 생성 시각
    @Column(name = "created_at", nullable = false)
    @JsonProperty("created_at")
    private LocalDateTime createdAt;

    // 수정 시각
    @Column(name = "updated_at")
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
