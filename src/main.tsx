// import React from 'react';
import ReactDOM from 'react-dom/client';
// import App from './components/App/App';
import App2Pagination from './components/App2Pagination/App2Pagination';
// import App3InfiniteQuery from './components/App3InfiteQuery/App3InfiteQuery';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <QueryClientProvider client={queryClient}>
    {/* <App /> */}
    <App2Pagination />
    {/* <App3InfiniteQuery /> */}
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);
