import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AdoptPage from './pages/AdoptPage';
import PetDetailsPage from './pages/PetDetailsPage';
import ListPetPage from './pages/ListPetPage';
import AdoptionFormPage from './pages/AdoptionFormPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminDashboard from './pages/AdminDashboard';
import SafetyPage from './pages/SafetyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import PetCareFAQPage from './pages/PetCareFAQPage';
import PetCareGuidePage from './pages/PetCareGuidePage';
import VolunteerPage from './pages/VolunteerPage';
import DonatePage from './pages/DonatePage';
import UserDashboard from './pages/UserDashboard';
import Overview from './components/admin/Overview';
import PetListingsTable from './components/admin/PetListingsTable';
import AdoptionRequestsTable from './components/admin/AdoptionRequestsTable';

const AppLayout = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isUserDashboard = location.pathname.startsWith('/user-dashboard');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col brand-bg text-[#F0F6FC]">
      {!isAdminRoute && !isUserDashboard && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/adopt" element={<AdoptPage />} />
          <Route path="/adopt/:petId" element={<PetDetailsPage />} />
          <Route path="/adopt/:petId/apply" element={<AdoptionFormPage />} />
          <Route path="/pet/:petId/:petName" element={<PetDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/list-pet" element={<ListPetPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="pets" element={<PetListingsTable />} />
            <Route path="requests" element={<AdoptionRequestsTable />} />
          </Route>

          {/* User Dashboard */}
          <Route path="/user-dashboard" element={<UserDashboard />} />

          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/pet-care-faq" element={<PetCareFAQPage />} />
          <Route path="/pet-care-guide" element={<PetCareGuidePage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isAdminRoute && !isUserDashboard && <Footer />}
    </div>
  );
};


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;