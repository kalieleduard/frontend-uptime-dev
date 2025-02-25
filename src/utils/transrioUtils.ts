import { transrioSheet } from "../data/transrio-sheet";

const getGroupById = (groupId: number): string => {
    const groups = getGroupOptions();

    const group = groups.find((group) => parseInt(group.id) === groupId);
    return group ? group.label : "";
};

export const getGroupByChassis = (chassis: string): string => {
    const data = transrioSheet.find((item) => item.chassis === chassis);
    if(!data) return '-';
    return getGroupById(data.group);
}

export const getGroupIdByChassis = (chassis: string): string => {
    const data = transrioSheet.find((item) => item.chassis === chassis);
    if(!data) return '';
    return data.group.toString();
}

export const getModelByChassis = (chassis: string): string => {
    const data = transrioSheet.find((item) => item.chassis === chassis);
    if(!data) return '-';
    return data.model;
}

export const getModelCodeByChassis = (chassis: string): string => {
    const data = transrioSheet.find((item) => item.chassis === chassis);
    if(!data) return '';
    return data.model_code;
}

export const getModelOptions = () => {
    const models = transrioSheet.map((item) => ({ id: item.model_code, label: item.model}));
    const uniqueModels = Array.from(new Set(models.map((model) => model.id)))
        .map((id) => {
            return models.find((model) => model.id === id);
        });

    return uniqueModels;
}

export const getGroupOptions = () => {
    return  [
        {
            id: '1',
            label: "Rodoviário",
        },
        {
            id: '2',
            label: "Misto",
        },
        {
            id: '3',
            label: "Severo",
        },
        {
            id: '4',
            label: "Especial",
        },
    ];
}