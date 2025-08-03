export interface CreateProductDto {
  name: string;
  topPrice: number;
  bottomNumber: number;
  stock: number;
  note: string;
  imageUrl: string;
}

export type UpdateProductDto = Partial<CreateProductDto>;
