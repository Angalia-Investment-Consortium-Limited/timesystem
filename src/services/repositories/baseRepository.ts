import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
  QueryConstraint,
  DocumentData,
  WithFieldValue
} from "firebase/firestore";
import { db } from "../../lib/firebase";

export class BaseRepository<T extends { id?: string; isDeleted?: boolean }> {
  protected collectionName: string;

  constructor(collectionName: string) {
    this.collectionName = collectionName;
  }

  protected getCollectionRef() {
    return collection(db, this.collectionName);
  }

  protected getDocRef(id: string) {
    return doc(db, this.collectionName, id);
  }

  async getAll(constraints: QueryConstraint[] = []): Promise<T[]> {
    // Default: don't fetch soft-deleted items unless explicitly queried
    const activeQuery = query(
      this.getCollectionRef(),
      where("isDeleted", "==", false),
      ...constraints
    );
    const snapshot = await getDocs(activeQuery);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as T));
  }

  async getById(id: string): Promise<T | null> {
    const docSnap = await getDoc(this.getDocRef(id));
    if (docSnap.exists()) {
      const data = { id: docSnap.id, ...docSnap.data() } as T;
      if (data.isDeleted) return null; // Treat soft-deleted as not found for direct fetches
      return data;
    }
    return null;
  }

  async create(data: Omit<T, "id" | "createdAt" | "updatedAt" | "isDeleted">): Promise<string> {
    const dataWithTimestamps = {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isDeleted: false,
    } as WithFieldValue<DocumentData>;
    
    const docRef = await addDoc(this.getCollectionRef(), dataWithTimestamps);
    return docRef.id;
  }

  async update(id: string, data: Partial<T>): Promise<void> {
    const dataWithTimestamp = {
      ...data,
      updatedAt: serverTimestamp(),
    } as DocumentData;
    
    await updateDoc(this.getDocRef(id), dataWithTimestamp);
  }

  async softDelete(id: string): Promise<void> {
    await this.update(id, { isDeleted: true } as Partial<T>);
  }
  
  // Permanent delete, use with caution
  async hardDelete(id: string): Promise<void> {
    await deleteDoc(this.getDocRef(id));
  }
}
