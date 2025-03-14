import { Checkup } from "../models/checkup";

export const CheckupDto = (data: any): Checkup => {
  if (!data || !data.range || !data.range.start) {
    console.warn("CheckupDto recebeu dados inválidos:", data);
    return {
      name: "",
      description: "",
      odometer: 0,
      hourmeter: null,
    };
  }

  const formattedStart = data?.range?.start.toLocaleString("pt-BR");

  return {
    name: `Revisão de ${formattedStart} km`,
    description: `Revisão de ${formattedStart} km`,
    odometer: data.range.start,
    hourmeter: null,
  };
};
