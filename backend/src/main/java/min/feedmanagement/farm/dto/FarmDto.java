
package min.feedmanagement.farm.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class FarmDto {

    private Long farm_id;
    private Long business_id;
    private String farm_name;
    private String contact_number;
    private String address;
    private BigDecimal delivery_lead_days;
    private String is_active;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
