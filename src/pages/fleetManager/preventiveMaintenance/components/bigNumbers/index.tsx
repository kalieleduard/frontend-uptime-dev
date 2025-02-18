import { useEffect, useState } from "react";
import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";

import MaintenanceBigNumbers from "./maintenanceBigNumbers";
import RioPlanBigNumbers from "./rioPlanBigNumbers";
import VolksTotalPlanBigNumbers from "./volksTotalPlanBigNumbers";
import { fetchAssets } from "../../../../../api/fleetManager/fetchAssets";
import { AssetSummary } from "../../../../../models/fleetManager/asset";

import "./styles.scss";

interface IBigNumbersProps {
  assetIds: string[];
  setAssetIds: (e: string[]) => void;
}

const BigNumbers = ({ assetIds, setAssetIds }: IBigNumbersProps) => {
  const [filter, setFilter] = useState<string>("");
  const [assets, setAssets] = useState<AssetSummary[]>([]);
  const [initialAssetIds, setInitialAssetIds] = useState<AssetSummary[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const assets = await fetchAssets();
      const initialAssetIds = assets.filter((asset) => assetIds.includes(asset.id));
      setAssets(assets);
      setInitialAssetIds(initialAssetIds);
    };
    
    if(assetIds.length) fetchData();
  }, [assetIds]);

  return (
    <>
      <StatsWidgets className="big-numbers">
        <MaintenanceBigNumbers
          initialAssetIds={initialAssetIds}
          assets={assets}
          assetIds={assetIds}
          setAssetIds={setAssetIds}
          filter={filter}
          setFilter={setFilter}
        />
        <RioPlanBigNumbers
          initialAssetIds={initialAssetIds}
          assetIds={assetIds}
          setAssetIds={setAssetIds}
          filter={filter}
          setFilter={setFilter}
        />
        <VolksTotalPlanBigNumbers 
          initialAssetIds={initialAssetIds}
          assetIds={assetIds} 
          setAssetIds={setAssetIds} 
          filter={filter} 
          setFilter={setFilter} 
        />
      </StatsWidgets>
    </>
  );
};

export default BigNumbers;
