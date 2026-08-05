import { BaseRepository } from "./baseRepository";
import { Task, TaskComment, Meeting, MeetingMinute } from "../../types";
import { db } from "../../lib/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

export class TaskRepository extends BaseRepository<Task> {
  constructor() {
    super("tasks");
  }

  async getTasksForProject(projectId: string): Promise<Task[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("relatedProjectId", "==", projectId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
  }
  
  async getTasksForUser(userId: string): Promise<Task[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("assigneeId", "==", userId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
  }
}

export class TaskCommentRepository extends BaseRepository<TaskComment> {
  constructor() {
    super("taskComments");
  }
}

export class MeetingRepository extends BaseRepository<Meeting> {
  constructor() {
    super("meetings");
  }

  async getMeetingsForProject(projectId: string): Promise<Meeting[]> {
    const q = query(
      collection(db, this.collectionName), 
      where("relatedProjectId", "==", projectId),
      where("isDeleted", "==", false)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Meeting));
  }
}

export class MeetingMinuteRepository extends BaseRepository<MeetingMinute> {
  constructor() {
    super("meetingMinutes");
  }
}

export const taskRepo = new TaskRepository();
export const taskCommentRepo = new TaskCommentRepository();
export const meetingRepo = new MeetingRepository();
export const meetingMinuteRepo = new MeetingMinuteRepository();
