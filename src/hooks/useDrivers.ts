import { useEffect, useState } from "react";
import { Driver } from "../models/driver";
import { fetchDrivers } from "../api/fetchDrivers";

export function useDrivers() {
    const [drivers, setDrivers] = useState<Driver[]>([]);

    useEffect(() => {
        fetchDrivers().then(setDrivers);
    }, []);

    return { drivers };
}