export type Canteen={
    name: string
    wineList?:{
        ID: string,
        name: string,
        type: string,
        year: string,
        ranking: number,
        available: boolean
    }
}