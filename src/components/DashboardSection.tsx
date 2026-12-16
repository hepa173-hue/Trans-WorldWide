import React from 'react';
import DashboardPage from '../app/dashboard/page';
import { TabType } from '../types';

interface DashboardSectionProps {
  onNavigateTab: (tab: TabType) => void;
  onOpenQuote: () => void;
  onLogoutRedirect: () => void;
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({
  onNavigateTab,
  onOpenQuote,
  onLogoutRedirect,
}) => {
  return (
    <DashboardPage
      onNavigateTab={onNavigateTab}
      onOpenQuote={onOpenQuote}
      onRedirectToLogin={onLogoutRedirect}
    />
  );
};
