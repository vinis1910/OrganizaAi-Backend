import { BadRequestException, Injectable } from '@nestjs/common'
import { TagEntity } from './TagEntity'
import { InjectRepository } from '@nestjs/typeorm'
import { CreateTagsDTO } from 'src/tags/dtos/CreateTagsDTO'
import { UserEntity } from 'src/user/UserEntity'
import { Repository } from 'typeorm'

@Injectable()
export class TagsService {
  constructor(@InjectRepository(TagEntity) private readonly tagRepository: Repository<TagEntity>, @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>) {}

  async create(createTagsDTO: CreateTagsDTO) {
    const user = await this.userRepository.findOne({
      where: { id: createTagsDTO.userId, isDeleted: false },
      relations: ['tags'],
    })

    if (!user) throw new BadRequestException(`Usuário com id=${createTagsDTO.userId} não existente.`)

    const existingTags: Array<string> = []
    const newTags: Array<TagEntity> = []

    for (const tag of createTagsDTO.tags) {
      const alreadyExists = user.tags.some((userTag) => userTag.name === tag.name)
      if (alreadyExists) {
        existingTags.push(tag.name)
        continue
      }

      const newTag = this.tagRepository.create({
        ...tag,
        userId: user.id,
      })

      newTags.push(newTag)
    }

    if (newTags.length > 0) await this.tagRepository.save(newTags)

    return {
      message: `Tags processadas.`,
      created: newTags.map((c) => c.name),
      alreadyExists: existingTags,
    }
  }

  async getAll(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId, isDeleted: false },
      relations: ['tags'],
    })
    if (!user) throw new BadRequestException(`Usuário com id=${userId} não existente.`)

    return {
      message: `Tags recuperadas.`,
      data: user.tags,
    }
  }

  async delete(tagId: number) {
    const tag = await this.tagRepository.findOneBy({ id: tagId })
    if (!tag) throw new BadRequestException(`Tag com id=${tagId} não existente.`)
    await this.tagRepository.delete({ id: tagId })

    return {
      message: `Tag deletada com sucesso.`,
      data: tagId,
    }
  }
}
