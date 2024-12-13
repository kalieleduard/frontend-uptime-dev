import Select from "@rio-cloud/rio-uikit/Select";
import { Asset } from "../../models/fleetManager/asset";
import { useState } from "react";

interface IOilChangeProps {
    asset: Asset | null,
}

const OilChange = ({ }: IOilChangeProps) => {
    const [filterOption, setFilterOption] = useState<string[]>(['os'])
    const [filterOptions, ] = useState<any[]>([
        { id: "os", label: "Por ordem", selected: true },
        { id: "date", label: "Por data" },
    ]);

    return (
        <div className="oil-change-content">
            <div className="flex justify-between items-center actions-row">
                <button type="button" className="btn btn-default btn-icon-only">
                    <span className="rioglyph rioglyph-tachograph-download"></span>
                </button>
                <div className="form-group">
                    <div className="display-flex gap-10 align-items-end">
                        <div className="form-group">
                            <Select
                                className="select-form"
                                id="14"
                                bsSize="lg"
                                options={filterOptions}
                                value={filterOption}
                                onChange={(e) => setFilterOption([e.id])}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-between items-center mb-4 margin-top-15">
                <h3 className="text-normal text-size-16">
                    Trocas de óleo realizadas
                </h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* TODO: Card com troca de óleo */}
            </div>

            <div className="flex justify-between items-center mb-4 margin-top-20">
                <h3 className="text-normal text-size-16">Próximas trocas</h3>
            </div>
            <div className="grid grid-cols-2 gap-6 scrollable">
                {/* TODO: Card com próximas troca de óleo */}
            </div>
        </div>
    )
}

export default OilChange;