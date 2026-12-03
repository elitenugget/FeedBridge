package min.feedmanagement.farm.service;

import min.feedmanagement.farm.entity.Farm;
import min.feedmanagement.farm.repository.FarmRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class FarmService {

    private final FarmRepository farmRepository;

    public FarmService(FarmRepository farmRepository) {
        this.farmRepository = farmRepository;
    }

    public List<Farm> getAllFarms() {
        return farmRepository.findAll();
    }

    public Optional<Farm> getFarmById(Long farm_id) {
        return farmRepository.findById(farm_id);
    }

    @Transactional
    public Farm createFarm(Farm farm) {
        return farmRepository.save(farm);
    }

    @Transactional
    public Optional<Farm> updateFarm(Long farm_id, Farm farm) {
        return farmRepository.findById(farm_id)
                .map(existingFarm -> {
                    existingFarm.setBusinessId(farm.getBusinessId());
                    existingFarm.setFarmName(farm.getFarmName());
                    existingFarm.setContactNumber(farm.getContactNumber());
                    existingFarm.setAddress(farm.getAddress());
                    existingFarm.setDeliveryLeadDays(farm.getDeliveryLeadDays());
                    existingFarm.setIsActive(farm.getIsActive());
                    existingFarm.setUpdatedAt(farm.getUpdatedAt());
                    return farmRepository.save(existingFarm);
                });
    }

    @Transactional
    public boolean deleteFarm(Long farm_id) {
        Optional<Farm> farm = farmRepository.findById(farm_id);

        if (farm.isEmpty()) {
            return false;
        }

        farmRepository.delete(farm.get());
        return true;
    }
    // 농장명 검색
    @Transactional(readOnly = true)
    public List<Farm> searchFarms(String keyword) {
        return farmRepository.findByFarmNameContainingIgnoreCaseOrderByFarmIdAsc(keyword);
    }

    // 사업자별 농장 조회
    @Transactional(readOnly = true)
    public List<Farm> getFarmsByBusinessId(
            Long businessId) {

        return farmRepository.findByBusinessIdOrderByFarmIdAsc(businessId);
    }

    // 활성 농장 조회
    @Transactional(readOnly = true)
    public List<Farm> getAllActiveFarms() {
        return farmRepository.findByIsActiveOrderByFarmIdAsc("Y");
    }
}
