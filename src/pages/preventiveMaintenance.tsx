import { useEffect, useState } from "react";
import BigNumbers from "../components/bigNumbers";
import TableCommonDemo from "../components/maintenanceTable";
import Page from "../templates/Page";
import { Asset } from "../models/fleetManager/asset";
import { fetchAssets } from "../api/fleetManager/fetchAssets";
import { IAssetFilter } from "../services/fleetManager/maintenanceTableService";

const PreventiveMaintenanceContent = (props: any) => {

  const [assets, setAssets] = useState<Asset[]>([]);
  const [assetFilter, setAssetFilter] = useState<IAssetFilter>({
    maintenanceFilters: {
      toSchedule: undefined,
      overdue: undefined,
      scheduled: undefined,
      inProgress: undefined
    },
    hasRioPlanFilter: undefined,
    planId: undefined,
    hasVolksTotalPlanFilter: undefined,
    volksTotalPlan: undefined
  });

  useEffect(() => {
    const fetchData = async () => {
      const assets = await fetchAssets(props.assetIds, props.groupIds);
      setAssets(assets);
    }

    fetchData();
  }, [props.assetIds, props.groupIds]);

  return (
    <div>
      <BigNumbers 
        setAssetFilter={setAssetFilter} 
        assetFilter={assetFilter} 
      />
      <div style={{ marginTop: 50 }}>
        <TableCommonDemo 
          assets={assets}
          assetFilter={assetFilter}
        />
      </div>
    </div>
  );
};

export const PreventiveMaintenance = () => {
  return (
    <Page>
      <PreventiveMaintenanceContent />
    </Page>
  )
}