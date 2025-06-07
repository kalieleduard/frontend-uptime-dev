import Switch from "@rio-cloud/rio-uikit/Switch";
import BoxModal from "../schedule/dialogs/createBox";
import { useState } from "react";

type Props = {
  boxes: string[];
  switchStates: { [key: string]: boolean };
  onToggle: (key: string) => void;
  onAddBox: (name: string) => void;
  onRemoveBox: (index: number) => void;
};

const SelectBox = ({
  boxes,
  switchStates,
  onToggle,
  onAddBox,
  onRemoveBox,
}: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [boxName, setBoxName] = useState("BOX 1");

  const handleSave = (name: string) => {
    onAddBox(name);
    setModalOpen(false);
    setBoxName("");
  };

  return (
    <div className="p-4 max-w-md">
      <div className="flex items-center justify-between text-size-16 text-medium padding-bottom-10">
        <span className="flex items-center w-full">
          <span className="rioglyph rioglyph-calendar" />
          Selecionar Box
        </span>
        <button
          id="criar-box"
          onClick={() => setModalOpen(true)}
          className="bg-highlight-dark text-white p-2 rounded w-[24px] h-[24px] flex items-center justify-center"
        >
          <span className="rioglyph rioglyph-plus"></span>
        </button>
      </div>

      <div className="space-y-4">
        {boxes.map((label, index) => {
          const key = `switch${index + 1}`;
          return (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center justify-between w-full gap-4 pt-[12px] pb-[8px] pl-[12px]">
                <Switch
                  onChange={() => onToggle(key)}
                  checked={switchStates[key]}
                  labelPosition="left"
                >
                  <span className="text-[#2A3740] font-semibold text-[12px] uppercase">
                    {label}
                  </span>
                </Switch>
                <button
                  onClick={() => onRemoveBox(index)}
                  className="text-[24px] text-color-highlight-dark hover:text-color-danger"
                  title="Remover box"
                >
                  <span className="rioglyph rioglyph-trash" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <BoxModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        name={boxName}
        setName={setBoxName}
      />
    </div>
  );
};

export default SelectBox;
