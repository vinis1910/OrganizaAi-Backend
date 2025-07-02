import { Injectable } from '@nestjs/common'
import { Repository } from 'typeorm'
import { UserEntity } from './UserEntity'

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: Repository<UserEntity>) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ email: email })
  }
}
