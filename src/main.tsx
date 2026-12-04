import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import AdminPage from './Admin.tsx';
import { guestNameFromPath } from './invite';
import './index.css';

const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();

createRoot(document.getElementById('root')!).render(
  path === '/admin' ? <AdminPage /> : <App guestName={guestNameFromPath(window.location.pathname)} />,
);
