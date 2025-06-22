import RoutingV2ApiService from "../services/routingV2Api";
import { getLatLng } from "../services/hereMapsService";

export const createRoute = async (
    origin: string,
    destination: string,
    routeName: string,
    responsibleId: string
): Promise<{ wasCreated: boolean, routeId: string, error?: string }> => {
    const originLatLng = await getLatLng(origin);
    const destinationLatLng = await getLatLng(destination);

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
            "responsibleId": responsibleId,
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

export interface Route {
    id: string;
    name: string;
    origin: string;
    originGeoLocation: {
        lat: number;
        lng: number;
    };
    destination: string;
    destinationGeoLocation: {
        lat: number;
        lng: number;
    };
}

export const getRoute = async (routeId: string): Promise<{ wasCreated: boolean, route: Route | null, error?: string }> => {
    const routingV2ApiService = new RoutingV2ApiService();
    const response = await routingV2ApiService.get<any>(`/routes/route/${routeId}`);
    if (response.status < 300) {
        const data = response.data.data.result;

        return {
            wasCreated: true,
            route: {
                id: data.id,
                name: data.routeName,
                origin: data.originRoute.address.label,
                originGeoLocation: {
                    lat: data.originRoute.lat,
                    lng: data.originRoute.lng
                },
                destination: data.destinyRoute.address.label,
                destinationGeoLocation: {
                    lat: data.destinyRoute.lat,
                    lng: data.destinyRoute.lng
                }
            }
        }
    } else {
        return {
            wasCreated: false,
            route: null,
            error: "Erro ao buscar rota"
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