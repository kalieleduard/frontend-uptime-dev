import {
  ActivationHistoricLog,
  ActivationStep,
  MechanicalAssistance,
  MechanicalAssistanceActivation,
} from "../models/mechanicalAssistance";

export const MechanicalAssistanceDto = (data: any): MechanicalAssistance => {
  const createdAt = data.createAt
    ? new Date(new Date(data?.createAt).getTime() - 3 * 60 * 60 * 1000)
    : undefined;
  return {
    id: data.id,
    createdAt: createdAt,
    scheduledBy: data.scheduledBy,
    occurType: data.occurType,
    asset: {
      id: data.assetId ?? "",
      name: "",
      chassis: data.chassis,
      type: data.vehicle?.vehicleType,
      licensePlate: data.vehicle?.vehiclePlate ?? data.vehicle?.plate,
      model: data.vehicle?.vehicleModel ?? data.vehicle?.model,
      group: data.vehicle?.group,
      year: data.vehicle?.vehicleYear ?? 0,
      odometer: data.vehicle?.odometer ?? 0,
      hourmeter: data.vehicle?.hourMeter ?? 0,
      geoLocation: {
        lat: data.vehicle?.lat,
        lng: data.vehicle?.lng,
      },
    },
    driver: {
      name: data.driver?.name,
      license: data.driver?.cnh,
      email: data.driver?.email,
      phone: data.driver?.phone,
    },
    occurrence: {
      customer: data.vehicle?.customer ?? "",
      contactType: data.vehicle?.contactType ?? "",
      requestedCountry: data.vehicle?.requestedCountry ?? "",
      hasBound: data.occurrence?.hasBound,
      origin: data.occurrence?.origin ?? "",
      subject: data.occurrence?.subject ?? "",
      mainOccurrence: data.occurrence?.mainOccurrence ?? "",
      customerRequest: data.occurrence?.customerRequest ?? "",
      dtcs: (data.occurrence?.dtcs ?? []).map((el: any) => ({
        module: el.module,
        dtcName: el.dtcName,
        fmi: el.fmi,
      })),
      diagnosis: data.occurrence?.diagnosis ?? "",
      partsCode: data.occurrence?.partsCode,
      givenSolution: data.occurrence?.givenSolution,
      load: data.occurrence?.load,
      loadWeight: data.occurrence?.loadWeight ?? 0,
      criticalLoad: data.occurrence?.criticalLoad,
    },
    priority: data.priority ?? 0,
    activation: data.dispatch ? MechanicalAssistanceActivationDto(data.dispatch) : undefined,
  };
};

export const MechanicalAssistanceActivationDto = (data: any): MechanicalAssistanceActivation => {
  const createdAt = data.createAt
    ? new Date(new Date(data?.createAt).getTime() - 3 * 60 * 60 * 1000)
    : undefined;

  return {
    expectedStartDate: data.expectedStartDate
      ? new Date(data.expectedStartDate)
      : data.createdAt ?? undefined,
    expectedEndDate: data.expectedEndDate
      ? new Date(data.expectedEndDate)
      : createdAt
        ? new Date(createdAt.getTime() + 4 * 60 * 60 * 1000)
        : undefined,
    dealership: {
      id: data.dealership?.dealershipId,
      name: data.dealership?.fantasyName,
      address: data.dealership?.address,
      city: data.dealership?.city,
      state: data.dealership?.state,
      geoLocation: { lat: 0, lng: 0 },
    },
    vehicleLocation: {
      street: data.vehicleLocation?.street,
      neighbourhood: data.vehicleLocation?.neighbourhood,
      city: data.vehicleLocation?.city,
      state: data.vehicleLocation?.state,
      latitude: data.vehicleLocation?.latitude,
      longitude: data.vehicleLocation?.longitude,
    },
    status: data.status,
    steps: data.steps?.map(StepDto),
    logs: data.logs?.map(HistoricLogDto),
    refund: data.refund
      ? {
        protocolNumber: data.refund?.protocolNumber,
        customer: data.refund?.customer,
        city: data.vehicleLocation?.city,
        state: data.vehicleLocation?.state,
        releasePayment: data.refund?.releasePayment
          ? "Sim"
          : "Não",
        paidBy: data.refund?.paidBy,
      }
      : undefined,
  };
};

export const StepDto = (data: any): ActivationStep => {
  return {
    id: data.id,
    step: data.name,
    date: data.updateAt ? new Date(data.updateAt) : undefined,
    responsible: data.assignedTo,
    done: data.done,
    isDefault: data.isDefault,
  };
};

export const HistoricLogDto = (data: any): ActivationHistoricLog => {
  return {
    log: data.log,
    expectedDate: new Date(data.expectedDate),
    expectedStart: new Date(data.expectedStart),
    expectedEnd: new Date(data.expectedEnd),
    date: new Date(data.date),
    responsible: data.responsible,
    done: data.done,
  };
};
