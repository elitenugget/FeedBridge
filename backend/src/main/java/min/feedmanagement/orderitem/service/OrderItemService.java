
package min.feedmanagement.orderitem.service;

import min.feedmanagement.orderitem.entity.OrderItem;
import min.feedmanagement.orderitem.repository.OrderItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {

    private final OrderItemRepository orderItemRepository;

    public OrderItemService(OrderItemRepository orderItemRepository) {
        this.orderItemRepository = orderItemRepository;
    }

    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }

    public Optional<OrderItem> getOrderItemById(Long order_item_id) {
        return orderItemRepository.findById(order_item_id);
    }

    @Transactional
    public OrderItem createOrderItem(OrderItem orderItem) {
        return orderItemRepository.save(orderItem);
    }

    @Transactional
    public Optional<OrderItem> updateOrderItem(
            Long order_item_id,
            OrderItem orderItem) {
        return orderItemRepository.findById(order_item_id)
                .map(existingOrderItem -> {
                    existingOrderItem.setOrderId(orderItem.getOrderId());
                    existingOrderItem.setProductId(orderItem.getProductId());
                    existingOrderItem.setOrderedQtyKg(orderItem.getOrderedQtyKg());
                    return orderItemRepository.save(existingOrderItem);
                });
    }

    @Transactional
    public boolean deleteOrderItem(Long order_item_id) {
        Optional<OrderItem> orderItem = orderItemRepository.findById(order_item_id);

        if (orderItem.isEmpty()) {
            return false;
        }

        orderItemRepository.delete(orderItem.get());
        return true;
    }
    // 주문별 주문 품목 조회
    @Transactional(readOnly = true)
    public List<OrderItem> getOrderItemsByOrderId(
            Long orderId) {

        return orderItemRepository.findByOrderIdOrderByOrderItemIdAsc(orderId);
    }

    // 상품별 주문 품목 조회
    @Transactional(readOnly = true)
    public List<OrderItem> getOrderItemsByProductId(
            Long productId) {

        return orderItemRepository.findByProductIdOrderByOrderItemIdAsc(productId);
    }
}
