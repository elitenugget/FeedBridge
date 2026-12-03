package min.feedmanagement.farm.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FarmReactController {

    @GetMapping({"/farms", "/farms/**"})
    public String farmPage() {
        return "forward:/index.html";
    }
}
