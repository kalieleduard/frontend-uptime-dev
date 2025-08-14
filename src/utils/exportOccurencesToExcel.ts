import * as XLSX from "xlsx";
import { Occurrence } from "../models/occurrence";
import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
  getOccurrenceStepLabelByStepValue,
} from "../enums/occurrenceStep";
import { formatMilisecondsInDaysHoursMinutes } from "../utils/dateUtils";

export type ExportOccStage = "writing";

export async function exportOccurrencesToExcel({
  occurrenceList,
  occurrenceStepAvailable,
  filename = `kanban_${new Date().toISOString().slice(0, 10)}.xlsx`,
  onProgress,
}: {
  occurrenceList: Occurrence[];
  occurrenceStepAvailable: string[];
  filename?: string;
  onProgress?: (stage: ExportOccStage) => void;
}): Promise<void> {
  const nowForRender = Date.now();

  const parseDate = (d?: Date | string | null) =>
    d instanceof Date ? d : d ? new Date(d) : null;

  const getDurationMs = (
    start?: Date | string | null,
    end?: Date | string | null
  ) => {
    const s = parseDate(start);
    if (!s) return 0;
    const e = parseDate(end);
    const endMs = e ? e.getTime() : nowForRender;
    return Math.max(0, endMs - s.getTime());
  };

  const totalTimeMs = (occ: Occurrence) => {
    const steps = occ.steps ?? [];
    return steps
      .filter((s) => !!parseDate(s.dtStart))
      .reduce((acc, s) => acc + getDurationMs(s.dtStart!, s.dtEnd ?? null), 0);
  };

  const statusAndTimeForStep = (occ: Occurrence, stepKey: string) => {
    const enumKey = stepKey as keyof typeof OccurrenceStepEnum;
    const stepEnumVal = OccurrenceStepEnum[enumKey];

    const found = (occ.steps ?? []).find(
      (s) => String(s.step) === String(stepEnumVal)
    );

    if (!found) return { status: "Não iniciado", time: "" };

    const status = found.dtEnd ? "Concluído" : "Em progresso";
    const time = found.dtStart
      ? formatMilisecondsInDaysHoursMinutes(
          getDurationMs(found.dtStart, found.dtEnd)
        )
      : "";

    return { status, time };
  };

  const rows = occurrenceList.map((occ) => {
    const odo = occ.vehicleOdometer != null ? `${occ.vehicleOdometer} Km` : "-";
    const hr = occ.vehicleHourmeter != null ? `${occ.vehicleHourmeter} h` : "-";

    const base: Record<string, any> = {
      Veículo: occ.vehicleName ?? "-",
      Modelo: occ.vehicleModel ?? "-",
      Chassi: occ.vehicleChassis ?? "-",
      "Odômetro (km)": odo,
      "Horímetro (h)": hr,
      "Tempo Total": formatMilisecondsInDaysHoursMinutes(totalTimeMs(occ)),
    };

    for (const stepVal of occurrenceStepAvailable) {
      const label =
        OccurrenceStepLabelEnum[
          stepVal as keyof typeof OccurrenceStepLabelEnum
        ] ??
        getOccurrenceStepLabelByStepValue(stepVal) ??
        stepVal;

      const { status, time } = statusAndTimeForStep(occ, stepVal);
      base[`Status — ${label}`] = status;
      base[`Tempo — ${label}`] = time;
    }

    return base;
  });

  onProgress?.("writing");
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Ocorrências");
  XLSX.writeFile(wb, filename);
}
