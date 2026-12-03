package min.feedmanagement.stockmovement.repository;

import min.feedmanagement.stockmovement.entity.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {

    // 로트별 재고 이동 조회
    List<StockMovement> findByLotIdOrderByOccurredAtDesc(Long lotId);

    // 로트별 현재 재고 합계: 집계 기능이므로 JPQL을 사용한다.
    @Query("""
            SELECT COALESCE(SUM(m.quantityDeltaKg), 0)
            FROM StockMovement m
            WHERE m.lotId = :lotId
            """)
    BigDecimal calculateCurrentStock(@Param("lotId") Long lotId);

    // 멱등성 키 중복 개수 확인
    long countByIdempotencyKey(String idempotencyKey);

    // 최근 재고 이동 순으로 조회
    List<StockMovement> findAllByOrderByOccurredAtDesc();
}
