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
      message: {
        conversation: string;
      };
      messageType: string;
      messageTimestamp: number;
      instanceId: string;
      source: string;
    };
  }
  