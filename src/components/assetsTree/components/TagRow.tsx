import { Checkbox } from "@rio-cloud/rio-uikit";
import { ChangeEvent, memo, useMemo, useState } from "react";
import { Virtuoso } from "react-virtuoso";
import AssetRow from "./AssetRow";

import "../styles.scss";

interface TagRowProps {
	tagId: string;
	tagName: string;
	assetsCount: number;
	isExpanded: boolean;
	isChecked: boolean;
	isIndeterminate: boolean;
	assets: { id: string; name: string }[];
	isTagSelected: boolean;
	isAssetSelected: (assetId: string) => boolean;
	onTagSelect: (event: ChangeEvent<HTMLInputElement>) => void;
	onTagToggle: () => void;
	onAssetSelect: (assetId: string) => void;
}

const TagRow = memo(
	({
		tagId,
		tagName,
		assetsCount,
		isExpanded,
		isChecked,
		isIndeterminate,
		assets,
		isTagSelected,
		isAssetSelected,
		onTagSelect,
		onTagToggle,
		onAssetSelect,
	}: TagRowProps) => {
		const [page, setPage] = useState(0);

		const getRowHeight = (content: string) => {
			return content.length > 33 ? 56 : 41;
		};

		const totalHeight = useMemo(() => {
			return assets.reduce((acc: number, asset: { name: string }) => {
				const content = asset.name;
				return acc + getRowHeight(content);
			}, 0);
		}, [assets]);

		return (
			<div
				key={tagId}
				style={{ height: isExpanded ? undefined : "41px" }}
				className={`TreeNodeContainer user-select-none overflow-hidden ${isExpanded ? "open" : ""}`}
			>
				<div className="TreeNode from-group" onClick={onTagToggle}>
					<Checkbox
						className="TreeCheckbox"
						checked={isChecked}
						indeterminate={isIndeterminate}
						onChange={(e) => {
							e.stopPropagation();
							onTagSelect(e);
						}}
					/>
					<div className="TreeLabel">
						<div className="TreeLabelName">
							<div className="TreeLabelNameText display-flex">
								<div className="TreeLabelNameTextHeadline">{tagName}</div>
								<div className="TreeLabelCount label margin-left-10 margin-right-10 label-muted label-filled label-condensed">{assetsCount}</div>
							</div>
							<div
								onClick={onTagToggle}
								className={`TreeLabelExpander margin-inline-10 rioglyph text-size-12 ${isExpanded ? "rioglyph-chevron-up" : "rioglyph-chevron-down"}`}
							/>
						</div>
					</div>
				</div>
				{assets
					.slice(0, (page + 1) * 100)
					.map((asset) => <AssetRow
						key={asset.id}
						asset={asset}
						tagName={tagName}
						isTagSelected={isTagSelected}
						isAssetSelected={isAssetSelected}
						onAssetSelect={onAssetSelect}
					/>)}
					{assets.length > (page + 1) * 100 && (
						<div className="LoadMore cursor-pointer text-center py-8 text-color-primary" onClick={() => setPage(page + 1)}>
							Carregar mais
						</div>
					)}
				{/* {isExpanded && (
					<Virtuoso
						style={{ height: totalHeight }}
						totalCount={assets.length}
						overscan={100}
						data={assets}
						itemContent={(_, asset) => {
							return (
								<AssetRow
									key={asset.id}
									asset={asset}
									tagName={tagName}
									isTagSelected={isTagSelected}
									isAssetSelected={isAssetSelected}
									onAssetSelect={onAssetSelect}
								/>
							);
						}}
					/>
				)} */}
			</div>
		);
	},
);

export default TagRow;
