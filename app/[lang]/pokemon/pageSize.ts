// Allowed values for "per page" (?perPage=). Shared by the page (server) and the dropdown (client).
export const PAGE_SIZES = [12, 24, 48] as const;
export const DEFAULT_PAGE_SIZE = 24;

// Only allowed values are accepted; anything else (missing, "abc", "5000") falls back to the default.
export function parsePageSize(value: string | null | undefined): number {
    return PAGE_SIZES.find((size) => size === Number(value)) ?? DEFAULT_PAGE_SIZE;
}
