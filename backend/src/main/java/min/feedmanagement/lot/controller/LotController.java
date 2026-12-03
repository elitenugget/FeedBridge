package min.feedmanagement.lot.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.lot.entity.Lot;
import min.feedmanagement.lot.service.LotService;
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

import java.time.LocalDate;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class LotController {

    private final LotService lotService;
//  전체조회
//  브라우저의 get 요청
    @GetMapping("/api/lots")
    public List<Lot> getAllLots() {
//      서비스의 전체조회 메서드를 호출하여 lot 리스트를 반환
        return lotService.getAllLots();
    }
//  상세조회
//  브라우저의 get 요청
//  lotID를 통해 로트를 조회
    @GetMapping("/api/lots/{lotId}")
    public ResponseEntity<Lot> getLotById(
            @PathVariable Long lotId) {
//      주소에서 전달받은 lotID를 서비스에 전달
//      서비스의 상세 조회 메서드를 호출
        return lotService.getLotById(lotId)
//              lot가 존재하면 상세조회된 데이터와 202 ok를 반환
                .map(ResponseEntity::ok)
//               lot가 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 상품별 로트 조회
    @GetMapping("/api/lots/by-product")
    public List<Lot> getLotsByProductId(
            @RequestParam Long productId) {
//      요청 파라미터로 전달받은 productID를 서비스에 전달
//      상품 ID에 해당하는 lot 리스트를 반환
        return lotService.getLotsByProductId(productId);
    }

    // 품질 상태별 로트 조회
    @GetMapping("/api/lots/by-quality-status")
    public List<Lot> getLotsByQualityStatus(
            @RequestParam String status) {
//      요청 파라미터로 전달받은 품질 상태를 서비스에 전달
//      해당 품질 상태에 일치하는 lot 리스트를 반환
        return lotService.getLotsByQualityStatus(status);
    }

    // 지정 기간에 만료되는 로트 조회
    @GetMapping("/api/lots/expiring")
    public List<Lot> getExpiringLots(
//          요청 파라미터로 시작 날짜를 전달 받음
//          yyyy-mm-dd 형식의 문자열을 LocalDate 객체로 변환
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

//          요청 파라미터로 종료 날짜를 전달
//          yyyy-mm-dd 형식의 문자열을 LocalDate 객체로 변환
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

//      시작 날짜와 종료 날짜를 서비스에 전달
//      지정된 기간에 만료되는 lot 리스트를 반환
        return lotService.getExpiringLots(
                startDate,
                endDate
        );
    }
//  등록
//  브라우저의 post 요청
    @PostMapping("/api/lots")
    public ResponseEntity<Lot> createLot(
            @RequestBody Lot lot) {
//      json 데이터를 Lot 객체로 변환하여 lot 파라미터에 전달
//      lot 객체를 서빗의 등록 메서드에 전달
//      등록된 lot 객체를 반환
        Lot createdLot = lotService.createLot(lot);
//      등록된 lot 데이터와 201 created를 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdLot);
    }
//  수정
//  브라우저의 put 요청
    @PutMapping("/api/lots/{lotId}")
    public ResponseEntity<Lot> updateLot(
            @PathVariable Long lotId,
            @RequestBody Lot lot) {
//      주소에서 전달받은 lotID와 새로운 데이터가 들어있는 엔티티 Lot를 서비스에 전달
//      서비스이 수정 메서드를 호출
        return lotService.updateLot(lotId, lot)
//              수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//              수정할 lot가 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//  삭제
//  브라우저의 delete 요청
    @DeleteMapping("/api/lots/{lotId}")
    public ResponseEntity<Void> deleteLot(
            @PathVariable Long lotId) {
//      주소에서 전달받은 lotID를 서비스에 전달
//      서비스의 삭제 메서드를 호출
//      리턴값이 false면 404 not found를 반환
        if (!lotService.deleteLot(lotId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 202 not content를 반환
        return ResponseEntity.noContent().build();
    }
}