import { BadRequestException, Injectable } from '@nestjs/common'
import { Repository } from 'typeorm'
import { UserEntity } from './UserEntity'
import { InjectRepository } from '@nestjs/typeorm'
import { CreateUserDTO } from './dtos/CreateUserDTO'
import * as bcrypt from 'bcryptjs'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async createUser(createUserDTO: CreateUserDTO): Promise<UserEntity> {
    const user = await this.userRepository.findOneBy({ email: createUserDTO.email })
    if (user) throw new BadRequestException(`Usuário ja cadastrado com email=${createUserDTO.email}.`)
    const encryptedPassword = await this.encryptPassword(createUserDTO.password)
    return await this.userRepository.save({ email: createUserDTO.email, password: encryptedPassword })
  }

  private async encryptPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10)
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ email: email })
  }
}
