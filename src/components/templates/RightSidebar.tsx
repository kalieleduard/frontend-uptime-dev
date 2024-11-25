import { useState } from 'react';
import { ApplicationLayout, Sidebar } from '@rio-cloud/rio-uikit';

export interface IRightSidebarProps {
  showSidebar: boolean;
  handleCloseSidebar: () => void;
}

export default () => {
  const [showSidebar, setShowSidebar] = useState(true);
  const [tabKey, setTabKey] = useState<string>('tab1'); // Define "tab1" como aba inicial

  const handleCloseSidebar = () => setShowSidebar(false);

  return (
    <ApplicationLayout.Sidebar className="right bg-white">
    </ApplicationLayout.Sidebar>
  );
};
