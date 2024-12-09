import { Driver } from "../models/driver";

export const driverDto = (data: any): Driver => {
    return {
        id: data.id,
        name: data.name,
        license: data.license,
        email: data.email,
        phone: data.phone
    };
}