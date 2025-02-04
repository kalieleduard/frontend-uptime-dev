import { useEffect, useState } from "react";
import Page from "../Page";
import { Loading } from "../../../utils/loading";

import { BigTableAsset } from "../../../models/dealership/asset";

import { fetchMaintenance } from "../../../api/dealership/fetchMaintenance";

import { BigNumbers } from "./components/bigNumbers";
import MaintenanceTable from "./components/maintenanceTable";

const Monitoring = (props: any) => {
    const [loading, setLoading] = useState<boolean>(true);

    const [assets, setAssets] = useState<BigTableAsset[]>([]);
    const [filteredAssets, setFilteredAssets] = useState<BigTableAsset[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [assets,] = await fetchMaintenance(
                props.assetIds,
                props.groupIds
            );
            setAssets(assets);
            setFilteredAssets(assets);
            setLoading(false);
        };

        const filterAssets = (defaultAssets?: BigTableAsset[]) => {
            if (defaultAssets) {
                setFilteredAssets(defaultAssets);
            } else {
                const childFilteredAssets = assets.filter(
                    (asset) =>
                        props.assetIds.includes(asset.id) ||
                        props.groupIds.some((group: string) =>
                            (asset.groups ?? ["ungruped"]).includes(group)
                        )
                );
                setFilteredAssets(childFilteredAssets);
            }
        };
        if ((!props.assetIds && !props.groupIds) || assets.length === 0)
            fetchData();
        else if (props.assetIds.length === 0 && props.groupIds.length === 0)
            filterAssets(assets);
        else filterAssets();
    }, [props.assetIds, props.groupIds]);

    return (
        <Page>
            {loading ? (
                <Loading label="Carregando..." />
            ) : (
                <>
                    <BigNumbers 
                        assets={assets}
                        setFilteredAssets={setFilteredAssets}
                    />
                    <div style={{ marginTop: 30 }}>
                        <MaintenanceTable assets={filteredAssets} />
                    </div>
                </>
            )}
        </Page>
    );
};

export default Monitoring;