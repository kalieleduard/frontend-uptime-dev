import { Select, DatePicker, TimePicker } from "@rio-cloud/rio-uikit";
import { OverlayTrigger, Popover } from "@rio-cloud/rio-uikit";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import TriggerCard from "./triggerCard";

const options1 = [
  { id: "1", label: "Socorro Mecânico" },
  { id: "2", label: "SOS" },
];

const options2 = [
  { id: "1", label: "Voks | Total" },
  { id: "2", label: "Outro" },
];

const TriggerForm = () => {
  return (
    <>
      <div className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded">
        <div className="form-group form-group-lg w-full">
          <span className="text-color-dark">Dados do acionamento</span>

          <TriggerCard
            data="10 de Outubro de 2024"
            fontePagadora="-"
            fornecedor="Raycan"
            localizacao="São Paulo, SP"
            statusTexto="Indisponível para atendimento"
            statusCor="#AB2A34"
            exibirParecer={true}
          />
        </div>
      </div>

      <div className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded">
        <div className="form-group form-group-lg w-full">
          <span className="text-color-dark">Dados do acionamento</span>
          <TriggerCard
            data="10 de Outubro de 2024"
            fontePagadora="-"
            fornecedor="Dibracam"
            localizacao="São Paulo, SP"
            statusTexto="Aguardando concessionária"
            statusCor="#428AC9"
            exibirParecer={false}
          />

          {/* <div className="my-6 p-6 border rounded">
            <div className="flex justify-between w-full gap-6 items-center pb-[5px]">
              <div className="flex items-center gap-[25px] w-[90%]">
                <div className={`flex gap-6 items-center`}>
                  <div className="padding-10 border rounded">
                    <img
                      style={{ width: 18, height: 18 }}
                      src="/assets/images/clipboard.svg"
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-color-highlight-darkest font-[600] text-size-14">
                      Socorro mecânico
                    </span>
                    <span className="text-color-highlight-darkest text-size-14">
                      10 de Outubro de 2024
                    </span>
                  </div>
                </div>

                <div className={`flex gap-4 items-center`}>
                  <div className="flex flex-col">
                    <span className="text-color-highlight-darkest font-[600] text-size-14">
                      Protocolo de acionamento
                    </span>
                    <span className="text-color-highlight-darkest text-size-14">
                      -
                    </span>
                  </div>
                </div>

                <div className={`flex gap-4 items-center`}>
                  <div className="flex flex-col">
                    <span className="text-color-highlight-darkest font-[600] text-size-14">
                      Fonte pagadora
                    </span>
                    <span className="text-color-highlight-darkest text-size-14">
                      -
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center px-[10px] gap-5 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
                  <span className="rioglyph rioglyph-workshop bg-[#FFFFFF] p-2 border rounded"></span>
                  <span className="font-semibold">Raycan</span>
                </div>

                <div className="flex items-center justify-center px-[10px] gap-5 h-[48px] bg-[#F9FDFD] border-2 border-[#CEF0F3] rounded">
                  <span className="rioglyph rioglyph-pin pbg-[#FFFFFF] p-2 border rounded"></span>
                  <span className="font-semibold">São Paulo, SP</span>
                </div>
              </div>
              <div className="flex items-center justify-end w-[10%]">
                <OverlayTrigger
                  trigger="click"
                  key="left"
                  placement="left"
                  overlay={
                    <Popover id={`popover-positioned-left`}>
                      <div
                        className="popover-item flex items-center cursor-pointer"
                        onClick={() => console.log("Editar acionamento")}
                      >
                        <span className="flex items-center justify-center text-color-darkest text-size-h4 rioglyph rioglyph-eye-option"></span>
                        <span className="text-color-darkest text-size-14 font-semibold">
                          Cancelar acionamento
                        </span>
                      </div>
                    </Popover>
                  }
                >
                  <div>
                    <span className="rioglyph rioglyph-option-vertical cursor-pointer"></span>
                  </div>
                </OverlayTrigger>
              </div>
            </div>

            <hr className="border-gray-200 my-2" />

            <div className="flex items-start justify-between pt-[5px]">
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col">
                  <div className="flex gap-6 items-center">
                    <span className="flex items-center justify-center border rounded-full bg-[#F3F4F7] w-[40px] h-[40px]">
                      <span className="rioglyph rioglyph-truck text-[#667085] text-size-14"></span>
                    </span>
                    <div className="flex flex-col">
                      <div className="flex gap-[20px]">
                        <div className="flex flex-col">
                          <div className="flex gap-[20px]">
                            <span className="text-size-14 text-color-highlight-darkest">
                              <span className="font-[600]">Modelo:</span> Nome
                              do modelo
                            </span>

                            <span className="text-size-14 text-color-highlight-darkest">
                              <span className="font-[600]">Placa:</span>{" "}
                              EHH-4b61
                            </span>
                          </div>

                          <span className="text-size-14 font-normal text-text-color-darker">
                            <span className="font-[600]">Chassi:</span>{" "}
                            qwoidhewiofehifoehfweoihfio
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-size-14 font-[600] text-color-highlight-darkest">
                            Localização do veículo:
                          </span>
                          <span>Santo André - SP</span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-size-14 font-[600] text-color-highlight-darkest">
                            Mecânico:
                          </span>
                          <span>Josué</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex items-center gap-4">
                    <span className="rioglyph rioglyph-clipboard text-[18px] text-[#A7AFBB]" />
                    <span className="text-[#2A3740] underline">
                      Visualizar parecer
                    </span>
                  </div>
                  <span className="px-[5px] bg-[#F5F8FB] border rounded-full border-[#AB2A34] text-[#AB2A34]">
                    Indisponível para atendimento
                  </span>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      <div className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded">
        <div className="form-group form-group-lg w-full">
          <label className="truncate">Tipo de ocorrência*</label>
          <Select
            id="1"
            placeholder="Selecione o tipo de ocorrência   "
            options={options1}
            onChange={() => console.log("Selected option")}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <label className="truncate">Fonte pagadora*</label>
          <Select
            id="1"
            placeholder="Selecione"
            options={options2}
            onChange={() => console.log("Selected option")}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <label className="truncate">Liberar pagamento*</label>
          <Select
            id="1"
            placeholder="Selecione"
            options={[
              { id: "undefined", label: "Selecione" },
              { id: "true", label: "Sim" },
              { id: "false", label: "Não" },
            ]}
            onChange={() => console.log("Selected option")}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <button className="btn btn-lg btn-default w-full">
            Atribuir novo acionamento
          </button>
        </div>
      </div>
    </>
  );
};

export default TriggerForm;
