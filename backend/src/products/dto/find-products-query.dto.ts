import { IsInt, IsOptional, Min } from 'class-validator';

export class FindProductsQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  categoryId?: number;
}
