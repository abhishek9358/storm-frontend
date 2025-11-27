import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { opportunitiesAPI } from '../api/opportunities';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/table';
import { Loader2, Check, X, Zap } from 'lucide-react';
import { toast } from 'sonner';

export default function Opportunities() {
  const { projectId } = useParams();
  const [statusFilter, setStatusFilter] = useState('pending');
  const queryClient = useQueryClient();

  const { data: opportunities, isLoading } = useQuery({
    queryKey: ['opportunities', projectId, statusFilter],
    queryFn: () => opportunitiesAPI.getAll(projectId, { status: statusFilter }),
    enabled: !!projectId
  });

  const acceptMutation = useMutation({
    mutationFn: ({ oppId }) => opportunitiesAPI.accept(projectId, oppId),
    onSuccess: () => {
      queryClient.invalidateQueries(['opportunities']);
      queryClient.invalidateQueries(['projects']);
      toast.success('Opportunity accepted!');
    }
  });

  const rejectMutation = useMutation({
    mutationFn: ({ oppId }) => opportunitiesAPI.reject(projectId, oppId),
    onSuccess: () => {
      queryClient.invalidateQueries(['opportunities']);
      toast.success('Opportunity rejected');
    }
  });

  const generateMutation = useMutation({
    mutationFn: () => opportunitiesAPI.generate(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries(['opportunities']);
      toast.success('Generating new opportunities... This may take a few minutes.');
    }
  });

  const getConfidenceBadgeVariant = (score) => {
    if (score >= 0.8) return 'success';
    if (score >= 0.6) return 'warning';
    return 'secondary';
  };

  const getAlgorithmIcon = (type) => {
    switch (type) {
      case 'semantic': return '🎯';
      case 'content_matching': return '🔑';
      case 'gsc_terms': return '📊';
      default: return '✨';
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
          <h1 className="text-3xl font-bold text-gray-900">Link Opportunities</h1>
          <p className="text-gray-600 mt-1">AI-generated internal linking suggestions</p>
        </div>
        <Button
          onClick={() => generateMutation.mutate()}
          disabled={generateMutation.isLoading}
        >
          {generateMutation.isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Zap className="mr-2 h-4 w-4" />
              Generate New
            </>
          )}
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex space-x-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source Page</TableHead>
                <TableHead>Target Page</TableHead>
                <TableHead>Anchor Text</TableHead>
                <TableHead>Algorithm</TableHead>
                <TableHead>Confidence</TableHead>
                {statusFilter === 'pending' && <TableHead className="text-right">Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {!opportunities || opportunities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-500">
                    {statusFilter === 'pending' 
                      ? 'No pending opportunities. Click "Generate New" to create some!' 
                      : `No ${statusFilter} opportunities yet`}
                  </TableCell>
                </TableRow>
              ) : (
                opportunities.map((opp) => (
                  <TableRow key={opp.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="font-medium text-gray-900 truncate">
                          {opp.source_page_title || 'Untitled'}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {opp.source_page_url}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="font-medium text-gray-900 truncate">
                          {opp.target_page_title || 'Untitled'}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {opp.target_page_url}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="px-2 py-1 bg-gray-100 rounded text-sm">
                        {opp.anchor_text}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span>{getAlgorithmIcon(opp.algorithm_type)}</span>
                        <span className="text-sm capitalize">
                          {opp.algorithm_type.replace('_', ' ')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getConfidenceBadgeVariant(opp.confidence_score)}>
                        {Math.round(opp.confidence_score * 100)}%
                      </Badge>
                    </TableCell>
                    {statusFilter === 'pending' && (
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            onClick={() => acceptMutation.mutate({ oppId: opp.id })}
                            disabled={acceptMutation.isLoading}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => rejectMutation.mutate({ oppId: opp.id })}
                            disabled={rejectMutation.isLoading}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {opportunities && opportunities.length > 0 && (
          <div className="border-t px-6 py-4 text-sm text-gray-600">
            Showing {opportunities.length} opportunities
          </div>
        )}
      </Card>
    </div>
  );
}
