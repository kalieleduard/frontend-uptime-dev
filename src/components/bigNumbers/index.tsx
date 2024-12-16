import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";
import { IAssetFilter } from "../../services/fleetManager/maintenanceTableService";

import MaintenamceBigNumbers from "./maintenanceBigNumbers";
import RioPlanBigNumbers from "./rioPlanBigNumbers";
import VolksTotalPlanBigNumbers from "./volksTotalPlanBigNumbers";

import "./styles.scss";

interface IBigNumbersProps {
  assetFilter: IAssetFilter;
  setAssetFilter: (e: IAssetFilter) => void;
}

export interface ICardBigNumberProps {
  assetFilter: IAssetFilter;
  setAssetFilter: (e: IAssetFilter) => void;
  getDisabledColor: (isDisabled: boolean, defaultColor: string) => void
}

const BigNumbers = ({ assetFilter, setAssetFilter }: IBigNumbersProps) => {
  const getDisabledColor = (isDisabled: boolean, defaultColor: string): string => {
    return isDisabled ? "text-color-light" : defaultColor;
  }

  return <>
    <StatsWidgets className="big-numbers">
      <MaintenamceBigNumbers
        assetFilter={assetFilter}
        setAssetFilter={setAssetFilter}
        getDisabledColor={getDisabledColor}
      />
      
      <RioPlanBigNumbers
        assetFilter={assetFilter}
        setAssetFilter={setAssetFilter}
        getDisabledColor={getDisabledColor}
        />

      <VolksTotalPlanBigNumbers 
        assetFilter={assetFilter}
        setAssetFilter={setAssetFilter}
        getDisabledColor={getDisabledColor}
      />
    </StatsWidgets>
  </>
};

export default BigNumbers;
