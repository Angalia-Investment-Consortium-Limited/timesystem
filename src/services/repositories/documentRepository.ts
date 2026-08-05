import { BaseRepository } from "./baseRepository";
import { Document } from "../../types";
import { db } from "../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export class DocumentRepository extends BaseRepository<Document> {
  constructor() {
    super("documentLibrary");
  }

  async getDocumentsForEntity(entityId: string, entityType: string): Promise<Document[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("entityId", "==", entityId),
      where("entityType", "==", entityType),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Document));
  }
  
  async getDocumentsForProject(projectId: string): Promise<Document[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("relatedProjectId", "==", projectId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Document));
  }
  
  async getDocumentsForInvestor(investorId: string): Promise<Document[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("relatedInvestorId", "==", investorId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Document));
  }
}

export const documentRepo = new DocumentRepository();
