import api from "./axiosClient";

export const getAllTeams = () => api.get("/teams");
export const getTeamById = (id) => api.get(`/teams/${id}`);
export const createTeam = (data) => api.post("/teams", data);
export const updateTeam = (id, data) => api.put(`/teams/${id}`, data);
export const deleteTeam = (id) => api.delete(`/teams/${id}`);