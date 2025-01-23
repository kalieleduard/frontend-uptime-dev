import { Scheduling } from "../../../../models/dealership/schedule";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import type { Moment } from "moment";
import { useState } from "react";

interface IFanceData {
  fanceIn?: Date | undefined;
  fanceOut?: Date | undefined;
}

interface IMaintenanceRequest {
  scheduling: Scheduling | undefined;
  fanceData?: IFanceData | undefined;
}

const mockFile = new File([""], "Foto_para_inspecao_01_04_2024", {
  type: "imagem/jpg",
  lastModified: new Date().getTime(),
});

const mockFileWithPreview: FileWithPreview = {
  ...mockFile,
  preview: "blob:http://localhost:3000/e578358f-ea24-4324-b248-c89d582cbf77",
  webkitRelativePath: "path/to/foto",
};

const Repair = ({ scheduling }: IMaintenanceRequest) => {
  const [files, setFiles] = useState<FileWithPreview[]>([mockFileWithPreview]);

  const handleDeleteFiles = (id: number) =>
    setFiles(files.filter((_, index) => index !== id));

  return (
    <div>
      <div className="resume-section">
        <div className="resume-container padding-0">
          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="data">Data</label>
              <DatePicker
                id="data"
                inputProps={{ placeholder: "--/--/----" }}
                dateFormat="YYYY-MM-DD"
                timeFormat={false}
                onChange={(result: Moment | string) => console.log(result)}
                className="margin-bottom-0"
              />
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/4">
              <label htmlFor="checkin">Check-in</label>
              <DatePicker
                id="checkin"
                inputProps={{ placeholder: "--/--/----" }}
                dateFormat="YYYY-MM-DD"
                timeFormat={false}
                onChange={(result: Moment | string) => console.log(result)}
                className="margin-bottom-0"
              />
            </div>

            <div className="form-group form-group-lg w-1/4">
              <label htmlFor="hora-checkin" className="opacity-0">
                Hora
              </label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="hora-checkin"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/4">
              <label htmlFor="checkout">Check-out</label>
              <DatePicker
                id="checkout"
                inputProps={{ placeholder: "--/--/----" }}
                dateFormat="YYYY-MM-DD"
                timeFormat={false}
                onChange={(result: Moment | string) => console.log(result)}
                className="margin-bottom-0"
              />
            </div>

            <div className="form-group form-group-lg w-1/4">
              <label htmlFor="hora-checkout" className="opacity-0">
                Hora
              </label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="hora-checkout"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="pecas">Aguardando Peças</label>
              <div className="input-group">
                <input
                  id="pecas"
                  className="form-control"
                  type="text"
                  value="Descritivo"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="literatura">
                Tempo Estimado Conforme Literatura
              </label>
              <div className="input-group">
                <span className="input-group-addon">
                  <span className="rioglyph rioglyph-time"></span>
                </span>
                <input
                  id="literatura"
                  className="form-control"
                  type="text"
                  placeholder="--:--"
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="troubleshooting">
                Troubleshoot Estimado em Solução Conforme Literatura
              </label>
              <input
                id="troubleshooting"
                className="form-control"
                type="text"
                value="Troubleshoot Estimado"
                disabled
              />
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="relato">Relato</label>
              <textarea
                className="form-control height-100"
                id="relato"
                placeholder="Descritivo"
              ></textarea>
            </div>
          </div>
          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-full">
              <label htmlFor="relato">Inspeção visual</label>
              <div>
                <div className="display-grid">
                  {files.map((file, index) => (
                    <FilePreview
                      key={file.name}
                      id={index}
                      file={file}
                      onDelete={handleDeleteFiles}
                    />
                  ))}
                </div>
              </div>
            </div>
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

const FilePreview = ({ file, id, onDelete }: FilePreviewProps) => {
  const formattedDate = new Date(file.lastModified).toLocaleString();

  return (
    <div className="position-relative margin-top-15 border border-style-dashed border-color-gray bg-lighter margin-bottom-10 padding-20">
      <div className="panel-heading border-none line-height-125rel word-break">
        <div className="flex flex-col w-full">
          <b>{file.name || "Não disponível"}</b>
          <span>Tipo: {file.type || "Não especificado"}</span>
          <span>Tamanho: {file.size || 0} bytes</span>
          <span>Última modificação: 12/01/2025</span>
          <span>Caminho: {file.webkitRelativePath || "Não disponível"}</span>
        </div>
      </div>
    </div>
  );
};

export default Repair;
