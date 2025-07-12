import { Body, Controller, Get, HttpStatus, InternalServerErrorException, Param, Post, UseGuards } from '@nestjs/common'
import { TagsService } from './TagsService'
import { CreateTagsDTO } from 'src/tags/dtos/CreateTagsDTO'
import { ResponseDTO } from 'src/shared/ReponseDTO'
import { JwtAuthGuard } from 'src/auth/guards/JWTAuthGuard'

@UseGuards(JwtAuthGuard)
@Controller('tags')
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

  @Get(':id')
  async getAll(@Param('id') userId: string): Promise<ResponseDTO> {
    try {
      const tags = await this.tagService.getAll(+userId)
      return new ResponseDTO(HttpStatus.CREATED, 'Tags recuperadas com sucesso.', tags)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }

  @Get(':id')
  async delete(@Param('id') tagId: string): Promise<ResponseDTO> {
    try {
      const tags = await this.tagService.delete(+tagId)
      return new ResponseDTO(HttpStatus.CREATED, 'Tags recuperadas com sucesso.', tags)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }
}
