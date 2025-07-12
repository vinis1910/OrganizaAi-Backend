// src/transactions/dto/transaction-query.dto.ts
import { IsArray, IsInt, IsOptional, Min } from 'class-validator'

export class TransactionQueryDto {
  @IsInt()
  @Min(1)
  @IsOptional()
  page = 1

  @IsInt()
  @Min(1)
  @IsOptional()
  limit = 20

  @IsOptional()
  type?: 'income' | 'expense'

  @IsOptional()
  @IsArray()
  categoriesIds?: Array<string>

  @IsOptional()
  @IsArray()
  tagsIds?: Array<string>

  @IsOptional()
  from?: string

  @IsOptional()
  to?: string
}
