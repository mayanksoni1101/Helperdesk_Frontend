import api from "./axiosClient";

export const getAllTickets = (params) => api.get("/tickets", { params });
export const filterTickets = (params) => api.get("/tickets/filter", { params });
export const getTicketById = (id) => api.get(`/tickets/${id}`);
export const createTicket = (data) => api.post("/tickets", data);
export const updateTicket = (id, data) => api.put(`/tickets/${id}`, data);
export const deleteTicket = (id) => api.delete(`/tickets/${id}`);

export const updateTicketStatus = (id, status) =>
    api.patch(`/tickets/${id}/status`, { status });

export const assignTicket = (ticketId, agentId) =>
    api.patch(`/tickets/${ticketId}/assign`, { agentId });