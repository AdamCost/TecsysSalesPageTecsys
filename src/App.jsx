import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PersonaProvider } from './context/PersonaContext';
import AppHeader from './components/layout/AppHeader';
import MapView from './components/map/MapView';
import TerritoryView from './components/territory/TerritoryView';
import AreaDetailView from './components/detail/AreaDetailView';

export default function App() {
  return (
    <BrowserRouter>
      <PersonaProvider>
        <div className="min-h-screen bg-slate-50">
          <AppHeader />
          <main>
            <Routes>
              <Route path="/" element={<MapView />} />
              <Route path="/:territoryId" element={<TerritoryView />} />
              <Route path="/:territoryId/:subAreaId" element={<AreaDetailView />} />
            </Routes>
          </main>
        </div>
      </PersonaProvider>
    </BrowserRouter>
  );
}
