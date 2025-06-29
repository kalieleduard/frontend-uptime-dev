import { ClearableInput, Dialog, Spinner } from "@rio-cloud/rio-uikit";
import { IAssetManuals } from "../../../../../hooks/useAssetManuals";

interface IManualDialogProps {
    show: boolean;
    close: () => void;
    manuals?: IAssetManuals | null;
    chassis: string;
    loading: boolean;
}

export const ManualDialog = (props: IManualDialogProps) => {
    return (
        <Dialog
          show={props.show}
          title="Buscar Manuais por Chassi"
          onCloseValidation={() => {
            props.close();
            return true;
          }}
          showCloseButton
          bsSize="md"
          body={
            <div className="w-full mx-auto bg-white rounded-lg manuals-content">
              <div className="flex items-end gap-6 border-b pb-5">
                <div className="form-group w-4/6">
                  <label htmlFor="chassi-search">Chassi do veículo*</label>
                  <div className="input-group">
                    <ClearableInput
                      id="chassi-search"
                      value={props.chassis}
                      disabled
                    />
                  </div>
                </div>
                <div className="form-group w-2/6">
                  <label htmlFor="ano">Ano</label>
                  <div className="input-group">
                    <input
                      id="ano"
                      type="number"
                      value={props.manuals?.year || ""}
                      className="form-control no-controls"
                      disabled
                    />
                  </div>
                </div>
              </div>

              {!props.loading && props.manuals?.manuals && props.manuals.manuals?.length > 0 && (
                <table className="table table-bordered mt-4">
                  <thead>
                    <tr>
                      <th>Nome do Manual</th>
                      <th className="text-center">Download</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.manuals.manuals.map((manual, index) => (
                      <tr key={index}>
                        <td>{manual.name}</td>
                        <td className="text-center">
                          <a
                            href={manual.downloadLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-color-darker"
                          >
                            <span className="rioglyph rioglyph-cloud-download text-size-20 text-color-darker" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {!props.loading && !props.manuals?.manuals?.length && (
                <div className="flex justify-center items-center h-full m-4">
                  <p className="text-center">Nenhum manual encontrado.</p>
                </div>
              )}

              {props.loading && (
                <div className="flex justify-center items-center h-full m-4">
                  <Spinner /> <div className="ml-4">Buscando manuais...</div>
                </div>
              )}
            </div>
          }
        />
    )
}