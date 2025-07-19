import { BadRequestException, Injectable } from '@nestjs/common'
import { Repository } from 'typeorm'
import { UserEntity } from './UserEntity'
import { InjectRepository } from '@nestjs/typeorm'
import { CreateUserDTO } from './dtos/CreateUserDTO'
import * as bcrypt from 'bcryptjs'
import { UpdateUserDTO } from './dtos/UpdateUserDTO'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(createUserDTO: CreateUserDTO): Promise<{ message: string; data: any }> {
    createUserDTO.email = createUserDTO.email.toLocaleLowerCase()
    const user = await this.userRepository.findOneBy({ email: createUserDTO.email })
    if (user) throw new BadRequestException(`Usuário ja cadastrado com email=${createUserDTO.email}.`)

    const encryptedPassword = await this.encryptPassword(createUserDTO.password!)
    await this.userRepository.save({ email: createUserDTO.email, password: encryptedPassword, name: createUserDTO.name, phone: createUserDTO.phone })

    return {
      message: `Usuário criado com sucesso.`,
      data: createUserDTO.email,
    }
  }

  async update(updateUserDTO: UpdateUserDTO): Promise<{ message: string; data: string }> {
    const user = await this.userRepository.findOneBy({ email: updateUserDTO.email })
    if (!user) throw new BadRequestException(`Usuário com email=${updateUserDTO.email} não existente.`)

    if (updateUserDTO.password) updateUserDTO.password = await this.encryptPassword(updateUserDTO.password)

    const updatedUser = this.userRepository.merge(user, updateUserDTO)
    await this.userRepository.save(updatedUser)

    return {
      message: `Usuário atualizado com sucesso.`,
      data: updatedUser.email,
    }
  }

  async delete(userId: number): Promise<{ message: string; data: string }> {
    const user = await this.userRepository.findOneBy({ id: userId })
    if (!user) throw new BadRequestException(`Usuário com id=${userId} não existente.`)

    await this.userRepository.update(user.id, { isDeleted: true, updatedAt: new Date() })
    return {
      message: `Usuário deletado com sucesso.`,
      data: user.email,
    }
  }

  private async encryptPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10)
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ email: email })
  }

  async findById(id: number): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ id: id })
  }
}
