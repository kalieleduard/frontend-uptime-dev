import { useState } from "react";
import StatsWidgets from "@rio-cloud/rio-uikit/StatsWidgets";

import MaintenanceBigNumbers from "./maintenanceBigNumbers";
import RioPlanBigNumbers from "./rioPlanBigNumbers";
import VolksTotalPlanBigNumbers from "./volksTotalPlanBigNumbers";
import { IAssetSummary } from "../../api/fetchMaintenance";

import "./styles.scss";

interface IBigNumbersProps {
  assetIds: string[];
  setAssetIds: (e: string[] | undefined) => void;
  assets: IAssetSummary[];
  disabled?: boolean;
  bigTableLoading?: boolean;
}

const BigNumbers = ({ assetIds, setAssetIds, assets, disabled, bigTableLoading }: IBigNumbersProps) => {
  const [filter, setFilter] = useState<string>("");

  // Rio big numbers 
  const [withRioPlanAssetIds, setWithRioPlanAssetIds] = useState<string[]>([]);
  const [withoutRioPlanAssetIds, setWithoutRioPlanAssetIds] = useState<string[]>([]);
  const [byRioPlan, setByRioPlan] = useState<{ [key: string]: string[] }>({});

  // Maintenance big numbers
  const [toScheduleAssetIds, setToScheduleAssetIds] = useState<string[]>([]);
  const [delayedMaintenanceAssetIds, setDelayedMaintenanceAssetIds] = useState<string[]>([]);
  const [scheduledAssetIds, setScheduledAssetIds] = useState<string[]>([]);
  const [underMaintenanceAssetIds, setUnderMaintenanceAssetIds] = useState<string[]>([]);
  
  return (
    <>
      <StatsWidgets className="big-numbers">

        <MaintenanceBigNumbers
          assets={assets}
          setAssetIds={setAssetIds}
          assetIds={assetIds}
          filter={filter}
          setFilter={setFilter}
          toScheduleAssetIds={toScheduleAssetIds}
          setToScheduleAssetIds={setToScheduleAssetIds}
          delayedMaintenanceAssetIds={delayedMaintenanceAssetIds}
          setDelayedMaintenanceAssetIds={setDelayedMaintenanceAssetIds}
          scheduledAssetIds={scheduledAssetIds}
          setScheduledAssetIds={setScheduledAssetIds}
          underMaintenanceAssetIds={underMaintenanceAssetIds}
          setUnderMaintenanceAssetIds={setUnderMaintenanceAssetIds}
          disabled={disabled}
          bigTableLoading={bigTableLoading}
        />

        <RioPlanBigNumbers
          assets={assets}
          assetIds={assetIds}
          setAssetIds={setAssetIds}
          filter={filter}
          setFilter={setFilter}
          withRioPlanAssetIds={withRioPlanAssetIds}
          setWithRioPlanAssetIds={setWithRioPlanAssetIds}
          withoutRioPlanAssetIds={withoutRioPlanAssetIds}
          setWithoutRioPlanAssetIds={setWithoutRioPlanAssetIds}
          byRioPlan={byRioPlan}
          setByRioPlan={setByRioPlan}
          disabled={disabled}
          bigTableLoading={bigTableLoading}
        />

        <VolksTotalPlanBigNumbers
          setAssetIds={setAssetIds}
          assets={assets}
          assetIds={assetIds}
          filter={filter}
          setFilter={setFilter}
          disabled={disabled}
          bigTableLoading={bigTableLoading}
        />

      </StatsWidgets>
    </>
  );
};

export default BigNumbers;
