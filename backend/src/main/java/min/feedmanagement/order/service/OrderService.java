
package min.feedmanagement.order.service;

import min.feedmanagement.order.entity.Order;
import min.feedmanagement.order.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long order_id) {
        return orderRepository.findById(order_id);
    }

    @Transactional
    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    @Transactional
    public Optional<Order> updateOrder(Long order_id, Order order) {
        return orderRepository.findById(order_id)
                .map(existingOrder -> {
                    existingOrder.setFarmId(order.getFarmId());
                    existingOrder.setOrderedAt(order.getOrderedAt());
                    existingOrder.setExpectedDeliveryDate(order.getExpectedDeliveryDate());
                    existingOrder.setOrderStatus(order.getOrderStatus());
                    existingOrder.setDataSource(order.getDataSource());
                    existingOrder.setUpdatedAt(order.getUpdatedAt());
                    return orderRepository.save(existingOrder);
                });
    }

    @Transactional
    public boolean deleteOrder(Long order_id) {
        Optional<Order> order = orderRepository.findById(order_id);

        if (order.isEmpty()) {
            return false;
        }

        orderRepository.delete(order.get());
        return true;
    }
    // 농장별 주문 조회
    @Transactional(readOnly = true)
    public List<Order> getOrdersByFarmId(
            Long farmId) {

        return orderRepository.findByFarmIdOrderByCreatedAtDesc(farmId);
    }

    // 주문 상태별 조회
    @Transactional(readOnly = true)
    public List<Order> getOrdersByStatus(
            String status) {

        return orderRepository.findByOrderStatusOrderByCreatedAtDesc(status);
    }

    // 주문 일시 범위 조회
    @Transactional(readOnly = true)
    public List<Order> getOrdersByOrderedAtBetween(
            LocalDateTime startAt,
            LocalDateTime endAt) {

        return orderRepository.findByOrderedAtBetweenOrderByOrderedAtDesc(
                startAt,
                endAt
        );
    }
}
