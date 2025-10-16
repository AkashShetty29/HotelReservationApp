package com.akash.dynamix2.model;

import java.time.LocalDate;

public class Report {

	private LocalDate fromDate;
	private LocalDate toDate;
	private Long totalReservations;
	private Long confirmedReservations;
	private Long cancelledReservations;
	private Double totalRevenue;
	private Double confirmedRevenue;
	private String mostPopularRoomType;
	private Long busiestDayCount;
	
	public Report() {}

	public Report(LocalDate fromDate, LocalDate toDate, Long totalReservations, Long confirmedReservations,
			Long cancelledReservations, Double totalRevenue, Double confirmedRevenue, String mostPopularRoomType,
			Long busiestDayCount) {
		super();
		this.fromDate = fromDate;
		this.toDate = toDate;
		this.totalReservations = totalReservations;
		this.confirmedReservations = confirmedReservations;
		this.cancelledReservations = cancelledReservations;
		this.totalRevenue = totalRevenue;
		this.confirmedRevenue = confirmedRevenue;
		this.mostPopularRoomType = mostPopularRoomType;
		this.busiestDayCount = busiestDayCount;
	}

	public LocalDate getFromDate() {
		return fromDate;
	}

	public void setFromDate(LocalDate fromDate) {
		this.fromDate = fromDate;
	}

	public LocalDate getToDate() {
		return toDate;
	}

	public void setToDate(LocalDate toDate) {
		this.toDate = toDate;
	}

	public Long getTotalReservations() {
		return totalReservations;
	}

	public void setTotalReservations(Long totalReservations) {
		this.totalReservations = totalReservations;
	}

	public Long getConfirmedReservations() {
		return confirmedReservations;
	}

	public void setConfirmedReservations(Long confirmedReservations) {
		this.confirmedReservations = confirmedReservations;
	}

	public Long getCancelledReservations() {
		return cancelledReservations;
	}

	public void setCancelledReservations(Long cancelledReservations) {
		this.cancelledReservations = cancelledReservations;
	}

	public Double getTotalRevenue() {
		return totalRevenue;
	}

	public void setTotalRevenue(Double totalRevenue) {
		this.totalRevenue = totalRevenue;
	}

	public Double getConfirmedRevenue() {
		return confirmedRevenue;
	}

	public void setConfirmedRevenue(Double confirmedRevenue) {
		this.confirmedRevenue = confirmedRevenue;
	}

	public String getMostPopularRoomType() {
		return mostPopularRoomType;
	}

	public void setMostPopularRoomType(String mostPopularRoomType) {
		this.mostPopularRoomType = mostPopularRoomType;
	}

	public Long getBusiestDayCount() {
		return busiestDayCount;
	}

	public void setBusiestDayCount(Long busiestDayCount) {
		this.busiestDayCount = busiestDayCount;
	}

	@Override
	public String toString() {
		return "Report [fromDate=" + fromDate + ", toDate=" + toDate + ", totalReservations=" + totalReservations
				+ ", confirmedReservations=" + confirmedReservations + ", cancelledReservations="
				+ cancelledReservations + ", totalRevenue=" + totalRevenue + ", confirmedRevenue=" + confirmedRevenue
				+ ", mostPopularRoomType=" + mostPopularRoomType + ", busiestDayCount=" + busiestDayCount + "]";
	};
	
	
	
	
}
