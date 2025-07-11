import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import { ReactNode, useState } from "react";
import ChatMessages from "../../components/chatMessages";
import Calendar from "../../components/calendar";
import Sidebar from "@rio-cloud/rio-uikit/Sidebar";
import AssetTreeSidebar from "../../components/assetsTree";
import { useLocation } from "react-router";

export type SidebarDemoKey = "showSidebarLeft";

export type SidebarDemosProps = Partial<Record<SidebarDemoKey, boolean>> & {
  toggleSidebar?: (id: SidebarDemoKey) => void;
  assetIds: string[];
  groupIds: string[];
  setAssetIds: (assetIds: string[]) => void;
  setGroupIds: (groupIds: string[]) => void;
  chassisList: string[];
  setChassisList: (chassisList: string[]) => void;
};

const LeftSidebar = (props: SidebarDemosProps) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSidebarLeft, setShowSidebarLeft] = useState(false);

  const showAssetTreeFromRoutes = [ '/fleet-manager/preventive-maintenance', '/fleet-manager/maintenance-monitoring', '/fleet-manager/history' ];
  const location = useLocation();
  const currentRoute = location.pathname;
  const showAssetTree = showAssetTreeFromRoutes.some(route => currentRoute.includes(route));

  const handleCalendar = () => {
    setShowCalendar(!showCalendar);
  };

  const toggleSidebarLeft = () => setShowSidebarLeft(!showSidebarLeft);

  return (
    <ApplicationLayout.Sidebar>
      <div className="icons-col">
        {
          showAssetTree ?
          <span
            className="rioglyph rioglyph-truck"
            onClick={toggleSidebarLeft}
          ></span> :
          <span />
        }

        <div className="display-flex flex-column align-items-center icons-col__bottom">
          <ChatMessages />
          <span
            onClick={handleCalendar}
            className="rioglyph rioglyph-calendar"
          ></span>
          {
            showAssetTree &&
            <span
              className={
                showSidebarLeft
                  ? "rioglyph rioglyph-chevron-left"
                  : "rioglyph rioglyph-chevron-right"
              }
              onClick={toggleSidebarLeft}
            ></span>
          }
        </div>
      </div>

      {showCalendar && (
        <div className="calendar">
          <Calendar />
        </div>
      )}

      <Sidebar
        closed={!showSidebarLeft}
        minWidth={300}
        maxWidth={450}
        fly
        className="sidebar-left"
        hasBackdrop={true}
        makeBackdropVisible={true}
        onBackdropClick={toggleSidebarLeft}
      >
        <div className="w-full">
          <AssetTreeSidebar
            assetIds={props.assetIds}
            setAssetIds={props.setAssetIds}
            groupIds={props.groupIds}
            setGroupIds={props.setGroupIds}
          />
        </div>
      </Sidebar>
    </ApplicationLayout.Sidebar>
  );
};

export default LeftSidebar;
