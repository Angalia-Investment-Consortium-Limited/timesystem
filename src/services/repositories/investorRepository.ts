import { BaseRepository } from "./baseRepository";
import { Investor } from "../../types/investor";

class InvestorRepository extends BaseRepository<Investor> {
  constructor() {
    super("investors");
  }

  // Add specific investor queries here if needed later (e.g., getByRegion, etc.)
}

export const investorRepo = new InvestorRepository();
