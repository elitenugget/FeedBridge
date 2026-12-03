package min.feedmanagement.shipment.repository;

import min.feedmanagement.shipment.entity.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    // 출하 상태별 조회
    List<Shipment> findByShipmentStatusOrderByCreatedAtDesc(String shipmentStatus);

    // 최근 출하 순으로 조회
    List<Shipment> findAllByOrderByCreatedAtDesc();
}
