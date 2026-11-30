export const createSlug = (...arr: string[]) => {
    return arr.reduce(
        (acc, current) =>
            acc +
            current
                .normalize('NFKD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_+|_+$/g, ''),
        ''
    );
};
