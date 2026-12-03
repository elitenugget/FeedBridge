package min.feedmanagement.order.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.order.entity.Order;
import min.feedmanagement.order.service.OrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.RequestParam;

import java.time.LocalDateTime;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/orders")
    public List<Order> getAllOrders() {
//      서비스의 전체조회 메서드를 호출하고 order 리스트를 반환
        return orderService.getAllOrders();
    }
//  상세조회
//  브라우저의 get 요청
//  orderID를 통해 주문을 조회
    @GetMapping("/api/orders/{orderId}")
    public ResponseEntity<Order> getOrderById(
            @PathVariable Long orderId) {
//      주소에서 전달받은 orderID를 서비스에 전달
//      서비스의 상세조회 메서드를 호출
        return orderService.getOrderById(orderId)
//               주문이 존재하면 조회된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               주문이 없다면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 농장별 주문 조회
    @GetMapping("/api/orders/by-farm")
    public List<Order> getOrdersByFarmId(
            @RequestParam Long farmId) {
//      요청 파라미터로 전달받은 farmID를 서비스에 전달
//      농가 ID에 해당하는 order 리스트를 반환
        return orderService.getOrdersByFarmId(farmId);
    }

    // 주문 상태별 조회
    @GetMapping("/api/orders/by-status")
    public List<Order> getOrdersByStatus(
            @RequestParam String status) {
//      요청 파라미터로 전달받은 주문 상태를 서비스에 전달
//      해당 주문 상태에 일치하는 order 리스트를 반환
        return orderService.getOrdersByStatus(status);
    }

    // 주문 일시 범위 조회
    @GetMapping("/api/orders/by-period")
    public List<Order> getOrdersByPeriod(
//          요청 파라미터로 시작 일시를 전달
//          iso 날짜 및 시간 형식의 문자열을 LocalDateTime 객체로 변환
            @RequestParam
            @DateTimeFormat(
                    iso = DateTimeFormat.ISO.DATE_TIME
            )
            LocalDateTime startAt,
//          요청 파라미터로 종료 일시를 전달
//          iso 날짜 및 시간 형식의 문자열을 LocalDateTime 객체로 변환
            @RequestParam
            @DateTimeFormat(
                    iso = DateTimeFormat.ISO.DATE_TIME
            )
            LocalDateTime endAt) {
//      시작 일시와 종료 일시를 서비스에 전달
//      지정된 기간에 해당하는 order 리스트를 반환
        return orderService.getOrdersByOrderedAtBetween(
                startAt,
                endAt
        );
    }

    @PostMapping("/api/orders")
    public ResponseEntity<Order> createOrder(
            @RequestBody Order order) {

        Order createdOrder = orderService.createOrder(order);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdOrder);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/orders/{orderId}")
    public ResponseEntity<Order> updateOrder(
            @PathVariable Long orderId,
            @RequestBody Order order) {
//      주소에서 전달받은 orderID와 새로운 데이터가 들어있는 엔티티 Order 객체를 서비스에 전달
//      서비스의 수정 메서드를 호출
        return orderService.updateOrder(orderId, order)
//               수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//                수정할 order가 없다면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/orders/{orderId}")
    public ResponseEntity<Void> deleteOrder(
            @PathVariable Long orderId) {
//      주소에서 orderID를 전달받아 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      반환값이 false면 404 not found를 반환
        if (!orderService.deleteOrder(orderId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 204 not content를 반환
        return ResponseEntity.noContent().build();
    }
}