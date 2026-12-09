export interface Product {
    name: string,
    price: number,
    description: string,
    imageUrl: string,
    stock: number,
    id: number,
    category: Category,
}
export interface Category {
    id: number;
    name: string;
}

