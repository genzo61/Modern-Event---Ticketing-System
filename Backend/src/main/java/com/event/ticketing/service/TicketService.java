package com.event.ticketing.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.event.ticketing.dto.request.TicketRequest;
import com.event.ticketing.dto.response.TicketResponseDto;
@Service
public interface TicketService {
    List<TicketResponseDto> purchaseTickets(TicketRequest ticketRequest, UUID attendeeId);

    TicketResponseDto getTicketById(UUID id);

    List<TicketResponseDto> getTicketsByAttendee(UUID attendeeId);

    List<TicketResponseDto> getTicketsByEvent(UUID eventId);

    void cancelTicket(UUID id);
}
