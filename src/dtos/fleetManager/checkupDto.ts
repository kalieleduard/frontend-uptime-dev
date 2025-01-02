import { Checkup } from "../../models/fleetManager/checkup";

export const CheckupDto = (data: any): Checkup => {
    return {
        id: data.id,
        name: data.checkupType.name,
        description: data.desc,
        odometer: data.range.start,
        hourmeter: null,
        services: data.checkupType.services,
        aditionalServices: [
            {
                id: 'fluid-analysis',
                name: 'Análise de fluído (Predic)',
                price: 50
            },
            {
                id: 'filter-cleaning',
                name: 'Limpeza de filtro (Limpar Auto)',
                price: 10
            },
            {
                id: 'break-cleaning',
                name: 'Limpeza de freios (Limpar Auto)',
                price: 60
            },
            {
                id: 'oxi-sanitization',
                name: 'Oxisanitização (Motran)',
                price: 10
            },
        ]
        // aditionalServices: data.compls.map((compl: any) => ({
        //     id: compl.id,
        //     name: compl.name,
        //     price: compl.price ?? 0,
        // }))
    };
}