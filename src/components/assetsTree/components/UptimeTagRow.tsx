import { Checkbox } from "@rio-cloud/rio-uikit";
import { ChangeEvent, useState } from "react";
import UptimeAssetRow from "./UptimeAssetRow";

import "../styles.scss";

const LIMIT = 100;

interface UptimeTagRowProps {
	tagId: string;
	tagName: string;
	assetsCount: number;
	isChecked: boolean;
	isIndeterminate: boolean;
	assets: { id: string; name?: string }[];
	onTagSelect: (event: ChangeEvent<HTMLInputElement>) => void;
	isAssetChecked: (assetId: string) => boolean;
	onAssetSelect: (assetId: string) => void;
}

const UptimeTagRow = ({
	tagId,
	tagName,
	assetsCount,
	isChecked,
	isIndeterminate,
	assets,
	onTagSelect,
	isAssetChecked,
	onAssetSelect,
}: UptimeTagRowProps) => {
	const [page, setPage] = useState(1);
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<div
			key={tagId}
			style={{ height: isExpanded ? undefined : "41px" }}
			className={`TreeNodeContainer user-select-none overflow-hidden ${isExpanded ? "open" : ""}`}
		>
			<div className="TreeNode from-group" onClick={() => setIsExpanded(!isExpanded)}>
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
							className={`margin-inline-10 rioglyph text-size-12 ${isExpanded ? "rioglyph-chevron-up" : "rioglyph-chevron-down"}`}
						/>
					</div>
				</div>
			</div>
			{assets
				.slice(0, page * LIMIT)
				.map((asset) => <UptimeAssetRow
					key={asset.id}
					asset={asset}
					tagName={tagName}
					isTagSelected={isChecked}
					isChecked={isAssetChecked(asset.id)}
					onAssetSelect={onAssetSelect}
				/>)}

			{assets.slice(0, page * LIMIT).length < assets.length &&
				<div
					className="LoadMore cursor-pointer text-center py-8 text-color-primary"
					onClick={() => setPage(prev => prev + 1)}
				>Carregar mais</div>
			}
		</div>
	);
};

export default UptimeTagRow;
