package com.Movie.bookSnacks.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "ordersList")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class OrdersEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@Column(name = "oId")
	@JsonProperty("oId")
	private long oId;

	@ManyToOne
	@JoinColumn(name = "userId", referencedColumnName = "uId")
	private UserInfoEntity user;

	@ManyToOne
	@JoinColumn(name = "mallId", referencedColumnName = "mId")
	private MallInfoEntity mall;

	@Column(name = "mScNo")
	@JsonProperty("mScNo")
	private long mScNo;

	@Column(name = "seatNo")
	@JsonProperty("seatNo")
	private long seatNo;

	@Column(name = "oPrice")
	@JsonProperty("oPrice")
	private double oPrice;

	@Column(name = "oDone")
	@JsonProperty("oDone")
	private boolean oDone;

	@OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<CartItemsEntity> items;

}
