package min.feedmanagement.product.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.product.entity.Product;
import min.feedmanagement.product.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

// 클라이언트의 HTTP 요청을 처리하고
// 반환 데이터를 JSON 형식으로 응답하는 컨트롤러를 선언
@RestController
// fianl / 생성자 자동으로 생성
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

//전체조회
// 브라우저가 get 요청
    @GetMapping("/api/products")
    public List<Product> getAllProducts() {
// 서비스의 전제조회 메서드를 호출하고 상품 리스트를 반환
        return productService.getAllProducts();
    }
//상세조회
//브라우저가 get 요청
//상품 ID를 기준으로 조회
    @GetMapping("/api/products/{productId}")
    public ResponseEntity<Product> getProductById(
            @PathVariable Long productId) {
//               서비스의 상세조회 메서드를 호출하고 상품 ID를 서비스에 전달하여 결과를 반한
        return productService.getProductById(productId)
                .map(ResponseEntity::ok)
//                상품이 있으면 200 OK
                .orElseGet(() -> ResponseEntity.notFound().build());
//                상품이 없으면 404 Not Found
    }
    // 상품명 또는 상품 코드 검색
    @GetMapping("/api/products/search")
    public List<Product> searchProducts(
            @RequestParam String keyword) {
//요청 파라미터로 전달받은 검색어를 Service에 전달
//검색 조건에 해당하는 상품 목록을 반환
        return productService.searchProducts(keyword);
    }

    // 활성 여부별 상품 조회
    @GetMapping("/api/products/active")
    public List<Product> getProductsByActiveStatus(
            @RequestParam String isActive) {
//요청 파라미터로 전달받은 활성 상태를 서비스에 전달하고 해당 상태에 일치하는 상품 목록을 반환
        return productService.getProductsByActiveStatus(
                isActive
        );
    }

    // 공급 상태별 상품 조회
    @GetMapping("/api/products/supply-status")
    public List<Product> getProductsBySupplyStatus(
            @RequestParam String status) {
//요청 파라미터로 전달받은 공급 상태를 서비스에 전달하고 해당 공급 상태에 일치하는 상품 목록을 반환
        return productService.getProductsBySupplyStatus(
                status
        );
    }
//  등록
//  브라우저가 post 요청
    @PostMapping("/api/products")
    public ResponseEntity<Product> createProduct(
            @RequestBody Product product) {
// HTTP 요청 본문의 JSON 데이터를 Product 객체로 변환하고 Service의 등록 메서드에 전달
        Product createdProduct = productService.createProduct(product);
//  등록된 상품 데이터와 HTTP 상태 코드 201을 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdProduct);
    }
//  수정
//  브라우저가 put 요청
    @PutMapping("/api/products/{productId}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long productId,
            @RequestBody Product product) {
//서비스의 수정 메서드를 호출하고 새로운 데이터가 들어있는 엔티티와 상품 ID를 서비스에 전달
        return productService.updateProduct(productId, product)
//               수정을 성공하면 수정된 데이터와 HTTP 상태코드 200을 반환
                .map(ResponseEntity::ok)
//               수정할 상품이 존재하지 않으면 HTTP 상태 코드 404를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저가 delete 요청
    @DeleteMapping("/api/products/{productId}")
    public ResponseEntity<Void> deleteProduct(
            @PathVariable Long productId) {
//      서비스의 삭제 메서드를 호출하고 상품ID를 서비스에 전달
        if (!productService.deleteProduct(productId)) {
//            서비스의 반환값이 false이면 404룰 반환
            return ResponseEntity.notFound().build();
        }
//            삭제에 성공하면 204를 반환
        return ResponseEntity.noContent().build();
    }
}