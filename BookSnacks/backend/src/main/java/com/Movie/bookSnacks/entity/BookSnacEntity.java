package com.Movie.bookSnacks.entity;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class BookSnacEntity {
	
	private long mId;
	private long fId;
	private long oId;
	private long uId;
	@JsonProperty("mScCon")
	private long mScCon;
	@JsonProperty("uMobile")
	private long uMobile;
	@JsonProperty("mName")
	private String mName;
	@JsonProperty("fName")
	private String fName;
	@JsonProperty("fImg")
	private String fImg;
	@JsonProperty("uName")
	private String uName;
	@JsonProperty("mLoc")
	private String mLoc;
	@JsonProperty("uPsw")
	private String uPsw;
	@JsonProperty("mallId")
	private long mallId;
	@JsonProperty("foodId")
	private long foodId;
	@JsonProperty("userId")
	private long userId;
	@JsonProperty("fPrice")
	private double fPrice;
	@JsonProperty("oPrice")
	private double oPrice;

}
