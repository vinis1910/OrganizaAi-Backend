import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { TransactionEntity } from './TransactionEntity'
import { In, Repository } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'
import { TransactionQueryDto } from './dtos/TransactionQueryDTO'

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(TransactionEntity) private readonly transactionRepository: Repository<TransactionEntity>,
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getMany(query: TransactionQueryDto, userId: number) {
    const { page = 1, limit = 20, type, from, to } = query

    const tagsIds = this.toArray(query.tagsIds)
    const categoriesIds = this.toArray(query.categoriesIds)

    const qb = this.transactionRepository
      .createQueryBuilder('transaction')
      .where('transaction."user_id" = :userId', { userId })
      .orderBy('transaction.date', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)

    if (type) qb.andWhere({ type })

    if (categoriesIds.length) {
      qb.andWhere({ categoryId: In(categoriesIds) })
    }

    if (tagsIds.length) {
      qb.leftJoin('transaction.tags', 'tag').andWhere('tag.id IN (:...tags)', { tags: tagsIds })
    }

    if (from) qb.andWhere('transaction.date >= :from', { from })
    if (to) qb.andWhere('transaction.date <= :to', { to })

    const [data, totalItems] = await qb.getManyAndCount()

    return {
      data,
      meta: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
      },
    }
  }

  toArray(value?: string | string[]): string[] {
    if (!value) return []
    if (Array.isArray(value)) return value
    return value.split(',').filter(Boolean)
  }
}
