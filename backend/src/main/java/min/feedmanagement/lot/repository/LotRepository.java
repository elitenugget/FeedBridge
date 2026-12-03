package min.feedmanagement.lot.repository;

import min.feedmanagement.lot.entity.Lot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface LotRepository extends JpaRepository<Lot, Long> {

    // 상품별 로트 조회
    List<Lot> findByProductIdOrderByLotIdAsc(Long productId);

    // 품질 상태별 로트 조회
    List<Lot> findByQualityStatusOrderByLotIdAsc(String qualityStatus);

    // 지정된 기간에 만료되는 로트 조회
    List<Lot> findByExpiresOnBetweenOrderByExpiresOnAsc(
            LocalDate startDate,
            LocalDate endDate);

    // 동일 상품과 로트 번호 중복 개수 확인
    long countByProductIdAndLotNumber(Long productId, String lotNumber);
}
