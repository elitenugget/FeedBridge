package min.feedmanagement.shipment.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class ShipmentDto {

    private Long shipment_id;
    private String shipment_status;
    private LocalDateTime shipped_at;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
