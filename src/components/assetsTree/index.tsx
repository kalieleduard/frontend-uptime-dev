import { useState, useEffect, useCallback } from "react";
import isEmpty from "lodash/fp/isEmpty";
import TreeCategory from "@rio-cloud/rio-uikit/TreeCategory";
import { AssetGroup, Asset } from "../../models/asset";
import { fetchAssetGroups } from "../../api/fetchAssetGroups";
import AtosSidebar, { AtosAsset } from "./AtosSidebar";
import { Loading } from "../../utils/loading";
import InfoDialog from "../dialogs/InfoDialog";

import useAssets from "../../hooks/useAssets";

import "./styles.scss";

const CATEGORY_FILTER = "filter";
const CATEGORY_ASSETS = "assets";

interface IAssetsTreeProps {
  assetIds: string[];
  groupIds: string[];
  setAssetIds: (assetIds: string[]) => void;
  setGroupIds: (groupIds: string[]) => void;
  selectionLimit?: number;
}

const AssetTreeSidebar = (props: IAssetsTreeProps) => {
  const { allAssets } = useAssets();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [assetGroups, setAssetGroups] = useState<AssetGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,] = useState<string | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [showLimitDialog, setShowLimitDialog] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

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

  const handleSelectAsset = useCallback(
    (selection: { groups: string[]; items: string[] }) => {
      if (props.selectionLimit) {
        console.log(selection.groups);
        if(selection.groups.length > 0 && selection.groups.length === props.selectionLimit) {
          setShowLimitDialog(true);
          return;
        } else if (selection.groups.length === 0 && selection.items.length > 0 && selection.items.length === props.selectionLimit) {
          setShowLimitDialog(true);
          return;
        }
        setShowLimitDialog(false);
      }

      setSelectedGroups(selection.groups);
      setSelectedItems(selection.items);
    },
    [props.selectionLimit],
  );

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
            considerAnyTagSelected={!!props.selectionLimit}
            selectionLimit={props.selectionLimit}
          />
        </TreeCategory>
      </div>

      <InfoDialog 
        show={showLimitDialog}
        title="Limite de seleção máximo"
        body={`Este é o limite de seleção máximo. Você pode selecionar no máximo ${props.selectionLimit} ${props.selectionLimit === 1 ? 'item' : 'itens'}.`}
        onClose={() => setShowLimitDialog(false)}
      />
    </div>
  );
};

export default AssetTreeSidebar;
