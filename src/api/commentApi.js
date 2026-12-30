import api from "./axiosClient";

export const getCommentsByTicket = (ticketId) =>
    api.get(`/tickets/${ticketId}/comments`);

export const addComment = (ticketId, data) =>
    api.post(`/tickets/${ticketId}/comments`, data);

export const deleteComment = (commentId) =>
    api.delete(`/comments/${commentId}`);