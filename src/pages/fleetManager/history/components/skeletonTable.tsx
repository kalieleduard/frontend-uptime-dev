const SkeletonTable = (props: {columns: string[], onlyRows?: boolean}) => {
    return (
        <div className='table-responsive'>
            <table className='table table-head-filled'>
                {!props.onlyRows && <thead>
                    <tr>
                        {props.columns.map((column) => <th key={crypto.randomUUID()}>{column}</th>)}
                        <th className='table-action' />
                    </tr>
                </thead>}
                <tbody className="animate-pulse">
                    {new Array(10).fill(0).map((_, index) => {
                        return (
                            <tr className='compactRow h-24' key={index}>
                                {props.columns.map(() => <td key={crypto.randomUUID()} ><div className="w-1/4 h-4 bg-gray-300 rounded" /></td>)}
                                <td className='table-action skeleton'></td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>)
}

export default SkeletonTable;