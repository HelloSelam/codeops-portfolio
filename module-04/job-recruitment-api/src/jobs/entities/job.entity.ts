export enum JobStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  CLOSED = 'CLOSED',
}

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string;
  companyId: string;
  recruiterId: string;
  status: JobStatus;
  createdAt: Date;
  updatedAt: Date;
}