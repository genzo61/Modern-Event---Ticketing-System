package com.event.ticketing.service;

import java.util.List;
import java.util.UUID;

import com.event.ticketing.dto.request.EventRequest;
import com.event.ticketing.dto.response.EventResponseDto;
import org.springframework.stereotype.Service;

@Service
public interface EventService {
    EventResponseDto createEvent(EventRequest eventRequest, UUID organizerId);

    EventResponseDto getEventById(UUID id);

    List<EventResponseDto> getAllEvents();

    EventResponseDto updateEvent(UUID id, EventRequest eventRequest);

    void deleteEvent(UUID id);
}
