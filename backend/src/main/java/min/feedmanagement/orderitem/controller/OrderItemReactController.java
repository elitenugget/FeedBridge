
package min.feedmanagement.orderitem.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class OrderItemReactController {

    @GetMapping({"/order-items", "/order-items/**"})
    public String orderItemPage() {
        return "forward:/index.html";
    }
}
