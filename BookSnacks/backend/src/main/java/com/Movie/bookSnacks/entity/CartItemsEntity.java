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
@Table(name = "cartList")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class CartItemsEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@JsonProperty("cId")
	private long cId;
	@ManyToOne
	@JoinColumn(name = "mallId", referencedColumnName = "mId")
	private MallInfoEntity mall;
	@JsonProperty("fId")
	private long fId;
	@JsonProperty("fName")
	private String fName;
	@JsonProperty("fPrice")
	private double fPrice;
	@JsonProperty("fImg")
	private String fImg;
	@JsonProperty("quantity")
	private long quantity;
	@ManyToOne
	@JoinColumn(name = "orderId", referencedColumnName = "oId")
	@lombok.ToString.Exclude
	@com.fasterxml.jackson.annotation.JsonIgnore
	private OrdersEntity order;
}
