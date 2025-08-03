export const requiredFieldsByStep = {
  VEHICLE: [
    "vehicleOdometer",
    "vehicleLicensePlate",
    "vehicleId",
    "vehicleModel",
  ],

  DRIVER: ["driverName"],

  DEALERSHIP: [],

  CALL: [
    "vehicleOdometer",
    "vehicleLicensePlate",
    "driverName",
    "dealershipDn",
    "criticality",
    "vehicleStopped",
    "occurrenceType",
    "country",
    "hasLink",
    "mainOccurrence",
    "source",
    "vehiclePayloadType",
    "vehicleMaximumPayload",
    "vehicleCriticalPayload",
    "failureType",
  ],
  CALL_PREVENTIVE_CHECKUP: [
    "vehicleOdometer",
    "vehicleLicensePlate",
    "driverName",
    "dealershipDn",
    "criticality",
  ],

  SCREENING: ["vehicleStopped", "failureType"],
  SCREENING_PREVENTIVE_CHECKUP: [],

  DISPLACEMENT: [
    "vehicleStopped",
    "driverCheckInDriver",
    "mechanicLocation",
    "towTruckLocation",
    "failureType",
  ],
  DISPLACEMENT_PREVENTIVE_CHECKUP: ["vehicleStopped"],

  SECOND_DIAGNOSIS: [
    "vehicleStopped",
    "hasLink",
    "mainOccurrence",
    "driverCheckInDriver",
    "mechanicLocation",
    "towTruckLocation",
    "failureType",
  ],
  SECOND_DIAGNOSIS_PREVENTIVE_CHECKUP: [],

  REMOVAL: [
    "vehicleStopped",
    "hasLink",
    "mainOccurrence",
    "driverCheckInDriver",
    "mechanicLocation",
    "towTruckLocation",
    "failureType",
  ],
  REMOVAL_PREVENTIVE_CHECKUP: [
    "driverCheckInDriver",
    "mechanicLocation",
    "towTruckLocation",
    "failureType",
  ],

  THIRD_DIAGNOSIS: ["vehicleStopped", "failureType"],
  THIRD_DIAGNOSIS_PREVENTIVE_CHECKUP: [],

  FOURTH_DIAGNOSIS: ["vehicleStopped", "tasNumber", "tasStatus", "failureType"],
  FOURTH_DIAGNOSIS_PREVENTIVE_CHECKUP: [],

  ANALYSIS_WARRANTY: ["vehicleStopped", "failureType"],
  ANALYSIS_WARRANTY_PREVENTIVE_CHECKUP: [],

  CUSTOMER_OK: ["vehicleStopped", "failureType"],
  CUSTOMER_OK_PREVENTIVE_CHECKUP: [],

  PARTS: [
    "vehicleStopped",
    "partOrderNumber",
    "partOrderDtOrder",
    "partOrderDtEstimate",
    "partOrderDtDeliveryEstimate",
    "failureType",
  ],
  PARTS_PREVENTIVE_CHECKUP: [
    "partOrderNumber",
    "partOrderDtOrder",
    "partOrderDtEstimate",
    "partOrderDtDeliveryEstimate",
  ],

  PARTS_IN_TRANSIT: ["vehicleStopped", "failureType"],
  PARTS_IN_TRANSIT_PREVENTIVE_CHECKUP: [],

  AWAITING_REPAIR: ["vehicleStopped", "failureType"],
  AWAITING_REPAIR_PREVENTIVE_CHECKUP: [],

  REPAIR: ["vehicleStopped", "failureType"],
  REPAIR_PREVENTIVE_CHECKUP: [],

  RELEASE: ["vehicleStopped", "solutionProposed", "failureType"],
  RELEASE_PREVENTIVE_CHECKUP: ["solutionProposed"],
};
