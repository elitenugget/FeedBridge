
package min.feedmanagement.orderitem.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;

@Getter
@Setter
@ToString
public class OrderItemDto {

    private Long order_item_id;
    private Long order_id;
    private Long product_id;
    private BigDecimal ordered_qty_kg;
}
