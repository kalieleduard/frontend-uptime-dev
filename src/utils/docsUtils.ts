/**
 * Formats a given CPF number by adding dots and dashes.
 * 
 * @param cpf - The CPF number to be formatted.
 * @returns The formatted CPF number string.
 */
export const formatCpf = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

/**
 * Formats a given CNPJ number by adding dots and dashes.
 * 
 * @param cnpj - The CNPJ number to be formatted.
 * @returns The formatted CNPJ number string.
 */
export const formatCnpj = (cnpj: string) => {
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
};