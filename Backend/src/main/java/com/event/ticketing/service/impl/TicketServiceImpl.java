package com.event.ticketing.service.impl;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.event.ticketing.dto.request.TicketRequest;
import com.event.ticketing.dto.response.TicketResponseDto;
import com.event.ticketing.mapper.TicketMapper;
import com.event.ticketing.model.Event;
import com.event.ticketing.model.Ticket;
import com.event.ticketing.model.User;
import com.event.ticketing.model.base.enums.TicketStatus;
import com.event.ticketing.repository.EventRepository;
import com.event.ticketing.repository.TicketRepository;
import com.event.ticketing.repository.UserRepository;
import com.event.ticketing.service.TicketService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final TicketMapper ticketMapper;

    @Override
    public List<TicketResponseDto> purchaseTickets(TicketRequest ticketRequest, UUID attendeeId) {
        Event event = eventRepository.findById(ticketRequest.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + ticketRequest.getEventId()));

        User attendee = userRepository.findById(attendeeId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + attendeeId));

        if (event.getQuota() < ticketRequest.getQuantity()) {
            throw new RuntimeException("Not enough quota available for this event");
        }

        List<Ticket> tickets = new ArrayList<>();
        for (int i = 0; i < ticketRequest.getQuantity(); i++) {
            Ticket ticket = Ticket.builder()
                    .event(event)
                    .attendee(attendee)
                    .purchaseDate(LocalDateTime.now())
                    .qrCode(UUID.randomUUID().toString()) // Basic random QR for now
                    .status(TicketStatus.VALID)
                    .build();
            tickets.add(ticket);
        }

        // Updating quota
        event.setQuota(event.getQuota() - ticketRequest.getQuantity());
        eventRepository.save(event);

        List<Ticket> savedTickets = ticketRepository.saveAll(tickets);

        return savedTickets.stream()
                .map(ticketMapper::toTicketResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    public TicketResponseDto getTicketById(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + id));
        return ticketMapper.toTicketResponseDto(ticket);
    }

    @Override
    public List<TicketResponseDto> getTicketsByAttendee(UUID attendeeId) {
        return ticketRepository.findByAttendeeId(attendeeId).stream()
                .map(ticketMapper::toTicketResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<TicketResponseDto> getTicketsByEvent(UUID eventId) {
        return ticketRepository.findByEventId(eventId).stream()
                .map(ticketMapper::toTicketResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    public void cancelTicket(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + id));

        ticket.setStatus(TicketStatus.CANCELLED);

        // Return quota to event
        Event event = ticket.getEvent();
        event.setQuota(event.getQuota() + 1);
        eventRepository.save(event);

        ticketRepository.save(ticket);
    }
}
