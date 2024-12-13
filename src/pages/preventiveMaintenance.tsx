import { useEffect, useState } from "react";
import BigNumbers from "../components/bigNumbers";
import TableCommonDemo from "../components/maintenanceTable";
import Page from "../templates/Page";
import { Asset } from "../models/fleetManager/asset";
import { fetchAssets } from "../api/fleetManager/fetchAssets";

export const PreventiveMaintenance = () => {

  const [assets, setAssets] = useState<Asset[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const assets = await fetchAssets();
      setAssets(assets);
    }

    fetchData();
  }, []);

  return (
    <Page>
      <div>
        <BigNumbers />
        <div style={{ marginTop: 50 }}>
          <TableCommonDemo assets={assets} />
        </div>
      </div>
    </Page>
  );
};
