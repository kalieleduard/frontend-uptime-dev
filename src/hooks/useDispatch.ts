import { useEffect, useState } from "react";
import { Occurrence, OccurrenceDispatch } from "../models/occurrence";
import useDealership from "./useDealership";
import { Dealership } from "../models/dealership";
import { fetchDealershipsByGeolocation, fetchDealershipsByName, fetchDealershipsByStateAndCity } from "../api/fetchDealerships";
import { debounce } from "lodash";
import { getAddressByGeoLocation, getGeoLocationByAddress } from "../services/assetService";
import { createRoute, getRoute, Route } from "../api/routing";
import { fetchOccurrence } from "../api/fetchOccurence";
import { useDrivers } from "./useDrivers";
import { states } from "../utils/locationUtils";

export const reasonsRefusalOptions = [
    { id: "NO_RESOURCE", label: "Não possui recursos" },
    { id: "NO_PARTS", label: "Não possui peças" },
    { id: "NO_STAFF", label: "Não possui técnico" },
    { id: "NA", label: "Outro" },
];

export const optionsOccurrenceType = [
    { id: "ASSISTANCE", label: "Socorro Mecânico" },
    { id: "WINCH", label: "Guincho" },
];

export const optionsPayer = [
    { id: "VOKS", label: "Volks|Total" },
    { id: "CHAME_VOLKS", label: "ChameVolks/MAN Service" },
    { id: "UNIFIED_REBOQUE", label: "Prestador Reboque Unificado" },
    { id: "SG", label: "SG (Sistema de Garantia)" },
    { id: "PENDING_ANALYSIS", label: "Pendente Análise Garantia" },
    { id: "OUT_OF_WARRANTY", label: "Fora de Garantia" },
    { id: "VOLKS_CONFIA", label: "VolksConfia" },
    { id: "EXPORTATION", label: "Exportação" },
    { id: "OTHER", label: "Outro" },
];

/**
 * Dipacth card
 */
interface DispatchProps {
    occurrence?: Occurrence | null;
    occurrenceDispatch: OccurrenceDispatch;
    cancelDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch, reason: string, description: string) => Promise<{ wasCanceled: boolean, error?: string, dispatch?: OccurrenceDispatch }>;
    status?: string;
    persona?: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP';
}
export function useDispatch(props: DispatchProps) {
    const { getDealershipByDN } = useDealership();
    const [dealership, setDealership] = useState<Dealership | null>(null);

    const { drivers } = useDrivers();

    const [route, setRoute] = useState<Route | null>(null);
    const [showCancelReasonDialog, setShowCancelReasonDialog] = useState<boolean>(false);

    useEffect(() => {
        if (props.occurrence?.dealershipDn) {
            getDealershipByDN(props.occurrenceDispatch.dn ?? props.occurrence.dealershipDn).then((dealership) => {
                if (dealership) {
                    setDealership(dealership);
                }
            });
        }
    }, [props.occurrence?.dealershipDn, props.occurrenceDispatch.dn]);

    useEffect(() => {
        if (props.occurrenceDispatch.route) {
            getRoute(props.occurrenceDispatch.route).then(({ route, error }) => {
                if (route) {
                    setRoute(route);
                } else {
                    setRoute(null);
                }
            });
        }
    }, [props.occurrenceDispatch.route]);

    const [showCancelDialog, setShowCancelDialog] = useState(false);

    const statusColor = (status: string) => {
        switch (status) {
            case "Indisponível para atendimento":
                return "#AB2A34";
            case "Aguardando concessionária":
                return "#428AC9";
            default:
                return "#10B981";
        }
    }

    const [newStatus, setNewStatus] = useState<string>(props.status ?? "");
    const [newRefusal, setNewRefusal] = useState<{ reason: string, description: string } | null>({ reason: props.occurrenceDispatch.reasonRefusal ?? "", description: props.occurrenceDispatch.descriptionRefusal ?? "" });
    const [newDriverName, setNewDriverName] = useState<string | null>(props.occurrenceDispatch.driver ?? null);

    useEffect(() => {
        setNewStatus(props.status ?? "");
    }, [props.status]);

    return {
        optionsOccurrenceType,
        dealership,
        route,
        statusColor,
        newStatus,
        setNewStatus,
        showCancelDialog,
        setShowCancelDialog,
        showCancelReasonDialog,
        setShowCancelReasonDialog,
        newRefusal,
        setNewRefusal,
        drivers,
        newDriverName,
        setNewDriverName,
        optionsPayer,
    }
}

/**
 * Dispatch form
 */
interface DispatchFormProps {
    occurrence?: Occurrence | null;
    addDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch) => Promise<{ wasCreated: boolean, error?: string, dispatch?: OccurrenceDispatch }>;
    dispatches: OccurrenceDispatch[];
    updateDispatchList: (dispatch: OccurrenceDispatch) => void;
    persona?: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP';
}
export function useDispatchForm(props: DispatchFormProps) {
    const optionsReleasePayment = [
        { id: "true", label: "Sim" },
        { id: "false", label: "Não" },
    ];

    const [loading, setLoading] = useState(false);
    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [errorDialogBody, setErrorDialogBody] = useState<string>("");
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    const [showChooseDealershipDialog, setShowChooseDealershipDialog] = useState(false);

    const [dispatchForm, setDispatchForm] = useState<{
        occurrenceType?: string;
        payer?: string;
        releasePayment?: string;
    }>({
        occurrenceType: undefined,
        payer: undefined,
        releasePayment: undefined,
    });

    const handleAddDispatch = async (dn: string, route: string) => {
        if (!props.occurrence || !props.addDispatch) {
            setShowErrorDialog(true);
            setErrorDialogBody("Ocorrência não encontrada");
            return;
        }

        setLoading(true);
        const { wasCreated, error, dispatch } = await props.addDispatch(props.occurrence, {
            occurrenceType: dispatchForm.occurrenceType,
            payer: dispatchForm.payer,
            authorizePayment: dispatchForm.releasePayment === "true",
            dn,
            route,
        });
        if (dispatch) {
            setShowSuccessDialog(true);
            props.updateDispatchList(dispatch);
        } else {
            setShowErrorDialog(true);
            setErrorDialogBody(error ?? "Erro ao atribuir acionamento");
        }
        setLoading(false);
    }

    return {
        optionsOccurrenceType,
        optionsPayer,
        optionsReleasePayment,
        loading,
        showErrorDialog,
        errorDialogBody,
        showSuccessDialog,
        setShowErrorDialog,
        setShowSuccessDialog,
        dispatchForm,
        setDispatchForm,
        handleAddDispatch,
        showChooseDealershipDialog,
        setShowChooseDealershipDialog,
    };
}

/**
 * Dispatch choose dealership
 */
interface AddressForm {
    address: string;
    neighborhood: string;
    city: string;
    state: string;
}
export function useDispatchChooseDealership(props: { show: boolean, responsibleId: string }) {
    const [loading, setLoading] = useState<boolean>(false);
    const [saveLoading, setSaveLoading] = useState<boolean>(false);
    const [addressForm, setAddressForm] = useState<AddressForm>({ address: "", neighborhood: "", city: "", state: "" });
    const [addressGeoLocation, setAddressGeoLocation] = useState<{ lat: number, lng: number }>({ lat: -23.550573750495325, lng: -46.64411772565403 });
    const [showSearchDealership, setShowSearchDealership] = useState<boolean>(false);
    const [searchDealership, setSearchDealership] = useState<boolean>(false);
    const [searchDealershipTerm, setSearchDealershipTerm] = useState("");
    const [dealerships, setDealerships] = useState<Dealership[]>([]);

    const [dealershipSelected, setDealershipSelected] = useState<{ dn: string, address: string } | null>(null);

    const [createRouteError, setCreateRouteError] = useState<string | null>(null);

    const [enableLocation, setEnableLocation] = useState(false);
    const [assetGeoLocation, setAssetGeoLocation] = useState<{ lat: number; lng: number } | null>(null);

    useEffect(() => {
        setAddressForm({ address: "", neighborhood: "", city: "", state: "" });
    }, [props.show]);

    const searchDealerships = async (city?: string, state?: string) => {
        if(city && state) {
            setLoading(true);
            const stateToUser = state ? states.find(s => s.name === state)?.state : null;
            const dealerships = await fetchDealershipsByStateAndCity(stateToUser ?? '', city);
            setLoading(false);
            setDealerships(dealerships);
            setSearchDealership(true);
        } else if (addressForm.state && addressForm.city) {
            setLoading(true);
            const dealerships = addressGeoLocation.lat && addressGeoLocation.lng ?
                await fetchDealershipsByGeolocation(addressGeoLocation.lat, addressGeoLocation.lng) :
                await fetchDealershipsByStateAndCity(addressForm.state.split("_")[1], addressForm.city);
            setLoading(false);
            setDealerships(dealerships);
            setSearchDealership(true);
        }
    }

    useEffect(() => {
        const updateGeoLocation = debounce(async () => {
            if (addressForm.address && addressForm.neighborhood && addressForm.city && addressForm.state) {
                const newAddress = `${addressForm.address}, ${addressForm.neighborhood}, ${addressForm.city}, ${addressForm.state}`;
                const newAddressGeoLocation = await getGeoLocationByAddress(newAddress);
                setAddressGeoLocation(newAddressGeoLocation);
                setSearchDealership(false);
                setShowSearchDealership(true);
            }
        }, 1000);

        setShowSearchDealership(false);
        updateGeoLocation();

        return () => {
            updateGeoLocation.cancel();
        };
    }, [addressForm]);

    const createRoutingRoute = async (): Promise<string | null> => {
        if (!dealershipSelected) {
            setCreateRouteError("Concessionária não selecionada");
            return null;
        }

        const origin = dealershipSelected.address;
        const destination = await getAddressByGeoLocation(addressGeoLocation.lat, addressGeoLocation.lng);

        const { wasCreated, routeId, error } = await createRoute(origin, `${destination.address}, ${destination.neighborhood}, ${destination.city}, ${destination.state}`, `Acionamento ${new Date().toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`, props.responsibleId);
        if (wasCreated) {
            setCreateRouteError(null);
            return routeId;
        } else {
            setCreateRouteError(error ?? "Erro ao criar rota");
            return null;
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            const dealerships = await fetchDealershipsByName(searchDealershipTerm);
            setDealerships(dealerships);
        }

        if(searchDealershipTerm?.length > 2) fetchData();
    }, [searchDealershipTerm]);

    return {
        loading,
        saveLoading,
        setSaveLoading,
        addressForm,
        setAddressForm,
        addressGeoLocation,
        searchDealership,
        searchDealershipTerm,
        setSearchDealershipTerm,
        dealerships,
        setDealershipSelected,
        dealershipSelected,
        searchDealerships,
        createRouteError,
        setCreateRouteError,
        createRoutingRoute,
        showSearchDealership,
        enableLocation,
        setEnableLocation,
        assetGeoLocation,
        setAssetGeoLocation,
    }
}