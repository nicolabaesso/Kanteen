export type Wine={
    ID: string,
    name: string,
    type: WineTypes,
    year: number,
    ranking: number,
    available: boolean,
    quantity: number
}

export type WineTypes='RED'|'WHITE'|'ROSE'|'';