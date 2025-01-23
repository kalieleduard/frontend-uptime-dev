import FilePicker from "@rio-cloud/rio-uikit/FilePicker";
import { useState } from "react";
import { TicketScreening } from "../../../../models/ticket";

const accept = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/svg": [],
};

interface IScreeningDiagnosisProps {
  screening: TicketScreening | undefined;
}

const ScreeningDiagnosis = ({ screening }: IScreeningDiagnosisProps) => {
  const [files, setFiles] = useState<File[]>([]);

  const handleDeleteFiles = (id: number) =>
    setFiles([...files.filter((_, index) => index !== id)]);

  return (
    <div>
      <div className="resume-section">
        <div className="resume-container padding-0">
          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="concessionaria">Nome da Concessionária</label>
              <input
                id="concessionaria"
                className="form-control"
                type="text"
                value={screening?.dealership}
                onChange={(e) => screening!.dealership = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="cnpj">CNPJ</label>
              <div className="input-group">
                <input
                  id="cnpj"
                  className="form-control"
                  type="text"
                  placeholder="CNPJ"
                  value={screening?.corporateTaxId}
                  onChange={(e) => screening!.corporateTaxId = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="local">Local</label>
              <input
                id="local"
                className="form-control"
                type="text"
                value={screening?.location}
                onChange={(e) => screening!.location = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="representante">Representante</label>
              <div className="input-group">
                <input
                  id="representante"
                  className="form-control"
                  type="text"
                  value={screening?.agentName}
                  onChange={(e) => screening!.agentName = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="checkinMotorista">Check-in do Motorista</label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-pin"></span>
                </span>
                <input
                  id="hora-checkout"
                  className="form-control"
                  type="text"
                  placeholder="Localização"
                  value={screening?.checkInDriverLocation}
                  onChange={(e) => screening!.checkInDriverLocation = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="aberturaOs">Abertura da OS</label>
              <input
                id="aberturaOs"
                className="form-control"
                type="text"
                placeholder="Número"
                value={screening?.serviceOrder}
                onChange={(e) => screening!.serviceOrder = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="dataHoraOs">Data de abertura</label>
              <input
                id="dataHoraOs"
                className="form-control"
                type="text"
                placeholder="10/10/2024 às 10:00"
                value={screening?.serviceOrderDate?.toDateString()}
                onChange={(e) => screening!.serviceOrderDate = new Date(e.target.value)}
                disabled={!!screening?.checkOut}
              />
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="indicaFalha">Indicação de Falha</label>
              <input
                id="indicaFalha"
                className="form-control"
                type="text"
                value={screening?.failIndication}
                onChange={(e) => screening!.failIndication = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="codeFalha">Código de Falha</label>
              <div className="input-group">
                <input
                  id="codeFalha"
                  className="form-control"
                  type="text"
                  value={screening?.failCode}
                  onChange={(e) => screening!.failCode = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="ferramentaDiagnose">Ferramenta de Diagnose</label>
              <input
                id="ferramentaDiagnose"
                className="form-control"
                type="text"
                value={screening?.diagnosisTool}
                onChange={(e) => screening!.diagnosisTool = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="lerDiagnose">Leitura de Diagnose</label>
              <div className="input-group">
                <input
                  id="lerDiagnose"
                  className="form-control"
                  type="text"
                  value={screening?.diagnosisReport}
                  onChange={(e) => screening!.diagnosisReport = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="troubleshooting">
                Literatura para Troubleshooting
              </label>
              <input
                id="troubleshooting"
                className="form-control"
                type="text"
                value={screening?.troubleshootingDoc}
                onChange={(e) => screening!.troubleshootingDoc = e.target.value}
                disabled={!!screening?.checkOut}
              />
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="tempoEstimado">Tempo Estimado</label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="tempoEstimado"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                  value={screening?.estimatedTimeTroubleshooting}
                  onChange={(e) => screening!.estimatedTimeTroubleshooting = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="tempoEstimadoBox">
                Tempo Estimado para Entrada no Box
              </label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="tempoEstimadoBox"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                  value={screening?.estimatedTimeBoxEntry}
                  onChange={(e) => screening!.estimatedTimeBoxEntry = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="tempoEstimadoReparo">
                Tempo Estimado de Reparo
              </label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="tempoEstimadoReparo"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                  value={screening?.estimatedTimeRepair}
                  onChange={(e) => screening!.estimatedTimeRepair = e.target.value}
                  disabled={!!screening?.checkOut}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center w-full">
            <button
              type="button"
              className="btn btn-primary btn-lg padding-left-25 padding-right-25 margin-top-10"
            >
              <span
                className="rioglyph rioglyph-ok-circle"
                aria-hidden="true"
              ></span>
              <span className="text-capitalize">Checklist</span>
            </button>
          </div>

          <div className="flex justify-between w-full gap-6 margin-top-25">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="relato">Relato</label>
              <textarea
                className="form-control height-100"
                id="relato"
                placeholder="Descritivo"
                value={screening?.report}
                onChange={(e) => screening!.report = e.target.value}
                disabled={!!screening?.checkOut}
              ></textarea>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="relato">Inspeção visual</label>
              <div>
                <FilePicker
                  displayMode="full"
                  className="margin-bottom-20 display-none"
                  onPick={(acceptedFiles: FileList | null) =>
                    setFiles([...(acceptedFiles ?? [])])
                  }
                  accept={accept}
                >
                  {dropArea}
                </FilePicker>

                <div className="display-grid">
                  {(files as FileWithPreview[]).map((file, id) => (
                    <FilePreview
                      file={file}
                      key={file.name}
                      id={id}
                      onDelete={handleDeleteFiles}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end w-full padding-bottom-25">
            <button
              disabled={!!screening?.checkOut}
              type="button"
              className="btn btn-primary btn-lg padding-left-25 padding-right-25 margin-top-10"
              onClick={() => {
                console.log(screening);
              }}
            >
              <span className="text-capitalize">Concluir Triagem</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
type FileWithPreview = File & { preview: string };

type FilePreviewProps = {
  id: number;
  file: FileWithPreview;
  onDelete: (id: number) => void;
};

const FilePreview = ({ file, id, onDelete }: FilePreviewProps) => (
  <div className="position-relative margin-top-15 border border-style-dashed border-color-gray bg-lighter margin-bottom-10 padding-20">
    <div className="panel-heading border-none line-height-125rel word-break">
      <div className="flex flex-col w-full">
        <b>{file.name}</b>
        <span>Tipo: {file.type}</span>
        <span>Tamanho: {file.size}</span>
        <span>Última modificação: {file.lastModified}</span>
        <span>Data última modificação: {file.lastModified}</span>
        <span>Caminho: {file.webkitRelativePath}</span>
      </div>
    </div>
    {/* <div className="panel-body padding-top-0">
      {"preview" in file && (
        <img
          className="img-responsive"
          src={file.preview as string}
          alt={file.name}
        />
      )}
    </div> */}
  </div>
);

const dropArea = ({ isDragActive }: { isDragActive: boolean }) => (
  <div
    className={
      "border border-style-dashed border-color-gray bg-lighter margin-bottom-10" +
      "text-center text-color-black padding-50 cursor-pointer"
    }
  >
    <div className="margin-10 flex flex-col justify-center items-center">
      <img
        className="width-25 height-25"
        src="/assets/images/img-icon.svg"
        alt=""
      />
      <p>
        Arraste arquivos de imagem para cá ou clique para selecionar no
        computador
      </p>
    </div>
  </div>
);

export default ScreeningDiagnosis;
