import { useEffect, useState } from "react";
import { LoadMoreButton } from "@rio-cloud/rio-uikit";
import AppLayout from "../../../layout/AppLayout";

import { fetchScheduleListByChassisList } from "../../../api/fleetManager/fetchScheduleList";
import { fetchMaintenance } from "../../../api/fleetManager/fetchMaintenance";

import { Asset } from "../../../models/fleetManager/asset";
import { MainSchedule } from "../../../models/fleetManager/scheduleList";

import { IAssetFilter } from "../../../services/fleetManager/maintenanceTableService";

import BigNumbers from "./components/bigNumbers";
import MaintenanceTable from "./components/maintenanceTable";
import EmptyTable from "./components/emptyTable";
import SkeletonTable from "./components/skeletonTable";

const PreventiveMaintenanceContent = (props: any) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState<boolean>(false);

  const [assets, setAssets] = useState<Asset[]>([]);
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);
  const [schedulings, setSchedulings] = useState<MainSchedule[]>([]);

  const [assetFilter, setAssetFilter] = useState<IAssetFilter>({
    maintenanceFilters: {
      toSchedule: undefined,
      overdue: undefined,
      scheduled: undefined,
      inProgress: undefined,
    },
    hasRioPlanFilter: undefined,
    planId: undefined,
    hasVolksTotalPlanFilter: undefined,
    volksTotalPlan: undefined,
  });

  const [page, setPage] = useState<number>(0);
  const [assetIdsPaged, setAssetIdsPaged] = useState<string[][]>([]);

  useEffect(() => {
    const fetchData = async (pagedIds: string[][]) => {
      setLoading(true);
      const [assets,] = await fetchMaintenance({
        ids: pagedIds[page],
        // groupIds: props.groupIds,
        limit: 500,
      });
      setAssets(assets);
      setFilteredAssets(assets);
      setAssetIdsPaged(pagedIds);
      setLoading(false);

      // Get schedulings
      const newSchedulings = await fetchScheduleListByChassisList(assets.map(asset => asset.chassis));
      setSchedulings([...schedulings, ...newSchedulings]);
    };

    if (props.assetIds.length > 0) {
      const chunkSize = 50;
      const pagedIds = [];
      for (let i = 0; i < props.assetIds.length; i += chunkSize) {
        pagedIds.push(props.assetIds.slice(i, i + chunkSize));
      }
      fetchData(pagedIds);
    } else {
      setAssets([]);
      setFilteredAssets([]);
      setPage(0);
      setAssetIdsPaged([]);
    }
  }, [props.assetIds, props.groupIds]);

  const fetchTableData = async () => {
    setLoadMoreLoading(true);
    const [assetsFetched, ] = await fetchMaintenance({
      ids: assetIdsPaged[page + 1],
      // groupIds: props.groupIds,
      limit: 500,
      lastAssetId: assets?.[assets.length - 1]?.id
    });
    setPage(page + 1);
    setAssets([...assets, ...assetsFetched]);
    setFilteredAssets([...assets, ...assetsFetched]);
    setLoadMoreLoading(false);

    // Get schedulings
    const newSchedulings = await fetchScheduleListByChassisList(assetsFetched.map(asset => asset.chassis));
    setSchedulings([...schedulings, ...newSchedulings]);
  };

  return (
    <>
      <BigNumbers
        assetIds={props.assetIds}
        setAssetFilter={setAssetFilter}
        assetFilter={assetFilter}
      />
      <div style={{ marginTop: 50 }}>
        {
          loading ?
            <SkeletonTable /> :
            <>
              <MaintenanceTable assets={filteredAssets} assetFilter={assetFilter} schedulings={schedulings} />
              {
                (assets.length > 0) && (loadMoreLoading ?
                  <SkeletonTable onlyRows /> :
                  <LoadMoreButton loaded={assets.length} total={props.assetIds.length} onLoadMore={fetchTableData} loadMoreMessage='Carregar mais' noMoreMessage='Tudo carregado' />)
              }

              {assets.length === 0 && <EmptyTable />}
            </>
        }
      </div>
    </>
  );
};

const PreventiveMaintenance = () => {
  return (
    <AppLayout>
      <PreventiveMaintenanceContent />
    </AppLayout>
  );
};

export default PreventiveMaintenance;
