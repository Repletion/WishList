export interface Wish {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    createdAt: string;
}
export type CreateWishDto = Omit<Wish, 'id' | 'createdAt'>;
export type UpdateWishDto = Partial<CreateWishDto> & { id: string }; //- not used anywhere
