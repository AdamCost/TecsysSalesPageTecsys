import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PersonaProvider } from './context/PersonaContext';
import AppHeader from './components/layout/AppHeader';
import MapView from './components/map/MapView';
import TerritoryView from './components/territory/TerritoryView';
import AreaDetailView from './components/detail/AreaDetailView';
import CasePlanningDashboard from './components/detail/CasePlanningDashboard';
import ORRoomConsole from './components/detail/ORRoomConsole';
import ReturnsConsole from './components/detail/ReturnsConsole';
import NursingSupplyManager from './components/detail/NursingSupplyManager';
import CSCOperationsHub from './components/detail/CSCOperationsHub';
import OROperationsHub from './components/detail/OROperationsHub';
import CathLabOperationsHub from './components/detail/CathLabOperationsHub';
import HospitalPharmacyHub from './components/detail/HospitalPharmacyHub';
import DeliveryOperationsHub from './components/detail/DeliveryOperationsHub';
import DemandPlanningHub from './components/detail/DemandPlanningHub';
import AnalyticsHub from './components/detail/AnalyticsHub';
import IntegrationHub from './components/detail/IntegrationHub';
import ProfessionalServicesHub from './components/detail/ProfessionalServicesHub';
import StagingShippingHub from './components/detail/StagingShippingHub';
import HomecareHub from './components/detail/HomecareHub';
import AncillaryServicesHub from './components/detail/AncillaryServicesHub';
import AssessmentTool from './components/assessment/AssessmentTool';
import AssessmentToolV2 from './components/assessment/AssessmentToolV2';
import AssessmentReport from './components/assessment/AssessmentReport';
import ChampionLanding from './components/champion/ChampionLanding';
import JourneyTimeline from './components/champion/JourneyTimeline';
import StakeholderMapper from './components/champion/StakeholderMapper';
import PersonaPitchView from './components/champion/PersonaPitchView';
import ResourceLibrary from './components/champion/ResourceLibrary';
import NotFound from './components/shared/NotFound';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};

const pageTransition = {
  duration: 0.2,
  ease: 'easeInOut'
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<MapView />} />
          <Route path="/:territoryId" element={<TerritoryView />} />
          <Route path="/in-hospital/operating-rooms/case-planning" element={<CasePlanningDashboard />} />
          <Route path="/in-hospital/operating-rooms/or-console" element={<ORRoomConsole />} />
          <Route path="/in-hospital/operating-rooms/returns" element={<ReturnsConsole />} />
          <Route path="/in-hospital/nursing-units/supply-tech" element={<NursingSupplyManager />} />
          <Route path="/csc/operations-hub" element={<CSCOperationsHub />} />
          <Route path="/in-hospital/operating-rooms/operations-hub" element={<OROperationsHub />} />
          <Route path="/in-hospital/cath-lab-ir/operations-hub" element={<CathLabOperationsHub />} />
          <Route path="/in-hospital/hospital-pharmacy/operations-hub" element={<HospitalPharmacyHub />} />
          <Route path="/csc/staging-shipping/operations-hub" element={<StagingShippingHub />} />
          <Route path="/csc/homecare/operations-hub" element={<HomecareHub />} />
          <Route path="/csc/ancillary-services/operations-hub" element={<AncillaryServicesHub />} />
          <Route path="/delivery/operations-hub" element={<DeliveryOperationsHub />} />
          <Route path="/demand-planning" element={<DemandPlanningHub />} />
          <Route path="/analytics" element={<AnalyticsHub />} />
          <Route path="/integration" element={<IntegrationHub />} />
          <Route path="/professional-services" element={<ProfessionalServicesHub />} />
          <Route path="/assessment" element={<AssessmentTool />} />
          <Route path="/assessment/v2" element={<AssessmentToolV2 />} />
          <Route path="/assessment/report" element={<AssessmentReport />} />
          <Route path="/champion" element={<ChampionLanding />} />
          <Route path="/champion/journey" element={<JourneyTimeline />} />
          <Route path="/champion/stakeholders" element={<StakeholderMapper />} />
          <Route path="/champion/pitch/:personaId" element={<PersonaPitchView />} />
          <Route path="/champion/resources" element={<ResourceLibrary />} />
          <Route path="/:territoryId/:subAreaId" element={<AreaDetailView />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PersonaProvider>
        <div className="min-h-screen bg-slate-50">
          <AppHeader />
          <main className="pb-20">
            <AnimatedRoutes />
          </main>
        </div>
      </PersonaProvider>
    </BrowserRouter>
  );
}
