import api from './axios';

export const crawlAPI = {
  start: (projectId) => api.post(`/projects/${projectId}/crawl/start`),
  getStatus: (projectId) => api.get(`/projects/${projectId}/crawl/status`),
  getHistory: (projectId) => api.get(`/projects/${projectId}/crawl/history`)
};
