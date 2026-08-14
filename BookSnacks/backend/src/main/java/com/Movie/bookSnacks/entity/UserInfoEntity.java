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
@Table(name = "userInfo")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class UserInfoEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@JsonProperty("uId")
	private long uId;
	@Column(unique = true)
	@JsonProperty("uName")
	private String uName;
	@JsonProperty("uEmail")
	private String uEmail;
	@JsonProperty("uMobile")
	private long uMobile;
	@JsonProperty("uPsw")
	private String uPsw;
	

}
