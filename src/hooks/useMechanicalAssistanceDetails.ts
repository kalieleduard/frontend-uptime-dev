import { useEffect, useState } from "react";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { useParams } from "react-router-dom";
import { fetchMechanicalAssistance } from "../api/fetchMechanicalAssistance";
import { fetchMaintenance } from "../api/fetchMaintenance";
import { getAddressByGeoLocation } from "../services/assetService";

function useMechanicalAssistanceDetails() {
  const [loading, setLoading] = useState(false);
  const [assistance, setAssistance] = useState<MechanicalAssistance>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await fetchMechanicalAssistance(id!);
      if (!data) history.back();

      const [assetsFetched] = await fetchMaintenance([{ id: data?.asset?.id!, identification: data?.asset?.chassis!, name: data?.asset?.name! }]);
      if (!assetsFetched.length) history.back();
      const asset = assetsFetched[0];

      if (data?.activation && !data.activation.vehicleLocation?.city) {
        const address = await getAddressByGeoLocation(data.activation.vehicleLocation?.latitude, data.activation.vehicleLocation?.longitude);
        data.activation.vehicleLocation = {
          ...data.activation.vehicleLocation,
          ...address,
          street: address.address,
        }
      }

      setAssistance({
        ...data!,
        asset: {
          ...data!.asset!,
          name: asset.name,
          geoLocation: {
            lat: asset.geoLocation?.lat ?? 0,
            lng: asset.geoLocation?.lng ?? 0,
          },
        }
      });
      setLoading(false);
    }

    if (id) fetchData();
  }, []);

  return {
    loading,
    assistance,
  };
}

export default useMechanicalAssistanceDetails;