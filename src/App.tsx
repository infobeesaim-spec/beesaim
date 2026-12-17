/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PortalProvider } from './context/PortalContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CandidateDashboardPage } from './pages/CandidateDashboardPage';
import { CandidateLoginPage } from './pages/CandidateLoginPage';
import { CandidateRegistrationPage } from './pages/CandidateRegistrationPage';
import { EmployerDashboardPage } from './pages/EmployerDashboardPage';
import { EmployerLoginPage } from './pages/EmployerLoginPage';
import { EmployerRegistrationPage } from './pages/EmployerRegistrationPage';
import { FindJobsPage } from './pages/FindJobsPage';
import { HomePage } from './pages/HomePage';
import { JobDetailsPage } from './pages/JobDetailsPage';
import { PrivacyAndTermsPage } from './pages/PrivacyAndTermsPage';
import { RecruitmentServicesPage } from './pages/RecruitmentServicesPage';

const AppRoutes: React.FC = () => {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/find-jobs':
      return <FindJobsPage />;
    case '/job-details':
      return <JobDetailsPage />;
    case '/services':
      return <RecruitmentServicesPage />;
    case '/about':
      return <AboutUsPage />;
    case '/legal':
      return <PrivacyAndTermsPage />;
    case '/candidate-login':
      return <CandidateLoginPage />;
    case '/candidate-registration':
      return <CandidateRegistrationPage />;
    case '/candidate-dashboard':
      return <CandidateDashboardPage />;
    case '/employer-login':
      return <EmployerLoginPage />;
    case '/employer-registration':
      return <EmployerRegistrationPage />;
    case '/employer-dashboard':
      return <EmployerDashboardPage />;
    case '/admin':
      return <AdminDashboardPage />;
    case '/':
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <PortalProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </PortalProvider>
  );
}
