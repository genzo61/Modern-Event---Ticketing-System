package com.event.ticketing.service.impl;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.event.ticketing.dto.request.EventRequest;
import com.event.ticketing.dto.response.EventResponseDto;
import com.event.ticketing.mapper.EventMapper;
import com.event.ticketing.model.Category;
import com.event.ticketing.model.Event;
import com.event.ticketing.model.User;
import com.event.ticketing.repository.CategoryRepository;
import com.event.ticketing.repository.EventRepository;
import com.event.ticketing.repository.UserRepository;
import com.event.ticketing.service.EventService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final EventMapper eventMapper;

    @Override
    public EventResponseDto createEvent(EventRequest eventRequest, UUID organizerId) {
        User organizer = userRepository.findById(organizerId)
                .orElseThrow(() -> new RuntimeException("Organizer not found with id: " + organizerId));

        Category category = categoryRepository.findById(eventRequest.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + eventRequest.getCategoryId()));

        Event event = Event.builder()
                .title(eventRequest.getTitle())
                .description(eventRequest.getDescription())
                .eventDate(eventRequest.getEventDate())
                .location(eventRequest.getLocation())
                .quota(eventRequest.getQuota())
                .price(eventRequest.getPrice())
                .organizer(organizer)
                .category(category)
                .build();

        Event savedEvent = eventRepository.save(event);
        return eventMapper.toEventResponseDto(savedEvent);
    }

    @Override
    public EventResponseDto getEventById(UUID id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));
        return eventMapper.toEventResponseDto(event);
    }

    @Override
    public List<EventResponseDto> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(eventMapper::toEventResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    public EventResponseDto updateEvent(UUID id, EventRequest eventRequest) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));

        Category category = categoryRepository.findById(eventRequest.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + eventRequest.getCategoryId()));

        event.setTitle(eventRequest.getTitle());
        event.setDescription(eventRequest.getDescription());
        event.setEventDate(eventRequest.getEventDate());
        event.setLocation(eventRequest.getLocation());
        event.setQuota(eventRequest.getQuota());
        event.setPrice(eventRequest.getPrice());
        event.setCategory(category);

        Event updatedEvent = eventRepository.save(event);
        return eventMapper.toEventResponseDto(updatedEvent);
    }

    @Override
    public void deleteEvent(UUID id) {
        if (!eventRepository.existsById(id)) {
            throw new RuntimeException("Event not found with id: " + id);
        }
        eventRepository.deleteById(id);
    }
}
