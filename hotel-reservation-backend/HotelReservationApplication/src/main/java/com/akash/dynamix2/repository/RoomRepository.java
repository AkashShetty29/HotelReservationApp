package com.akash.dynamix2.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.akash.dynamix2.model.Room;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long>{

	List<Room> findByAvailableTrue();
	List<Room> findByType(String type);
	Optional<Room> findByRoomNumber(String roomNumber);
	boolean existsByRoomNumber(String roomNumber);
	
}
