/**
 * Validação de CPF (Algoritmo oficial)
 */
export const validateCPF = (cpf: string): boolean => {
    const cleanCPF = cpf.replace(/\D/g, '');
    if (cleanCPF.length !== 11 || /^(\d)\1+$/.test(cleanCPF)) return false;

    let sum = 0;
    for (let i = 1; i <= 9; i++) sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
    let rev = (sum * 10) % 11;
    if (rev === 10 || rev === 11) rev = 0;
    if (rev !== parseInt(cleanCPF.substring(9, 10))) return false;

    sum = 0;
    for (let i = 1; i <= 10; i++) sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
    rev = (sum * 10) % 11;
    if (rev === 10 || rev === 11) rev = 0;
    if (rev !== parseInt(cleanCPF.substring(10, 11))) return false;

    return true;
};

/**
 * Validação de CNPJ (Algoritmo oficial)
 */
export const validateCNPJ = (cnpj: string): boolean => {
    const cleanCNPJ = cnpj.replace(/\D/g, '');
    if (cleanCNPJ.length !== 14 || /^(\d)\1+$/.test(cleanCNPJ)) return false;

    const calculate = (s: string, t: number) => {
        let sum = 0, pos = t - 7;
        for (let i = t; i >= 1; i--) {
            sum += parseInt(s.charAt(t - i)) * pos--;
            if (pos < 2) pos = 9;
        }
        const result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
        return result;
    };

    const digit1 = calculate(cleanCNPJ, 12);
    const digit2 = calculate(cleanCNPJ, 13);

    return digit1 === parseInt(cleanCNPJ.charAt(12)) && digit2 === parseInt(cleanCNPJ.charAt(13));
};

/**
 * Validação de Senha Forte
 * - Mínimo 6 caracteres
 * - Pelo menos 1 letra maiúscula
 * - Pelo menos 1 caractere especial
 */
export const validatePassword = (password: string): boolean => {
    const minLength = password.length >= 6;
    const hasUpper = /[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return minLength && hasUpper && hasSpecial;
};

/**
 * Validação de Placa (Antiga e Mercosul)
 */
export const validatePlaca = (placa: string) => {
    const regexAntiga = /^[A-Z]{3}[0-9]{4}$/;
    const regexMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;
    const formatted = placa.replace('-', '').toUpperCase();
    return regexAntiga.test(formatted) || regexMercosul.test(formatted);
};

export const validateDadosBancarios = (banco: string, agencia: string, conta: string) => {
    if (!banco || !agencia || !conta) return false;
    
    const cleanConta = conta.replace(/\D/g, '');

    // Validações simplificadas por banco (Dígitos verificadores básicos)
    switch (banco.toLowerCase()) {
        case 'nubank':
        case '260':
            return cleanConta.length >= 4;
        case 'itau':
        case '341':
            // Itaú: Geralmente 5 dígitos + DV
            return cleanConta.length >= 6;
        case 'bradesco':
        case '237':
            // Bradesco: 7 dígitos + DV
            return cleanConta.length >= 3;
        case 'banco do brasil':
        case '001':
            // BB: Pode ter X no DV
            return cleanConta.length >= 4;
        default:
            return cleanConta.length >= 4;
    }
};

/**
 * Validação de CEP
 */
export const validateCEP = (cep: string): boolean => {
    return /^\d{5}-?\d{3}$/.test(cep);
};

/**
 * Validação de Telefone
 */
export const validateTelefone = (tel: string): boolean => {
    const clean = tel.replace(/\D/g, '');
    return clean.length === 10 || clean.length === 11;
};
