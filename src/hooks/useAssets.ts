import { create } from "zustand"
import { fetchAssets } from "../api/fetchAssets";
import { Asset } from "../models/asset";

const useAssets = create<{
  allAssets: Asset[];
  getAssets: () => Promise<void>;
}>((set) => ({
  allAssets: [],
  getAssets: async () => {
    if (useAssets.getState().allAssets.length > 0) {
      return;
    }
    const data = await fetchAssets();
    set({ allAssets: data });
  },
}));

export default useAssets;