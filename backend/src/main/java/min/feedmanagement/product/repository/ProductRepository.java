package min.feedmanagement.product.repository;

import min.feedmanagement.product.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // 상품명 또는 상품 코드 검색
    List<Product> findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCaseOrderByProductIdAsc(
            String productName,
            String productCode);

    // 활성 여부별 상품 조회
    List<Product> findByIsActiveOrderByProductIdAsc(String isActive);

    // 공급 상태별 상품 조회
    List<Product> findBySupplyStatusOrderByProductIdAsc(String supplyStatus);

    // 같은 사업자의 상품 코드 중복 개수 확인
    long countByBusinessIdAndProductCode(Long businessId, String productCode);
}
