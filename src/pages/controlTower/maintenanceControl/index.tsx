import { useEffect, useMemo, useState } from "react";
import Page from "../Page";
import { LoadMoreButton } from "@rio-cloud/rio-uikit";

import { Asset } from "../../../models/controlTower/asset";
import { MainSchedule } from "../../../models/controlTower/scheduleList";

import { fetchMaintenance } from "../../../api/controlTower/fetchMaintenance";

import { BigNumbers } from "./components/bigNumbers";
import MaintenanceTable from "./components/maintenanceTable";
import SkeletonTable from "./components/skeletonTable";
import EmptyTable from "./components/emptyTable";
import { fetchScheduleListByChassisList } from "../../../api/controlTower/fetchScheduleList";
import { debounce } from "lodash";

const MaintenanceControlContent = (props: any) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [loadMoreLoading, setLoadMoreLoading] = useState<boolean>(false);

    const [assets, setAssets] = useState<Asset[]>([]);
    const [schedulings, setSchedulings] = useState<MainSchedule[]>([]);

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
            setPage(0);
            setAssetIdsPaged([]);
        }

    }, [props.assetIds, props.groupIds]);

    const fetchTableData = async () => {
        setLoadMoreLoading(true);
        const [assetsFetched,] = await fetchMaintenance({
            ids: assetIdsPaged[page + 1],
            // groupIds: props.groupIds,
            limit: 500,
            lastAssetId: assets?.[assets.length - 1]?.id
        });
        setPage(page + 1);
        setAssets([...assets, ...assetsFetched]);
        setLoadMoreLoading(false);

        // Get schedulings
        const newSchedulings = await fetchScheduleListByChassisList(assetsFetched.map(asset => asset.chassis));
        setSchedulings([...schedulings, ...newSchedulings]);
    };

    const [previousAssetIds, setPreviousAssetIds] = useState<string[]>([]);
        const [searchValue, setSearchValue] = useState('');
        const handleSearchValueChange = useMemo(
            () => debounce(async (chassis: string) => {
                setLoading(true);
                if (chassis === '') {
                    props.setAssetIds(previousAssetIds);
                    setPreviousAssetIds([]);
                } else {
                    if (previousAssetIds.length) setPreviousAssetIds(previousAssetIds);
                    else setPreviousAssetIds(props.assetIds);
    
                    const filteredAssets = await fetchMaintenance({
                        ids: props.assetIds,
                        chassis: chassis,
                    });
                    props.setAssetIds(filteredAssets[0].map((asset) => asset.id));
                }
            }, 500), [props.assetIds],
        );

    return (
        <>
            <BigNumbers
                assetIds={props.assetIds}
                setAssetIds={(e: string[]) => [setPage(0), props.setAssetIds(e)]}
            />
            <div style={{ marginTop: 30 }}>
                {
                    loading ?
                        <SkeletonTable searchValue={searchValue} /> :
                        <>
                            <MaintenanceTable   
                                assets={assets} 
                                schedulings={schedulings} 
                                handleSearchValueChange={handleSearchValueChange}
                                setSearchValue={setSearchValue}
                                searchValue={searchValue}
                            />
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

const MaintenanceControl = () => {
    return (
        <Page>
            <MaintenanceControlContent />
        </Page>
    );
}

export default MaintenanceControl;