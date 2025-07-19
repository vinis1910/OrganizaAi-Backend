import { IsString, Length } from 'class-validator'

export class CreateUserDTO {
  @IsString()
  email: string

  @Length(6)
  @IsString()
  password: string

  @IsString()
  name: string

  @IsString()
  phone: string
}
