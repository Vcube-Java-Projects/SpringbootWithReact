package com.Movie.bookSnacks.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "foodItems")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class FoodItemsEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@JsonProperty("fId")
	private long fId;
	@JsonProperty("fName")
	private String fName;
	@JsonProperty("fPrice")
	private double fPrice;
	@JsonProperty("fImg")
	private String fImg;
	@ManyToOne
    @JoinColumn(name = "mallId", referencedColumnName = "mId")
    private MallInfoEntity mall;


}
