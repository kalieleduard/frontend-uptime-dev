import { Dealership } from "../../models/dealership/dealership";

export const dealershipDto = (data: any): Dealership => {
    return {
        id: data?.id ?? '',
        name: data?.name ?? '',
        address: data?.address ?? ''
    };
}