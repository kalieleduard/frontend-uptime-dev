import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import { useState } from "react";
import ChatMessages from "../../components/chatMessages";
import Calendar from "../../components/calendar";
import { Sidebar } from "@rio-cloud/rio-uikit";
import AssetTreeSidebar from "../../components/assetsTree";
import { useLocation } from "react-router-dom";
import Indicators from "../../components/indicators";

export type SidebarDemoKey = "showSidebarLeft";

export type SidebarProps = Partial<Record<SidebarDemoKey, boolean>> & {
  toggleSidebar?: (id: SidebarDemoKey) => void;
  assetIds: string[];
  groupIds: string[];
  setAssetIds: (assetIds: string[]) => void;
  setGroupIds: (groupIds: string[]) => void;
};

const LeftSidebar = (props: SidebarProps) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showIndicators, setShowIndicators] = useState(false);
  const [showSidebarLeft, setShowSidebarLeft] = useState(false);

  const showAssetTreeFromRoutes = ["/fleet-manager/preventive-maintenance", "/fleet-manager/maintenance-monitoring", "/fleet-manager/history"];
  const location = useLocation();
  const currentRoute = location.pathname;
  const showAssetTree = showAssetTreeFromRoutes.some((route) =>
    currentRoute.includes(route)
  );

  const handleCalendar = () => {
    setShowCalendar(!showCalendar);
  };

  const handleIndicators = () => {
    setShowIndicators(!showIndicators);
  };

  const toggleSidebarLeft = () => setShowSidebarLeft(!showSidebarLeft);

  return (
    <ApplicationLayout.Sidebar>
      <div className="icons-col">
        {showAssetTree ? (
          <span
            className="rioglyph rioglyph-truck"
            onClick={toggleSidebarLeft}
          ></span>
        ) : (
          <span />
        )}

        <div className="display-flex flex-column align-items-center icons-col__bottom">
          <div className="chart">
            <img
              className="w-[22px] h-[22px] cursor-pointer"
              src="/assets/images/chart.svg"
              alt=""
              onClick={handleIndicators}
            />
          </div>

          {showIndicators && (
            <Indicators closeSidebar={() => handleIndicators()} persona={'MANAGER'} />
          )}

          <ChatMessages />
          <span
            onClick={handleCalendar}
            className="rioglyph rioglyph-calendar"
          ></span>
          {showAssetTree && (
            <span
              className={
                showSidebarLeft
                  ? "rioglyph rioglyph-chevron-left"
                  : "rioglyph rioglyph-chevron-right"
              }
              onClick={toggleSidebarLeft}
            ></span>
          )}
        </div>
      </div>

      {showCalendar && (
        <div className="calendar">
          <Calendar closeSidebar={() => handleCalendar()} />
        </div>
      )}

      <Sidebar
        closed={!showSidebarLeft}
        minWidth={300}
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
            selectionLimit={
              currentRoute.includes("/fleet-manager/maintenance-monitoring") || currentRoute.includes("/fleet-manager/history") ? 10000 : undefined
            }
          />
        </div>
      </Sidebar>
    </ApplicationLayout.Sidebar>
  );
};

export default LeftSidebar; 