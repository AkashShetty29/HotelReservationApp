package com.akash.dynamix2.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.akash.dynamix2.model.Reservation;

public interface ReservationRepository extends JpaRepository<Reservation, Long>{
	
	List<Reservation> findByStatus(String status);
	List<Reservation> findByCustomerEmail(String customerEmail);
	List<Reservation> findByRoomId(Long roomId);

}
