package com.event.ticketing.repository;

import com.event.ticketing.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;
import com.event.ticketing.model.base.enums.EventStatus;


@Repository
public interface EventRepository extends JpaRepository<Event, UUID> {
    
    List<Event> findByCategoryId(Long categoryId);
    List<Event> findByStatus(EventStatus status);
    
    List<Event> findByOrganizerId(UUID organizerId);
}