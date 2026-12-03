package min.feedmanagement.orderitem.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.orderitem.entity.OrderItem;
import min.feedmanagement.orderitem.service.OrderItemService;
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

@RestController
@RequiredArgsConstructor
public class OrderItemController {

    private final OrderItemService orderItemService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/order-items")
    public List<OrderItem> getAllOrderItems() {
//      서비스의 전체조회 메서드를 호출하여 OrderItem 리스트를 반환
        return orderItemService.getAllOrderItems();
    }
//  상세조회
//  브라우저의 get 요청
//  orderItemId를 기준으로 품목을 조회
    @GetMapping("/api/order-items/{orderItemId}")
    public ResponseEntity<OrderItem> getOrderItemById(
            @PathVariable Long orderItemId) {
//      주소에서 받은 orderItemID를 서비스에 전달하고 서비스의 상세조회 메서드를 호출
        return orderItemService.getOrderItemById(orderItemId)
//               orderItem이 존재하면 조회된 데이터와 함께 200 ok를 반환
                .map(ResponseEntity::ok)
//               orderItem이 없다면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 주문별 주문 품목 조회
    @GetMapping("/api/order-items/by-order")
    public List<OrderItem> getOrderItemsByOrderId(
            @RequestParam Long orderId) {
//      요청 파라미터로 전달받은 orderId를 서비스에 전달
//      orderId에 해당하는 OrderItem 리스트를 반환
        return orderItemService.getOrderItemsByOrderId(
                orderId
        );
    }
    // 상품별 주문 품목 조회
    @GetMapping("/api/order-items/by-product")
    public List<OrderItem> getOrderItemsByProductId(
            @RequestParam Long productId) {
//      요청 파라미터로 전달받은 productId를 서비스에 전달
//      상품 ID에 해당하는 OrderItem 리스트를 반환
        return orderItemService.getOrderItemsByProductId(
                productId
        );
    }
//  등록
//  브라우저의 post 요청
    @PostMapping("/api/order-items")
    public ResponseEntity<OrderItem> createOrderItem(
            @RequestBody OrderItem orderItem) {
//      json데이터를 OrderItem 엔티티 객체로 변환하여 orderItem 파라미터로 전달받고
//      OrderItem를 서비스의 등록 메서드에 전달
        OrderItem createdOrderItem =
                orderItemService.createOrderItem(orderItem);
//      등록된 orderItem 데이터와 201 created를 반환한다.
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdOrderItem);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/order-items/{orderItemId}")
    public ResponseEntity<OrderItem> updateOrderItem(
            @PathVariable Long orderItemId,
            @RequestBody OrderItem orderItem) {
//      주소에서 전달받은 orderItemId와 새로운 데이터가 담긴 OrderItem 객체를 서비스에 전달
//      서비스의 수정 메서드를 호출
        return orderItemService.updateOrderItem(orderItemId, orderItem)
//               수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               수정할 orderItem이 없다면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/order-items/{orderItemId}")
    public ResponseEntity<Void> deleteOrderItem(
            @PathVariable Long orderItemId) {
//      주소에서 전달받은 orderItemId를 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      리턴값이 false면 404 not found를 반환
        if (!orderItemService.deleteOrderItem(orderItemId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 204 not content를 반환
        return ResponseEntity.noContent().build();
    }
}