import { IAssistanceForm } from "..";
import { useState } from "react";
import { useSelector } from "react-redux";
import { getUserProfile } from "../../../../../../configuration/login/loginSlice";
import SuccessDialog from "../dialogs/successDialog";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

interface IAssistanceSummaryProps {
  assistanceForm?: IAssistanceForm;
  setStep: (step: number) => void;
  assistanceId?: string | null;
}

const AssistanceSummary = ({
  assistanceForm,
  setStep,
  assistanceId,
}: IAssistanceSummaryProps) => {
  const userProfile = useSelector(getUserProfile);

  const [loading, setLoading] = useState(false);

  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [errorDialog, setErrorDialog] = useState({
    show: false,
    title: "",
    body: "",
  });

  return (
    <div className="assistance-page resume-section p-10">
      <h2 className="text-size-h2 text-center text-color-black font-semibold padding-top-20 padding-bottom-20">
        Resumo da solicitação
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
                {assistanceForm?.assetsAndDrivers?.driver?.name}
              </div>
            </div>
          </div>
          <div className="col-2">
            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
              CNH
            </label>
            <div className="mt-1 p-2 border schedule-data__info">
              <div className="truncate">
                {assistanceForm?.assetsAndDrivers?.driver?.license}
              </div>
            </div>
          </div>
          <div className="col-3">
            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
              Telefone
            </label>
            <div className="mt-1 p-2 border schedule-data__info">
              <div className="truncate">
                {assistanceForm?.assetsAndDrivers?.driver?.phone}
              </div>
            </div>
          </div>
          <div className="col-3">
            <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
              E-mail
            </label>
            <div className="mt-1 p-2 border schedule-data__info">
              <div className="truncate">
                {assistanceForm?.assetsAndDrivers?.driver?.email}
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
                {assistanceForm?.assetsAndDrivers?.asset?.name} | Placa:{" "}
                {assistanceForm?.assetsAndDrivers?.asset?.licensePlate}
              </p>
              <p className="text-color-status-resting text-size-14 m-0">
                Chassi - {assistanceForm?.assetsAndDrivers?.asset?.chassis}
                <br />
                Odômetro: {assistanceForm?.assetsAndDrivers?.asset?.odometer} km
                | Horímetro:{" "}
                {assistanceForm?.assetsAndDrivers?.asset?.hourmeter}
              </p>
            </div>

            {(assistanceForm?.assetsAndDrivers?.asset?.plans?.length ?? 0) >
              0 && (
              <div className="flex gap-6 margin-bottom-20">
                <span className="px-2 py-1 green-tag">RIO</span>
                <span className="px-2 py-1 green-tag">Em Garantia</span>
                {assistanceForm?.assetsAndDrivers?.asset?.volksTotalPlan && (
                  <span className="px-2 py-1 bg-white white-tag">
                    Volkstotal{" "}
                    {assistanceForm?.assetsAndDrivers?.asset?.volksTotalPlan}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <>{/* ToDo: Socorro Mecânico */}</>

        <div className="flex justify-between navigation-buttons step-4">
          <button className="back-btn" onClick={() => setStep(2)}>
            Voltar
          </button>
          <button
            className={`px-4 py-2 btn btn-primary ${
              loading ? "btn-loading disabled" : ""
            }`}
            disabled={loading}
            onClick={async () => {
              setLoading(true);

              try {
                // ToDo: Socorro Mecânico
                setSuccessDialogOpen(true);
                setLoading(false);
              } catch (error: any) {
                setLoading(false);
                setErrorDialog({
                  show: true,
                  title: "Erro ao agendar",
                  body: error.message,
                });
              }
            }}
          >
            Confirmar
          </button>
        </div>
      </div>

      <SuccessDialog open={successDialogOpen} assistanceForm={assistanceForm} />

      <ErrorDialog
        show={errorDialog.show}
        title={errorDialog.title}
        body={errorDialog.body}
        onClose={() => setErrorDialog({ show: false, title: "", body: "" })}
      />
    </div>
  );
};

export default AssistanceSummary;
