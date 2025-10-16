package com.akash.dynamix2.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.akash.dynamix2.model.Room;
import com.akash.dynamix2.repository.RoomRepository;

@Service
public class RoomServiceImpl implements RoomService{
	
	@Autowired
	private RoomRepository roomRepository;

	@Override
	public List<Room> getAllRooms() {
		// TODO Auto-generated method stub
		return roomRepository.findAll();
	}

	@Override
	public List<Room> getAvailableRooms() {
		// TODO Auto-generated method stub
		return roomRepository.findByAvailableTrue();
	}

	@Override
	public Optional<Room> getRoomById(Long id) {
		// TODO Auto-generated method stub
		return roomRepository.findById(id);
	}

	@Override
	public Room saveRoom(Room room) {
		// TODO Auto-generated method stub
		if(roomRepository.existsByRoomNumber(room.getRoomNumber())) {
			throw new RuntimeException("Room number already exists: " + room.getRoomNumber());
		}
		return roomRepository.save(room);
	}

	@Override
	public void deleteRoom(Long id) {
		// TODO Auto-generated method stub
		roomRepository.deleteById(id);
	}

	@Override
	public Room updateRoom(Long id, Room roomDetails) {
		// TODO Auto-generated method stub
		Optional<Room> roomOpt = roomRepository.findById(id);
		
		if(roomOpt.isPresent()) {
			Room room = roomOpt.get();
			
			room.setRoomNumber(roomDetails.getRoomNumber());
			room.setType(roomDetails.getType());
			room.setPrice(roomDetails.getPrice());
			room.setAvailable(roomDetails.getAvailable());
			
			return roomRepository.save(room);
		}
		throw new RuntimeException("Room not found with id: "+id);
	}

	@Override
	public Room updateRoomAvailability(Long id, Boolean available) {
		// TODO Auto-generated method stub
		Optional<Room> roomOpt = roomRepository.findById(id);
		
		if(roomOpt.isPresent()) {
			Room room = roomOpt.get();
			room.setAvailable(available);
			return roomRepository.save(room);
		}
		
		 throw new RuntimeException(" Room not found with id " +id);
	}

}
