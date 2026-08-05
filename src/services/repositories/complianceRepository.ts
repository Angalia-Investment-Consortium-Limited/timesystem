import { BaseRepository } from "./baseRepository";
import { ComplianceRecord, ComplianceHistory } from "../../types";
import { db } from "../../lib/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

export class ComplianceRecordRepository extends BaseRepository<ComplianceRecord> {
  constructor() {
    super("complianceCenter");
  }

  async getComplianceForInvestor(investorId: string): Promise<ComplianceRecord[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("investorId", "==", investorId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ComplianceRecord));
  }
}

export class ComplianceHistoryRepository extends BaseRepository<ComplianceHistory> {
  constructor() {
    super("complianceHistory");
  }

  async getHistoryForRecord(recordId: string): Promise<ComplianceHistory[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("complianceRecordId", "==", recordId),
      where("isDeleted", "==", false),
      orderBy("date", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ComplianceHistory));
  }
}

export const complianceRecordRepo = new ComplianceRecordRepository();
export const complianceHistoryRepo = new ComplianceHistoryRepository();
