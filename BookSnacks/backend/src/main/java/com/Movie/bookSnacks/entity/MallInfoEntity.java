package com.Movie.bookSnacks.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "mallInfo")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class MallInfoEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@JsonProperty("mId")
	private long mId;
	@Column(unique = true)
	@JsonProperty("mName")
	private String mName;
	@JsonProperty("mLoc")
	private String mLoc;
	@JsonProperty("mScCon")
	private long mScCon;

}
