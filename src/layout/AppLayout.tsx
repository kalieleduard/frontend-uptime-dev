import { ReactNode, useEffect, useRef, useState } from "react";
import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import AppHeader from "../features/header/AppHeader";
import { AppContext } from "./AppContext";
import SubnavigationHeader from "../features/header/SubnavigationHeader";
import LeftSidebar from "../features/header/LeftSidebar";
import React from "react";
import { checkRole } from "../services/roleService";
import { UserRoleEnum } from "../enums/role";
import useAssets from "../hooks/useAssets";
import { Spinner } from "@rio-cloud/rio-uikit";

import "./App.css";

interface IHeaderProps {
  children: ReactNode;
}

const AppLayout = ({ children }: IHeaderProps) => {
  const { getAssets } = useAssets()
  const [loadingAssets, setLoadingAssets] = useState(true)

  useEffect(() => {
    const checkUserRole = async () => {
      await checkRole(UserRoleEnum.MANAGER)
      await getAssets();
      setLoadingAssets(false);
    }
    
    checkUserRole();
  }, []);

  const sidebarRef = useRef<HTMLDivElement>(null);
  const [assetIds, setAssetIds] = useState<string[]>([]);
  const [groupIds, setGroupIds] = useState<string[]>([]);
  const [chassisList, setChassisList] = useState<string[]>([]);

  return loadingAssets ?
    <Spinner show text='Carregando...' isFullScreen /> :
    <AppContext.Provider value={{ sidebarRef }}>
      <ApplicationLayout data-testid="app-layout">
        <ApplicationLayout.Header>
          <AppHeader navItems={[]} />
        </ApplicationLayout.Header>
        <LeftSidebar
          assetIds={assetIds}
          setAssetIds={setAssetIds}
          groupIds={groupIds}
          setGroupIds={setGroupIds}
          chassisList={chassisList}
          setChassisList={setChassisList}
        />
        <ApplicationLayout.Sidebar className="right" ref={sidebarRef} />
        <SubnavigationHeader>{React.cloneElement(
          children as React.ReactElement,
          { assetIds, setAssetIds, groupIds }
        )}</SubnavigationHeader>
      </ApplicationLayout>
    </AppContext.Provider>;
};

export default AppLayout;
