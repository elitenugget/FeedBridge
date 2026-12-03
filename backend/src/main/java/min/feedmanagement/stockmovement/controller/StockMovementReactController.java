package min.feedmanagement.stockmovement.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class StockMovementReactController {

    @GetMapping({
            "/stock-movements",
            "/stock-movements/**"
    })
    public String stockMovementPage() {
        return "forward:/index.html";
    }
}
