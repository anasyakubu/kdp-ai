import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './lib/store';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Pricing } from './pages/Pricing';
import { Workspace } from './pages/Workspace';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <main className="min-h-[calc(100vh-58px)]">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/app" element={<Workspace />} />
          </Routes>
        </main>
        <footer className="border-t-2 border-ink py-6 text-center font-mono text-xs text-ink2">
          KDP Atelier · AI tools for self-publishers · Not affiliated with Amazon
        </footer>
      </BrowserRouter>
    </AppProvider>
  );
}
