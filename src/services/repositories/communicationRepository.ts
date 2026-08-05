import { BaseRepository } from "./baseRepository";
import { Message, MessageTemplate, InvestorMessage } from "../../types";
import { db } from "../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export class MessageRepository extends BaseRepository<Message> {
  constructor() {
    super("messages");
  }
}

export class MessageTemplateRepository extends BaseRepository<MessageTemplate> {
  constructor() {
    super("messageTemplates");
  }
}

export class InvestorMessageRepository extends BaseRepository<InvestorMessage> {
  constructor() {
    super("investorMessages"); // Or communications
  }
  
  async getMessagesForInvestor(investorId: string): Promise<(InvestorMessage & { message?: Message })[]> {
    const q = query(collection(db, this.collectionName), where("investorId", "==", investorId), where("isDeleted", "==", false));
    const snapshot = await getDocs(q);
    const investorMessages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InvestorMessage));
    
    // In a real app we might fetch the messages in a batch or join
    // For now we'll just return the relations
    return investorMessages;
  }
}

export const messageRepo = new MessageRepository();
export const messageTemplateRepo = new MessageTemplateRepository();
export const investorMessageRepo = new InvestorMessageRepository();
