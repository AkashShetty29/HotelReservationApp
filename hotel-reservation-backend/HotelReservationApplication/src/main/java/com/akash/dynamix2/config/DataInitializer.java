package com.akash.dynamix2.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.akash.dynamix2.model.Room;
import com.akash.dynamix2.repository.RoomRepository;

@Component
public class DataInitializer implements CommandLineRunner{

	@Autowired
	private RoomRepository roomRespository;
	
	@Override
	public void run(String... args) throws Exception {
		// TODO Auto-generated method stub
		//Adding some sample rooms to my code if none exist
		if(roomRespository.count() == 0) {
			roomRespository.save(new Room("101", "STANDARD", 100.0, true));
			roomRespository.save(new Room("102", "STANDARD", 100.0, true));
			roomRespository.save(new Room("103", "STANDARD", 100.0, true));
			roomRespository.save(new Room("201", "DELUXE", 150.0, true));
			roomRespository.save(new Room("202", "DELUXE", 150.0, true));
			roomRespository.save(new Room("301", "SUITE", 250.0, false));
			roomRespository.save(new Room("302", "SUITE", 250.0, true));
			
			System.out.println("Sample rooms added to database");
		}
		
	}

}
