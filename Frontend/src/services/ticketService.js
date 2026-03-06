import api from "./api";

const ticketService = {
  purchaseTickets: async (attendeeId, ticketRequest) => {
    const response = await api.post(
      `/tickets/purchase/${attendeeId}`,
      ticketRequest,
    );
    return response.data;
  },
  getTicketsByAttendee: async (attendeeId) => {
    const response = await api.get(`/tickets/attendee/${attendeeId}`);
    return response.data;
  },
};

export default ticketService;
