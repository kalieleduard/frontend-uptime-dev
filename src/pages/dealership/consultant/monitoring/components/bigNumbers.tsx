import { useEffect, useState } from "react";
import { BigNumberFilterEnum } from "../../../../../enums/bigNumberFilter";
import {
  fetchAttentionScores,
  fetchAvailableToSchedule,
  fetchInProgress,
  fetchPastDueMaintenance,
} from "../../../../../api/fetchBigNumbers";
import { IAssetSummary } from "../../../../../api/fetchMaintenance";

export interface IBigNumberProps {
  assets: IAssetSummary[];
  assetIds: string[];
  setAssetIds: (e: string[] | undefined) => void;
  disabled?: boolean,
}

export const BigNumbers = ({ assets, assetIds, setAssetIds, disabled }: IBigNumberProps) => {
  const [dataLoaded, setDataLoaded] = useState<boolean>(false);

  const [bigNumberFilter, setBigNumberFilter] = useState<BigNumberFilterEnum | undefined>();

  const [criticalAttencionScoresLoading, setCriticalAttentionScoresLoading] = useState<boolean>(true);
  const [criticalAttencionScoresAssetIds, setCriticalAttentionScoresAssetIds] = useState<string[]>([]);

  const [primaryAttencionScoresLoading, setPrimaryAttentionScoresLoading] = useState<boolean>(true);
  const [primaryAttencionScoresAssetIds, setPrimaryAttentionScoresAssetIds] = useState<string[]>([]);

  const [inProgressLoading, setInProgressLoading] = useState<boolean>(true);
  const [inProgressAssetIds, setInProgressAssetIds] = useState<string[]>([]);

  const [dueMaintenanceLoading, setDueMaintenanceLoading] = useState<boolean>(false);
  const [dueMaintenanceAssetIds, setDueMaintenanceAssetIds] = useState<string[]>([]);

  const [toScheduleLoading, setToScheduleLoading] = useState<boolean>(true);
  const [toScheduleAssetIds, setToScheduleAssetIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const fetchAttentionScoresPromise = fetchAttentionScores(assetIds);
      const fetchInProgressPromise = fetchInProgress();
      const fetchPastDueMaintenancePromise = fetchPastDueMaintenance(assetIds, assets);
      const fetchAvailableToSchedulePromise = fetchAvailableToSchedule();

      fetchAttentionScoresPromise.then(([primaryScores, criticalScores]) => {
        setCriticalAttentionScoresAssetIds(criticalScores[1]);
        setCriticalAttentionScoresLoading(false);

        setPrimaryAttentionScoresAssetIds(primaryScores[1]);
        setPrimaryAttentionScoresLoading(false);
      });

      fetchInProgressPromise.then(([, inProgressAssetIds]) => {
        setInProgressAssetIds(inProgressAssetIds);
        setInProgressLoading(false);
      });

      fetchPastDueMaintenancePromise.then(([, pastDueMaintenanceAssetIds]) => {
        setDueMaintenanceAssetIds(pastDueMaintenanceAssetIds);
        setDueMaintenanceLoading(false);
      });

      fetchAvailableToSchedulePromise.then(
        ([, availableToScheduleAssetIds]) => {
          setToScheduleAssetIds(availableToScheduleAssetIds);
          setToScheduleLoading(false);
        }
      );

      setDataLoaded(true);
    };

    if (assetIds.length && !dataLoaded) fetchData();
    else if (!assetIds.length) {
      setDataLoaded(true);
      setCriticalAttentionScoresLoading(false);
      setPrimaryAttentionScoresLoading(false);
      setInProgressLoading(false);
      setDueMaintenanceLoading(false);
      setToScheduleLoading(false);
    }
  }, [assetIds]);

  const getBigNumberValue = (bigNumberAssetIds: string[]): number => {
    if(!disabled) return bigNumberAssetIds.length;
    return bigNumberAssetIds.filter((id: string) => assetIds.includes(id)).length;
  }

  return (
    <div className="overflow-x-auto padding-20 w-full">
      <div className="flex gap-25 justify-center">
        {[
          {
            title: "VEÍCULOS EM ATENÇÃO CRÍTICA",
            value: getBigNumberValue(criticalAttencionScoresAssetIds),
            color: "danger",
            choosed: bigNumberFilter === BigNumberFilterEnum.CRITICAL,
            isLoading: criticalAttencionScoresLoading,
            enableToFilter: disabled ? false : true,
            disabled: disabled ? true : false,
            onFilter: () => {
              if (
                (bigNumberFilter !== BigNumberFilterEnum.CRITICAL &&
                bigNumberFilter !== undefined) || disabled
              )
                return;
              if (bigNumberFilter !== BigNumberFilterEnum.CRITICAL)
                [
                  setBigNumberFilter(BigNumberFilterEnum.CRITICAL),
                  setAssetIds(criticalAttencionScoresAssetIds),
                ];
              else [setBigNumberFilter(undefined), setAssetIds(undefined)];
            },
          },
          {
            title: "VEÍCULOS EM ATENÇÃO BÁSICA",
            value: getBigNumberValue(primaryAttencionScoresAssetIds),
            color: "warning",
            choosed: bigNumberFilter === BigNumberFilterEnum.PRIMARY,
            isLoading: primaryAttencionScoresLoading,
            enableToFilter: disabled ? false : true,
            disabled: disabled ? true : false,
            onFilter: () => {
              if (
                (bigNumberFilter !== BigNumberFilterEnum.PRIMARY &&
                bigNumberFilter !== undefined) || disabled
              )
                return;
              if (bigNumberFilter !== BigNumberFilterEnum.PRIMARY)
                [
                  setBigNumberFilter(BigNumberFilterEnum.PRIMARY),
                  setAssetIds(primaryAttencionScoresAssetIds),
                ];
              else [setBigNumberFilter(undefined), setAssetIds(undefined)];
            },
          },
          {
            title: "MANUTENÇÕES INICIADAS",
            value: getBigNumberValue(inProgressAssetIds),
            color: "highlight",
            choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE,
            isLoading: inProgressLoading,
            enableToFilter: disabled ? false : true,
            disabled: disabled ? true : false,
            onFilter: () => {
              if (
                (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE &&
                bigNumberFilter !== undefined) || disabled
              )
                return;
              if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE)
                [
                  setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE),
                  setAssetIds(inProgressAssetIds),
                ];
              else [setBigNumberFilter(undefined), setAssetIds(undefined)];
            },
          },
          // {
          //   title: "VEÍCULOS COM MANUTENÇÃO VENCIDA",
          //   value: 0, // dueMaintenanceAssetIds.length,
          //   color: "danger",
          //   choosed: bigNumberFilter === BigNumberFilterEnum.MAINTENANCE_DUE,
          //   isLoading: dueMaintenanceLoading,
          //   enableToFilter: disabled ? false : true,
          //   disabled: true,
          //   onFilter: () => {
          //     // if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE_DUE && bigNumberFilter !== undefined) return;
          //     // if (bigNumberFilter !== BigNumberFilterEnum.MAINTENANCE_DUE) [setBigNumberFilter(BigNumberFilterEnum.MAINTENANCE_DUE), setPreviousData(), setAssetIds(dueMaintenanceAssetIds)];
          //     // else setToPreviousData(), setBigNumberFilter(undefined);
          //   },
          // },
          // {
          //   title: "VEÍCULOS EM SOS",
          //   value: 0,
          //   color: "highlight",
          //   choosed: bigNumberFilter === BigNumberFilterEnum.SOS,
          //   isLoading: false,
          //   enableToFilter: false,
          //   disabled: true,
          //   onFilter: () => {
          //     // if (bigNumberFilter === BigNumberFilterEnum.SOS) {
          //     //     setFilteredAssets(assets);
          //     //     setBigNumberFilter(undefined);
          //     // } else {
          //     //     setBigNumberFilter(BigNumberFilterEnum.SOS);
          //     //     setFilteredAssets([]);
          //     // }
          //   },
          // },
          {
            title: "VEÍCULOS COM PRÓXIMAS REVISÕES",
            value: getBigNumberValue(toScheduleAssetIds),
            color: "highlight",
            choosed: bigNumberFilter === BigNumberFilterEnum.SCHEDULING,
            isLoading: toScheduleLoading,
            enableToFilter: disabled ? false : true,
            disabled: disabled ? true : false,
            onFilter: () => {
              if (
                (bigNumberFilter !== BigNumberFilterEnum.SCHEDULING &&
                bigNumberFilter !== undefined) || disabled
              )
                return;
              if (bigNumberFilter !== BigNumberFilterEnum.SCHEDULING)
                [
                  setBigNumberFilter(BigNumberFilterEnum.SCHEDULING),
                  setAssetIds(toScheduleAssetIds),
                ];
              else [setBigNumberFilter(undefined), setAssetIds(undefined)];
            },
          },
        ].map((bigNumber, index) =>
          bigNumber.isLoading ? (
            <div
              key={index}
              style={{ width: "280px", height: "120px", paddingTop: "35px" }}
              className={`items-center justify-center shadow-smooth rounded ${
                bigNumber.disabled || (bigNumberFilter && !bigNumber.choosed)
                  ? "bg-lighter"
                  : `bg-white`
              }`}
            >
              <div
                className={`padding-left-15  flex flex-col animate-pulse border-color-${
                  bigNumber.color
                } ${
                  bigNumber.disabled || bigNumber.choosed === true
                    ? "border-l-8"
                    : "border-l-4"
                } `}
              >
                <div className="grid grid-cols-3">
                  <div className="col-span-2">
                    <div className="w-3/4 h-8 bg-gray-300 mb-2 rounded"></div>
                    <div className="w-1/2 h-8 bg-gray-300 rounded"></div>
                  </div>
                  <div className="w-3/4 h-16 bg-gray-300 mb-2 rounded"></div>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={index}
              style={{ width: "280px", height: "120px" }}
              className={`flex items-center justify-center shadow-smooth rounded ${
                bigNumber.disabled || (bigNumberFilter && !bigNumber.choosed)
                  ? "bg-lighter"
                  : `bg-white ${[4].includes(index) ? "" : "cursor-pointer"}`
              }`}
              onClick={bigNumber.onFilter}
            >
              <div
                className="flex w-full justify-between"
                style={{ height: "80px" }}
              >
                <div
                  className={`border-color-${bigNumber.color} ${
                    bigNumber.disabled || bigNumber.choosed === true
                      ? "border-l-8"
                      : "border-l-4"
                  } text-size-h5 padding-left-25 text-color-dark flex items-center`}
                >
                  {bigNumber.title}
                </div>
                <div className="text-size-h2 text-bold padding-right-25 text-color-highlight flex items-center">
                  {bigNumber.value}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};