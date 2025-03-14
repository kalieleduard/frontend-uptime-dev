import { Checkup } from "../models/checkup";

export const CheckupDto = (data: any): Checkup => {
    return {
        id: data.id,
        name: `Revisão de ${data.range.start.toLocaleString('pt-BR')} km`, //data.checkupType.name,
        description: `Revisão de ${data.range.start.toLocaleString('pt-BR')} km`, //data.desc,
        odometer: data.range.start,
        hourmeter: null,
        services: data.checkupType.services ?? [],
        aditionalServices: data.compls.map((compl: any) => ({
            id: compl.id,
            name: compl.name,
            price: compl.price ?? 0,
        })),
        parts: data.parts,
    };
}