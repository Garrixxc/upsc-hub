export type ResourceType = "book" | "video" | "notes" | "website";

export interface Resource {
  type: ResourceType;
  title: string;
  desc: string;
  link: string;
}

export interface Topic {
  name: string;
  resources: Resource[];
}

export interface Subject {
  name: string;
  color: string;
  topics: Topic[];
}

export interface FileItem {
  subj: string;
  color: string;
  title: string;
  desc: string;
  file: string;
  badge: "PYQ" | "Book";
}

export interface StudyLogEntry {
  subj: string;
  topic: string;
  hrs: number;
  date: string; // ISO date string YYYY-MM-DD
}

export interface Profile {
  name: string;
  year: string;
  category: string;
}
