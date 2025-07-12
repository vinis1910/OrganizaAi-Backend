import { Body, Controller, Delete, HttpStatus, InternalServerErrorException, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ResponseDTO } from 'src/shared/ReponseDTO'
import { CreateUserDTO } from './dtos/CreateUserDTO'
import { UsersService } from './UsersService'
import { UpdateUserDTO } from './dtos/UpdateUserDTO'
import { JwtAuthGuard } from 'src/auth/guards/JWTAuthGuard'

@Controller('user')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  async create(@Body() createPatientDTO: CreateUserDTO): Promise<ResponseDTO> {
    try {
      const user = await this.userService.create(createPatientDTO)
      return new ResponseDTO(HttpStatus.CREATED, 'Usúario criado', user)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }

  @UseGuards(JwtAuthGuard)
  @Patch()
  async update(@Body() createPatientDTO: UpdateUserDTO): Promise<ResponseDTO> {
    try {
      const user = await this.userService.update(createPatientDTO)
      return new ResponseDTO(HttpStatus.CREATED, 'Usúario atualizado', user)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') userId: string): Promise<ResponseDTO> {
    try {
      const user = await this.userService.delete(+userId)
      return new ResponseDTO(HttpStatus.CREATED, 'Usúario deletado', user)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }
}
