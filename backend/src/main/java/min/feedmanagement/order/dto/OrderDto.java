
package min.feedmanagement.order.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class OrderDto {

    private Long order_id;
    private Long farm_id;
    private LocalDateTime ordered_at;
    private LocalDate expected_delivery_date;
    private String order_status;
    private String data_source;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
