package com.akash.dynamix2.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.akash.dynamix2.model.Reservation;
import com.akash.dynamix2.service.ReservationService;
//import com.akash.dynamix2.service.RoomService;

@RestController
@RequestMapping("/api/reservation")
@CrossOrigin(origins = "http://localhost:3000")
public class ReservationController {
	
	@Autowired
	private ReservationService reservationService;
	
//	@Autowired
//	private RoomService roomService;
	
	@GetMapping
	public ResponseEntity<List<Reservation>> getAllReservations(){
		try {
			List<Reservation> reservations = reservationService.getAllReservations();
			return new ResponseEntity<>(reservations, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@GetMapping("/status/{status}")
	public ResponseEntity<List<Reservation>> getReservationByStatus(@PathVariable String status){
		try {
			List<Reservation> reservationStatus = reservationService.getReservationsByStatus(status);
			return new ResponseEntity<>(reservationStatus, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Reservation> getReservationsById(@PathVariable Long id){
		try {
			Optional<Reservation> reservationsById = reservationService.getReservationById(id);
			return reservationsById.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
					.orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@GetMapping("/customer/{email}")
	public ResponseEntity<List<Reservation>> getReservationsByCustomerEmail(@PathVariable String email){
		try {
			List<Reservation> getReservationByEmail = reservationService.getReservationsByCustomerEmail(email);
			return new ResponseEntity<>(getReservationByEmail, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PostMapping
	public ResponseEntity<?> createReservation(@RequestBody Reservation newReservation){
		try {
			Reservation newlyCreatedReservation = reservationService.createReservation(newReservation);
			return new ResponseEntity<>(newlyCreatedReservation, HttpStatus.CREATED);
		} catch (RuntimeException e) {
			// TODO: handle exception
			return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PostMapping("/{id}/cancel")
	public ResponseEntity<?> cancelReservation(@PathVariable Long id){
		try {
			Reservation cancelReservation = reservationService.cancelReservation(id);
			return new ResponseEntity<>(cancelReservation, HttpStatus.OK);
		} catch (RuntimeException e) {
			// TODO: handle exception
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<HttpStatus> deleteReservation(@PathVariable Long id){
		try {
			reservationService.deleteReservation(id);
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<?> updateReservation(@PathVariable Long id, @RequestBody Reservation reservationDetails){
		try {
			Reservation updatedReservation = reservationService.updateReservation(id, reservationDetails);
			return new ResponseEntity<>(updatedReservation, HttpStatus.OK);
		} catch (RuntimeException e) {
			// TODO: handle exception
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	

}
