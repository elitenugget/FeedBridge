
package min.feedmanagement.order.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class OrderReactController {

    @GetMapping({"/orders", "/orders/**"})
    public String orderPage() {
        return "forward:/index.html";
    }
}
