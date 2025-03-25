import { useState } from "react";
import Page from "../../../Page";

const Details = () => {

  const [loading, setLoading] = useState(false);

  return (
    <Page>
      <div className="assistance-page resume-section p-10">
        <h2 className="text-size-h2 text-center text-color-black font-semibold padding-top-20 padding-bottom-20">
          Detalhes da solicitação
        </h2>
        <div className="resume-container">
          <h5 className="text-size-20 text-color-black font-bold margin-bottom-20 text-color-gray">
            AGD 001574
          </h5>

          <div className="row schedule-data">
            <div className="col-4">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Motorista
              </label>
              <div className="mt-1 p-2 border schedule-data__info">
                <div className="truncate">
                  Nome do motorista
                </div>
              </div>
            </div>
            <div className="col-2">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                CNH
              </label>
              <div className="mt-1 p-2 border schedule-data__info">
                <div className="truncate">
                  CNH do motorista
                </div>
              </div>
            </div>
            <div className="col-3">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Telefone
              </label>
              <div className="mt-1 p-2 border schedule-data__info">
                <div className="truncate">
                  Telefone do motorista
                </div>
              </div>
            </div>
            <div className="col-3">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                E-mail
              </label>
              <div className="mt-1 p-2 border schedule-data__info">
                <div className="truncate">
                  Email do motorista
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-lighter margin-top-20 vehicle-detais">
            <div className="flex items-start gap-4">
              <img
                src="/assets/images/vehicle-thumb.png"
                alt="Vehicle"
                className="w-20 h-20 rounded"
              />

              <div className="flex-1 padding-left-10">
                <p className="text-color-black text-size-16 font-medium m-0">
                  Nome do veiculo | Placa: ABC-123
                </p>
                <p className="text-color-status-resting text-size-14 m-0">
                  Chassi - 123456
                  <br />
                  Odômetro: 123456km | Horímetro: 123456h
                </p>
              </div>

              
              <div className="flex gap-6 margin-bottom-20">
                <span className="px-2 py-1 green-tag">RIO</span>
                <span className="px-2 py-1 green-tag">Em Garantia</span>
                {/* {assistanceForm?.assetsAndDrivers?.asset?.volksTotalPlan && (
                  <span className="px-2 py-1 bg-white white-tag">
                    Volkstotal{" "}
                    {assistanceForm?.assetsAndDrivers?.asset?.volksTotalPlan}
                  </span>
                )} */}
              </div>
            </div>
          </div>

          <>
            {/* ToDo: Socorro Mecânico */}
          </>

          <div className="flex justify-between navigation-buttons step-4">
            <button className="back-btn" onClick={() => history.back()}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default Details;
