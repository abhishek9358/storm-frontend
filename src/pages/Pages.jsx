import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { pagesAPI } from '../api/pages';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/table';
import { Loader2, Search } from 'lucide-react';
import { formatNumber } from '../lib/utils';

export default function Pages() {
  const { projectId } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  const { data: pages, isLoading } = useQuery({
    queryKey: ['pages', projectId],
    queryFn: () => pagesAPI.getAll(projectId),
    enabled: !!projectId
  });

  const filteredPages = React.useMemo(() => {
    if (!pages || !searchQuery) return pages || [];
    const query = searchQuery.toLowerCase();
    return pages.filter(page => 
      page.title?.toLowerCase().includes(query) ||
      page.url?.toLowerCase().includes(query)
    );
  }, [pages, searchQuery]);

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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pages</h1>
        <p className="text-gray-600 mt-1">View all crawled pages from your website</p>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search pages by title or URL..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title / URL</TableHead>
                <TableHead className="text-right">Word Count</TableHead>
                <TableHead className="text-right">Depth</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Opps In</TableHead>
                <TableHead className="text-right">Opps Out</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPages.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-500">
                    {searchQuery ? 'No pages found matching your search' : 'No pages crawled yet'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredPages.map((page) => (
                  <TableRow key={page.id} className="hover:bg-gray-50 cursor-pointer">
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900 line-clamp-1">
                          {page.title || 'Untitled'}
                        </div>
                        <div className="text-sm text-gray-500 line-clamp-1">{page.url}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatNumber(page.word_count)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={page.click_depth > 3 ? 'destructive' : 'secondary'}>
                        {page.click_depth}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={page.indexable ? 'success' : 'secondary'}>
                        {page.http_status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{page.opportunities_in || 0}</TableCell>
                    <TableCell className="text-right">{page.opportunities_out || 0}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Footer */}
        {filteredPages.length > 0 && (
          <div className="border-t px-6 py-4 text-sm text-gray-600">
            Showing {filteredPages.length} of {pages?.length || 0} pages
          </div>
        )}
      </Card>
    </div>
  );
}
