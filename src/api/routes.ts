import RoutingV2ApiService from "../services/routingV2Api";
import { getLatLng } from "../services/hereMapsService";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";

export const createRoute = async (
    origin: string,
    destination: string,
    routeName: string,
): Promise<{ wasCreated: boolean, routeId: string, error?: string }> => {
    const originLatLng = await getLatLng(origin);
    const destinationLatLng = await getLatLng(destination);

    const userProfile = useSelector(getUserProfile);

    const routingV2ApiService = new RoutingV2ApiService();

    try {
        const response = await routingV2ApiService.post<{ status: string, data: { result: string } }>("/routes/rio/send", {
            "routeName": routeName,
            "originRoute": {
                "address": {
                    "label": origin
                },
                "addressStop": {
                    "label": origin
                },
                "lat": originLatLng?.lat,
                "lng": originLatLng?.lng
            },
            "destinyRoute": {
                "address": {
                    "label": destination
                },
                "addressStop": {
                    "label": destination
                },
                "lat": destinationLatLng?.lat,
                "lng": destinationLatLng?.lng
            },
            "rangeToleranceLimit": 0,
            "stops": [],
            "roadParameters": {
                "trafficConditions": "false",
                "avoidToll": false,
                "avoidRoad": false,
                "ignoreTrafficRestrictions": false
            },
            "vehicleVocationalInfo": {
                "height": 0,
                "width": 0,
                "comTotal": 0,
                "grossWeight": 0,
                "maxAxleLoad": 0,
                "numberOfAxles": 0,
                "trailerAxles": 0,
                "type": "TRUCK",
                "shippedHazardousGoods": ""
            },
            "costs": {
                "tollValue": "0",
                "operativeCosts": "0",
                "fuelAverageCosts": "0",
                "averageConsume": "0",
                "totalCosts": "0.00"
            },
            "responsibleId": userProfile?.sub?.split(":")[1],
            "status": true,
            "linkedVehicles": [],
            "responseHere": {
                "routes": []
            },
            "duration": "0h0min"
        });
        return response.status < 300 ? {
            wasCreated: true,
            routeId: response.data.data.result
        } : {
            wasCreated: false,
            routeId: "",
            error: "Erro ao criar rota"
        };
    } catch (error) {
        console.error(error);
        return {
            wasCreated: false,
            routeId: "",
            error: error instanceof Error ? error.message : "Erro ao criar rota"
        };
    }
}

export const createTrip = async (routeId: string, driverId: string, assetId: string, profileId: string, assetName: string, driverName: string, startDateTime: string): Promise<{ wasCreated: boolean, tripId: string, error?: string }> => {
    const routingV2ApiService = new RoutingV2ApiService();

    try {
        const response = await routingV2ApiService.post<{ status: string, data: { result: string } }>(`/routes/rio/send/trip/${routeId}`, {
            "linkedVehicles": [
                {
                    "driverId": driverId,
                    "assetId": assetId,
                    "routeId": routeId,
                    "profileId": profileId,
                    "assetName": assetName,
                    "driverName": driverName,
                    "startDateTime": startDateTime
                }
            ]
        });
        return response.status < 300 ? {
            wasCreated: true,
            tripId: response.data.data.result
        } : {
            wasCreated: false,
            tripId: "",
            error: "Erro ao criar viagem"
        };
    } catch (error) {
        console.error(error);
        return {
            wasCreated: false,
            tripId: "",
            error: error instanceof Error ? error.message : "Erro ao criar viagem"
        };
    }
}