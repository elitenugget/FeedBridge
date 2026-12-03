package min.feedmanagement.shipmentitem.repository;

import min.feedmanagement.shipmentitem.entity.ShipmentItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShipmentItemRepository extends JpaRepository<ShipmentItem, Long> {

    // 출하별 출하 품목 조회
    List<ShipmentItem> findByShipmentIdOrderByShipmentItemIdAsc(Long shipmentId);

    // 주문 품목별 출하 이력 조회
    List<ShipmentItem> findByOrderItemIdOrderByShipmentItemIdAsc(Long orderItemId);

    // 로트별 출하 이력 조회
    List<ShipmentItem> findByLotIdOrderByShipmentItemIdAsc(Long lotId);
}
