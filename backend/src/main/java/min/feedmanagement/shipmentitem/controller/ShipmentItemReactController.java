package min.feedmanagement.shipmentitem.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ShipmentItemReactController {

    @GetMapping({
            "/shipment-items",
            "/shipment-items/**"
    })
    public String shipmentItemPage() {
        return "forward:/index.html";
    }
}
