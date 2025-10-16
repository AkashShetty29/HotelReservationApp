package com.akash.dynamix2.service;

import java.time.LocalDate;
import java.util.List;

import com.akash.dynamix2.model.Report;
import com.akash.dynamix2.model.Reservation;

public interface ReportService {

	Report generateBookingReport(LocalDate fromDate, LocalDate toDate);
	
	Double calculateReservationRevenue(Reservation reservation);
	
	String findMostPopularRoomType(List<Reservation> reservations);
	
	Long findBusiestDayCount(List<Reservation> reservations, LocalDate fromDate, LocalDate toDate);
	
	Report generateOverallReport();
}
