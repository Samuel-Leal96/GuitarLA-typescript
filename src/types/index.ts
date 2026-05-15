export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

//* Heredar de otro type que tambien se puede usa un type utiliy como pick
export type CartItem = Guitar & {
    quantity: number
}