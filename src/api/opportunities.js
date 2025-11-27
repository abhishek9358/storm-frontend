import api from './axios';

export const opportunitiesAPI = {
  getAll: (projectId, params) => api.get(`/projects/${projectId}/opportunities`, { params }),
  getById: (projectId, oppId) => api.get(`/projects/${projectId}/opportunities/${oppId}`),
  accept: (projectId, opportunityId) => api.post(`/projects/${projectId}/opportunities/${opportunityId}/accept`),
  reject: (projectId, opportunityId, reason) => api.post(`/projects/${projectId}/opportunities/${opportunityId}/reject`, { reason }),
  bulkAccept: (projectId, opportunityIds) => api.post(`/projects/${projectId}/opportunities/bulk-accept`, { opportunityIds }),
  generate: (projectId) => api.post(`/projects/${projectId}/opportunities/generate`)
};
