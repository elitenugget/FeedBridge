package min.feedmanagement.order.repository;

import min.feedmanagement.order.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // 농장별 주문 조회
    List<Order> findByFarmIdOrderByCreatedAtDesc(Long farmId);

    // 주문 상태별 조회
    List<Order> findByOrderStatusOrderByCreatedAtDesc(String orderStatus);

    // 주문 일시 범위 조회
    List<Order> findByOrderedAtBetweenOrderByOrderedAtDesc(
            LocalDateTime startAt,
            LocalDateTime endAt);
}
