import { useEffect, useState } from "react";
import { Asset, AssetGroup } from "../models/asset";

function useUptimeSidebar(allTags: AssetGroup[], allAssets: Asset[]) {
    const [searchQuery, setSearchQuery] = useState("");

    const [tags, setTags] = useState<AssetGroup[]>(allTags);
    const [selectedTags, setSelectedTags] = useState<string[]>(allTags.map((tag) => tag.id));
    const [assets, setAssets] = useState<Asset[]>(allAssets);
    const [selectedAssets, setSelectedAssets] = useState<string[]>(allAssets.map((asset) => asset.id));
    
    const [viewMode, setViewMode] = useState("assets");
    const getSearchLabel = (viewMode: string) => {
        switch (viewMode) {
            case "assets":
                return "Buscar veículos";
            case "tags":
                return "Buscar grupos";
        }
    }

    const [tagsPage, setTagsPage] = useState(1);
	useEffect(() => {
		setTagsPage(1);
	}, [searchQuery, viewMode]);
    
    const handleFilter = (term: string) => {
        setSearchQuery(term);
        if(viewMode === "assets") {
            setTags(allTags);
            setAssets(allAssets.filter((asset) => asset.chassis?.toLowerCase().includes(term.toLowerCase())));
        } else {
            setAssets(allAssets);
            setTags(allTags.filter((tag) => tag.name?.toLowerCase().includes(term.toLowerCase())));
        }
    }

    const hasDataToShow = (): boolean => {
        if(viewMode === "assets") return assets.length > 0;
        if(viewMode === "tags") return tags.length > 0;
        return false;
    };

    const getVehicleTypeCount = (vehicleType: string): number => {
        return assets.filter((asset) => asset.type === vehicleType).length;
    }

    return {
        viewMode,
        setViewMode,
        getSearchLabel,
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
        setSearchQuery,
        tagsPage,
        setTagsPage,
    }
}

export default useUptimeSidebar;