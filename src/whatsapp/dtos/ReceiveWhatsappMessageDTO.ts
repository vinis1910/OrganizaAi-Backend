export class ReceiveWhatsappMessageDTO {
  event: string;
  instance: string;
  sender: string;
  date_time: string;
  destination: string;
  server_url: string;
  apikey: string;

  data: {
    key: {
      remoteJid: string;
      fromMe: boolean;
      id: string;
    };
    pushName: string;
    messageType: 'conversation' | 'audioMessage' | 'imageMessage';
    message: {
      conversation?: string;
      audioMessage?: {
        url: string;
        mimetype: string;
        seconds?: number;
        waveform?: string;
      };
      imageMessage?: {
        url: string;
        mimetype: string;
        caption?: string;
      };
      base64?: string;
    };
    messageTimestamp: number;
    instanceId: string;
    source: string;
  };
}
