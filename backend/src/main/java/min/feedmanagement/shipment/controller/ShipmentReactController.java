package min.feedmanagement.shipment.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ShipmentReactController {

    @GetMapping({"/shipments", "/shipments/**"})
    public String shipmentPage() {
        return "forward:/index.html";
    }
}
