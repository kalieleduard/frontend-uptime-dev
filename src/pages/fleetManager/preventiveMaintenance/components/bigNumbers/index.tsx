import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";
import { IAssetFilter } from "../../../../../services/fleetManager/maintenanceTableService";

import MaintenanceBigNumbers from "./maintenanceBigNumbers";
import RioPlanBigNumbers from "./rioPlanBigNumbers";
import VolksTotalPlanBigNumbers from "./volksTotalPlanBigNumbers";

import "./styles.scss";

interface IBigNumbersProps {
  assetIds: string[];
  assetFilter: IAssetFilter;
  setAssetFilter: (e: IAssetFilter) => void;
}

const BigNumbers = ({ assetIds, assetFilter, setAssetFilter }: IBigNumbersProps) => {
  return <>
    <StatsWidgets className="big-numbers">
      <MaintenanceBigNumbers assetIds={assetIds}/>
      <RioPlanBigNumbers assetIds={assetIds} />
      <VolksTotalPlanBigNumbers assetIds={assetIds} />
    </StatsWidgets>
  </>
};

export default BigNumbers;
