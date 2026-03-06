package com.event.ticketing.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;
import com.event.ticketing.model.base.enums.TicketStatus;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TicketResponseDto {
    private UUID id;
    private LocalDateTime purchaseDate;
    private String qrCode;
    private TicketStatus status;
    private EventResponseDto event;
    private UserResponseDto attendee;
}
