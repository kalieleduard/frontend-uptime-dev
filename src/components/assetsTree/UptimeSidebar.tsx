import { useEffect } from "react";
import { Checkbox, ClearableInput, Select, SimpleTooltip, Spinner } from "@rio-cloud/rio-uikit";
import { Asset, AssetGroup } from "../../models/asset";

import UptimeTagRow from "./components/UptimeTagRow";

import useUptimeSidebar from "../../hooks/useUptimeSidebar";

import "./styles.scss";

interface UptimeSidebarProps {
	allTags: AssetGroup[];
	allAssets: Asset[];
	setAssetIds: (assetIds: string[]) => void;
}

const UptimeSidebar = ({
	allTags = [],
	allAssets = [],
	setAssetIds,
}: UptimeSidebarProps) => {

	const { 
		getSearchLabel,
		viewMode,
		setViewMode,
		handleFilter,
		tags,
		assets,
		hasDataToShow,
		selectedTags,
		setSelectedTags,
		selectedAssets,
		setSelectedAssets,
		getVehicleTypeCount,
		searchQuery,
		tagsPage,
		setTagsPage,
	} = useUptimeSidebar(allTags, allAssets);

	useEffect(() => {
		setAssetIds(selectedAssets);
	}, [selectedAssets, selectedTags]);

	const TAGS_LIMIT = 50;

	if (!allAssets?.length || !allTags?.length) {
		return (
			<div className="height-100pct display-flex align-items-center justify-content-center">
				<Spinner />
			</div>
		);
	}

	return (
		<div className="Tree" style={{ height: "100%" }}>
			<div className="TreeHeader">
				<div className="TreeSearch width-100pct">
					<div className="input-group width-100pct">
						<div className="input-group width-100pct">
							<span className="input-group-addon">
								<span className="rioglyph rioglyph-search" aria-hidden="true" />
							</span>{" "}
							<ClearableInput placeholder={getSearchLabel(viewMode)} onChange={handleFilter} />
							<SimpleTooltip content={"Tipo de busca"}>
								<span className="input-group-btn">
									<Select
										pullRight={true}
										showSelectedItemIcon={true}
										dropdownClassName="width-auto"
										onChange={(item) => setViewMode(item?.short!)}
										options={[
											{
												id: "1",
												label: "Veículos",
												short: "assets",
												icon: <span className="rioglyph text-size-16 rioglyph-status-driving text-color-primary" />,
												selected: viewMode == "assets",
											},
											{
												id: "2",
												label: "Grupos",
												short: "tags",
												icon: <span className="rioglyph text-size-16 rioglyph-tag text-color-primary" />,
												selected: viewMode == "tags",
											},
										]}
										placeholder="Tipo de busca"
									/>
								</span>
							</SimpleTooltip>
						</div>
					</div>
				</div>
				{hasDataToShow() && (
					<div className="TreeHead display-flex gap-5 padding-15">
						<div className="border border-right-only hidden-empty padding-right-10 margin-right-2">
							<div className="TreeSelectAll display-flex align-items-center">
								<label className="checkbox margin-top--1" id="checkbox-all">
									<Checkbox
										indeterminate={selectedTags.length > 0 && selectedTags.length < allTags.length}
										checked={selectedTags.length === allTags.length}
										onChange={() => {
											if(selectedTags.length < allTags.length) {
												setSelectedAssets(allAssets.map((asset: Asset) => asset.id));
												setSelectedTags(allTags.map((tag: AssetGroup) => tag.id));
											} else {
												setSelectedAssets([]);
												setSelectedTags([]);
											}
										}}
									/>
								</label>
							</div>
						</div>
						<div className="display-flex justify-content-between align-items-start width-100pct">
							<div className="TreeSummary display-flex flex-wrap align-items-center gap-10 padding-left-3">
								{getVehicleTypeCount("truck") >= 1 && (
									<div className="TypeCounter display-flex align-items-center user-select-none margin-right-2 cursor-pointer">
										<span className="rioglyph rioglyph-truck text-size-16 margin-right-2"></span>
										<span className="TreeLabelCount label label-condensed label-muted label-filled">{getVehicleTypeCount("truck")}</span>
									</div>
								)}
								{getVehicleTypeCount("bus") >= 1 && (
									<div className="TypeCounter display-flex align-items-center user-select-none margin-right-2 cursor-pointer">
										<span className="rioglyph rioglyph-bus text-size-16 margin-right-2"></span>
										<span className="TreeLabelCount label label-condensed label-muted label-filled">{getVehicleTypeCount("bus")}</span>
									</div>
								)}
								{getVehicleTypeCount("van") >= 1 && (
									<div className="TypeCounter display-flex align-items-center user-select-none margin-right-2 cursor-pointer">
										<span className="rioglyph rioglyph-van text-size-16 margin-right-2"></span>
										<span className="TreeLabelCount label label-condensed label-muted label-filled">{getVehicleTypeCount("van")}</span>
									</div>
								)}
								{getVehicleTypeCount("trailer") >= 1 && (
									<div className="TypeCounter display-flex align-items-center user-select-none margin-right-2 cursor-pointer">
										<span className="rioglyph rioglyph-trailer text-size-16 margin-right-2"></span>
										<span className="TreeLabelCount label label-condensed label-muted label-filled">{getVehicleTypeCount("trailer")}</span>
									</div>
								)}
								{getVehicleTypeCount("car") >= 1 && (
									<div className="TypeCounter display-flex align-items-center user-select-none margin-right-2 cursor-pointer">
										<span className="rioglyph rioglyph-car text-size-16 margin-right-2"></span>
										<span className="TreeLabelCount label label-condensed label-muted label-filled">{getVehicleTypeCount("car")}</span>
									</div>
								)}
							</div>
						</div>
					</div>
				)}
			</div>
			<div
				className="TreeRoot user-select-none overflow-hidden"
				style={{
					height: `calc(100% - ${viewMode === "assets" && searchQuery ? "85px" : "100px"})`,
					transform: viewMode !== "tags" && searchQuery ? "translateY(-41px)" : undefined,
				}}
			>
				<div style={{ height: "100%", overflowY: "auto" }}>
					
					{tags.slice(0, tagsPage * TAGS_LIMIT).map((tag) => {
						const tagAssets = assets.filter((asset) => asset.groupIds?.includes(tag.id));
						if(tagAssets.length === 0) return null;
						
						const tagAssetsSelected = tagAssets.filter((asset) => selectedAssets.includes(asset.id));
						const tagAssetsIndeterminate = tagAssetsSelected.length > 0 && tagAssets.length > tagAssetsSelected.length;

						return <UptimeTagRow 
							key={tag.id} 
							tagId={tag.id} 
							tagName={tag.name} 
							assetsCount={tagAssets.length} 
							isChecked={selectedTags.includes(tag.id) || tagAssets.length === tagAssetsSelected.length} 
							isIndeterminate={!selectedTags.includes(tag.id) && tagAssetsIndeterminate} 
							assets={tagAssets} 
							onTagSelect={() => {
								if(selectedTags.includes(tag.id)) {
									setSelectedTags(selectedTags.filter((tagId: string) => tagId !== tag.id));
									setSelectedAssets(selectedAssets.filter((assetId: string) => !tagAssets.map((asset: Asset) => asset.id).includes(assetId)));
								} else {
									setSelectedTags([...selectedTags, tag.id]);
									setSelectedAssets([...selectedAssets, ...tagAssets.map((asset: Asset) => asset.id)]);
								}
							}}
							isAssetChecked={(assetId: string) => selectedAssets.includes(assetId)}
							onAssetSelect={(assetId: string) => {
								if(selectedAssets.includes(assetId)) {
									setSelectedAssets(selectedAssets.filter((assetId: string) => assetId !== assetId));
								} else {
									setSelectedAssets([...selectedAssets, assetId]);
								}
							}}
						/>
					})}
					
					{tags.slice(0, tagsPage * TAGS_LIMIT).length < tags.length && 
						<div 
							className="LoadMore cursor-pointer text-center py-8 text-color-primary" 
							onClick={() => setTagsPage(prev => prev + 1)}
						>Carregar mais</div>
					}
				</div>
			</div>
		</div>
	);
};

export default UptimeSidebar;
