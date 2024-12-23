import axios from "axios";
import { AssetGeoLocation } from "../../models/fleetManager/asset";

export const getGeoLocationByAddress = async (address: string): Promise<AssetGeoLocation> => {
    const apiKey = import.meta.env.VITE_HERE_MAPS_API_KEY;
  const url = `https://geocode.search.hereapi.com/v1/geocode?q=${encodeURIComponent(address)}&apiKey=${apiKey}`;
  
  try {
    const response = await axios(url);
    const data = response.data;
    
    if (data.items && data.items.length > 0) {
      const location = data.items[0].position;
      
      return {
        lat: location.lat,
        lng: location.lng,
      };
    } else {
      console.log("Nenhuma localização encontrada para o endereço.");
      return {
        lat: 0,
        lng: 0,
    };
    }
  } catch (error) {
    console.error("Erro ao buscar geolocalização:", error);
    return {
      lat: 0,
      lng: 0,
    };
  }
}