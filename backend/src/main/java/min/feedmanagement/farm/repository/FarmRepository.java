package min.feedmanagement.farm.repository;

import min.feedmanagement.farm.entity.Farm;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FarmRepository extends JpaRepository<Farm, Long> {

    // 농장명 검색
    List<Farm> findByFarmNameContainingIgnoreCaseOrderByFarmIdAsc(String farmName);

    // 사업자별 농장 조회
    List<Farm> findByBusinessIdOrderByFarmIdAsc(Long businessId);

    // 활성 여부별 농장 조회
    List<Farm> findByIsActiveOrderByFarmIdAsc(String isActive);
}
