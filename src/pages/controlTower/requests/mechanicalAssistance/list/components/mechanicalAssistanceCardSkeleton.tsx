import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";

const MechanicalAssistanceCardSkeleton = ({id}: {id: string}) => {
    return (
        <>
            <div
                key={id}
                className="bg-white p-6 w-full margin-top-25 full-schedule animate-pulse"
            >
                <div className="flex padding-top-10 justify-between items-center mb-4">
                    <div className={`flex items-center space-x-2 ${isMobile() ? "w-full" : "w-9/12"}`}>
                        <span className={`text-size-18 font-semibold text-color-map-marker-asset flex items-center ${isMobile() ? "w-full" : "w-3/12"} truncate`}>
                            <div className="w-3/4 h-16 bg-gray-300 rounded" />
                        </span>
                        {!isMobile() ? <div className="flex gap-6 schedule-tags w-9/12 media_leftRow">
                            <div className="w-1/6 h-16 bg-gray-300 rounded" />
                            <div className="w-1/6 h-16 bg-gray-300 rounded" />
                            <div className="w-1/6 h-16 bg-gray-300 rounded" />
                        </div> : null}
                    </div>
                    <div className="w-3/12 flex items-center gap-6 justify-end">
                        <div className="w-2/4 h-8 bg-gray-300 rounded" />
                    </div>
                </div>

                <hr className="border-gray-200 my-2" />

                <div className="flex items-start justify-between mb-4 padding-top-25">
                    <div className={`${isMobile() ? "w-full" : "w-3/12"} flex items-center`}>
                        <div className={`flex gap-6 items-center ${isMobile() ? "w-full" : "w-9/12"}`}>
                            <div className={`${isMobile() ? "w-20" : "w-16"} h-16 rounded-full bg-gray-300`} />
                            <div className={`flex flex-col ${isMobile() ? "w-full" : "w-3/12"}`}>
                                <div className={`${isMobile() ? "width-100" : "width-150"} h-8 bg-gray-300 rounded margin-bottom-10`} />
                                <div className={`${isMobile() ? "width-full" : "width-250"} h-8 bg-gray-300 rounded`} />
                            </div>
                        </div>
                    </div>
                    {!isMobile() ? <div className="flex space-x-2 w-9/12">
                        <div className="flex flex-col">
                            <div className="width-150 h-8 bg-gray-300 rounded margin-bottom-10" />
                            <div className="width-250 h-8 bg-gray-300 rounded" />
                        </div>
                        <div className="w-1/4 margin-right-10" />
                        <div className="flex flex-col">
                            <div className="width-150 h-8 bg-gray-300 rounded margin-bottom-10" />
                            <div className="width-250 h-8 bg-gray-300 rounded" />
                        </div>
                    </div> : null}
                </div>
            </div>
        </>
    );
}

export default MechanicalAssistanceCardSkeleton;