import { Body, Controller, HttpStatus, InternalServerErrorException, Post } from '@nestjs/common'
import { TagsService } from './TagsService'
import { CreateTagsDTO } from 'src/tags/dtos/CreateTagsDTO'
import { ResponseDTO } from 'src/shared/ReponseDTO'

@Controller('tag')
export class TagsController {
  constructor(private readonly tagService: TagsService) {}

  @Post()
  async create(@Body() createTagsDTO: CreateTagsDTO): Promise<ResponseDTO> {
    try {
      const tags = await this.tagService.create(createTagsDTO)
      return new ResponseDTO(HttpStatus.CREATED, 'Tag criada com sucesso.', tags)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }
}
