import {
  OccurrenceDto,
  SummaryOccurrenceDto,
} from "../../../../../../dtos/occurrenceDto";
import {
  Occurrence,
  OccurrenceStep,
} from "../../../../../../models/occurrence";
import { create } from "zustand";
import { mockOccurrenceToJson } from "../components/form/utils/occurrence-to-json";

export const occurrenceListMock = [
  // {
  //   "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890aa",
  //   "currentStep": "Triagem",
  //   "criticality": 3,
  //   "osNumber": "OS123456",
  //   "osDtOpenAt": "2024-06-01T10:00:00Z",
  //   "createdBy": "user1",
  //   "literatureTroubleshooting": "Manual ABC",
  //   "literatureDiagnosis": "Manual DEF",
  //   "country": "BR",
  //   "occurrenceType": "assistance",
  //   "tasNumber": "TAS987654",
  //   "tasStatus": "ABERTA",
  //   "timeOpenProtocol": "00:30",
  //   "source": "APP",
  //   "hasLink": true,
  //   "mainOccurrence": false,
  //   "estimateTimeRepair": "2h",
  //   "solutionProposed": "Troca de peça X",
  //   "mechanicLocation": "Oficina A",
  //   "towTruckLocation": "Pátio B",
  //   "checklist": "OK",
  //   "customer": 101,
  //   "renter": 201,
  //   "emissionStandard": "Euro VI",
  //   "scheduleUuid": "sched-001",
  //   "protocolNumber": "prot-001",
  //   "occurrenceVehicle": {
  //     "chassis": "9BWZZZ377VT004251",
  //     "model": "Constellation 24.280",
  //     "licensePlate": "ABC1D23",
  //     "vehicleType": "Caminhão",
  //     "name": "Caminhão 1",
  //     "year": 2022,
  //     "odometer": 120000,
  //     "hourMeter": 3500,
  //     "payloadType": "Carga seca",
  //     "maximumPayload": "24000kg",
  //     "criticalPayload": "Sim",
  //     "stopped": true,
  //     "street": "Rua das Oficinas, 100",
  //     "neighbourhood": "Industrial",
  //     "city": "São Paulo",
  //     "state": "SP",
  //     "latitude": -23.55052,
  //     "longitude": -46.633308
  //   },
  //   "occurrenceDriver": {
  //     "name": "João da Silva",
  //     "driverLicenseNumber": "12345678900",
  //     "phone": "+5511999999999",
  //   },
  //   "occurrenceDealership": {
  //     "dn": 301,
  //     "name": "Concessionária XPTO",
  //     "cellNumber": "+5511988888888",
  //     "area": "Zona Sul",
  //     "address": "Av. das Nações, 500"
  //   },
  //   "occurrenceModules": [
  //     { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
  //     { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
  //   ],
  //   "occurrenceStep": [
  //     {
  //       "uuid": "step-001",
  //       "name": "Chamado",
  //       "step": "CALL",
  //       "report": "Chegada ao local",
  //       "observation": "Tudo certo",
  //       "dtStart": "2025-05-22T10:10:00Z",
  //       "dtEnd": "2025-05-22T10:40:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30",
  //     },
  //     {
  //       "uuid": "step-002",
  //       "name": "Triagem",
  //       "step": "SCREENING",
  //       "report": "Diagnóstico realizado",
  //       "observation": "Necessário troca de peça",
  //       "dtStart": "2025-05-22T10:45:00Z",
  //       "dtEnd": "2025-05-22T11:15:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30"
  //     },
  //     {
  //       "uuid": "step-003",
  //       "name": "Deslocamento",
  //       "step": "DISPLACEMENT",
  //       "report": "Chegada ao local",
  //       "observation": "Tudo certo",
  //       "dtStart": "2025-05-22T11:15:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30"
  //     }
  //   ],
  //   "occurrencePartOrder": {
  //     "dtEstimate": "2025-06-01T12:00:00Z",
  //     "dtDeliveryEstimate": "2025-06-02T12:00:00Z",
  //     "status": "PENDENTE",
  //     "orderNumber": "PO123",
  //     "statusOrder": "AGUARDANDO"
  //   },
  //   "occurrenceParts": [
  //     { "partOrderId": 1, "partNumber": "VW123456", "quantity": 2 }
  //   ],
  //   "dispatch": {
  //     "status": "ENVIADO",
  //     "dn": 301
  //   },
  //   "createdAt": "2025-05-22T10:10:00Z",
  //   "updatedAt": "2025-05-22T11:15:00Z"
  // },
  // {
  //   "id": 2,
  //   "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890ab",
  //   "accountUuid": "acc-001",
  //   "currentStep": "Triagem",
  //   "criticality": 2,
  //   "osNumber": "OS123457",
  //   "osDtOpenAt": "2024-06-01T10:00:00Z",
  //   "createdBy": "user2",
  //   "literatureTroubleshooting": "Manual DEF",
  //   "literatureDiagnosis": "Manual GHI",
  //   "country": "BR",
  //   "occurrenceType": "tow",
  //   "tasNumber": "TAS987655",
  //   "tasStatus": "ABERTA",
  //   "timeOpenProtocol": "00:30",
  //   "source": "APP",
  //   "hasLink": true,
  //   "mainOccurrence": false,
  //   "estimateTimeRepair": "2h",
  //   "solutionProposed": "Troca de peça Y",
  //   "mechanicLocation": "Oficina B",
  //   "towTruckLocation": "Pátio C",
  //   "checklist": "OK",
  //   "customer": 102,
  //   "renter": 202,
  //   "emissionStandard": "Euro VI",
  //   "scheduleUuid": "sched-002",
  //   "protocolNumber": "prot-002",
  //   "occurrenceVehicle": {
  //     "chassis": "9BWZZZ377VT004252",
  //     "model": "Constellation 24.280",
  //     "licensePlate": "DEF2E34",
  //     "vehicleType": "Caminhão",
  //     "name": "Caminhão 2",
  //     "year": 2022,
  //     "odometer": 120000,
  //     "hourMeter": 3500,
  //     "payloadType": "Carga seca",
  //     "maximumPayload": "24000kg",
  //     "criticalPayload": "Sim",
  //     "stopped": true,
  //     "street": "Rua das Oficinas, 100",
  //     "neighbourhood": "Industrial",
  //     "city": "São Paulo",
  //     "state": "SP",
  //     "latitude": -23.55052,
  //     "longitude": -46.633308
  //   },
  //   "occurrenceDriver": {
  //     "name": "Maria Oliveira",
  //     "driverLicenseNumber": "12345678901",
  //     "phone": "+5511999999998",
  //     "checkInDriver": "Rua das Oficinas, 100",
  //   },
  //   "occurrenceDealership": {
  //     "dn": 302,
  //     "name": "Concessionária YPTO",
  //     "cellNumber": "+5511988888888",
  //     "area": "Zona Norte",
  //     "address": "Av. das Nações, 500"
  //   },
  //   "occurrenceModules": [
  //     { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
  //     { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
  //   ],
  //   "occurrenceStep": [
  //     {
  //       "uuid": "step-001",
  //       "name": "Chamado",
  //       "step": "CALL",
  //       "report": "Chegada ao local",
  //       "observation": "Tudo certo",
  //       "dtStart": "2025-05-22T10:10:00Z",
  //       "dtEnd": "2025-05-22T10:40:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30"
  //     },
  //     {
  //       "uuid": "step-002",
  //       "name": "Triagem",
  //       "step": "SCREENING",
  //       "report": "Diagnóstico realizado",
  //       "observation": "Necessário troca de peça",
  //       "dtStart": "2025-05-22T10:45:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30"
  //     }
  //   ],
  //   "occurrencePartOrder": {
  //     "id": 2,
  //     "idOccurrence": 2,
  //     "idOrder": 2,
  //     "dtEstimate": "2025-06-01T12:00:00Z",
  //     "dtDeliveryEstimate": "2025-06-02T12:00:00Z",
  //     "status": "PENDENTE",
  //     "orderNumber": "PO124",
  //     "statusOrder": "AGUARDANDO"
  //   },
  //   "occurrenceParts": [
  //     { "partOrderId": 2, "partNumber": "VW123457", "quantity": 1 }
  //   ],
  //   "dispatch": {
  //     "id": 2,
  //     "idOccurrence": 2,
  //     "status": "ENVIADO",
  //     "dn": 302
  //   },
  //   "createdAt": "2025-05-22T10:10:00Z",
  //   "updatedAt": "2025-05-22T10:45:00Z"
  // },
  // {
  //   "id": 3,
  //   "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890ac",
  //   "accountUuid": "acc-001",
  //   "currentStep": "Triagem",
  //   "criticality": 1,
  //   "osNumber": "OS123458",
  //   "osDtOpenAt": "2024-06-01T10:00:00Z",
  //   "createdBy": "user3",
  //   "literatureTroubleshooting": "Manual GHI",
  //   "country": "BR",
  //   "occurrenceType": "assistance",
  //   "tasNumber": "TAS987656",
  //   "tasStatus": "ABERTA",
  //   "timeOpenProtocol": "00:30",
  //   "source": "APP",
  //   "hasLink": true,
  //   "mainOccurrence": false,
  //   "estimateTimeRepair": "2h",
  //   "solutionProposed": "Troca de peça Z",
  //   "mechanicLocation": "Oficina C",
  //   "towTruckLocation": "Pátio D",
  //   "checklist": "OK",
  //   "customer": 103,
  //   "renter": 203,
  //   "emissionStandard": "Euro VI",
  //   "scheduleUuid": "sched-003",
  //   "protocolNumber": "prot-003",
  //   "occurrenceVehicle": {
  //     "chassis": "9BWZZZ377VT004253",
  //     "model": "Constellation 24.280",
  //     "licensePlate": "GHI3F45",
  //     "vehicleType": "Caminhão",
  //     "name": "Caminhão 3",
  //     "year": 2022,
  //     "odometer": 120000,
  //     "hourMeter": 3500,
  //     "payloadType": "Carga seca",
  //     "maximumPayload": "24000kg",
  //     "criticalPayload": "Sim",
  //     "stopped": true,
  //     "street": "Rua das Oficinas, 100",
  //     "neighbourhood": "Industrial",
  //     "city": "São Paulo",
  //     "state": "SP",
  //     "latitude": -23.55052,
  //     "longitude": -46.633308
  //   },
  //   "occurrenceDriver": {
  //     "name": "Pedro Santos",
  //     "driverLicenseNumber": "12345678902",
  //     "phone": "+5511999999997",
  //     "checkInDriver": "Rua das Oficinas, 100",
  //   },
  //   "occurrenceDealership": {
  //     "dn": 303,
  //     "name": "Concessionária ZPTO",
  //     "cellNumber": "+5511988888888",
  //     "area": "Zona Oeste",
  //     "address": "Av. das Nações, 500"
  //   },
  //   "occurrenceModules": [
  //     { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
  //     { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
  //   ],
  //   "occurrenceStep": [
  //     {
  //       "uuid": "step-001",
  //       "name": "Chamado",
  //       "step": "CALL",
  //       "report": "Chegada ao local",
  //       "observation": "Tudo certo",
  //       "dtStart": "2025-05-22T10:10:00Z",
  //       "latest": 0,
  //       "estimatedTime": "00:30"
  //     },
  //   ],
  //   "occurrencePartOrder": {
  //     "id": 3,
  //     "idOccurrence": 3,
  //     "idOrder": 3,
  //     "dtEstimate": "2025-06-01T12:00:00Z",
  //     "dtDeliveryEstimate": "2025-06-02T12:00:00Z",
  //     "status": "PENDENTE",
  //     "orderNumber": "PO125",
  //     "statusOrder": "AGUARDANDO"
  //   },
  //   "occurrenceParts": [
  //     { "partOrderId": 3, "partNumber": "VW123458", "quantity": 1 }
  //   ],
  //   "dispatch": {
  //     "id": 3,
  //     "idOccurrence": 3,
  //     "status": "ENVIADO",
  //     "dn": 303,
  //   },
  //   "createdAt": "2025-05-22T10:10:00Z",
  //   "updatedAt": "2025-05-22T10:10:00Z"
  // },
  // {
  //   "id": 4,
  //   "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890ad",
  //   "accountUuid": "acc-001",
  //   "occurrenceVehicle": {
  //     "chassis": "9BWZZZ377VT004254",
  //     "model": "Constellation 24.280",
  //     "licensePlate": "JKL4G56",
  //     "vehicleType": "Caminhão",
  //     "name": "Caminhão 4",
  //     "year": 2022,
  //     "odometer": 120000,
  //     "hourMeter": 3500,
  //     "payloadType": "Carga seca",
  //     "maximumPayload": "24000kg",
  //     "criticalPayload": "Sim",
  //     "stopped": true,
  //     "street": "Rua das Oficinas, 100",
  //     "neighbourhood": "Industrial",
  //     "city": "São Paulo",
  //     "state": "SP",
  //     "latitude": -23.55052,
  //     "longitude": -46.633308
  //   },
  //   "occurrenceDealership": {
  //     "dn": 304,
  //     "name": "Concessionária XPTO",
  //     "cellNumber": "+5511988888888",
  //     "area": "Zona Sul",
  //     "address": "Av. das Nações, 500"
  //   },
  //   "occurrenceDriver": {
  //     "name": "João da Silva",
  //     "driverLicenseNumber": "12345678900",
  //     "phone": "+5511999999999",
  //   },
  //   "createdAt": "2025-05-22T10:10:00Z",
  //   "updatedAt": "2025-05-22T10:10:00Z"
  // }
];

const useOccurrenceMock = create<{
  allOccurrences: Occurrence[];
  getOccurrences: () => Promise<void>;
  getOccurrenceFiltered: (filters: {
    criticalityFilter?: string | null;
    chassisFilter?: string | null;
    startDateFilter?: string | null;
    endDateFilter?: string | null;
    updateDateFilter?: string | null;
    updateDateFilterEnd?: string | null;
  }) => Occurrence[];
  getOccurrence: (occurrenceId: string) => Occurrence;
  pushOccurrence: (occurrence: Occurrence) => void;
  updateOccurrence: (occurrence: Occurrence) => void;
  setAllOccurrences: (occurrences: Occurrence[]) => void;
}>((set) => ({
  allOccurrences: [],
  getOccurrences: async () => {
    if (useOccurrenceMock.getState().allOccurrences.length > 0) {
      return;
    }
    const data = occurrenceListMock.map(OccurrenceDto);
    set({ allOccurrences: data });
  },
  getOccurrenceFiltered: (filters: {
    criticalityFilter?: string | null;
    chassisFilter?: string | null;
    startDateFilter?: string | null;
    endDateFilter?: string | null;
    updateDateFilter?: string | null;
    updateDateFilterEnd?: string | null;
  }): Occurrence[] => {
    return useOccurrenceMock
      .getState()
      .allOccurrences.filter((occurrence: Occurrence) => {
        if (
          filters.criticalityFilter &&
          occurrence.criticality !== Number(filters.criticalityFilter)
        )
          return false;
        if (
          filters.chassisFilter &&
          !occurrence.vehicleChassis.includes(filters.chassisFilter)
        )
          return false;
        if (
          filters.startDateFilter &&
          occurrence.createdAt &&
          occurrence.createdAt.getTime() <
            new Date(filters.startDateFilter).getTime()
        )
          return false;
        if (
          filters.endDateFilter &&
          occurrence.createdAt &&
          occurrence.createdAt.getTime() >
            new Date(filters.endDateFilter).getTime()
        )
          return false;
        if (
          filters.updateDateFilter &&
          occurrence.updatedAt &&
          occurrence.updatedAt.getTime() <
            new Date(filters.updateDateFilter).getTime()
        )
          return false;
        if (
          filters.updateDateFilterEnd &&
          occurrence.updatedAt &&
          occurrence.updatedAt.getTime() >
            new Date(filters.updateDateFilterEnd).getTime()
        )
          return false;
        return true;
      })
      .map(mockOccurrenceToJson)
      .map(SummaryOccurrenceDto);
  },
  getOccurrence: (occurrenceId: string): Occurrence => {
    const occurrence = useOccurrenceMock
      .getState()
      .allOccurrences.find((o) => o.id === occurrenceId);
    if (!occurrence) return {} as Occurrence;

    const uniqueSteps = occurrence.steps?.reduce((acc, curr) => {
      if (!curr.step) return acc;
      if (
        !acc[curr.step] ||
        (acc[curr.step] as OccurrenceStep)?.latest <
          (curr as OccurrenceStep)?.latest
      ) {
        acc[curr.step] = curr;
      }
      return acc;
    }, {} as Record<string, OccurrenceStep>);

    occurrence.steps = Object.values(uniqueSteps ?? {});
    return occurrence ?? ({} as Occurrence);
  },
  pushOccurrence: (occurrence: Occurrence) => {
    set((state) => ({
      allOccurrences: [
        ...state.allOccurrences,
        {
          ...occurrence,
          id: new Date().getTime().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    }));
  },
  setAllOccurrences: (occurrences: Occurrence[]) => {
    set({
      allOccurrences: [
        ...useOccurrenceMock.getState().allOccurrences,
        ...occurrences.filter(
          (o) =>
            !useOccurrenceMock
              .getState()
              .allOccurrences.some((o2) => o2.id === o.id)
        ),
      ],
    });
  },
  updateOccurrence: (occurrence: Occurrence) => {
    occurrence.updatedAt = new Date();
    set((state) => ({
      allOccurrences: state.allOccurrences.map((o) =>
        o.id === occurrence.id ? { ...o, ...occurrence } : o
      ),
    }));
  },
}));

export default useOccurrenceMock;
