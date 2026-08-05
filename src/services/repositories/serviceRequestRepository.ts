import { BaseRepository } from "./baseRepository";
import { ServiceRequest } from "../../types";
import { db } from "../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export class ServiceRequestRepository extends BaseRepository<ServiceRequest> {
  constructor() {
    super("serviceRequests");
  }

  async getRequestsForInvestor(investorId: string): Promise<ServiceRequest[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("investorId", "==", investorId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ServiceRequest));
  }
}

export const serviceRequestRepo = new ServiceRequestRepository();
