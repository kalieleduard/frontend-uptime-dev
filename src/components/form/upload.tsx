import { useEffect, useState } from "react";
import { formatFileSize } from "../../utils/imageSizeUtils";
import moment from "moment";
import { downloadFile, fetchFiles, removeFile, uploadFile } from "../../api/fetchFiles";
import ConfirmDialog from "../dialogs/ConfirmDialog";
import { Button, Dialog, FilePicker } from "@rio-cloud/rio-uikit";
import ErrorDialog from "../dialogs/ErrorDialog";

interface IUploadProps {
    id: string;
    path: string;
    disabled: boolean;
}

interface IUploadFile {
    name: string;
    updatedAt: string;
    contentType: string;
    contentSize: number;
    link: string;
}

const getFiles = async (path: string) => {
    const response = await fetchFiles(path);
    return response;
}

const Upload = (props: IUploadProps) => {
    const accept = {
        "image/jpeg": [".jpg", ".jpeg"],
        "image/png": [".png"],
        "image/svg": [],
    };

    const [files, setFiles] = useState<IUploadFile[]>([]);
    const [uploadErrorMessage, setUploadErrorMessage] = useState<string | undefined>(undefined);

    useEffect(() => {
        const fetchData = async () => {
            const files = await getFiles(props.path);
            setFiles(files);
        };

        fetchData();
    }, []);

    return (
        <div id={props.id}>
            {!props.disabled &&
                <FilePicker
                    displayMode="dropzone"
                    className="margin-bottom-20"
                    onPick={async (acceptedFiles: FileList | null) => {
                        const maxSize = 5 * 1024 * 1024;
                        const filePicked = acceptedFiles?.[0];

                        if (!filePicked) return;

                        if (filePicked.size > maxSize) {
                            return setUploadErrorMessage(
                                "O arquivo selecionado excede o limite de 5MB. Escolha um arquivo menor."
                            );
                        }

                        if (acceptedFiles?.[0]) {
                            const uploaded = await uploadFile({
                                path: props.path,
                                file: Array.from(acceptedFiles),
                            });
                            if (!uploaded)
                                return setUploadErrorMessage(
                                    "Arquivo invalido. Erro ao realizar o upload, verifique o arquivo e tente novamente."
                                );
                            setFiles(
                                filePicked
                                    ? [
                                        ...files,
                                        {
                                            name: filePicked.name,
                                            updatedAt: new Date(
                                                filePicked.lastModified
                                            ).toLocaleDateString("pt-BR"),
                                            contentType: filePicked.type,
                                            contentSize: filePicked.size,
                                            link: URL.createObjectURL(filePicked),
                                        },
                                    ]
                                    : []
                            );
                        }
                    }}
                    multiple={true}
                    accept={accept}
                >
                    {dropArea}
                </FilePicker>
            }

            <div className="display-grid grid-cols-1 grid-cols-3-sm gap-25">
                {files.length > 0 ? (
                    files.map((file, index) => (
                        <FilePreview
                            key={index}
                            file={file}
                            path={props.path}
                            remove={() => {
                                setFiles((prevFiles) =>
                                    (prevFiles ?? []).filter((f) => f.name !== file.name)
                                )
                            }}
                            disabled={props.disabled}
                        />
                    ))
                ) : (
                    <div className="text-color-dark text-italic">Nenhum arquivo</div>
                )}
            </div>

            <ErrorDialog
                show={!!uploadErrorMessage}
                title={"Erro ao fazer upload"}
                body={uploadErrorMessage ?? ""}
                onClose={() => setUploadErrorMessage(undefined)}
            />
        </div>
    );
};

const dropArea = ({ isDragActive }: { isDragActive: boolean }) => (
    <div
        className={`
              rounded border border-style-dashed border-color-gray bg-lightest text-size-14
              text-center text-color-darker opacity-50 padding-25 cursor-pointer
          `}
    >
        <span className="rioglyph rioglyph-files text-size-200pct opacity-50 margin-top-20" />
        <div className="margin-top-10">
            {isDragActive
                ? "Jogue os arquivos aqui ..."
                : "Arraste arquivos de imagem para cá ou clique para selecionar no computador"}
        </div>
    </div>
);

const FilePreview = ({ file, path, remove, disabled }: { file: IUploadFile | undefined, path: string, remove: () => void, disabled: boolean }) => {
    const [deleteFileDialog, setDeleteFileDialog] = useState<boolean>(false);
    const [previewDialog, setPreviewDialog] = useState<boolean>(false);

    return (
        <>
            <div
                className="panel panel-default margin-top-20 cursor-pointer"
                onClick={async () => {
                    if (file) setPreviewDialog(true);
                        // const response = await downloadFile(file.link);
                        // const url = window.URL.createObjectURL(new Blob([response.data]));
                        // const link = document.createElement("a");
                        // link.href = url;
                        // link.setAttribute("download", file.name);
                        // document.body.appendChild(link);
                        // link.click();
                        // link.parentNode?.removeChild(link);
                    }
                }
            >
                <div className="panel-body">
                    {file && (
                        <div className="flex">
                            {file.link && (
                                <div className="thumbnail margin-right-10">
                                    <img
                                        src={file.link}
                                        alt={file.name}
                                        style={{
                                            width: "200px",
                                            height: "120px",
                                            objectFit: "cover",
                                        }}
                                    />
                                </div>
                            )}
                            <div className="flex justify-between w-full">
                                <div>
                                    <div>
                                        <b>{`${file?.name}`}</b>
                                    </div>
                                    <div>tipo: {`${file?.contentType}`}</div>
                                    <div>tamanho: {formatFileSize(file?.contentSize)}</div>
                                    <div>
                                        data da última modificação:{" "}
                                        {file?.updatedAt
                                            ? moment(file.updatedAt).format("DD/MM/YYYY")
                                            : "Data não disponível"}
                                    </div>{" "}
                                    <div>caminho: {`${file?.name}`}</div>
                                </div>
                                {!disabled && (
                                    <div
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setDeleteFileDialog(true);
                                        }}
                                    >
                                        <span className="rioglyph rioglyph-remove" />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {!file && (
                        <div className="text-color-dark text-italic">Nenhum arquivo</div>
                    )}
                </div>
            </div>
            
            <ConfirmDialog
                show={deleteFileDialog}
                title="Remover arquivo"
                body="Deseja realmente remover o arquivo?"
                onClose={() => setDeleteFileDialog(false)}
                onConfirm={async () => {
                    if (file) {
                        const response = await removeFile(path, file.name);
                        if (response) {
                            remove();
                            setDeleteFileDialog(false);
                        }
                    }
                }}
            />

            <Dialog
                show={previewDialog}
                title={file?.name}
                onEsc={() => setPreviewDialog(false)}
                onClose={() => setPreviewDialog(false)}
                bsSize="lg"
                body={
                    <div className="flex justify-center">
                        <img 
                            src={file?.link} 
                            alt={file?.name}
                            className="max-w-full max-h-[600px]"
                        />
                    </div>
                }
                footer={
                    <>
                        <div className='display-flex justify-content-end'>
                            <Button bsStyle='default' onClick={() => setPreviewDialog(false)} className="margin-right-10">
                                Fechar
                            </Button>
                        </div>
                    </>
                }
            />
        </>
    );
};

export default Upload;