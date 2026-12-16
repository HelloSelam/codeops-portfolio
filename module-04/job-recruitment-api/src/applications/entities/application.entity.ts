export enum ApplicationStatus {
  PENDING = 'PENDING',
  REVIEWING = 'REVIEWING',
  SHORTLISTED = 'SHORTLISTED',
  REJECTED = 'REJECTED',
  HIRED = 'HIRED',
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  resumeUrl?: string;
  status: ApplicationStatus;
  appliedAt: Date;
  updatedAt: Date;
}