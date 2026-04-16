
export type Task = {
  id: string;
  title: string;
  file: File | null;
  completed: boolean;
  addedAt: Date;
}

