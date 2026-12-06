import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import Home from './pages/Home';
import Servicos from './pages/Servicos';
import Demonstracoes from './pages/Demonstracoes';
import Plataforma from './pages/Plataforma';
import ComoFunciona from './pages/ComoFunciona';
import Diferenciais from './pages/Diferenciais';
import Contato from './pages/Contato';
// ab:imports

export default function App() {
  return (
    <div className="flex min-h-screen flex-col" data-ab-id="app">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/demonstracoes" element={<Demonstracoes />} />
          <Route path="/plataforma" element={<Plataforma />} />
          <Route path="/como-funciona" element={<ComoFunciona />} />
          <Route path="/diferenciais" element={<Diferenciais />} />
          <Route path="/contato" element={<Contato />} />
          {/* ab:routes */}
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
