package min.feedmanagement.farm.entity;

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
@Table(name = "farms")
@Getter
@Setter
@NoArgsConstructor

public class Farm {

    // 농장 식별자
    @Id
    // 기본키 값을 데이터베이스의 IDENTITY 방식으로 자동 생성한다.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "farm_id", nullable = false)
    @JsonProperty("farm_id")
    private Long farmId;

    // 사업자 식별자
    @Column(name = "business_id", nullable = false)
    @JsonProperty("business_id")
    private Long businessId;

    // 농장명
    @Column(name = "farm_name", nullable = false, length = 100)
    @JsonProperty("farm_name")
    private String farmName;

    // 연락처
    @Column(name = "contact_number", length = 30)
    @JsonProperty("contact_number")
    private String contactNumber;

    // 주소
    @Column(name = "address", length = 255)
    @JsonProperty("address")
    private String address;

    // 배송 소요일
    @Column(name = "delivery_lead_days", nullable = false, precision = 10, scale = 0)
    @JsonProperty("delivery_lead_days")
    private BigDecimal deliveryLeadDays;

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
