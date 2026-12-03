package min.feedmanagement.shipment.service;

import min.feedmanagement.shipment.entity.Shipment;
import min.feedmanagement.shipment.repository.ShipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;

    // 직접 작성한 생성자를 이용하여 Repository를 의존성 주입한다.
    public ShipmentService(ShipmentRepository shipmentRepository) {
        this.shipmentRepository = shipmentRepository;
    }

    // 출하 전체 조회
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }

    // 출하 상세 조회
    public Optional<Shipment> getShipmentById(Long shipment_id) {
        return shipmentRepository.findById(shipment_id);
    }

    // 출하 등록
    @Transactional
    public Shipment createShipment(Shipment shipment) {
        return shipmentRepository.save(shipment);
    }

    // 출하 수정
    @Transactional
    public Optional<Shipment> updateShipment(
            Long shipment_id,
            Shipment shipment) {
        return shipmentRepository.findById(shipment_id)
                .map(existingShipment -> {
                    existingShipment.setShipmentStatus(
                            shipment.getShipmentStatus());
                    existingShipment.setShippedAt(
                            shipment.getShippedAt());
                    existingShipment.setUpdatedAt(
                            shipment.getUpdatedAt());

                    return shipmentRepository.save(existingShipment);
                });
    }

    // 출하 삭제
    @Transactional
    public boolean deleteShipment(Long shipment_id) {
        Optional<Shipment> shipment =
                shipmentRepository.findById(shipment_id);

        if (shipment.isEmpty()) {
            return false;
        }

        shipmentRepository.delete(shipment.get());
        return true;
    }
    // 출하 상태별 조회
    @Transactional(readOnly = true)
    public List<Shipment> getShipmentsByStatus(
            String status) {

        return shipmentRepository.findByShipmentStatusOrderByCreatedAtDesc(status);
    }

    // 최근 출하 순으로 조회
    @Transactional(readOnly = true)
    public List<Shipment> getAllShipmentsNewestFirst() {
        return shipmentRepository.findAllByOrderByCreatedAtDesc();
    }
}
