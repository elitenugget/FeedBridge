
package min.feedmanagement.lot.service;

import min.feedmanagement.lot.entity.Lot;
import min.feedmanagement.lot.repository.LotRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.time.LocalDate;

@Service
public class LotService {

    private final LotRepository lotRepository;

    public LotService(LotRepository lotRepository) {
        this.lotRepository = lotRepository;
    }

    public List<Lot> getAllLots() {
        return lotRepository.findAll();
    }

    public Optional<Lot> getLotById(Long lot_id) {
        return lotRepository.findById(lot_id);
    }

    @Transactional
    public Lot createLot(Lot lot) {
        return lotRepository.save(lot);
    }

    @Transactional
    public Optional<Lot> updateLot(Long lot_id, Lot lot) {
        return lotRepository.findById(lot_id)
                .map(existingLot -> {
                    existingLot.setProductId(lot.getProductId());
                    existingLot.setLotNumber(lot.getLotNumber());
                    existingLot.setManufacturedOn(lot.getManufacturedOn());
                    existingLot.setExpiresOn(lot.getExpiresOn());
                    existingLot.setQualityStatus(lot.getQualityStatus());
                    existingLot.setBlockReason(lot.getBlockReason());
                    existingLot.setQualityStatusChangedAt(lot.getQualityStatusChangedAt());
                    existingLot.setUpdatedAt(lot.getUpdatedAt());
                    return lotRepository.save(existingLot);
                });
    }

    @Transactional
    public boolean deleteLot(Long lot_id) {
        Optional<Lot> lot = lotRepository.findById(lot_id);

        if (lot.isEmpty()) {
            return false;
        }

        lotRepository.delete(lot.get());
        return true;
    }
    // 상품별 로트 조회
    @Transactional(readOnly = true)
    public List<Lot> getLotsByProductId(
            Long productId) {

        return lotRepository.findByProductIdOrderByLotIdAsc(productId);
    }

    // 품질 상태별 로트 조회
    @Transactional(readOnly = true)
    public List<Lot> getLotsByQualityStatus(
            String status) {

        return lotRepository.findByQualityStatusOrderByLotIdAsc(status);
    }

    // 지정 기간에 만료되는 로트 조회
    @Transactional(readOnly = true)
    public List<Lot> getExpiringLots(
            LocalDate startDate,
            LocalDate endDate) {

        return lotRepository.findByExpiresOnBetweenOrderByExpiresOnAsc(
                startDate,
                endDate
        );
    }
}
