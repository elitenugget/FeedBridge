package min.feedmanagement.product.service;

import min.feedmanagement.product.entity.Product;
import min.feedmanagement.product.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long product_id) {
        return productRepository.findById(product_id);
    }

    @Transactional
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    @Transactional
    public Optional<Product> updateProduct(Long product_id, Product product) {
        return productRepository.findById(product_id)
                .map(existingProduct -> {
                    existingProduct.setBusinessId(product.getBusinessId());
                    existingProduct.setProductCode(product.getProductCode());
                    existingProduct.setProductName(product.getProductName());
                    existingProduct.setLivestockType(product.getLivestockType());
                    existingProduct.setFeedingStage(product.getFeedingStage());
                    existingProduct.setPackageWeightKg(product.getPackageWeightKg());
                    existingProduct.setSafetyStockKg(product.getSafetyStockKg());
                    existingProduct.setSupplyStatus(product.getSupplyStatus());
                    existingProduct.setSupplyBlockReason(product.getSupplyBlockReason());
                    existingProduct.setSupplyStatusChangedAt(product.getSupplyStatusChangedAt());
                    existingProduct.setIsActive(product.getIsActive());
                    existingProduct.setUpdatedAt(product.getUpdatedAt());
                    return productRepository.save(existingProduct);
                });
    }

    @Transactional
    public boolean deleteProduct(Long product_id) {
        Optional<Product> product = productRepository.findById(product_id);

        if (product.isEmpty()) {
            return false;
        }

        productRepository.delete(product.get());
        return true;
    }
    // 상품명 또는 상품 코드 검색
    @Transactional(readOnly = true)
    public List<Product> searchProducts(String keyword) {
        return productRepository
                .findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCaseOrderByProductIdAsc(
                        keyword,
                        keyword);
    }

    // 활성 여부별 상품 조회
    @Transactional(readOnly = true)
    public List<Product> getProductsByActiveStatus(
            String isActive) {

        return productRepository.findByIsActiveOrderByProductIdAsc(isActive);
    }

    // 공급 상태별 상품 조회
    @Transactional(readOnly = true)
    public List<Product> getProductsBySupplyStatus(
            String status) {

        return productRepository.findBySupplyStatusOrderByProductIdAsc(status);
    }
}
