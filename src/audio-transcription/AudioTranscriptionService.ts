import { Logger } from '@nestjs/common'
import Tesseract from 'tesseract.js'

export class AudioTranscriptionService {
  constructor() {}

  async extractTextFromImage(image: Buffer) {
    Logger.log('Starting text extract from image...')
    const startDate = new Date()
    const result = await Tesseract.recognize(image, 'por')
    const endDate = new Date()
    Logger.log(`Finishing text extract from image time=${endDate.getTime() - startDate.getTime()}`)
    return result.data.text
  }
}
