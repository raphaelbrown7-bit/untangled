import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Learn from './pages/Learn';
import LearnHub from './pages/LearnHub';
import Disclaimer from './pages/Disclaimer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Contact from './pages/Contact';
import Landing from './pages/Landing';
import Tracker from './pages/Tracker';
import OperationsCenter from './pages/admin/OperationsCenter';
import QAMonitor from './pages/admin/QAMonitor';
import CodexDashboard from './pages/admin/CodexDashboard';
import ChoosePlan from './pages/ChoosePlan';
import FreeAwareness from './pages/FreeAwareness';
import Tools from './pages/Tools';
import Assistant from './pages/Assistant';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { AuthProvider } from '@/lib/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <Routes>
            {/* Public routes — no auth required */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/Learn" element={<Learn />} />
            <Route path="/LearnHub" element={<Navigate to="/Learn" replace />} />
            <Route path="/Disclaimer" element={<Disclaimer />} />
            <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="/TermsOfUse" element={<TermsOfUse />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/FreeAwareness" element={<FreeAwareness />} />
            <Route path="/Assistant" element={
              <LayoutWrapper currentPageName="Assistant">
                <Assistant />
              </LayoutWrapper>
            } />
            <Route path="/Tracker" element={
              <LayoutWrapper currentPageName="Tracker">
                <Tracker />
              </LayoutWrapper>
            } />
            <Route path="/Tools" element={
              <LayoutWrapper currentPageName="Tools">
                <Tools />
              </LayoutWrapper>
            } />
            <Route path="/ChoosePlan" element={
              <LayoutWrapper currentPageName="ChoosePlan">
                <ChoosePlan />
              </LayoutWrapper>
            } />

            {/* Protected routes — require authentication */}
            <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
              <Route path={`/${mainPageKey}`} element={
                <LayoutWrapper currentPageName={mainPageKey}>
                  <MainPage />
                </LayoutWrapper>
              } />
              {Object.entries(Pages).map(([path, Page]) => (
                <Route
                  key={path}
                  path={`/${path}`}
                  element={
                    <LayoutWrapper currentPageName={path}>
                      <Page />
                    </LayoutWrapper>
                  }
                />
              ))}
              <Route path="/Tracker" element={
                <LayoutWrapper currentPageName="Tracker">
                  <Tracker />
                </LayoutWrapper>
              } />
              <Route path="/admin/ops" element={
                <LayoutWrapper currentPageName="OperationsCenter">
                  <OperationsCenter />
                </LayoutWrapper>
              } />
              <Route path="/admin/qa" element={
                <LayoutWrapper currentPageName="QAMonitor">
                  <QAMonitor />
                </LayoutWrapper>
              } />
              <Route path="/admin/codex" element={
                <LayoutWrapper currentPageName="CodexDashboard">
                  <CodexDashboard />
                </LayoutWrapper>
              } />
            </Route>

            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
