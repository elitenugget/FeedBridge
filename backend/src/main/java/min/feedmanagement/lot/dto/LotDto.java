
package min.feedmanagement.lot.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class LotDto {

    private Long lot_id;
    private Long product_id;
    private String lot_number;
    private LocalDate manufactured_on;
    private LocalDate expires_on;
    private String quality_status;
    private String block_reason;
    private LocalDateTime quality_status_changed_at;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
