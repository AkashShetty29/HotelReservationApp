package com.akash.dynamix2.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.akash.dynamix2.model.Reservation;
import com.akash.dynamix2.model.Room;
import com.akash.dynamix2.repository.ReservationRepository;
import com.akash.dynamix2.repository.RoomRepository;

@Service
public class ReservationServiceImpl implements ReservationService{

	@Autowired
	ReservationRepository reservationRepository;
	
	@Autowired
	RoomRepository roomRepository;
	
	@Override
	public List<Reservation> getAllReservations() {
		// TODO Auto-generated method stub
		return reservationRepository.findAll();
	}

	@Override
	public List<Reservation> getReservationsByStatus(String status) {
		// TODO Auto-generated method stub
		return reservationRepository.findByStatus(status);
	}

	@Override
	public Optional<Reservation> getReservationById(Long id) {
		// TODO Auto-generated method stub
		return reservationRepository.findById(id);
	}

	@Override
	public Reservation createReservation(Reservation reservation) {
		// TODO Auto-generated method stub
		// Validate room exists and is available
		Room room = reservation.getRoom();
		if(room == null || room.getId() == null) {
			throw new RuntimeException(" Room is required for reservation.");
		}
		
		Optional<Room> roomOpt = roomRepository.findById(room.getId());
		if(!roomOpt.isPresent()) {
			throw new RuntimeException(" Room is not found with id : "+room.getId());
		}
		
		Room selectedRoom = roomOpt.get();
		if(!selectedRoom.getAvailable()) {
			throw new RuntimeException("Room "+ selectedRoom.getRoomNumber() +" is already taken and is beeing in use so not available");
		}
		
		//Marking this room as unavailable since its selected
		selectedRoom.setAvailable(false);
		roomRepository.save(selectedRoom);
		
		reservation.setRoom(selectedRoom);
		reservation.setStatus("CONFIRMED");
		return reservationRepository.save(reservation);
	}

	@Override
	public Reservation cancelReservation(Long id) {
		// TODO Auto-generated method stub
		Optional<Reservation> reservationOpt = reservationRepository.findById(id);
		
		if(reservationOpt.isPresent()) {
			Reservation reservedRoom = reservationOpt.get();
			reservedRoom.setStatus("CANCELLED");
			
			// Marking room as available again
			Room room = reservedRoom.getRoom();
			if(room != null) {
				room.setAvailable(true);
				roomRepository.save(room);
			}
			return reservationRepository.save(reservedRoom);
		}
		throw new RuntimeException("Reservation not found with id : " +id);
	}

	@Override
	public void deleteReservation(Long id) {
		// TODO Auto-generated method stub
		reservationRepository.deleteById(id);
		
	}

	@Override
	public List<Reservation> getReservationsByCustomerEmail(String email) {
		// TODO Auto-generated method stub
		return reservationRepository.findByCustomerEmail(email);
	}

	@Override
	public Reservation updateReservation(Long id, Reservation reservationDetails) {
		// TODO Auto-generated method stub
		Optional<Reservation> reservationOptDetails = reservationRepository.findById(id);
		
		if(reservationOptDetails.isPresent()) {
			Reservation updatingDetails = reservationOptDetails.get();
			
			//Storing old room for availability updated
			Room oldRoom = updatingDetails.getRoom();
			
			//Updating Reservation details
			updatingDetails.setCustomerName(reservationDetails.getCustomerName());
			updatingDetails.setCustomerEmail(reservationDetails.getCustomerEmail());
			updatingDetails.setCustomerPhone(reservationDetails.getCustomerPhone());
			updatingDetails.setCheckInDate(reservationDetails.getCheckInDate());
			updatingDetails.setCheckOutDate(reservationDetails.getCheckOutDate());
			
			// If room is changed, update room availability
			if(!updatingDetails.getRoom().getId().equals(reservationDetails.getRoom().getId())) {
				// Marking old room as available
				oldRoom.setAvailable(true);
				roomRepository.save(oldRoom);
				
				// Mark new room as unavailable
				Room newRoom = roomRepository.findById(reservationDetails.getRoom().getId())
						.orElseThrow(() -> new RuntimeException("New room not found"));
				
				newRoom.setAvailable(false);
				roomRepository.save(newRoom);
				
				updatingDetails.setRoom(newRoom);
			}
			return reservationRepository.save(updatingDetails);
		}
		throw new RuntimeException("Reservation not found with id: "+id);
	}

}
