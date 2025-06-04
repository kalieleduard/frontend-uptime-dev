import React from "react";

interface ColumnConfig {
  value: string;
  label: string;
  visible: boolean;
  details?: any;
}

interface TableSettingsModalProps {
  open: boolean;
  onClose: () => void;
  columns: ColumnConfig[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnConfig[]>>;
}

const TableSettingsModal: React.FC<TableSettingsModalProps> = ({
  open,
  onClose,
  columns,
  setColumns,
}) => {
  const move = (index: number, direction: "up" | "down") => {
    const newCols = [...columns];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= newCols.length) return;
    [newCols[index], newCols[newIndex]] = [newCols[newIndex], newCols[index]];
    setColumns(newCols);
  };

  const toggleVisibility = (index: number) => {
    const newCols = [...columns];
    newCols[index].visible = !newCols[index].visible;
    setColumns(newCols);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white w-[400px] rounded-lg p-4 shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Configurações da Tabela</h2>
          <button onClick={onClose} className="text-gray-500 text-xl">
            &times;
          </button>
        </div>

        <ul className="space-y-2">
          {columns.map((col, idx) => (
            <li key={col.value} className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={col.visible}
                  onChange={() => toggleVisibility(idx)}
                />
                {col.label}
              </label>
              <div className="flex gap-1">
                <button
                  onClick={() => move(idx, "up")}
                  className="text-sm px-2 py-1 border rounded"
                >
                  &#8593;
                </button>
                <button
                  onClick={() => move(idx, "down")}
                  className="text-sm px-2 py-1 border rounded"
                >
                  &#8595;
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TableSettingsModal;
export type { ColumnConfig };
