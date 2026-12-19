const lastIds: { [key: string]: number } = {};

export function uuid(prefix: string = 'ark_id_'): string {
    if (!Object.hasOwn(lastIds, prefix)) {
        lastIds[prefix] = 0;
    }

    lastIds[prefix]++;

    return `${prefix}${lastIds[prefix]}`;
}
