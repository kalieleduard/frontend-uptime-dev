import { useEffect, useState } from "react";
import { Driver } from "../models/driver";
import { fetchDrivers } from "../api/fetchDrivers";
import { getProfiles } from "../api/routing";
import { fetchUserId } from "../api/fetchUser";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";

export function useDrivers() {
    const [drivers, setDrivers] = useState<Driver[]>([]);

    const userProfile = useSelector(getUserProfile);

    useEffect(() => {
        const fetchData = async () => {
            const userId = await fetchUserId(userProfile);

            const drivers = await fetchDrivers();
            const profiles = await getProfiles(userId ?? '');

            setDrivers([
                ...drivers,
                ...(profiles.profiles?.map((profile) => ({
                    id: profile.id,
                    name: profile.name,
                    type: profile.type,
                    profileId: profile.id
                })) ?? []).filter((driver) => driver.type === "DRIVER_RIO")
            ]);
        }
        fetchData();
    }, []);

    return { drivers };
}