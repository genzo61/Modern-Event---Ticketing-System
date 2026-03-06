package com.event.ticketing.controller;

import com.event.ticketing.dto.request.TicketRequest;
import com.event.ticketing.dto.response.TicketResponseDto;
import com.event.ticketing.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {
    
    private final TicketService ticketService;

    @PostMapping("/purchase/{attendeeId}")
    public ResponseEntity<List<TicketResponseDto>> purchaseTickets(@PathVariable UUID attendeeId, @RequestBody TicketRequest ticketRequest) {
        return new ResponseEntity<>(ticketService.purchaseTickets(ticketRequest, attendeeId), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TicketResponseDto> getTicketById(@PathVariable UUID id) {
        return ResponseEntity.ok(ticketService.getTicketById(id));
    }

    @GetMapping("/attendee/{attendeeId}")
    public ResponseEntity<List<TicketResponseDto>> getTicketsByAttendee(@PathVariable UUID attendeeId) {
        return ResponseEntity.ok(ticketService.getTicketsByAttendee(attendeeId));
    }
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<TicketResponseDto>> getTicketsByEvent(@PathVariable UUID eventId) {
        return ResponseEntity.ok(ticketService.getTicketsByEvent(eventId));
    }
    @PatchMapping("{id}/cancel")
    public ResponseEntity<Void> cancelTicket(@PathVariable UUID id) {
        ticketService.cancelTicket(id);
        return ResponseEntity.noContent().build();
    }
}