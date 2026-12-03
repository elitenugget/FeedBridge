package min.feedmanagement.stockmovement.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.stockmovement.entity.StockMovement;
import min.feedmanagement.stockmovement.service.StockMovementService;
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

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class StockMovementController {

    private final StockMovementService stockMovementService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/stock-movements")
    public List<StockMovement> getAllStockMovements() {
//      서비스의 전체조회 메서드를 호출하여 StockMovement 리스트를 반환
        return stockMovementService.getAllStockMovements();
    }
//  상세조회
//  브라우저의 get 요청
    @GetMapping("/api/stock-movements/{movementId}")
    public ResponseEntity<StockMovement> getStockMovementById(
            @PathVariable Long movementId) {
//      주소에서 전달받은 movementId를 서비스에 전달
//      서비스의 상세조회 메서드를 호출
        return stockMovementService.getStockMovementById(movementId)
//               정보가 존재하면 조회된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               정보가 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 로트별 재고 이동 조회
    @GetMapping("/api/stock-movements/by-lot")
    public List<StockMovement> getStockMovementsByLotId(
            @RequestParam Long lotId) {
//      서비스의 getStockMovementsByLotId 메서드를 호출
//      요청 파라미터로 전달받은 lotId를 인수로 전달
//      로트 ID에 해당하는 StockMovement 리스트를 반환
        return stockMovementService
                .getStockMovementsByLotId(lotId);
    }

    // 로트별 현재 재고 합계
    @GetMapping("/api/stock-movements/current-stock")
    public BigDecimal getCurrentStockByLotId(
            @RequestParam Long lotId) {
//      서비스의 getCurrentStockByLotId 메서드를 호출
//      요청 파라미터로 전달받은 lotId를 인수로 전달
//      해당 로트의 현재 재고 합계를 BigDecimal 자료형으로 반환
        return stockMovementService
                .getCurrentStockByLotId(lotId);
    }

    // 최근 재고 이동 순으로 조회
    @GetMapping("/api/stock-movements/newest")
    public List<StockMovement>
    getAllStockMovementsNewestFirst() {
//      서비스의 getAllStockMovementsNewestFirst() 메서드를 호출
//      최근 재고 이동 순으로 정렬된 재고 이동 리스트를 반환
        return stockMovementService
                .getAllStockMovementsNewestFirst();
    }
// 등록
//  브라우저의 post 요청
    @PostMapping("/api/stock-movements")
    public ResponseEntity<StockMovement> createStockMovement(
            @RequestBody StockMovement stockMovement) {
//      jSON 데이터를  StockMovement 객체로 변환하여 stockMovement 파라미터에 전달
//      StockMovement 객체를 서비스에 전달
//      등록된 StockMovement 객체를 반환
        StockMovement createdStockMovement =
                stockMovementService.createStockMovement(stockMovement);
//      등록된 데이터와 201 created를 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdStockMovement);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/stock-movements/{movementId}")
    public ResponseEntity<StockMovement> updateStockMovement(
            @PathVariable Long movementId,
            @RequestBody StockMovement stockMovement) {
//      주소에서 movementId와 새로운 데이터가 담긴 엔티티를 서비스에 전달
//      서비스의 수정 메서드를 호출
        return stockMovementService
                .updateStockMovement(movementId, stockMovement)
//              수정에 성공하면 수정 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//               수정할 데이터가 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/stock-movements/{movementId}")
    public ResponseEntity<Void> deleteStockMovement(
            @PathVariable Long movementId) {
//      주소에서 전달받은 movementId를 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      리턴값이 false면 404 not found를 반환
        if (!stockMovementService.deleteStockMovement(movementId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 204 not content를 반환
        return ResponseEntity.noContent().build();
    }
}