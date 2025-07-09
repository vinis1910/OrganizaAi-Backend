import OpenAI from 'openai'
import { ChatCompletionCreateParams } from 'openai/resources/chat'
import ENVIRONMENT from 'src/configs/EnvironmentConfiguration'

export class OpenAi {
  private readonly openai: OpenAI
  constructor() {
    this.openai = new OpenAI({ apiKey: ENVIRONMENT.OPENAI_API_KEY })
  }

  async processMessageText() {
    const text = `VMA CLIENTE
            MASTERCARD - CREDITO À VISTA
            DOCUMENTAÇÃOLTDA |
            AV RIO BRANCO, 999
            eNPS 1 AN ATIMINAT
            ISTONEID SRSTOOSTATATAR, nec —ÇNSU)
            JOSÉ DA SILVA
            o———
            29/09/15 vetor
            18:22 R$ 10,00`
    const response = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `Você é um assistente financeiro. Analise frases e extraia dados financeiros de forma estruturada.
                    - amount (valor numérico em reais)
                    - description (nome da loja ou origem)
                    - category (ex: alimentação, transporte, saúde, etc.)
                    - type (income ou expense)
                    - payment_method (ex: débito, crédito, pix, boleto)
                    - is_deductible (boolean, se pode ser usado no IR)`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      tools: [
        {
          type: 'function',
          function: {
            name: 'extractTransaction',
            description: 'Extrai informações de uma transação financeira',
            parameters: {
              type: 'object',
              properties: {
                amount: { type: 'number' },
                description: { type: 'string' },
                category: { type: 'string' },
                type: {
                  type: 'string',
                  enum: ['income', 'expense'],
                },
                payment_method: {
                  type: 'string',
                  enum: ['débito', 'crédito', 'pix', 'boleto'],
                },
                is_deductible: { type: 'boolean' },
              },
              required: ['amount', 'description', 'category', 'type', 'payment_method', 'is_deductible'],
            },
          },
        },
      ],
      tool_choice: {
        type: 'function',
        function: { name: 'extractTransaction' },
      },
    })
    const jsonString = response.choices[0].message.tool_calls?.[0].function.arguments
    const data = JSON.parse(jsonString!)
    console.log(data)
  }
}
