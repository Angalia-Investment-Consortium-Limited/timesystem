import { BaseRepository } from "./baseRepository";
import { Project } from "../../types/project";
import { getMasterDataRepo } from "./masterDataRepository";
import { QueryConstraint } from "firebase/firestore";

class ProjectRepository extends BaseRepository<Project> {
  constructor() {
    super("projects");
  }

  private async hydrateProject(project: Project): Promise<Project> {
    const hydrated = { ...project };
    
    try {
      if (hydrated.sectorId && (!hydrated.sectorName || hydrated.sectorName === "-")) {
        const sector = await getMasterDataRepo("sectors").getById(hydrated.sectorId);
        if (sector) hydrated.sectorName = sector.name;
      }
      
      if (hydrated.regionId && (!hydrated.regionName || hydrated.regionName === "-")) {
        const region = await getMasterDataRepo("regions").getById(hydrated.regionId);
        if (region) hydrated.regionName = region.name;
      }
      
      if (hydrated.districtId && (!hydrated.districtName || hydrated.districtName === "-")) {
        const district = await getMasterDataRepo("districts").getById(hydrated.districtId);
        if (district) hydrated.districtName = district.name;
      }

      if (hydrated.currentStatusId && (!hydrated.currentStatusName || hydrated.currentStatusName === "-")) {
        const status = await getMasterDataRepo("statuses").getById(hydrated.currentStatusId);
        if (status) hydrated.currentStatusName = status.name;
      }
    } catch (error) {
      console.warn("Failed to hydrate project:", project.id, error);
    }
    
    return hydrated;
  }

  async getAll(constraints: QueryConstraint[] = []): Promise<Project[]> {
    const projects = await super.getAll(constraints);
    return Promise.all(projects.map(p => this.hydrateProject(p)));
  }

  async getById(id: string): Promise<Project | null> {
    const project = await super.getById(id);
    if (!project) return null;
    return this.hydrateProject(project);
  }
}

export const projectRepo = new ProjectRepository();
