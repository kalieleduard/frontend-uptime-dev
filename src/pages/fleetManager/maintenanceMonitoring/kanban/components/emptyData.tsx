import { NotFoundState } from "@rio-cloud/rio-uikit";

const EmptyData = () => {
    return (
        <table className="margin-top-10 w-full">
            <tr>
                <td colSpan={5}>
                    <NotFoundState
                        headline="Ops! Nenhum chamado encontrado"
                        message='Por favor, refaça sua pesquisa ou crie um novo chamado.'
                        outerClassName='border-none'
                    />
                </td>
            </tr>
        </table>
    )
}

export default EmptyData;