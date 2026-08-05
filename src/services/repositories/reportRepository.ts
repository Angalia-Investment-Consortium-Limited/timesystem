import { BaseRepository } from "./baseRepository";
import { Report, ReportSchedule } from "../../types";

export class ReportRepository extends BaseRepository<Report> {
  constructor() {
    super("reports");
  }
}

export class ReportScheduleRepository extends BaseRepository<ReportSchedule> {
  constructor() {
    super("reportSchedules");
  }
}

export const reportRepo = new ReportRepository();
export const reportScheduleRepo = new ReportScheduleRepository();
