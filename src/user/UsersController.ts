import { Body, Controller, HttpException, HttpStatus, InternalServerErrorException, Post } from '@nestjs/common'
import { ResponseDTO } from 'src/shared/ReponseDTO'
import { CreateUserDTO } from './dtos/CreateUserDTO'
import { UsersService } from './UsersService'

@Controller('user')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Post()
  async create(@Body() createPatientDTO: CreateUserDTO): Promise<ResponseDTO> {
    try {
      const patient = await this.userService.createUser(createPatientDTO)
      return new ResponseDTO(HttpStatus.CREATED, 'Paciente criado', patient)
    } catch (error) {
      if (error instanceof HttpException) throw error
      if (error instanceof Error) {
        throw new InternalServerErrorException(error.message, 'Erro inesperado')
      }
      throw new InternalServerErrorException('Erro inesperado')
    }
  }
}
