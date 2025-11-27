import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { projectsAPI } from '../api/projects';
import { setCurrentProject } from '../store/slices/uiSlice';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { FileText, Zap, Link2, AlertCircle, Plus, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function Dashboard() {
  const { currentProject } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: projectsAPI.getAll
  });

  const { data: projectDetails } = useQuery({
    queryKey: ['projects', currentProject],
    queryFn: () => projectsAPI.getById(currentProject),
    enabled: !!currentProject
  });

  React.useEffect(() => {
    if (projects && projects.length > 0 && !currentProject) {
      dispatch(setCurrentProject(projects[0].id));
    }
  }, [projects, currentProject, dispatch]);

  const handleProjectChange = (projectId) => {
    dispatch(setCurrentProject(projectId));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to LinkStorm!</h2>
          <p className="text-gray-600 mb-6">Get started by creating your first project</p>
        </div>
        <Button onClick={() => navigate('/projects/new')} size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Create Project
        </Button>
      </div>
    );
  }

  const stats = projectDetails?.stats || {};

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor your SEO performance</p>
        </div>
        <div className="flex space-x-4">
          <Select value={currentProject || ''} onValueChange={handleProjectChange}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select project" />
            </SelectTrigger>
            <SelectContent>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => navigate('/projects/new')}>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={FileText}
          title="Total Pages"
          value={stats.total_pages || 0}
          color="blue"
          onClick={() => navigate(`/projects/${currentProject}/pages`)}
        />
        <StatsCard
          icon={Zap}
          title="Opportunities"
          value={stats.total_opportunities || 0}
          color="green"
          onClick={() => navigate(`/projects/${currentProject}/opportunities`)}
        />
        <StatsCard
          icon={Link2}
          title="Implemented Links"
          value={stats.opportunities_implemented || 0}
          color="indigo"
          onClick={() => navigate(`/projects/${currentProject}/links`)}
        />
        <StatsCard
          icon={AlertCircle}
          title="Issues"
          value={stats.total_issues || 0}
          color="red"
          onClick={() => navigate(`/projects/${currentProject}/issues`)}
        />
      </div>

      {/* Project Info */}
      {projectDetails && (
        <Card>
          <CardHeader>
            <CardTitle>Project Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Domain</p>
                <p className="font-medium">{projectDetails.domain}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Platform</p>
                <p className="font-medium capitalize">{projectDetails.platform}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  projectDetails.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {projectDetails.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Crawl</p>
                <p className="font-medium">
                  {stats.last_crawl_at 
                    ? new Date(stats.last_crawl_at).toLocaleDateString()
                    : 'Never'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-auto py-4 flex-col items-start"
              onClick={() => navigate(`/projects/${currentProject}/opportunities`)}
            >
              <Zap className="h-5 w-5 mb-2" />
              <div className="text-left">
                <div className="font-medium">Review Opportunities</div>
                <div className="text-sm text-gray-600">Accept AI suggestions</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex-col items-start"
              onClick={() => navigate(`/projects/${currentProject}/issues`)}
            >
              <AlertCircle className="h-5 w-5 mb-2" />
              <div className="text-left">
                <div className="font-medium">Fix Issues</div>
                <div className="text-sm text-gray-600">Resolve SEO problems</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex-col items-start"
              onClick={() => navigate(`/projects/${currentProject}/settings`)}
            >
              <svg className="h-5 w-5 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div className="text-left">
                <div className="font-medium">Project Settings</div>
                <div className="text-sm text-gray-600">Configure project</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({ icon: Icon, title, value, color, onClick }) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    indigo: 'bg-indigo-500',
    red: 'bg-red-500'
  };

  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value.toLocaleString()}</p>
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
