import { create } from "zustand"
import { fetchAssets } from "../api/fetchAssets";
import { Asset } from "../models/asset";

const useAssets = create<{
  allAssets: Asset[];
  getAssets: () => Promise<void>;
  getAssetById: (id: string) => Asset | undefined;
  getFilteredAssets: (searchTerm: string, limit: number, offset: number) => Asset[];
  getAssetIdByChassis: (chassis: string) => string | undefined;
}>((set) => ({
  allAssets: [],
  getAssets: async () => {
    if (useAssets.getState().allAssets.length > 0) {
      return;
    }
    const data = await fetchAssets();
    set({ allAssets: data });
  },
  getAssetById: (id: string): Asset | undefined => {
    return useAssets.getState().allAssets.find((asset: Asset) => asset.id === id);
  },
  getFilteredAssets: (searchTerm: string, limit: number, offset: number): Asset[] => {
    return useAssets.getState().allAssets.filter((asset: Asset) => {
      const searchTermLower = (searchTerm?.toString() ?? '').toLowerCase();
      return (
        asset.name?.toLowerCase().includes(searchTermLower) ||
        asset.chassis?.toLowerCase().includes(searchTermLower)
      );
    }).slice(offset, offset + limit);
  },
  getAssetIdByChassis: (chassis: string): string | undefined => {
    return useAssets.getState().allAssets.find((asset: Asset) => asset.chassis === chassis)?.id;
  },
}));

export default useAssets;