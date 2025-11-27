import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { issuesAPI } from '../api/issues';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/table';
import { Loader2, AlertCircle, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function Issues() {
  const { projectId } = useParams();
  const queryClient = useQueryClient();

  const { data: issues, isLoading } = useQuery({
    queryKey: ['issues', projectId],
    queryFn: () => issuesAPI.getAll(projectId),
    enabled: !!projectId
  });

  const scanMutation = useMutation({
    mutationFn: () => issuesAPI.scan(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries(['issues']);
      toast.success('Scan completed!');
    }
  });

  const resolveMutation = useMutation({
    mutationFn: (issueId) => issuesAPI.resolve(projectId, issueId),
    onSuccess: () => {
      queryClient.invalidateQueries(['issues']);
      toast.success('Issue marked as resolved');
    }
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'warning': return 'warning';
      case 'info': return 'secondary';
      default: return 'secondary';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'warning': return '🟡';
      case 'info': return '🔵';
      default: return '⚪';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Issues</h1>
          <p className="text-gray-600 mt-1">Detected SEO and technical issues</p>
        </div>
        <Button
          onClick={() => scanMutation.mutate()}
          disabled={scanMutation.isLoading}
        >
          {scanMutation.isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" />
              Scan for Issues
            </>
          )}
        </Button>
      </div>

      {/* Issues List */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Affected</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!issues || issues.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12">
                    <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No issues found. Great job!</p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => scanMutation.mutate()}
                    >
                      Scan for Issues
                    </Button>
                  </TableCell>
                </TableRow>
              ) : (
                issues.map((issue) => (
                  <TableRow key={issue.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{getSeverityIcon(issue.severity)}</span>
                        <Badge variant={getSeverityColor(issue.severity)}>
                          {issue.severity}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">{issue.title}</div>
                        <div className="text-sm text-gray-500 mt-1">
                          {issue.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="px-2 py-1 bg-gray-100 rounded text-xs">
                        {issue.issue_type.replace('_', ' ')}
                      </code>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium">{issue.affected_count}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={issue.status === 'open' ? 'destructive' : 'success'}>
                        {issue.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {issue.status === 'open' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => resolveMutation.mutate(issue.id)}
                          disabled={resolveMutation.isLoading}
                        >
                          Resolve
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {issues && issues.length > 0 && (
          <div className="border-t px-6 py-4 text-sm text-gray-600">
            {issues.filter(i => i.status === 'open').length} open issues
          </div>
        )}
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <div className="p-6">
          <h3 className="font-medium text-blue-900 mb-2">About Issue Detection</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <strong>Broken Links:</strong> Internal links returning 404 errors</li>
            <li>• <strong>Orphan Pages:</strong> Pages with no inbound links</li>
            <li>• <strong>Deep Pages:</strong> Pages more than 3 clicks from homepage</li>
            <li>• <strong>Dead-End Pages:</strong> Pages with no outbound links</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
