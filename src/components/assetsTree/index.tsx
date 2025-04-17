import { useState, useEffect } from "react";
import isEmpty from "lodash/fp/isEmpty";
import TreeCategory from "@rio-cloud/rio-uikit/TreeCategory";
import { AssetGroup, Asset } from "../../models/asset";
import { fetchAssetGroups } from "../../api/fetchAssetGroups";
import AtosSidebar, { AtosAsset } from "./AtosSidebar";
import { Loading } from "../../utils/loading";

import useAssets from "../../hooks/useAssets";

import "./styles.scss";

const CATEGORY_FILTER = "filter";
const CATEGORY_ASSETS = "assets";

interface IAssetsTreeProps {
  assetIds: string[];
  groupIds: string[];
  setAssetIds: (assetIds: string[]) => void;
  setGroupIds: (groupIds: string[]) => void;
}

const AssetTreeSidebar = (props: IAssetsTreeProps) => {
  const { allAssets } = useAssets();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [assetGroups, setAssetGroups] = useState<AssetGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,] = useState<string | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const groups = await fetchAssetGroups();
      setAssets(
        allAssets.map((asset: Asset) => ({
          ...asset,
          groupIds: asset.groupIds?.length === 0 || !(groups.some(group => asset.groupIds?.includes(group.id))) ? ['ungruped'] : asset.groupIds,
        }))
      );
      props.setAssetIds(assets.map(asset => asset.id));

      setAssetGroups([...groups, { id: "ungruped", name: "Desagrupadas" }]);

      setLoading(false);
      setDataLoaded(true);
    };

    if (!dataLoaded) fetchData();
  }, []);

  const handleSelectAsset = ({ items, groups }: any) => {
    props.setAssetIds(items);
    props.setGroupIds(groups);

    if (groups.length > 0) {
      props.setAssetIds(
        assets.filter(asset => groups.some((group: any) => asset.groupIds?.includes(group))).map(asset => asset.id)
      );
    }
  };

  if (loading) {
    return <Loading label="Carregando..." />;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="display-flex flex-wrap gap-25 overflow-auto">
      <div className="w-full" style={{ height: 'calc(100vh - 50px)' }}>
        <TreeCategory
          key={CATEGORY_FILTER}
          id={CATEGORY_FILTER}
          label="Filter"
          icon="rioglyph-filter"
        />

        <TreeCategory
          key={CATEGORY_ASSETS}
          id={CATEGORY_ASSETS}
          label="Assets"
          icon="rioglyph-truck"
          hasSelection={!isEmpty(props.assetIds) || !isEmpty(props.groupIds)}
        >
          <AtosSidebar
            tags={
              assetGroups.map(group => ({
                id: group.id,
                name: group.name,
                count: assets.filter(asset => asset.groupIds?.includes(group.id)).length,
              }))
            }
            assets={assets as AtosAsset[]}
            selectedTags={props.groupIds}
            selectedAssets={props.assetIds}
            onSelectionChange={handleSelectAsset}
          />
        </TreeCategory>
      </div>
    </div>
  );
};

export default AssetTreeSidebar;
