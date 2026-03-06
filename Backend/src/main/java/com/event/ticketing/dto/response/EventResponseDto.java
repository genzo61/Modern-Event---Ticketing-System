package com.event.ticketing.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.event.ticketing.model.base.enums.EventStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;


@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class EventResponseDto {
    private UUID id;
    private String title;
    private String description;
    private LocalDateTime eventDate;
    private String location;
    private Integer quota;
    private BigDecimal price;
    private EventStatus status;
    private UserResponseDto organizer;
    private CategoryResponseDto category;
}
