package com.akash.dynamix2.service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.akash.dynamix2.model.Report;
import com.akash.dynamix2.model.Reservation;
import com.akash.dynamix2.repository.ReservationRepository;
import com.akash.dynamix2.repository.RoomRepository;

@Service
public class ReportServiceImpl implements ReportService{

	@Autowired
	private ReservationRepository reservationRepository;
	
	@Autowired
	private RoomRepository roomRepository;
	
	@Override
	public Report generateBookingReport(LocalDate fromDate, LocalDate toDate) {
		// TODO Auto-generated method stub
		List<Reservation> allReservations = reservationRepository.findAll();
		
		// filter reservations by date range
		List<Reservation> dateRangeReservation = allReservations.stream().filter(reservations -> !reservations.getCheckInDate().isAfter(toDate) && !reservations.getCheckOutDate().isBefore(fromDate))
				.collect(Collectors.toList());
		
		//calculate statistics
		Long totalReservations = (long) dateRangeReservation.size();
        Long confirmedReservations = dateRangeReservation.stream()
            .filter(r -> "CONFIRMED".equals(r.getStatus()))
            .count();
        Long cancelledReservations = dateRangeReservation.stream()
            .filter(r -> "CANCELLED".equals(r.getStatus()))
            .count();
        
        // Calculate revenue
        Double totalRevenue = dateRangeReservation.stream()
            .mapToDouble(this::calculateReservationRevenue)
            .sum();
        
        Double confirmedRevenue = dateRangeReservation.stream()
            .filter(r -> "CONFIRMED".equals(r.getStatus()))
            .mapToDouble(this::calculateReservationRevenue)
            .sum();
        
        // Find most popular room type
        String mostPopularRoomType = findMostPopularRoomType(dateRangeReservation);
        
        // Find busiest day
        Long busiestDayCount = findBusiestDayCount(dateRangeReservation, fromDate, toDate);
        
        return new Report(fromDate, toDate, totalReservations, confirmedReservations, 
                         cancelledReservations, totalRevenue, confirmedRevenue, 
                         mostPopularRoomType, busiestDayCount);
	}

	@Override
	public Double calculateReservationRevenue(Reservation reservation) {
		// TODO Auto-generated method stub
		long nights = ChronoUnit.DAYS.between(reservation.getCheckInDate(), reservation.getCheckOutDate());
		return nights * reservation.getRoom().getPrice();
	}

	@Override
	public String findMostPopularRoomType(List<Reservation> reservations) {
		// TODO Auto-generated method stub
		Map<String, Long> popularRoomTypeCount = reservations.stream().filter(r -> "CONFIRMED".equals(r.getStatus()))
				.collect(Collectors.groupingBy(r -> r.getRoom().getType(), Collectors.counting()));
		
		return popularRoomTypeCount.entrySet().stream()
				.max(Map.Entry.comparingByValue())
				.map(Map.Entry::getKey)
				.orElse("No Bookings");
	}

	@Override
	public Long findBusiestDayCount(List<Reservation> reservations, LocalDate fromDate, LocalDate toDate) {
		// TODO Auto-generated method stub
        return reservations.stream()
                .filter(r -> "CONFIRMED".equals(r.getStatus()))
                .count();
	}

	@Override
	public Report generateOverallReport() {
		// TODO Auto-generated method stub
		List<Reservation> allReservations = reservationRepository.findAll();
		        
		        Long totalReservations = (long) allReservations.size();
		        Long confirmedReservations = allReservations.stream()
		            .filter(r -> "CONFIRMED".equals(r.getStatus()))
		            .count();
		        Long cancelledReservations = allReservations.stream()
		            .filter(r -> "CANCELLED".equals(r.getStatus()))
		            .count();
		        
		        Double totalRevenue = allReservations.stream()
		            .mapToDouble(this::calculateReservationRevenue)
		            .sum();
		        
		        Double confirmedRevenue = allReservations.stream()
		            .filter(r -> "CONFIRMED".equals(r.getStatus()))
		            .mapToDouble(this::calculateReservationRevenue)
		            .sum();
		        
		        String mostPopularRoomType = findMostPopularRoomType(allReservations);
		        
		        Long totalRooms = roomRepository.count();
		        Long availableRooms = roomRepository.findByAvailableTrue().stream().count();
		        
		        return new Report(null, null, totalReservations, confirmedReservations, 
		                         cancelledReservations, totalRevenue, confirmedRevenue, 
		                         mostPopularRoomType, totalRooms - availableRooms);
	}

}
