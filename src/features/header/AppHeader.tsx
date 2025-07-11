import { FormattedMessage } from "react-intl";
import { Link, NavLink } from "react-router-dom";
import { DefaultUserMenu } from "@rio-cloud/rio-user-menu-component";
import { RioNotifications } from "@rio-cloud/rio-notifications-component";
import ApplicationHeader from "@rio-cloud/rio-uikit/ApplicationHeader";
import IframeResizer from "iframe-resizer-react";
import { config } from "../../config";
import ServiceInfo from "./ServiceInfo";

interface IAppHeaderProps {
  navItems: { key: string; value: string }[];
}

const AppHeader = (/*{ navItems }: IAppHeaderProps*/) => {
  const environment = import.meta.env.PROD ? "production" : "local";

  const serviceInfoItem = <ServiceInfo />;
  const notifications = <RioNotifications />;
  const userMenuItem = <DefaultUserMenu environment={environment} />;

  return (
    <ApplicationHeader
      label={<FormattedMessage id="intl-msg:starterTemplate.moduleName" />}
      appNavigator={
        <IframeResizer
          className="iFrameResizer"
          src={config.backend.MENU_SERVICE}
        />
      }
      // navItems={navItems.map((item) => ({
      //   key: item.key,
      //   route: <NavLink to={`/${item.key}`}>{item.value}</NavLink>,
      // }))}
      homeRoute={<Link to={config.homeRoute || ""} />}
      actionBarItems={[serviceInfoItem, notifications, userMenuItem]}
    />
  );
};

export default AppHeader;
