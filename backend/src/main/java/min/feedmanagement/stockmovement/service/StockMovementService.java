package min.feedmanagement.stockmovement.service;

import min.feedmanagement.stockmovement.entity.StockMovement;
import min.feedmanagement.stockmovement.repository.StockMovementRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.math.BigDecimal;

@Service
public class StockMovementService {

    private final StockMovementRepository stockMovementRepository;

    // 직접 작성한 생성자로 Repository 의존성 주입
    public StockMovementService(
            StockMovementRepository stockMovementRepository) {
        this.stockMovementRepository = stockMovementRepository;
    }

    // 재고 이동 전체 조회
    public List<StockMovement> getAllStockMovements() {
        return stockMovementRepository.findAll();
    }

    // 재고 이동 상세 조회
    public Optional<StockMovement> getStockMovementById(
            Long movement_id) {
        return stockMovementRepository.findById(movement_id);
    }

    // 재고 이동 등록
    @Transactional
    public StockMovement createStockMovement(
            StockMovement stockMovement) {
        return stockMovementRepository.save(stockMovement);
    }

    // 재고 이동 수정
    @Transactional
    public Optional<StockMovement> updateStockMovement(
            Long movement_id,
            StockMovement stockMovement) {
        return stockMovementRepository.findById(movement_id)
                .map(existingStockMovement -> {
                    existingStockMovement.setLotId(
                            stockMovement.getLotId());
                    existingStockMovement.setQuantityDeltaKg(
                            stockMovement.getQuantityDeltaKg());
                    existingStockMovement.setIdempotencyKey(
                            stockMovement.getIdempotencyKey());
                    existingStockMovement.setReason(
                            stockMovement.getReason());
                    existingStockMovement.setOccurredAt(
                            stockMovement.getOccurredAt());

                    return stockMovementRepository.save(
                            existingStockMovement);
                });
    }

    // 재고 이동 삭제
    @Transactional
    public boolean deleteStockMovement(Long movement_id) {
        Optional<StockMovement> stockMovement =
                stockMovementRepository.findById(movement_id);

        if (stockMovement.isEmpty()) {
            return false;
        }

        stockMovementRepository.delete(stockMovement.get());
        return true;
    }
    // 로트별 재고 이동 조회
    @Transactional(readOnly = true)
    public List<StockMovement> getStockMovementsByLotId(
            Long lotId) {

        return stockMovementRepository.findByLotIdOrderByOccurredAtDesc(lotId);
    }

    // 로트별 현재 재고 합계
    @Transactional(readOnly = true)
    public BigDecimal getCurrentStockByLotId(
            Long lotId) {

        return stockMovementRepository.calculateCurrentStock(
                lotId
        );
    }

    // 최근 재고 이동 순으로 조회
    @Transactional(readOnly = true)
    public List<StockMovement> getAllStockMovementsNewestFirst() {
        return stockMovementRepository.findAllByOrderByOccurredAtDesc();
    }
}
