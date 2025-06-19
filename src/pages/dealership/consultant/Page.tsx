import { cloneElement, ReactNode, useEffect, useRef, useState } from "react";
import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import ApplicationLayoutBodyNavigation from "@rio-cloud/rio-uikit/ApplicationLayoutBodyNavigation";
import SubNavigation from "@rio-cloud/rio-uikit/SubNavigation";
import { NavLink } from "react-router-dom";
import { AppContext } from "../../../layout/AppContext";
import AppHeader from "../../../features/header/AppHeader";
import LeftSidebar from "./LeftSidebar";
import { UserRoleEnum } from "../../../enums/role";
import { checkRole } from "../../../services/roleService";
import useAssets from "../../../hooks/useAssets";
import { Spinner } from "@rio-cloud/rio-uikit";

interface ISubnavitationHeaderProps {
  children: ReactNode;
}

const SubNavigationHeader = ({ children }: ISubnavitationHeaderProps) => {
  const navItems = [
    { key: "dealership/monitoring", value: "Monitoramento" },
    { key: "dealership/maintenance-control", value: "Controle de manutenções" },
    {
      key: "dealership/maintenance-monitoring",
      value: "Acompanhamento da manutenção",
    },
    { key: "dealership/history", value: "Histórico" },
    { key: "dealership/service-bay-control", value: "Controle de Box" },
    // { key: "dealership/mechanic/requests", value: "Controle de mecânicos" },
    { key: "dealership/appointments", value: "Agendamentos" },
  ];

  return (
    <ApplicationLayout.Body
      className="uikitDemo"
      navigation={
        <ApplicationLayoutBodyNavigation>
          <SubNavigation
            navItems={navItems.map((item) => ({
              key: item.key,
              route: <NavLink to={`/${item.key}`}>{item.value}</NavLink>,
            }))}
          />
        </ApplicationLayoutBodyNavigation>
      }
    >
      {children}
    </ApplicationLayout.Body>
  );
};

interface IHeaderProps {
  children: ReactNode;
}

const Page = ({ children }: IHeaderProps) => {
  const { getAssets } = useAssets();
  const [loadingAssets, setLoadingAssets] = useState(true)

  useEffect(() => {
    const checkUserRole = async () => {
      await checkRole(UserRoleEnum.CONSULTANT);
      await getAssets();
      setLoadingAssets(false);
    };

    checkUserRole();
  }, []);

  const sidebarRef = useRef<HTMLDivElement>(null);

  const [assetIds, setAssetIds] = useState<string[]>([]);
  const [groupIds, setGroupIds] = useState<string[]>([]);

  return loadingAssets ? (
    <Spinner show text="Carregando..." isFullScreen />
  ) : (
    <AppContext.Provider value={{ sidebarRef }}>
      <ApplicationLayout className="MyServiceLayout bg-lighter height-500">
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
        <SubNavigationHeader>
          {cloneElement(children as React.ReactElement, {
            assetIds,
            setAssetIds,
            groupIds,
          })}
        </SubNavigationHeader>
      </ApplicationLayout>
    </AppContext.Provider>
  );
};

export default Page;
