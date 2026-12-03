package min.feedmanagement.shipment.entity;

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

import java.time.LocalDateTime;

@Entity
@Table(name = "shipments")
@Getter
@Setter
@NoArgsConstructor
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    // 출하 ID
    @Column(name = "shipment_id")
    @JsonProperty("shipment_id")
    private Long shipmentId;

    // 출하 상태
    @Column(name = "shipment_status", length = 20, nullable = false)
    @JsonProperty("shipment_status")
    private String shipmentStatus;

    // 출하 일시
    @Column(name = "shipped_at")
    @JsonProperty("shipped_at")
    private LocalDateTime shippedAt;

    // 생성 일시
    @Column(name = "created_at", nullable = false)
    @JsonProperty("created_at")
    private LocalDateTime createdAt;

    // 수정 일시
    @Column(name = "updated_at")
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
