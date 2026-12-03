
package min.feedmanagement.lot.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "lots")
@Getter
@Setter
@NoArgsConstructor

public class Lot {

    // 로트 식별자
    @Id
    // 기본키 값을 데이터베이스의 IDENTITY 방식으로 자동 생성한다.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "lot_id", nullable = false)
    @JsonProperty("lot_id")
    private Long lotId;

    // 상품 식별자
    @Column(name = "product_id", nullable = false)
    @JsonProperty("product_id")
    private Long productId;

    // 로트 번호
    @Column(name = "lot_number", nullable = false, length = 50)
    @JsonProperty("lot_number")
    private String lotNumber;

    // 제조일
    @Column(name = "manufactured_on")
    @JsonProperty("manufactured_on")
    private LocalDate manufacturedOn;

    // 유통기한
    @Column(name = "expires_on", nullable = false)
    @JsonProperty("expires_on")
    private LocalDate expiresOn;

    // 품질 상태
    @Column(name = "quality_status", nullable = false, length = 20)
    @JsonProperty("quality_status")
    private String qualityStatus;

    // 품질 차단 사유
    @Column(name = "block_reason", length = 255)
    @JsonProperty("block_reason")
    private String blockReason;

    // 품질 상태 변경 시각
    @Column(name = "quality_status_changed_at", nullable = false)
    @JsonProperty("quality_status_changed_at")
    private LocalDateTime qualityStatusChangedAt;

    // 생성 시각
    @Column(name = "created_at", nullable = false)
    @JsonProperty("created_at")
    private LocalDateTime createdAt;

    // 수정 시각
    @Column(name = "updated_at")
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
