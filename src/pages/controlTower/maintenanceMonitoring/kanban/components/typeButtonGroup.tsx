import { OccurrenceStepEnum } from "../../../../../enums/occurrenceStep";

interface ITypeButtonGroupProps {
    viewType: "card" | "list";
    setViewType: (viewType: "card" | "list") => void;
}

const TypeButtonGroup = (props: ITypeButtonGroupProps) => {
    const { viewType, setViewType } = props;
    return (
        <div className="flex items-center">
            <div className="table-toolbar-column table-toolbar-column-spacer">
                <div className="btn-toolbar">
                    <div className="TableViewToggles btn-group display-flex flex-row mt-2">
                        <button 
                            className={`btn btn-default btn-color-primary btn-icon-only ${viewType === 'card' ? "active" : ""}`} 
                            type="button"
                            onClick={() => setViewType("card")}
                        >
                            <span className="rioglyph rioglyph-cards-table">
                            </span>
                        </button>
                        <button 
                            className={`btn btn-default btn-color-primary btn-icon-only ${viewType === 'list' ? "active" : ""}`} 
                            type="button"
                            onClick={() => setViewType("list")}
                        >
                            <span 
                                className="rioglyph rioglyph-th-list">
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TypeButtonGroup;