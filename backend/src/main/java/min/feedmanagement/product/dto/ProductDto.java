package min.feedmanagement.product.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@ToString
public class ProductDto {

    private Long product_id;
    private Long business_id;
    private String product_code;
    private String product_name;
    private String livestock_type;
    private String feeding_stage;
    private BigDecimal package_weight_kg;
    private BigDecimal safety_stock_kg;
    private String supply_status;
    private String supply_block_reason;
    private LocalDateTime supply_status_changed_at;
    private String is_active;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
