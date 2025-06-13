import { useState } from "react";
import { OccurrenceStepLabelEnum } from "../../../../enums/occurrenceStep";
import { capitalize } from "../../../../utils/stringUtils";
import RadioButton from "@rio-cloud/rio-uikit/RadioButton";

interface AssessmentFormProps {
  defaultStep?: OccurrenceStepLabelEnum;
}

const AssessmentForm = ({
  defaultStep = OccurrenceStepLabelEnum.CALL,
}: AssessmentFormProps) => {
  const [step, setStep] = useState<OccurrenceStepLabelEnum>(defaultStep);
  const [rating, setRating] = useState<number>(1);
  const [description, setDescription] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleNextStep = () => {
    setIsLoading(true);
    setTimeout(() => {
      console.log("Enviado:", { step, rating, description });
      setIsLoading(false);
      setRating(0);
      setDescription("");
    }, 1000);
  };

  return (
    <div className="p-4 bg-white">
      <h2 className="text-size-h4 font-bold">Avaliação</h2>
      <p className="text-color-status-resting text-size-14">
        Avalie etapas concluídas da sua manutenção
      </p>

      <div className="w-[96%] pt-[30px]">
        <ul className="nav nav-tabs nav-justified">
          {Object.values(OccurrenceStepLabelEnum)
            .slice(0, 8)
            .map((childStep) => (
              <li
                key={childStep}
                className={`nav-item ${childStep === step ? "active" : ""}`}
              >
                <a
                  href="#"
                  className="cursor-pointer"
                  onClick={() => setStep(childStep)}
                >
                  {childStep}
                </a>
              </li>
            ))}
        </ul>

        <div className="h-[10px] w-full" />

        <ul className="nav nav-tabs nav-justified mt-4">
          {Object.values(OccurrenceStepLabelEnum)
            .slice(8)
            .map((childStep) => (
              <li
                key={childStep}
                className={`nav-item ${childStep === step ? "active" : ""}`}
              >
                <a
                  href="#"
                  className="cursor-pointer"
                  onClick={() => setStep(childStep)}
                >
                  {capitalize(childStep ?? "")}
                </a>
              </li>
            ))}
        </ul>
      </div>

      <div className="mt-[25px] text-[#707F8F]">
        <span className="text-size-16 font-bold text-color-gray-dark">
          Avalie como foi a etapa de {capitalize(step ?? "")} do seu veículo
        </span>

        <div className="height-10 w-full margin-top-20 rate-bar"></div>

        <div className="margin-top-20 w-full flex justify-between">
          {[...Array(11)].map((_, index) => (
            <label key={index} className="flex items-center gap-5">
              <RadioButton
                name="rating"
                checked={rating === index}
                onChange={() => setRating(index)}
                className="margin-top-0"
                id="1"
                inline
              >
                <span className="text-[14px] text-[#000000]">{index}</span>
              </RadioButton>
            </label>
          ))}
        </div>

        <div className="form-group margin-top-20">
          <label htmlFor="textArea">Comentários</label>
          <textarea
            className="form-control"
            id="textArea"
            placeholder="Descritivo"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ height: 173 }}
          ></textarea>
        </div>

        <footer className="footer-shadow mt-[100px] p-[20px]">
          <div className="flex justify-between">
            <span className="flex items-center gap-4">
              <span className="rioglyph rioglyph-info flex items-center justify-center bg-primary text-[#FFFFFF] rounded-full w-[20px] h-[20px]"></span>
              <span className="text-[16px] font-[600] text-[#2A3740]">
                Clique para salvar sua avaliação ou pule esta etapa
              </span>
            </span>
            <div className="flex gap-6">
              <button
                type="button"
                className="btn btn-lg btn-default w-[125px] h-[40px]"
                onClick={handleNextStep}
              >
                Pular etapa
              </button>
              <button
                type="button"
                className="btn btn-lg btn-primary w-[125px] h-[40px]"
                onClick={handleNextStep}
                disabled={isLoading || rating === 0}
              >
                {isLoading ? "Enviando..." : "Salvar"}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AssessmentForm;
