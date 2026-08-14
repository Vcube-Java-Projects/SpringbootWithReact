package com.Movie.bookSnacks.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.Movie.bookSnacks.entity.MallInfoEntity;
import com.Movie.bookSnacks.repository.MallInfoRepo;

@Service
public class MallInfoServiceImp  implements MallInfoService{
	
	@Autowired
	private MallInfoRepo mallRepo;
	
	@Override
	public List<MallInfoEntity> getAllMalls() {
		List<MallInfoEntity> malls= mallRepo.findAll();
		return malls;
	}

	@Override
	public boolean addMalls(MallInfoEntity mall) {
		if (mallRepo.findBymName(mall.getMName()) != null) {
            return false;
        }
		mallRepo.save(mall);
		return true;
	}

	@Override
	public boolean updateMalls(MallInfoEntity mall) {
		if(mall.getMId()==0) {
			return false;
		}
        	mallRepo.save(mall);
    		return true;
		
	}

	@Override
	public boolean deleteMalls(long mId) {
		Optional<MallInfoEntity> mall=mallRepo.findById(mId);
		if(mall.isEmpty()) {
			return false;
		}
		mallRepo.deleteById(mId);
		return true;
	}


}
