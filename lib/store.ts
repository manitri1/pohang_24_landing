import { promises as fs } from "node:fs";
import path from "node:path";
import type { Submission } from "./types";

export interface SubmissionStore {
  add(submission: Submission): Promise<void>;
  list(): Promise<Submission[]>;
}

/**
 * MVP용 파일 기반 저장소. 프로덕션에서는 이 인터페이스를 구현하는
 * Firestore/Postgres 어댑터로 교체한다 (.moai/project/tech.md 참고).
 */
export class JsonFileSubmissionStore implements SubmissionStore {
  constructor(private readonly filePath: string) {}

  private async readAll(): Promise<Submission[]> {
    try {
      const raw = await fs.readFile(this.filePath, "utf-8");
      return JSON.parse(raw) as Submission[];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return [];
      }
      throw error;
    }
  }

  async add(submission: Submission): Promise<void> {
    const all = await this.readAll();
    all.push(submission);
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(all, null, 2), "utf-8");
  }

  async list(): Promise<Submission[]> {
    return this.readAll();
  }
}

let storeInstance: SubmissionStore | undefined;

export function getSubmissionStore(): SubmissionStore {
  if (!storeInstance) {
    storeInstance = new JsonFileSubmissionStore(
      path.join(process.cwd(), "data", "submissions.json"),
    );
  }
  return storeInstance;
}
