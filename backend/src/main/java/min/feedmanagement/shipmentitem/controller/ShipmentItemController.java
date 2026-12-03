package min.feedmanagement.shipmentitem.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.shipmentitem.entity.ShipmentItem;
import min.feedmanagement.shipmentitem.service.ShipmentItemService;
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
public class ShipmentItemController {

    private final ShipmentItemService shipmentItemService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/shipment-items")
    public List<ShipmentItem> getAllShipmentItems() {
//      서비스의 전체조회 메서드를 호출하고 ShipmentItem 리스트를 반환
        return shipmentItemService.getAllShipmentItems();
    }
//  상세조회
//  브라우저의 get 요청
//  shipmentItemId 기준으로 조회
    @GetMapping("/api/shipment-items/{shipmentItemId}")
    public ResponseEntity<ShipmentItem> getShipmentItemById(
            @PathVariable Long shipmentItemId) {
//      주소에서 전달받은 shipmentItemId를 서비스에 전달하고 서비스의 상세조회 메서드를 호출
        return shipmentItemService
                .getShipmentItemById(shipmentItemId)
//              ShipmentItem이 존재하면 조회된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//              ShipmentItem이 없으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 출하별 출하 품목 조회
    @GetMapping("/api/shipment-items/by-shipment")
    public List<ShipmentItem> getShipmentItemsByShipmentId(
            @RequestParam Long shipmentId) {
//      서비스의 출하별 출하 품목 조회 메서드를 호출
//      요청 파라미터로 전달받은 shipmentId를 인수로 전달
//      출하 ID에 해당하는 출하 품목 리스트를 반환
        return shipmentItemService
                .getShipmentItemsByShipmentId(shipmentId);
    }

    // 주문 품목별 출하 이력 조회
    @GetMapping("/api/shipment-items/by-order-item")
    public List<ShipmentItem> getShipmentItemsByOrderItemId(
            @RequestParam Long orderItemId) {
//      서비스의 주문 품목별 출하 이력 조회 메서드를 호출
//      요청 파라미터로 전달받은 orderItemId를 인수로 전달
//      주문 품목 ID에 해당하는 출하 품목 리스트를 반환
        return shipmentItemService
                .getShipmentItemsByOrderItemId(orderItemId);
    }

    // 로트별 출하 이력 조회
    @GetMapping("/api/shipment-items/by-lot")
    public List<ShipmentItem> getShipmentItemsByLotId(
            @RequestParam Long lotId) {
//      서비스의 로트별 출하 이력 조회 메서드를 호출
//      요청 파라미터로 전달받은 lotId를 인수로 전달
//      로트 ID에 해당하는 출하 품목 리스트를 반환
        return shipmentItemService
                .getShipmentItemsByLotId(lotId);
    }
//  등록
//  브라우저의 post 요청
    @PostMapping("/api/shipment-items")
    public ResponseEntity<ShipmentItem> createShipmentItem(
//          json 데이터를 ShipmentItem 객체로 변환해서 shipmentItme 파라미터로 변환해서 서비스에 전달
            @RequestBody ShipmentItem shipmentItem) {

//      서비스의 등록 메서드를 호출
//      ShipmentItme 전달
//      등록된 ShipmentItme 객체 반환
        ShipmentItem createdShipmentItem =
                shipmentItemService.createShipmentItem(shipmentItem);
//      등록된 데이터와 201 created를 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdShipmentItem);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/shipment-items/{shipmentItemId}")
    public ResponseEntity<ShipmentItem> updateShipmentItem(
            @PathVariable Long shipmentItemId,
            @RequestBody ShipmentItem shipmentItem) {
//      주소에서 전달받은 shipmentItemId와 수정할 데이터가 들어있는 shipmentItem을 전달
//      서비스의 수정 메서드를 호출
        return shipmentItemService
                .updateShipmentItem(shipmentItemId, shipmentItem)
//               수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               수정할 데이터가 없으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/shipment-items/{shipmentItemId}")
    public ResponseEntity<Void> deleteShipmentItem(
            @PathVariable Long shipmentItemId) {
//      주소에서 전달받은 shipmentItemId를 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      반환값이 false면 404 not found를 반환
        if (!shipmentItemService.deleteShipmentItem(shipmentItemId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 204 not content를 반환
        return ResponseEntity.noContent().build();
    }
}