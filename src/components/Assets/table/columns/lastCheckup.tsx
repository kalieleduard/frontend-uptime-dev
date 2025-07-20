import { Asset } from "../../../../models/asset"

interface ILastCheckupProps {
    asset: Asset
}

export const LastCheckup = ({ asset }: ILastCheckupProps) => {
    return asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1] && (
        <div className="ultima-revisao">
            <div className="display-flex flex-column">
                <span className="flex items-center justify-between">
                    {asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.checkup?.name}
                    <span
                        className={
                            asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                                ? "rioglyph-ok-circle text-color-status-available"
                                : ""
                        }
                    ></span>
                </span>
                <span
                    className={
                        `truncate ${asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                            ? "text-color-info"
                            : "text-color-secondary"
                        }`
                    }
                >
                    {!asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date
                        ? ""
                        : `Realizada em ${asset.schedulings?.previous?.[asset.schedulings?.previous?.length - 1]?.date.toLocaleDateString(
                            "pt-BR"
                        )}`}
                </span>
            </div>
        </div>
    )
}