package min.feedmanagement.farm.controller;

import lombok.RequiredArgsConstructor;
import min.feedmanagement.farm.entity.Farm;
import min.feedmanagement.farm.service.FarmService;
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
public class FarmController {

    private final FarmService farmService;
//전제조회
//브라우저가 get 요청
    @GetMapping("/api/farms")
    public List<Farm> getAllFarms() {
//      서비스의 전체조회 메서드를 호출하고 조회된 리스트를 반환한다.
        return farmService.getAllFarms();
    }
//상세조회
//브라우저가 get 요청
//farmID를 기준으로 조회
    @GetMapping("/api/farms/{farmId}")
    public ResponseEntity<Farm> getFarmById(
            @PathVariable Long farmId) {
//farmID를 서비스에 전달하고 서비스의 상세조회 메서드를 호출
        return farmService.getFarmById(farmId)
//              farm이 존재하면 조회된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//                farm이 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // 농장명 검색
    @GetMapping("/api/farms/search")
    public List<Farm> searchFarms(
            @RequestParam String keyword) {
//      요청 파라미터로 전달받은 검색어를 서비스에 전달
//      서비스의 검색 메서드를 호출
//      검색된 farm 리스트를 반환
        return farmService.searchFarms(keyword);
    }

    // 사업자별 농장 조회
    @GetMapping("/api/farms/by-business")
    public List<Farm> getFarmsByBusinessId(
            @RequestParam Long businessId) {
//      요청 파라미터로 전달받은 businessID를 서비스에 전달
//      사업자 ID에 해당하는 farm 리스트를 반환
        return farmService.getFarmsByBusinessId(
                businessId
        );
    }

    // 활성 농장 조회
    @GetMapping("/api/farms/active")
    public List<Farm> getAllActiveFarms() {
//      서비스의 활성 농장 조회 메서드를 호출
//      활성 상태인 농가 리스트를 반환
        return farmService.getAllActiveFarms();
    }
//등록
//브라우저의 post 요청
    @PostMapping("/api/farms")
    public ResponseEntity<Farm> createFarm(
            @RequestBody Farm farm) {
//      json 데이터를 farm 객체로 변환하고 전달
//      farm 객체를 서비스의 등록 메서드에 전달
//      등록된 farm 객체를 반환
        Farm createdFarm = farmService.createFarm(farm);
//      등록된 농가 데이터와 201 created를 반환
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdFarm);
    }
//수정
//브라우저의 put을 요청
    @PutMapping("/api/farms/{farmId}")
    public ResponseEntity<Farm> updateFarm(
            @PathVariable Long farmId,
            @RequestBody Farm farm) {
//      주소에서 전달받은 farmID와 새로운 데이터가 들어있는 farm객체를 서비스에 전달
//      서비스의 수정 메서드를 호출
        return farmService.updateFarm(farmId, farm)
//              수정에 성공하면 수정된 데이터와 200 ok를 반환
                .map(ResponseEntity::ok)
//              수정할 farm이 존재하지 않으면 404 not found를 반환
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
//삭제
//브라우저의 delete 요청
    @DeleteMapping("/api/farms/{farmId}")
    public ResponseEntity<Void> deleteFarm(
            @PathVariable Long farmId) {
//      주소에서 전달받은 farmID를 서비스에 전달
//      서비스의 삭제 요청 메서드를 호출
//      리턴값이 false면 404 not found를 반환
        if (!farmService.deleteFarm(farmId)) {
            return ResponseEntity.notFound().build();
        }
//      삭제에 성공하면 202 notcontent를 반환
        return ResponseEntity.noContent().build();
    }
}