import { Controller, Get, HttpStatus, InternalServerErrorException, Query, Req, UseGuards } from '@nestjs/common'
import { TransactionsService } from './TransactionsService'
import { ResponseDTO } from 'src/shared/ReponseDTO'
import { TransactionQueryDto } from './dtos/TransactionQueryDTO'
import { JwtAuthGuard } from 'src/auth/guards/JWTAuthGuard'

@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionService: TransactionsService) {}

  @Get()
  async getMany(@Query() query: TransactionQueryDto, @Req() req: any): Promise<ResponseDTO> {
    try {
      const transactions = await this.transactionService.getMany(query, req.user.id)
      return new ResponseDTO(HttpStatus.OK, 'transactions recuperadas com sucesso.', transactions)
    } catch (error) {
      throw new InternalServerErrorException(`Erro inesperado: ${error}`)
    }
  }

  //   @Get(':id')
  //   async delete(@Param('id') tagId: string): Promise<ResponseDTO> {
  //     try {
  //       const transactions = await this.transactionService.delete(+tagId)
  //       return new ResponseDTO(HttpStatus.OK, 'transactions deletadas com sucesso.', transactions)
  //     } catch (error) {
  //       throw new InternalServerErrorException(`Erro inesperado: ${error}`)
  //     }
  //   }
}
