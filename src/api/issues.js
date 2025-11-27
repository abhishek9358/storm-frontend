import api from './axios';

export const issuesAPI = {
  getAll: (projectId) => api.get(`/projects/${projectId}/issues`),
  scan: (projectId) => api.post(`/projects/${projectId}/issues/scan`),
  resolve: (projectId, issueId) => api.patch(`/projects/${projectId}/issues/${issueId}`, { status: 'resolved' })
};
