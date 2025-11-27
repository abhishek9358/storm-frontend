import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './store';
import { Toaster } from 'sonner';
import AppLayout from './layouts/AppLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import Pages from './pages/Pages';
import Opportunities from './pages/Opportunities';
import Issues from './pages/Issues';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1
    }
  }
});

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/projects/new" element={<NewProject />} />
              <Route path="/projects/:projectId/pages" element={<Pages />} />
              <Route path="/projects/:projectId/opportunities" element={<Opportunities />} />
              <Route path="/projects/:projectId/issues" element={<Issues />} />
              <Route path="/projects/:projectId/links" element={<div className="text-center py-12"><h2 className="text-2xl font-bold text-gray-900">Links Page</h2><p className="text-gray-600 mt-2">Coming soon...</p></div>} />
              <Route path="/projects/:projectId/anchors" element={<div className="text-center py-12"><h2 className="text-2xl font-bold text-gray-900">Anchors Page</h2><p className="text-gray-600 mt-2">Coming soon...</p></div>} />
              <Route path="/projects/:projectId/settings" element={<div className="text-center py-12"><h2 className="text-2xl font-bold text-gray-900">Settings Page</h2><p className="text-gray-600 mt-2">Coming soon...</p></div>} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" richColors />
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
