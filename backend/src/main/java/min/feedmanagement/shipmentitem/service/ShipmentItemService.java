package min.feedmanagement.shipmentitem.service;

import min.feedmanagement.shipmentitem.entity.ShipmentItem;
import min.feedmanagement.shipmentitem.repository.ShipmentItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ShipmentItemService {

    private final ShipmentItemRepository shipmentItemRepository;

    // 직접 작성한 생성자로 Repository 의존성 주입
    public ShipmentItemService(
            ShipmentItemRepository shipmentItemRepository) {
        this.shipmentItemRepository = shipmentItemRepository;
    }

    // 출하 품목 전체 조회
    public List<ShipmentItem> getAllShipmentItems() {
        return shipmentItemRepository.findAll();
    }

    // 출하 품목 상세 조회
    public Optional<ShipmentItem> getShipmentItemById(
            Long shipment_item_id) {
        return shipmentItemRepository.findById(shipment_item_id);
    }

    // 출하 품목 등록
    @Transactional
    public ShipmentItem createShipmentItem(
            ShipmentItem shipmentItem) {
        return shipmentItemRepository.save(shipmentItem);
    }

    // 출하 품목 수정
    @Transactional
    public Optional<ShipmentItem> updateShipmentItem(
            Long shipment_item_id,
            ShipmentItem shipmentItem) {
        return shipmentItemRepository.findById(shipment_item_id)
                .map(existingShipmentItem -> {
                    existingShipmentItem.setShipmentId(
                            shipmentItem.getShipmentId());
                    existingShipmentItem.setOrderItemId(
                            shipmentItem.getOrderItemId());
                    existingShipmentItem.setLotId(
                            shipmentItem.getLotId());
                    existingShipmentItem.setShippedQtyKg(
                            shipmentItem.getShippedQtyKg());
                    existingShipmentItem.setMovementId(
                            shipmentItem.getMovementId());

                    return shipmentItemRepository.save(
                            existingShipmentItem);
                });
    }

    // 출하 품목 삭제
    @Transactional
    public boolean deleteShipmentItem(Long shipment_item_id) {
        Optional<ShipmentItem> shipmentItem =
                shipmentItemRepository.findById(shipment_item_id);

        if (shipmentItem.isEmpty()) {
            return false;
        }

        shipmentItemRepository.delete(shipmentItem.get());
        return true;
    }
    // 출하별 출하 품목 조회
    @Transactional(readOnly = true)
    public List<ShipmentItem> getShipmentItemsByShipmentId(
            Long shipmentId) {

        return shipmentItemRepository.findByShipmentIdOrderByShipmentItemIdAsc(
                shipmentId
        );
    }

    // 주문 품목별 출하 이력 조회
    @Transactional(readOnly = true)
    public List<ShipmentItem> getShipmentItemsByOrderItemId(
            Long orderItemId) {

        return shipmentItemRepository.findByOrderItemIdOrderByShipmentItemIdAsc(
                orderItemId
        );
    }

    // 로트별 출하 이력 조회
    @Transactional(readOnly = true)
    public List<ShipmentItem> getShipmentItemsByLotId(
            Long lotId) {

        return shipmentItemRepository.findByLotIdOrderByShipmentItemIdAsc(lotId);
    }
}
