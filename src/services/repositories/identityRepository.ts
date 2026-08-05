import { BaseRepository } from "./baseRepository";
import { UserProfile, Role, Department } from "../../types/identity";
import { query, where, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

export class UserRepository extends BaseRepository<UserProfile> {
  constructor() {
    super("users");
  }

  // Override create to use UID as document ID if provided in data
  // but BaseRepository.create doesn't allow overriding easily since it uses addDoc
  // We'll add a specific method for user creation
  async createUserWithId(uid: string, data: Omit<UserProfile, "id" | "createdAt" | "updatedAt" | "isDeleted">): Promise<void> {
    const dataWithTimestamps = {
      ...data,
      uid, // Ensure uid is set
      createdAt: new Date(), // using local date instead of serverTimestamp for simplified types
      updatedAt: new Date(),
      isDeleted: false,
    };
    
    await setDoc(doc(db, this.collectionName, uid), dataWithTimestamps);
  }

  async getByEmail(email: string): Promise<UserProfile | null> {
    const q = query(this.getCollectionRef(), where("email", "==", email), where("isDeleted", "==", false));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as UserProfile;
  }

  async getByUid(uid: string): Promise<UserProfile | null> {
    const q = query(this.getCollectionRef(), where("uid", "==", uid), where("isDeleted", "==", false));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as UserProfile;
  }
}

export class RoleRepository extends BaseRepository<Role> {
  constructor() {
    super("roles");
  }
}

export class DepartmentRepository extends BaseRepository<Department> {
  constructor() {
    super("departments");
  }
}

export const userRepository = new UserRepository();
export const roleRepository = new RoleRepository();
export const departmentRepository = new DepartmentRepository();
