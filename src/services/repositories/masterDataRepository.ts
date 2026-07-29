import { BaseRepository } from "./baseRepository";
import { MasterData } from "../../types/masterData";

// Define a union of all master data collections
export type MasterDataCollection = 
  | "regions"
  | "districts"
  | "sectors"
  | "investmentTypes"
  | "countries"
  | "currencies"
  | "investmentStages"
  | "projectCategories"
  | "riskLevels"
  | "priorityLevels"
  | "statuses";

class MasterDataRepository extends BaseRepository<MasterData> {
  // We don't initialize with a specific collection name because it varies
  constructor(collectionName: MasterDataCollection) {
    super(collectionName);
  }
}

// Export instances or a factory
export const getMasterDataRepo = (collectionName: MasterDataCollection) => {
  return new MasterDataRepository(collectionName);
};
