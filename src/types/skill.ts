export interface SkillCategory {
  id: string;
  title: string;
  description?: string;
  iconKey?: string;

  technologyIds: string[];

  featured?: boolean;
  displayOrder?: number;
}
