import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CategoryEntity } from './CategoryEntity'
import { CreateCategoriesDTO } from './dtos/CreateCategoriesDTO'
import { UserEntity } from 'src/user/UserEntity'

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(CategoryEntity) private readonly categoryRepository: Repository<CategoryEntity>,
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(createCategoriesDTO: CreateCategoriesDTO) {
    const user = await this.userRepository.findOne({
      where: { id: createCategoriesDTO.userId },
      relations: ['categories'],
    })

    if (!user) throw new BadRequestException(`Usuário com id=${createCategoriesDTO.userId} não existente.`)

    const existingCategories: Array<string> = []
    const newCategories: Array<CategoryEntity> = []

    for (const category of createCategoriesDTO.categories) {
      const alreadyExists = user.categories.some((userCat) => userCat.name === category.name)
      if (alreadyExists) {
        existingCategories.push(category.name)
        continue
      }

      const newCategory = this.categoryRepository.create({
        ...category,
        userId: user.id,
      })

      newCategories.push(newCategory)
    }

    if (newCategories.length > 0) await this.categoryRepository.save(newCategories)

    return {
      message: `Categorias processadas.`,
      created: newCategories.map((c) => c.name),
      alreadyExists: existingCategories,
    }
  }
}
