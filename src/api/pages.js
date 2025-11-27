import api from './axios';

export const pagesAPI = {
  getAll: (projectId, params) => api.get(`/projects/${projectId}/pages`, { params }),
  getById: (projectId, pageId) => api.get(`/projects/${projectId}/pages/${pageId}`)
};
