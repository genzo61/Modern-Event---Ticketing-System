package com.event.ticketing.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;
import org.mapstruct.NullValuePropertyMappingStrategy;

import com.event.ticketing.model.Ticket;
import com.event.ticketing.dto.response.TicketResponseDto;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface TicketMapper {
    TicketResponseDto toTicketResponseDto(Ticket ticket);
}
