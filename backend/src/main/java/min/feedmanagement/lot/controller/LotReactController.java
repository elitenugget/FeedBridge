
package min.feedmanagement.lot.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LotReactController {

    @GetMapping({"/lots", "/lots/**"})
    public String lotPage() {
        return "forward:/index.html";
    }
}
