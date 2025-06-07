export const barChartData = [
    { label: "Chamado", value: 95, step: "CALL" },
    { label: "Triagem", value: 92, step: "SCREENING" },
    { label: "Deslocamento", value: 30, step: "DISPLACEMENT" },
    { label: "2º Diagnose", value: 76, step: "SECOND_DIAGNOSIS" },
    { label: "Remoção", value: 65, step: "REMOVAL" },
    { label: "3º Diagnose", value: 48, step: "THIRD_DIAGNOSIS" },
    { label: "4º Diagnose", value: 33, step: "FOURTH_DIAGNOSIS" },
    { label: "Análise garantia", value: 40, step: "ANALYSIS_WARRANTY" },
    { label: "Ok do cliente", value: 37, step: "CUSTOMER_OK" },
    { label: "Peças", value: 34, step: "PARTS" },
    { label: "Peças em trânsito", value: 28, step: "PARTS_IN_TRANSIT" },
];

export const callsForClients: any[] = [
    { label: "Rodocentro", value: 32, color: "brand-info" },
    { label: "LogExpress", value: 29, color: "brand-info" },
    { label: "AlphaCarga", value: 26, color: "brand-info" },
    { label: "RápidoSul", value: 24, color: "brand-info" },
    { label: "MegaLog", value: 22, color: "brand-info" },
    { label: "ViaNorte", value: 20, color: "brand-info" },
    { label: "Movelog", value: 18, color: "brand-info" },
    { label: "CargoMax", value: 15, color: "brand-info" },
    { label: "TransLeste", value: 13, color: "brand-info" },
];

export const callsByModel: any[] = [
    { label: "Constellation 24.280", value: 45, color: "brand-secondary" },
    { label: "Delivery 11.180", value: 33, color: "brand-secondary" },
    { label: "Meteor 28.460", value: 27, color: "brand-secondary" },
    { label: "Constellation 31.320", value: 25, color: "brand-secondary" },
    { label: "Delivery 9.170", value: 22, color: "brand-secondary" },
    { label: "Worker 17.210", value: 20, color: "brand-secondary" },
    { label: "Constellation 19.330", value: 18, color: "brand-secondary" },
    { label: "Delivery Express", value: 16, color: "brand-secondary" },
    { label: "Worker 13.180", value: 13, color: "brand-secondary" },
];

export const callsByLegislation: any[] = [
    { label: "Euro 6", value: 31, color: "brand-primary" },
    { label: "Euro 5", value: 27, color: "brand-primary" },
    { label: "Euro 4", value: 21, color: "brand-primary" },
    { label: "Elétrico", value: 19, color: "brand-primary" },
];

export const callsByCity: any[] = [
    { label: "São Paulo (SP)", value: 36, color: "color-map-marker-geofence" },
    {
        label: "Belo Horizonte (MG)",
        value: 32,
        color: "color-map-marker-geofence",
    },
    { label: "Curitiba (PR)", value: 29, color: "color-map-marker-geofence" },
    { label: "Salvador (BA)", value: 25, color: "color-map-marker-geofence" },
    {
        label: "Rio de Janeiro (RJ)",
        value: 23,
        color: "color-map-marker-geofence",
    },
    { label: "Porto Alegre (RS)", value: 21, color: "color-map-marker-geofence" },
    { label: "Campinas (SP)", value: 18, color: "color-map-marker-geofence" },
    { label: "Recife (PE)", value: 15, color: "color-map-marker-geofence" },
    { label: "Goiânia (GO)", value: 12, color: "color-map-marker-geofence" },
];

export const callsByState: any[] = [
    { label: "SP", value: 34, color: "color-warmup-salmon" },
    { label: "MG", value: 30, color: "color-warmup-salmon" },
    { label: "PR", value: 27, color: "color-warmup-salmon" },
    { label: "BA", value: 25, color: "color-warmup-salmon" },
    { label: "RJ", value: 22, color: "color-warmup-salmon" },
    { label: "RS", value: 20, color: "color-warmup-salmon" },
    { label: "SC", value: 18, color: "color-warmup-salmon" },
    { label: "GO", value: 16, color: "color-warmup-salmon" },
    { label: "PE", value: 14, color: "color-warmup-salmon" },
];

export const callByGroup: any[] = [
    {
        id: "bravo-header",
        grupo: "Bravo",
        unidade: "",
        quantidade: 10,
        isGrupo: true,
        items: [
            { name: "010993- Bvr", qtd: 3 },
            { name: "010593- Bvr", qtd: 3 },
            { name: "01095- Bvr", qtd: 3 },
            { name: "010943- Bvr", qtd: 1 },
        ]
    },
    {
        id: "rezende-header",
        grupo: "Rezende",
        unidade: "",
        quantidade: 5,
        isGrupo: true,
        items: [
            { name: "010993- Rzde", qtd: 4 },
        ]
    },
];