package com.Movie.bookSnacks.service;

import java.util.List;

import com.Movie.bookSnacks.entity.MallInfoEntity;

public interface MallInfoService {

	List<MallInfoEntity> getAllMalls();

	boolean addMalls(MallInfoEntity mall);
	
	boolean updateMalls(MallInfoEntity mall);

	boolean deleteMalls(long mId);
	
//	MallInfoEntity getMallById(long mallId);

}
