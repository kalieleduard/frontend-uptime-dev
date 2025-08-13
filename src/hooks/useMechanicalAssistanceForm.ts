import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";

import { fetchMechanicalAssistance } from "../api/fetchMechanicalAssistance";
import { fetchMaintenance } from "../api/fetchMaintenance";
import { fetchUptimeAssets } from "../api/fetchAssets";
import {
  openMechanicalAssistance,
  updateMechanicalAssistance,
} from "../api/mechanicalAssistance";
import {
  fetchDealershipsByGeolocation,
  fetchDealershipsByStateAndCity,
  fetchFavoritesDealerships,
} from "../api/fetchDealerships";

import {
  getAddressByGeoLocation,
  getGeoLocationByAddress,
} from "../services/assetService";

import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { Asset, AssetGeoLocation } from "../models/asset";
import { Dealership } from "../models/dealership";

import useAssets from "./useAssets";
import { debounce } from "lodash";

export const useMechanicalAssistanceForm = () => {
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [assistance, setAssistance] = useState<MechanicalAssistance | null>();
  const [assistanceId, setAssistanceId] = useState<string | null>(null);
  const { allAssets } = useAssets();
  const [assets, setAssets] = useState<Asset[]>([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setAssets(allAssets);

      const assistanceId = searchParams.get("assistance-id");
      if (assistanceId) {
        const assistance = await fetchMechanicalAssistance(assistanceId);
        if (assistance) {
          setAssistanceId(assistanceId);

          if (
            assistance.activation &&
            !assistance.activation.vehicleLocation?.city
          ) {
            const address = await getAddressByGeoLocation(
              assistance.activation.vehicleLocation?.latitude,
              assistance.activation.vehicleLocation?.longitude
            );
            assistance.activation.vehicleLocation = {
              ...assistance.activation.vehicleLocation,
              ...address,
              street: address.address,
            };
            assistance.asset!.geoLocation = {
              lat: assistance.activation.vehicleLocation?.latitude ?? 0,
              lng: assistance.activation.vehicleLocation?.longitude ?? 0,
            };
          }

          setAssistance(assistance);
        }
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  return {
    loading,
    step,
    setStep,
    assets,
    assistance,
    setAssistance,
    assistanceId,
  };
};

export interface IAssetsAndDriversProps {
  setStep: (step: number) => void;
  assets: Asset[];
  assistanceId?: string | null;
  assistance?: MechanicalAssistance | null;
  setAssistance: (assistance: MechanicalAssistance) => void;
}
export const useMechanicalAssistanceFormAssetsAndDrivers = (
  props: IAssetsAndDriversProps
) => {
  const userProfile = useSelector(getUserProfile);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [assetId, setAssetId] = useState("");
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);

  const [priority, setPriority] = useState(0);
  const [localAssistance, setLocalAssistance] = useState(props.assistance);
  const [errorDialog, setErrorDialog] = useState({
    show: false,
    title: "",
    body: "",
  });

  const filterAssets = (e: any) => {
    if (!e) setFilteredAssets([]);
    else {
      const searchTerm = e.target.value.toLowerCase();
      const filteredAssets = props.assets
        .filter((asset) =>
          asset.name?.toLowerCase().includes(searchTerm) ||
          (asset.chassis && asset.chassis.toLowerCase().includes(searchTerm)) ||
          (asset.licensePlate && asset.licensePlate.toLowerCase().includes(searchTerm))
        )
        .slice(0, 20);
      setFilteredAssets(filteredAssets);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const queryParams = new URLSearchParams(window.location.search);
      const assetId = queryParams.get("asset");
      const identification = queryParams.get("chassis");
      const name = queryParams.get("name");
      if (assetId && identification) {
        await chooseAsset(assetId, identification, name ?? "");
        setAssetId(assetId);
      }
      setLoading(false);
    };

    if (!props.assistance?.asset?.id) fetchData();
  }, [props.assistance]);

  const chooseAsset = async (
    assetId: string,
    identification: string,
    name: string
  ) => {
    setLoading(true);
    const [assetsFetched] = await fetchMaintenance([
      { id: assetId, identification, name },
    ]);
    if (!assetsFetched.length) return;

    const asset = assetsFetched[0];

    if (!asset.odometer || !asset.hourmeter) {
      const uptimeAssets = await fetchUptimeAssets([asset.chassis]);
      const uptimeAsset = uptimeAssets[0];
      if (!asset.odometer && uptimeAsset?.odometer) {
        asset.odometer = uptimeAsset?.odometer;
        asset.lastOdometerUpdate = uptimeAsset?.lastOdometerUpdate;
      }

      if (!asset.hourmeter && uptimeAsset?.hourmeter) {
        asset.hourmeter = uptimeAsset?.hourmeter;
        asset.lastHourmeterUpdate = uptimeAsset?.lastHourmeterUpdate;
      }
    }

    setLoading(false);

    props.setAssistance({
      ...props.assistance,
      asset: {
        ...props.assistance?.asset,
        id: asset.id,
        chassis: asset.chassis,
        name: asset.name,
        plans: asset.plans,
        group: asset.group,
        licensePlate: asset.licensePlate,
        model: asset.model,
        year: asset.year,
        odometer: asset.odometer,
        hourmeter: asset.hourmeter,
        volksTotalPlan: asset.volksTotalPlan,
        warrantyStatus: asset.warrantyStatus,
        // lat: asset.geoLocation?.lat,
        // lng: asset.geoLocation?.lng,
      },
      driver: props.assistance?.driver || {
        name: "",
        license: "",
        email: "",
        // phone: "",
      },
      occurrence: {
        ...props.assistance?.occurrence,
        customer: props.assistance?.occurrence?.customer ?? "",
        assistanceType: props.assistance?.occurrence?.assistanceType ?? "",
        contactType: props.assistance?.occurrence?.contactType ?? "",
        origin: props.assistance?.occurrence?.origin ?? "",
        subject: props.assistance?.occurrence?.subject ?? "",
        mainOccurrence: props.assistance?.occurrence?.mainOccurrence ?? "",
        customerRequest: props.assistance?.occurrence?.customerRequest ?? "",
        dtcs: props.assistance?.occurrence?.dtcs ?? [],
        diagnosis: props.assistance?.occurrence?.diagnosis ?? "",
        loadWeight: props.assistance?.occurrence?.loadWeight ?? 0,
      },
      priority: props.assistance?.priority ?? priority,
      occurType: props.assistance?.occurType || "A",
    });
  };

  const removeAsset = () => {
    setAssetId("");
    props.setAssistance({
      ...props.assistance,
      asset: undefined,
      driver: props.assistance?.driver || {
        name: "",
        license: "",
        email: "",
        // phone: "",
      },
      occurrence: {
        ...props.assistance?.occurrence,
        customer: props.assistance?.occurrence?.customer ?? "",
        contactType: props.assistance?.occurrence?.contactType ?? "",
        origin: props.assistance?.occurrence?.origin ?? "",
        subject: props.assistance?.occurrence?.subject ?? "",
        mainOccurrence: props.assistance?.occurrence?.mainOccurrence ?? "",
        customerRequest: props.assistance?.occurrence?.customerRequest ?? "",
        dtcs: props.assistance?.occurrence?.dtcs ?? [],
        diagnosis: props.assistance?.occurrence?.diagnosis ?? "",
        loadWeight: props.assistance?.occurrence?.loadWeight ?? 0,
        assistanceType: props.assistance?.occurrence?.assistanceType ?? "",
      },
      priority: props.assistance?.priority ?? priority,
      occurType: props.assistance?.occurType || "A",
      activation: undefined,
    });
  };

  useEffect(() => {
    setLocalAssistance(props.assistance);
  }, [props.assistance]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      props.setAssistance(localAssistance ?? ({} as MechanicalAssistance));
    }, 300);

    return () => clearTimeout(timeout);
  }, [localAssistance]);

  const setAssistanceAttributeValue = (key: string, value: any) => {
    setLocalAssistance(
      (prev) =>
        ({
          ...prev,
          [key]: value,
        } as MechanicalAssistance)
    );
  };

  const isValidForm = (): boolean => {
    const assistance = props.assistance;
    return !!(
      assistance?.priority &&
      assistance?.occurType &&
      assistance?.occurrence?.customer &&
      assistance?.asset?.type &&
      assistance?.occurrence?.contactType &&
      assistance?.occurrence?.requestedCountry &&
      assistance?.driver?.name &&
      assistance?.driver?.email &&
      assistance?.occurrence?.hasBound !== undefined &&
      assistance?.occurrence?.origin &&
      assistance?.occurrence?.subject &&
      assistance?.occurrence?.mainOccurrence &&
      assistance?.occurrence?.diagnosis &&
      assistance?.occurrence?.loadWeight
    );
  };

  const save = async () => {
    setSaveLoading(true);
    try {
      if (props.assistanceId) {
        await updateMechanicalAssistance(props.assistanceId, props.assistance!);
      } else {
        await openMechanicalAssistance(props.assistance!, userProfile);
      }

      setSaveLoading(false);
      navigate("/control-tower/requests/mechanical-assistance");
    } catch (error: any) {
      console.error("Erro ao salvar:", error);
      setSaveLoading(false);
      setErrorDialog({
        show: true,
        title: "Erro ao salvar socorro mecânico",
        body: error.message,
      });
    }
  };

  const addActivation = async () => {
    const vehicleLocation = await getAddressByGeoLocation(
      props.assistance?.asset?.geoLocation?.lat,
      props.assistance?.asset?.geoLocation?.lng
    );
    setAssistanceAttributeValue("activation", {
      expectedStartDate: new Date(),
      expectedEndDate: new Date(new Date().getTime() + 4 * 60 * 60 * 1000),
      dealership: {
        id: "",
        name: "",
        phone: "",
        email: "",
      },
      vehicleLocation: {
        street: vehicleLocation?.address,
        neighbourhood: vehicleLocation?.neighborhood,
        city: vehicleLocation?.city,
        state: vehicleLocation?.state,
        latitude: props.assistance?.asset?.geoLocation?.lat,
        longitude: props.assistance?.asset?.geoLocation?.lng,
      },
      status: "",
      steps: [],
    });

    props.setStep(2);
  };

  return {
    loading,
    saveLoading,
    assetId,
    setAssetId,
    filteredAssets,
    setFilteredAssets,
    setPriority,
    errorDialog,
    setErrorDialog,
    filterAssets,
    chooseAsset,
    removeAsset,
    setAssistanceAttributeValue,
    isValidForm,
    save,
    addActivation,
  };
};

export interface IDealershipProps {
  setStep: (step: number) => void;
  assistance?: MechanicalAssistance | null;
  setAssistance: (assistance: MechanicalAssistance) => void;
}

export const useMechanicalAssistanceFormDealership = (
  props: IDealershipProps
) => {
  const [activeTab, setActiveTab] = useState<"favoritesTab" | "dealershipTab">("dealershipTab");
  const [showSearchConcessionaria, setShowSearchConcessionaria] =
    useState<boolean>(false);
  const [enableLocation, setEnableLocation] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<Dealership[]>([]);
  const [dealerships, setDealerships] = useState<Dealership[]>([]);
  const [searchDealershipTerm, setSearchDealershipTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const [assetGeoLocation, setAssetGeoLocation] = useState<AssetGeoLocation>();

  const [addressForm, setAddressForm] = useState<
    Record<"address" | "neighborhood" | "state" | "city", string>
  >({
    address: props.assistance?.activation?.dealership?.address ?? "",
    neighborhood: props.assistance?.activation?.dealership?.neighborhood ?? "",
    state: props.assistance?.activation?.dealership?.state ?? "",
    city: props.assistance?.activation?.dealership?.city ?? "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const favorites = await fetchFavoritesDealerships();
      setFavorites(favorites);
    };

    fetchData();

    if (
      props.assistance?.asset?.geoLocation?.lat &&
      props.assistance?.asset?.geoLocation?.lng
    ) {
      updateAddress();
      setAssetGeoLocation(props.assistance?.asset?.geoLocation);
    } else {
      setEnableLocation(true);
    }
  }, []);

  const getFavoritesDealerships = async () => {
    const favorites = await fetchFavoritesDealerships();
    setFavorites(favorites);
  };

  const getDealershipsByGeolocation = async (liveLocation?: boolean) => {
    const dealerships = await fetchDealershipsByGeolocation(
      (liveLocation
        ? assetGeoLocation?.lat
        : props.assistance?.asset?.geoLocation?.lat) || -23.550573750495325,
      (liveLocation
        ? assetGeoLocation?.lng
        : props.assistance?.asset?.geoLocation?.lng) || -46.64411772565403
    );
    setDealerships(dealerships);
  };

  const getDealershipsByStateAndCity = async () => {
    const dealerships = await fetchDealershipsByStateAndCity(
      addressForm.state.split("_")[1],
      addressForm.city
    );
    setDealerships(dealerships);
  };

  const updateGeoLocation = async (city: string) => {
    const geoLocation = await getGeoLocationByAddress(
      `${addressForm.address}, ${addressForm.neighborhood}, ${city}, ${
        addressForm.state.split("_")[1]
      }`
    );
    if (props.assistance?.asset?.id) {
      props.setAssistance({
        ...props.assistance,
        asset: {
          ...props.assistance.asset,
          geoLocation: {
            lat: geoLocation.lat,
            lng: geoLocation.lng,
          },
        },
        occurType: props.assistance?.occurType || "A",
      });
    }
  };

  const updateAddress = async (liveLocation?: boolean) => {
    const address = await getAddressByGeoLocation(
      liveLocation
        ? assetGeoLocation?.lat
        : props.assistance?.asset?.geoLocation?.lat,
      liveLocation
        ? assetGeoLocation?.lng
        : props.assistance?.asset?.geoLocation?.lng
    );

    setAddressForm({
      address: address.address,
      neighborhood: address.neighborhood,
      city: address.city,
      state: address.state,
    });

    if (liveLocation && props.assistance?.asset?.id) {
      props.setAssistance({
        ...props.assistance,
        asset: {
          ...props.assistance.asset,
          geoLocation: assetGeoLocation,
        },
      });
    }

    if (
      props.assistance?.asset?.geoLocation?.lat &&
      props.assistance?.asset?.geoLocation?.lng
    )
      await getDealershipsByGeolocation();
    else if (liveLocation && assetGeoLocation?.lat && assetGeoLocation?.lng)
      await getDealershipsByGeolocation(true);
    else await getDealershipsByStateAndCity();
  };

  const chooseDealership = async () => {
    setLoading(true);
    if (!showSearchConcessionaria) {
      if (
        props.assistance?.asset?.geoLocation?.lat &&
        props.assistance?.asset?.geoLocation?.lng
      )
        await getDealershipsByGeolocation();
      else await getDealershipsByStateAndCity();
    }

    setShowSearchConcessionaria(!showSearchConcessionaria);
    setLoading(false);
  };

  const handleSetEnableLocation = (value: boolean) => {
    setEnableLocation(value);
    if (!value) {
      updateAddress(true);
    } else {
      setAddressForm({ address: "", neighborhood: "", state: "", city: "" });
      if (props.assistance?.asset?.id) {
        props.setAssistance({
          ...props.assistance,
          asset: {
            ...props.assistance.asset,
            geoLocation: {
              lat: 0,
              lng: 0,
            },
          },
        });
      }
    }
    setShowSearchConcessionaria(false);
  };

  return {
    assetGeoLocation,
    activeTab,
    setActiveTab,
    showSearchConcessionaria,
    setShowSearchConcessionaria,
    enableLocation,
    handleSetEnableLocation,
    favorites,
    dealerships,
    searchDealershipTerm,
    setSearchDealershipTerm,
    addressForm,
    setAddressForm,
    loading,
    getFavoritesDealerships,
    updateGeoLocation,
    chooseDealership,
  };
};
