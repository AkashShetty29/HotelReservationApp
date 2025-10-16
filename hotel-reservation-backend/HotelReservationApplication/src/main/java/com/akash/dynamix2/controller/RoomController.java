package com.akash.dynamix2.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.akash.dynamix2.model.Room;
import com.akash.dynamix2.service.RoomService;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "http ://localhost:3000")
public class RoomController {
	
	@Autowired
	private RoomService roomService;
	
	@GetMapping
	public ResponseEntity<List<Room>> getAllRooms(){
		try {
			List<Room> rooms = roomService.getAllRooms();
			return new ResponseEntity<>(rooms, HttpStatus.OK);
		} catch(Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@GetMapping("/available")
	public ResponseEntity<List<Room>> getAvailableRooms(){
		try {
			List<Room> availableRooms = roomService.getAvailableRooms();
			return new ResponseEntity<>(availableRooms, HttpStatus.OK);
		} catch(Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Room> getRoomById(@PathVariable Long id){
		try {
			Optional<Room> roomById = roomService.getRoomById(id);
			return roomById.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
					.orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PostMapping("/createRoom")
	public ResponseEntity<?> createRoom(@RequestBody Room newRoom){
		try {
			Room newlysavedRoom = roomService.saveRoom(newRoom);
			return new ResponseEntity<>(newlysavedRoom, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PutMapping("/update/{id}")
	public ResponseEntity<?> updateRoom(@PathVariable Long id, @RequestBody Room roomDetails){
		try {
			Room updatedDetails = roomService.updateRoom(id, roomDetails);
			return new ResponseEntity<>(updatedDetails, HttpStatus.OK);
		} catch (RuntimeException e) {
			// TODO: handle exception
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<HttpStatus> deleteRoomById(@PathVariable Long id){
		try {
			roomService.deleteRoom(id);
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	@PatchMapping("/{id}/availability")
	public ResponseEntity<?> updateRoomAvailability(@PathVariable Long id, @RequestBody Boolean availability){
		try {
			Room updateAvailability = roomService.updateRoomAvailability(id, availability);
			return new ResponseEntity<>(updateAvailability, HttpStatus.OK);
		} catch (RuntimeException e) {
			// TODO: handle exception
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	
	
	

}
