package min.feedmanagement.shipment.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.shipment.entity.Shipment;
import min.feedmanagement.shipment.service.ShipmentService;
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
public class ShipmentController {

    private final ShipmentService shipmentService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/shipments")
    public List<Shipment> getAllShipments() {
//      서비스의 전체조회 메서드를 호출
//      조회된 Shipment 리스트를 반환
        return shipmentService.getAllShipments();
    }
//  상세조회
//  브라우저의 get 요청
//  shipmentId를 기준으로 조회
    @GetMapping("/api/shipments/{shipmentId}")
    public ResponseEntity<Shipment> getShipmentById(
            @PathVariable Long shipmentId) {
//      주소에서 전달받은 shipmentId를 서비스에 전달
//      서비스의 상세조회 메서드를 호출
        return shipmentService.getShipmentById(shipmentId)
//               Shipment가 존재하면 조회된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//                Shipment가 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 출하 상태별 조회
    @GetMapping("/api/shipments/by-status")
    public List<Shipment> getShipmentsByStatus(
            @RequestParam String status) {
//      요청 파라미터로 전달받은 Shipment를 서비스에 전달
//      서비스의 Shipment 상태별 조회 메서드를 호출
//      해당 Shipment 상태에 일치하는 Shipment 리스트를 반환
        return shipmentService.getShipmentsByStatus(
                status
        );
    }

    // 최근 출하 순으로 조회
    @GetMapping("/api/shipments/newest")
    public List<Shipment> getAllShipmentsNewestFirst() {
//      서비스의 최근 Shipment 순 조회 메서드를 호출
//      최근 Shipment 순으로 정렬된 Shipment 리스트를 반환
        return shipmentService
                .getAllShipmentsNewestFirst();
    }
//  등록
//  브라우저의 post 요청
    @PostMapping("/api/shipments")
    public ResponseEntity<Shipment> createShipment(
            @RequestBody Shipment shipment) {
//      json 데이터를 새로운 데이터가 담긴 엔티티 Shipment 객체로 변환
//      Shipment 객체를 서비스의 등록 메서드에 전달
//      등록된 Shipment 객체를 반환
        Shipment createdShipment =
                shipmentService.createShipment(shipment);
//      등록된 Shipment 데이터와 201 craeted를 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdShipment);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/shipments/{shipmentId}")
    public ResponseEntity<Shipment> updateShipment(
            @PathVariable Long shipmentId,
            @RequestBody Shipment shipment) {
//      주소에서 전달받은 shipmentId와 shipment 객체를 서비스에 전달하고 서비스의 수정 메서드를 호출
        return shipmentService.updateShipment(shipmentId, shipment)
//               수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               수정할 shipment 정보가 없다면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/shipments/{shipmentId}")
    public ResponseEntity<Void> deleteShipment(
            @PathVariable Long shipmentId) {
//      주소에서 전달받은 shipmentId를 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      리턴값이 false면 404 not found를 반환
        if (!shipmentService.deleteShipment(shipmentId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 204 not content를 반환
        return ResponseEntity.noContent().build();
    }
}