import { BaseRepository } from "./baseRepository";

export interface DashboardLayout {
  id?: string;
  userId: string;
  name: string;
  layout: any[]; // layout format from react-grid-layout
  isDefault: boolean;
  createdAt?: string;
  updatedAt?: string;
  isDeleted?: boolean;
}

export interface SavedView {
  id?: string;
  userId: string;
  name: string;
  filters: Record<string, any>;
  createdAt?: string;
  updatedAt?: string;
  isDeleted?: boolean;
}

class DashboardLayoutRepository extends BaseRepository<DashboardLayout> {
  constructor() {
    super("dashboardLayouts");
  }
}

class SavedViewRepository extends BaseRepository<SavedView> {
  constructor() {
    super("savedViews");
  }
}

export const dashboardLayoutRepository = new DashboardLayoutRepository();
export const savedViewRepository = new SavedViewRepository();
