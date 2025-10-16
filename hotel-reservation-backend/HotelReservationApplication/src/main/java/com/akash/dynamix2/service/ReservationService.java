package com.akash.dynamix2.service;

import java.util.List;
import java.util.Optional;

import com.akash.dynamix2.model.Reservation;

public interface ReservationService {
	
	List<Reservation> getAllReservations();
	
	List<Reservation> getReservationsByStatus(String status);
	
	Optional<Reservation> getReservationById(Long id);
	
	Reservation createReservation(Reservation reservation);
	
	Reservation updateReservation(Long id, Reservation reservationDetails);
	
	Reservation cancelReservation(Long id);
	
	void deleteReservation(Long id);
	
	List<Reservation> getReservationsByCustomerEmail(String email);

}
