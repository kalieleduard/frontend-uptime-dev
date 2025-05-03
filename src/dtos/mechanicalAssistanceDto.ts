import {
  ActivationHistoricLog,
  ActivationStep,
  MechanicalAssistance,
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
    activation: data.dispatch
      ? {
          expectedStartDate: data.dispatch?.expectedStartDate
            ? new Date(data.dispatch?.expectedStartDate)
            : data.dispatch?.createdAt ?? undefined,
          expectedEndDate: data.dispatch?.expectedEndDate
            ? new Date(data.dispatch?.expectedEndDate)
            : createdAt
            ? new Date(createdAt.getTime() + 4 * 60 * 60 * 1000)
            : undefined,
          dealership: {
            id: data.dispatch?.dealership?.dealershipId,
            name: data.dispatch?.dealership?.fantasyName,
            address: data.dispatch?.dealership?.address,
            city: data.dispatch?.dealership?.city,
            state: data.dispatch?.dealership?.state,
            geoLocation: { lat: 0, lng: 0 },
          },
          vehicleLocation: {
            street: data.dispatch?.vehicleLocation?.street,
            neighbourhood: data.dispatch?.vehicleLocation?.neighbourhood,
            city: data.dispatch?.vehicleLocation?.city,
            state: data.dispatch?.vehicleLocation?.state,
            latitude: data.dispatch?.vehicleLocation?.latitude,
            longitude: data.dispatch?.vehicleLocation?.longitude,
          },
          status: data.dispatch?.status,
          steps: data.dispatch?.steps?.map(StepDto),
          logs: data.dispatch?.logs?.map(HistoricLogDto),
          refund: data.dispatch?.refund
            ? {
                protocolNumber: data.dispatch?.refund?.protocolNumber,
                customer: data.dispatch?.refund?.customer,
                city: data.dispatch?.vehicleLocation?.city,
                state: data.dispatch?.vehicleLocation?.state,
                releasePayment: data.dispatch?.refund?.releasePayment
                  ? "Sim"
                  : "Não",
                paidBy: data.dispatch?.refund?.paidBy,
              }
            : undefined,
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
