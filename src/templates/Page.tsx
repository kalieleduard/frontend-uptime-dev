import { ReactNode, useState } from "react";

import ApplicationLayout from "@rio-cloud/rio-uikit/ApplicationLayout";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import SubnavigationHeader from "./SubnavigationHeader";
import React from "react";

interface IHeaderProps {
  children: ReactNode;
}

const Page = ({ children }: IHeaderProps) => {
  const [assetIds, setAssetIds] = useState<string[]>([]);
  const [groupIds, setGroupIds] = useState<string[]>([]);

  return (
    <ApplicationLayout className="MyServiceLayout bg-lighter height-500">
      <Header />
      <LeftSidebar
        assetIds={assetIds}
        setAssetIds={setAssetIds}
        groupIds={groupIds}
        setGroupIds={setGroupIds}
      />
      <SubnavigationHeader>
        {React.cloneElement(
          children as React.ReactElement, 
          { assetIds, groupIds }
        )}
      </SubnavigationHeader>
    </ApplicationLayout>
  );
};

export default Page;
