export type Brand = {
    id: number,
    name: string,
    description: string
}

export type BrandsResponse = {
    brands: Brand[],
    page: number,
    limit: number,
    total: number,
    totalPages: number
}
