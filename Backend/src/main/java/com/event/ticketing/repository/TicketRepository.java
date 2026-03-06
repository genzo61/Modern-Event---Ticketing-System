package com.event.ticketing.repository;

import com.event.ticketing.model.Ticket;
import com.event.ticketing.model.base.enums.TicketStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, UUID> {

    Optional<Ticket> findByQrCode(String qrCode);

    List<Ticket> findByAttendeeId(UUID attendeeId);

    long countByEventIdAndStatus(UUID eventId, TicketStatus status);

    List<Ticket> findByEventId(UUID eventId);
}
