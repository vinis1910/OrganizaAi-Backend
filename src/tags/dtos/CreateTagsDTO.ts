import { IsNumber, IsString } from 'class-validator'

export class CreateTagsDTO {
  @IsNumber()
  userId: number

  tags: Array<Tag>
}

class Tag {
  @IsString()
  name: string
}
