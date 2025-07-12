import { Body, Controller, HttpStatus, InternalServerErrorException, Post } from '@nestjs/common'
import { ResponseDTO } from 'src/shared/ReponseDTO'
import { CategoriesService } from './CategoriesService'
import { CreateCategoriesDTO } from './dtos/CreateCategoriesDTO'

@Controller('category')
export class CategoriesController {
  constructor(private readonly categoryService: CategoriesService) {}

  @Post()
  async create(@Body() createCategoriesDTO: CreateCategoriesDTO): Promise<ResponseDTO> {
    try {
      const category = await this.categoryService.create(createCategoriesDTO)
      return new ResponseDTO(HttpStatus.CREATED, 'Categoria criado', category)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }
}
