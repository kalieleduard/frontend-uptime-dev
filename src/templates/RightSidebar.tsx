import { useState } from 'react';
import ApplicationLayout from '@rio-cloud/rio-uikit/ApplicationLayout';
export interface IRightSidebarProps {
  showSidebar: boolean;
  handleCloseSidebar: () => void;
}

export default () => {
  const [showSidebar, setShowSidebar] = useState(true);
  const [tabKey, setTabKey] = useState<string>('tab1'); // Define "tab1" como aba inicial

  const handleCloseSidebar = () => setShowSidebar(false);

  return (
    <ApplicationLayout.Sidebar className="right bg-white"></ApplicationLayout.Sidebar>
  );
};
