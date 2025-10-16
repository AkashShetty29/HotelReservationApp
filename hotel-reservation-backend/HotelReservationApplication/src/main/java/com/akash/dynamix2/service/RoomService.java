package com.akash.dynamix2.service;

import java.util.List;
import java.util.Optional;

import com.akash.dynamix2.model.Room;

public interface RoomService {
	
	List<Room> getAllRooms();
	List<Room> getAvailableRooms();
	Optional<Room> getRoomById(Long id);
	Room saveRoom(Room room);
	void deleteRoom(Long id);
	Room updateRoom(Long id, Room roomDetails);
	Room updateRoomAvailability(Long id, Boolean available);

}
