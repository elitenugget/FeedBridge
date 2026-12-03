package min.feedmanagement.orderitem.repository;

import min.feedmanagement.orderitem.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    // 주문별 주문 품목 조회
    List<OrderItem> findByOrderIdOrderByOrderItemIdAsc(Long orderId);

    // 상품별 주문 품목 조회
    List<OrderItem> findByProductIdOrderByOrderItemIdAsc(Long productId);

    // 한 주문에 같은 상품이 존재하는지 개수 확인
    long countByOrderIdAndProductId(Long orderId, Long productId);
}
