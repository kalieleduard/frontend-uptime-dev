import { ReactNode, useEffect, useRef, useState } from "react";
import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import AppHeader from "../features/header/AppHeader";
import { AppContext } from "./AppContext";
import SubnavigationHeader from "../features/header/SubnavigationHeader";

import "./App.css";
import LeftSidebar from "../features/header/LeftSidebar";
import React from "react";
import { checkRole } from "../services/roleService";
import { UserRoleEnum } from "../enums/role";
import { Loading } from "../utils/loading";
import useAssets from "../hooks/useAssets";

interface IHeaderProps {
  children: ReactNode;
}

const AppLayout = ({ children }: IHeaderProps) => {
  const { allAssets, getAssets } = useAssets()

  useEffect(() => {
    const checkUserRole = async () => {
      await checkRole(UserRoleEnum.MANAGER)
      getAssets();
    }
    
    checkUserRole();
  }, []);

  const sidebarRef = useRef<HTMLDivElement>(null);
  const [assetIds, setAssetIds] = useState<string[]>([]);
  const [groupIds, setGroupIds] = useState<string[]>([]);

  return !allAssets.length ?
    <Loading label="Carregando..." /> :
    <AppContext.Provider value={{ sidebarRef }}>
      <ApplicationLayout data-testid="app-layout">
        <ApplicationLayout.Header>
          <AppHeader />
        </ApplicationLayout.Header>
        <LeftSidebar
          assetIds={assetIds}
          setAssetIds={setAssetIds}
          groupIds={groupIds}
          setGroupIds={setGroupIds}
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
