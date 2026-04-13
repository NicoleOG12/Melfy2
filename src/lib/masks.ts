/**
 * Máscara de CPF: 000.000.000-00
 */
export const maskCPF = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
};

/**
 * Máscara de CNPJ: 00.000.000/0000-00
 */
export const maskCNPJ = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
};

/**
 * Máscara Dinâmica CPF/CNPJ
 */
export const maskCPFCNPJ = (value: string) => {
    const clean = value.replace(/\D/g, '');
    if (clean.length <= 11) return maskCPF(value);
    return maskCNPJ(value);
};

/**
 * Máscara de CEP: 00000-000
 */
export const maskCEP = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{3})\d+?$/, '$1');
};

/**
 * Máscara de Telefone: (00) 00000-0000
 */
export const maskTelefone = (value: string) => {
    const clean = value.replace(/\D/g, '');
    if (clean.length <= 10) {
        return clean
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{4})(\d)/, '$1-$2')
            .replace(/(-\d{4})\d+?$/, '$1');
    }
    return clean
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
};

/**
 * Máscara de Placa: ABC-1234 ou ABC1C23
 */
export const maskPlaca = (value: string) => {
    const clean = value.replace(/\W/g, '').toUpperCase();
    if (clean.length <= 3) return clean;
    // Se for formato antigo (AAA-1234)
    if (clean.length > 3 && /^[A-Z]{3}\d/.test(clean)) {
        return `${clean.slice(0, 3)}-${clean.slice(3, 7)}`;
    }
    // Mercosul (sem hífen)
    return clean.slice(0, 7);
};

/**
 * Máscara de Cartão: 0000 0000 0000 0000
 */
export const maskCartao = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{4})(\d)/, '$1 $2')
        .replace(/(\d{4})(\d)/, '$1 $2')
        .replace(/(\d{4})(\d)/, '$1 $2')
        .replace(/( \d{4})\d+?$/, '$1');
};

/**
 * Máscara de Expiração: MM/AA
 */
export const maskExpiracao = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .replace(/(\/\d{2})\d+?$/, '$1');
};
