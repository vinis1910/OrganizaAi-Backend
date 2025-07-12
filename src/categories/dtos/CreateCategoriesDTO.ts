import { IsBoolean, IsNumber, IsString } from 'class-validator'

export class CreateCategoriesDTO {
  @IsNumber()
  userId: number

  categories: Array<Category>
}

class Category {
  @IsString()
  name: string

  @IsBoolean()
  isDeductible: boolean
}
