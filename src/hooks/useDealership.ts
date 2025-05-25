import { useEffect, useState } from "react";
import { Dealership } from "../models/dealership";
import { fetchDealershipsByStateAndCity } from "../api/fetchDealerships";

function useDealership() {
    const [dealerships, setDealerships] = useState<Dealership[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchDealershipsByStateAndCity("SP", "São Paulo");
            setDealerships(data);
        }
        
        fetchData();
    }, []);

    const getFilteredDealerships = (searchTerm: string, limit: number, offset: number): Dealership[] => {
        if(searchTerm?.length) {
            return dealerships.filter(dealership => 
                dealership.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                dealership.id.toLowerCase().includes(searchTerm.toLowerCase())
            ).slice(offset, offset + limit);
        }

        return [];
    }

    return { dealerships, getFilteredDealerships }
}

export default useDealership;