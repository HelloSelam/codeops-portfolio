import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { createRequire } from 'node:module';
import mammoth from 'mammoth';
import { extname } from 'path';
import { UploadsService } from '../uploads/uploads.service.js';
import { JobsService } from '../jobs/jobs.service.js';

const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse') as (
  buffer: Buffer,
) => Promise<{ text: string }>;

@Injectable()
export class AiService {
  private readonly skillDictionary: Record<string, string[]> = {
    JavaScript: ['javascript', 'js'],
    TypeScript: ['typescript', 'ts'],
    'Node.js': ['node.js', 'nodejs'],
    NestJS: ['nestjs', 'nest.js'],
    React: ['react', 'reactjs'],
    'Next.js': ['next.js', 'nextjs'],
    Python: ['python'],
    Java: ['java'],
    SQL: ['sql'],
    PostgreSQL: ['postgresql', 'postgres'],
    MongoDB: ['mongodb'],
    Docker: ['docker'],
    Git: ['git', 'github'],
    AWS: ['aws', 'amazon web services'],
    HTML: ['html'],
    CSS: ['css'],
    Excel: ['excel', 'microsoft excel'],
    'Project Management': ['project management'],
    Communication: ['communication', 'communicate'],
    'Customer Support': ['customer support', 'customer service'],
    'REST APIs': ['rest api', 'restful api', 'rest apis'],
  };

  constructor(
    private readonly uploadsService: UploadsService,
    private readonly jobsService: JobsService,
  ) {}

  private async extractText(
    fileId: string,
    userId: string,
  ): Promise<string> {
    const upload = this.uploadsService.findOwnedFile(
      fileId,
      userId,
    );

    const buffer = await this.uploadsService.readOwnedFile(
      fileId,
      userId,
    );

    const extension = extname(upload.originalName).toLowerCase();

    if (extension === '.pdf') {
      const result = await pdfParse(buffer);
      return result.text;
    }

    if (extension === '.docx') {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    }

    throw new BadRequestException(
      'Unsupported CV format',
    );
  }

  private extractSkills(text: string): string[] {
    const normalizedText = text.toLowerCase();

    return Object.entries(this.skillDictionary)
      .filter(([skill, keywords]) =>
        keywords.some((keyword) => {
          if (skill === 'Java') {
            return /\bjava\b/.test(normalizedText);
          }

          return normalizedText.includes(keyword);
        }),
      )
      .map(([skill]) => skill);
  }

  async analyzeCv(fileId: string, userId: string) {
    const text = await this.extractText(fileId, userId);

    const skills = this.extractSkills(text);

    const wordCount = text
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    const recommendations: string[] = [];

    if (wordCount < 100) {
      recommendations.push(
        'Your CV appears to contain limited information. Consider adding more relevant experience and details.',
      );
    }

    if (skills.length < 3) {
      recommendations.push(
        'Include more specific technical or professional skills relevant to your target roles.',
      );
    }

    if (!text.toLowerCase().includes('experience')) {
      recommendations.push(
        'Consider including a clearly labeled experience section.',
      );
    }

    if (!text.toLowerCase().includes('education')) {
      recommendations.push(
        'Consider including an education section.',
      );
    }

    if (recommendations.length === 0) {
      recommendations.push(
        'Your CV contains several identifiable skills and relevant sections. Tailor it to each job before applying.',
      );
    }

    return {
      fileId,
      wordCount,
      identifiedSkills: skills,
      recommendations,
    };
  }

  async matchJob(
    fileId: string,
    jobId: string,
    userId: string,
  ) {
    const text = await this.extractText(fileId, userId);

    const cvSkills = this.extractSkills(text);

    const job = this.jobsService.findPublishedOne(jobId);

    const requiredSkills = this.extractSkills(
      `${job.title} ${job.description} ${job.requirements}`,
    );

    const matchedSkills = requiredSkills.filter(
      (skill) => cvSkills.includes(skill),
    );

    const missingSkills = requiredSkills.filter(
      (skill) => !cvSkills.includes(skill),
    );

    const matchScore =
      requiredSkills.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / requiredSkills.length) * 100,
          );

    return {
      fileId,
      jobId,
      jobTitle: job.title,
      matchScore,
      matchedSkills,
      missingSkills,
      message:
        matchScore >= 70
          ? 'Your CV matches many of the identified job requirements.'
          : matchScore >= 40
            ? 'Your CV partially matches the identified job requirements. Consider developing the missing skills.'
            : 'Your CV has a low keyword match with this job. Review the requirements and identify areas for improvement.',
    };
  }
}