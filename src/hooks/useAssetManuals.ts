import { useState } from "react";
import { fetchManuals } from "../api/fetchManuals";

export interface IAssetManuals {
    chassis?: string;
    year?: number;
    manuals?: { name: string; downloadLink: string }[],
}

function useAssetManuals() {
    const [assetManualsSidebar, setAssetManualsSidebar] = useState(false);
    const [assetManuals, setAssetManuals] = useState<IAssetManuals | null>(null);

    const getManuals = async (chassis: string) => {
        try {
            const manuals = await fetchManuals(chassis);
            setAssetManuals(manuals);
        } catch (error) {
            console.error("Error fetching manuals for chassis:", error);
            alert("Erro ao buscar manuais. Por favor, tente novamente.");
        };
    }

    const handleAssetManualsSidebar = async (chassis: string) => {
        await getManuals(chassis);
        if(assetManuals) setAssetManualsSidebar(!assetManualsSidebar);
    };
    
    const handleCloseAssetManualsSidebar = () => {
        setAssetManualsSidebar(false);
        setAssetManuals(null);
    };

    return { assetManualsSidebar, assetManuals, handleAssetManualsSidebar, handleCloseAssetManualsSidebar }
}

export default useAssetManuals;