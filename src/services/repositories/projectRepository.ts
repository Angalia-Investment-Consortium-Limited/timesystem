import { BaseRepository } from "./baseRepository";
import { Project } from "../../types/project";

class ProjectRepository extends BaseRepository<Project> {
  constructor() {
    super("projects");
  }

  // Add specific project queries here if needed later
}

export const projectRepo = new ProjectRepository();
