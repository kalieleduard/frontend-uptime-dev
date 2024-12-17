import { useEffect, useState } from "react";
import BigNumbers from "../components/bigNumbers";
import TableCommonDemo from "../components/maintenanceTable";
import Page from "../templates/Page";
import { Asset } from "../models/fleetManager/asset";
import { fetchMaintenance } from "../api/fleetManager/fetchMaintenance";
import { IAssetFilter } from "../services/fleetManager/maintenanceTableService";
import { BigNumber } from "../models/fleetManager/bigNumbers";
import { Loading } from "../utils/loading";

const PreventiveMaintenanceContent = (props: any) => {

  const [loading, setLoading] = useState<boolean>(true);

  const [assets, setAssets] = useState<Asset[]>([]);
  const [bigNumbers, setBigNumbers] = useState<BigNumber>();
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
      setLoading(true);
      const [assets, bigNumbers] = await fetchMaintenance(props.assetIds, props.groupIds);
      setAssets(assets);
      setBigNumbers(bigNumbers);
      setLoading(false);
    }

    fetchData();
  }, [props.assetIds, props.groupIds]);

  return (
    loading ?  
      <Loading label="Carregando..."/> :
      <div>
        <BigNumbers 
          setAssetFilter={setAssetFilter} 
          assetFilter={assetFilter}
          bigNumbers={bigNumbers}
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