import { Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcryptjs'
import { UserEntity } from 'src/user/UserEntity'
import { UsersService } from 'src/user/UsersService'
import { Repository } from 'typeorm'

const ACCESS_TTL = '12h'
const REFRESH_TTL = '7d'

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService, @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>, private readonly jwtService: JwtService) {}

  async validateUser(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email)
    if (!user) throw new UnauthorizedException('Credenciais inválidas')

    const ok = await bcrypt.compare(pass, user.password)
    if (!ok) throw new UnauthorizedException('Credenciais inválidas')

    const { password, hashedRefreshToken, ...safe } = user
    return safe
  }

  async login(user: { id: string; email: string }) {
    user.email = user.email.toLocaleLowerCase()
    const payload = { sub: user.id, email: user.email }
    const accessToken = this.jwtService.sign(payload, { expiresIn: ACCESS_TTL })
    const refreshToken = this.jwtService.sign(payload, { expiresIn: REFRESH_TTL })

    const hashed = await bcrypt.hash(refreshToken, 10)
    await this.userRepository.update(user.id, { hashedRefreshToken: hashed })

    return { access_token: accessToken, refresh_token: refreshToken }
  }

  async refreshTokens(userId: number, refreshToken: string) {
    const user = await this.usersService.findById(+userId)
    if (!user || !user.hashedRefreshToken) throw new ForbiddenException('Access denied')

    const match = await bcrypt.compare(refreshToken, user.hashedRefreshToken)
    if (!match) throw new ForbiddenException('Access denied')

    const payload = { sub: user.id, email: user.email }
    const accessToken = this.jwtService.sign(payload, { expiresIn: ACCESS_TTL })
    const newRefresh = this.jwtService.sign(payload, { expiresIn: REFRESH_TTL })

    await this.userRepository.update(user.id, {
      hashedRefreshToken: await bcrypt.hash(newRefresh, 10),
    })

    return { access_token: accessToken, refresh_token: newRefresh }
  }

  async logout(userId: string) {
    await this.userRepository.update(userId, { hashedRefreshToken: null })
    return { message: 'Logout successful' }
  }
}
