import { Occurrence } from "../models/occurrence";
import { exportOccurrencesToExcel } from "./exportOccurencesToExcel";

export type FetchOccurrencesPage = (args: {
  page: number;
  size: number;
}) => Promise<{ items: Occurrence[]; hasMore: boolean }>;

export async function exportAllOccurrences({
  initial = [],
  fetchPage,
  occurrenceStepAvailable,
  pageSize = 200,
  filename,
  onProgress,
}: {
  initial?: Occurrence[];
  fetchPage: FetchOccurrencesPage;
  occurrenceStepAvailable: string[];
  pageSize?: number;
  filename?: string;
  onProgress?: (info: { stage: "loading" | "writing"; loaded: number }) => void;
}) {
  let all = [...initial];
  let page = initial.length ? 2 : 1;

  if (!initial.length) {
    const first = await fetchPage({ page: 1, size: pageSize });
    all = first.items;
    onProgress?.({ stage: "loading", loaded: all.length });
    if (!first.hasMore) {
      await exportOccurrencesToExcel({
        occurrenceList: all,
        occurrenceStepAvailable,
        filename,
        onProgress: (s) =>
          s === "writing" &&
          onProgress?.({ stage: "writing", loaded: all.length }),
      });
      return;
    }
    page = 2;
  }

  while (true) {
    const { items, hasMore } = await fetchPage({ page, size: pageSize });
    if (!items.length) break;
    all.push(...items);
    onProgress?.({ stage: "loading", loaded: all.length });
    if (!hasMore) break;
    page++;
  }

  await exportOccurrencesToExcel({
    occurrenceList: all,
    occurrenceStepAvailable,
    filename,
    onProgress: (s) =>
      s === "writing" && onProgress?.({ stage: "writing", loaded: all.length }),
  });
}
