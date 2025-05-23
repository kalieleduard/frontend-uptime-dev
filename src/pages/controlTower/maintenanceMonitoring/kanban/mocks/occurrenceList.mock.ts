export const occurrenceListMock = [
  {
    "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890aa",
    "currentStep": "Triagem",
    "criticality": "3",
    "osNumber": "OS123456",
    "osDtOpenAt": "2024-06-01T10:00:00Z",
    "createdBy": "user1",
    "literatureTroubleshooting": "Manual ABC",
    "literatureDiagnosis": "Manual DEF",
    "country": "BR",
    "occurrenceType": "assistance",
    "tasNumber": "TAS987654",
    "tasStatus": "ABERTA",
    "timeOpenProtocol": "30min",
    "origin": "APP",
    "hasLink": true,
    "mainOccurrence": false,
    "estimateTimeRepair": "2h",
    "solutionProposed": "Troca de peça X",
    "mechanicLocation": "Oficina A",
    "towTruckLocation": "Pátio B",
    "checklist": "OK",
    "customer": 101,
    "renter": 201,
    "emissionStandard": "Euro VI",
    "scheduleUuid": "sched-001",
    "protocolNumber": "prot-001",
    "occurrenceVehicle": {
      "chassis": "9BWZZZ377VT004251",
      "model": "Constellation 24.280",
      "licensePlate": "ABC1D23",
      "vehicleType": "Caminhão",
      "name": "Caminhão 1",
      "year": 2022,
      "odometer": 120000,
      "hourMeter": 3500,
      "payloadType": "Carga seca",
      "maximumPayload": "24000kg",
      "criticalPayload": "Sim",
      "stopped": true,
      "street": "Rua das Oficinas, 100",
      "neighbourhood": "Industrial",
      "city": "São Paulo",
      "state": "SP",
      "latitude": -23.55052,
      "longitude": -46.633308
    },
    "occurrenceDriver": {
      "name": "João da Silva",
      "driverLicenseNumber": "12345678900",
      "phone": "+5511999999999",
      "checkInDriver": "Rua das Oficinas, 100",
    },
    "occurrenceDealership": {
      "dn": 301,
      "name": "Concessionária XPTO",
      "cellNumber": "+5511988888888",
      "area": "Zona Sul",
      "address": "Av. das Nações, 500"
    },
    "occurrenceModules": [
      { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
      { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
    ],
    "occurrenceStep": [
      {
        "label": "Chamado",
        "report": "Chegada ao local",
        "observation": "Tudo certo",
        "dtStart": "2025-06-01T10:10:00Z",
        "dtEnd": "2025-06-01T10:40:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      },
      {
        "label": "Triagem",
        "report": "Diagnóstico realizado",
        "observation": "Necessário troca de peça",
        "dtStart": "2025-06-01T10:45:00Z",
        "dtEnd": "2025-06-01T11:15:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      },
      {
        "label": "Deslocamento",
        "report": "Chegada ao local",
        "observation": "Tudo certo",
        "dtStart": "2025-06-01T11:15:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      }
    ],
    "occurrencePartOrder": {
      "dtEstimate": "2025-06-01T12:00:00Z",
      "dtDeliveryEstimate": "2025-06-02T12:00:00Z",
      "status": "PENDENTE",
      "orderNumber": "PO123",
      "statusOrder": "AGUARDANDO"
    },
    "occurrenceParts": [
      { "partOrderId": 1, "partNumber": "VW123456", "quantity": 2 }
    ],
    "dispatch": {
      "status": "ENVIADO",
      "dn": 301
    }
  },
  {
    "id": 2,
    "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890ab",
    "accountUuid": "acc-001",
    "currentStep": "Triagem",
    "criticality": "2",
    "osNumber": "OS123457",
    "osDtOpenAt": "2024-06-01T10:00:00Z",
    "createdBy": "user2",
    "literatureTroubleshooting": "Manual DEF",
    "literatureDiagnosis": "Manual GHI",
    "country": "BR",
    "occurrenceType": "tow",
    "tasNumber": "TAS987655",
    "tasStatus": "ABERTA",
    "timeOpenProtocol": "30min",
    "origin": "APP",
    "hasLink": true,
    "mainOccurrence": false,
    "estimateTimeRepair": "2h",
    "solutionProposed": "Troca de peça Y",
    "mechanicLocation": "Oficina B",
    "towTruckLocation": "Pátio C",
    "checklist": "OK",
    "customer": 102,
    "renter": 202,
    "emissionStandard": "Euro VI",
    "scheduleUuid": "sched-002",
    "protocolNumber": "prot-002",
    "occurrenceVehicle": {
      "chassis": "9BWZZZ377VT004252",
      "model": "Constellation 24.280",
      "licensePlate": "DEF2E34",
      "vehicleType": "Caminhão",
      "name": "Caminhão 2",
      "year": 2022,
      "odometer": 120000,
      "hourMeter": 3500,
      "payloadType": "Carga seca",
      "maximumPayload": "24000kg",
      "criticalPayload": "Sim",
      "stopped": true,
      "street": "Rua das Oficinas, 100",
      "neighbourhood": "Industrial",
      "city": "São Paulo",
      "state": "SP",
      "latitude": -23.55052,
      "longitude": -46.633308
    },
    "occurrenceDriver": {
      "name": "Maria Oliveira",
      "driverLicenseNumber": "12345678901",
      "phone": "+5511999999998",
      "checkInDriver": "Rua das Oficinas, 100",
    },
    "occurrenceDealership": {
      "dn": 302,
      "name": "Concessionária YPTO",
      "cellNumber": "+5511988888888",
      "area": "Zona Norte",
      "address": "Av. das Nações, 500"
    },
    "occurrenceModules": [
      { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
      { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
    ],
    "occurrenceStep": [
      {
        "idOccurrence": 2,
        "label": "Chamado",
        "idStep": 1,
        "report": "Chegada ao local",
        "observation": "Tudo certo",
        "dtStart": "2025-06-01T10:10:00Z",
        "dtEnd": "2025-06-01T10:40:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      },
      {
        "idOccurrence": 2,
        "label": "Triagem",
        "idStep": 2,
        "report": "Diagnóstico realizado",
        "observation": "Necessário troca de peça",
        "dtStart": "2025-06-01T10:45:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      }
    ],
    "occurrencePartOrder": {
      "id": 2,
      "idOccurrence": 2,
      "idOrder": 2,
      "dtEstimate": "2025-06-01T12:00:00Z",
      "dtDeliveryEstimate": "2025-06-02T12:00:00Z",
      "status": "PENDENTE",
      "orderNumber": "PO124",
      "statusOrder": "AGUARDANDO"
    },
    "occurrenceParts": [
      { "partOrderId": 2, "partNumber": "VW123457", "quantity": 1 }
    ],
    "dispatch": {
      "id": 2,
      "idOccurrence": 2,
      "status": "ENVIADO",
      "dn": 302
    }
  },
  {
    "id": 3,
    "uuid": "a1b2c3d4-e5f6-7890-abcd-1234567890ac",
    "accountUuid": "acc-001",
    "currentStep": "Triagem",
    "criticality": "1",
    "osNumber": "OS123458",
    "osDtOpenAt": "2024-06-01T10:00:00Z",
    "createdBy": "user3",
    "literatureTroubleshooting": "Manual GHI",
    "country": "BR",
    "occurrenceType": "assistance",
    "tasNumber": "TAS987656",
    "tasStatus": "ABERTA",
    "timeOpenProtocol": "30min",
    "origin": "APP",
    "hasLink": true,
    "mainOccurrence": false,
    "estimateTimeRepair": "2h",
    "solutionProposed": "Troca de peça Z",
    "mechanicLocation": "Oficina C",
    "towTruckLocation": "Pátio D",
    "checklist": "OK",
    "customer": 103,
    "renter": 203,
    "emissionStandard": "Euro VI",
    "scheduleUuid": "sched-003",
    "protocolNumber": "prot-003",
    "occurrenceVehicle": {
      "chassis": "9BWZZZ377VT004253",
      "model": "Constellation 24.280",
      "licensePlate": "GHI3F45",
      "vehicleType": "Caminhão",
      "name": "Caminhão 3",
      "year": 2022,
      "odometer": 120000,
      "hourMeter": 3500,
      "payloadType": "Carga seca",
      "maximumPayload": "24000kg",
      "criticalPayload": "Sim",
      "stopped": true,
      "street": "Rua das Oficinas, 100",
      "neighbourhood": "Industrial",
      "city": "São Paulo",
      "state": "SP",
      "latitude": -23.55052,
      "longitude": -46.633308
    },
    "occurrenceDriver": {
      "name": "Pedro Santos",
      "driverLicenseNumber": "12345678902",
      "phone": "+5511999999997",
      "checkInDriver": "Rua das Oficinas, 100",
    },
    "occurrenceDealership": {
      "dn": 303,
      "name": "Concessionária ZPTO",
      "cellNumber": "+5511988888888",
      "area": "Zona Oeste",
      "address": "Av. das Nações, 500"
    },
    "occurrenceModules": [
      { "id": 1, "name": "ABS", "spn": "1234", "fmi": "5" },
      { "id": 2, "name": "ECU", "spn": "5678", "fmi": "7" }
    ],
    "occurrenceStep": [
      {
        "idOccurrence": 3,
        "label": "Chamado",
        "idStep": 1,
        "report": "Chegada ao local",
        "observation": "Tudo certo",
        "dtStart": "2025-06-01T10:10:00Z",
        "latest": 1,
        "estimatedTime": "00:30"
      },
    ]   
  }
];