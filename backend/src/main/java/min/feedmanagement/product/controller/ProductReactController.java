package min.feedmanagement.product.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ProductReactController {

    @GetMapping("/")
    public String dashboardPage() {
        return "forward:/index.html";
    }

    @GetMapping({"/products", "/products/**"})
    public String productPage() {
        return "forward:/index.html";
    }
}
