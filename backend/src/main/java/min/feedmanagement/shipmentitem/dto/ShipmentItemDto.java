package min.feedmanagement.shipmentitem.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;

@Getter
@Setter
@ToString
public class ShipmentItemDto {

    private Long shipment_item_id;
    private Long shipment_id;
    private Long order_item_id;
    private Long lot_id;
    private BigDecimal shipped_qty_kg;
    private Long movement_id;
}
