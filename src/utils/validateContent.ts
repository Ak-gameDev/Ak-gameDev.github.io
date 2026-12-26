import type { Project, Technology, SkillCategory, Experience } from "@/types";

export interface ContentValidationInput {
  technologies: readonly Technology[];
  projects: readonly Project[];
  skills: readonly SkillCategory[];
  experience: readonly Experience[];
}

export interface ValidationIssue {
  source: string;
  message: string;
}

export interface ContentValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

function validateUnique(
  values: readonly string[],
  source: string,
  issues: ValidationIssue[],
) {
  const seen = new Set<string>();

  for (const value of values) {
    if (!value.trim()) {
      issues.push({
        source,
        message: "An identifier cannot be empty.",
      });
    }

    if (seen.has(value)) {
      issues.push({
        source,
        message: `Duplicate identifier: "${value}".`,
      });
    }

    seen.add(value);
  }
}

function validateReferences(
  references: readonly string[],
  validIds: ReadonlySet<string>,
  source: string,
  issues: ValidationIssue[],
) {
  for (const reference of references) {
    if (!validIds.has(reference)) {
      issues.push({
        source,
        message: `Unknown reference: "${reference}".`,
      });
    }
  }
}

function isValidMonth(value: string): boolean {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export function validateContent({
  technologies,
  projects,
  skills,
  experience,
}: ContentValidationInput): ContentValidationResult {
  const issues: ValidationIssue[] = [];

  validateUnique(
    technologies.map((item) => item.id),
    "Technologies",
    issues,
  );
  validateUnique(
    projects.map((item) => item.id),
    "Project IDs",
    issues,
  );
  validateUnique(
    projects.map((item) => item.slug),
    "Project slugs",
    issues,
  );
  validateUnique(
    skills.map((item) => item.id),
    "Skill categories",
    issues,
  );
  validateUnique(
    experience.map((item) => item.id),
    "Experience",
    issues,
  );

  const technologyIds = new Set(technologies.map((item) => item.id));
  const projectIds = new Set(projects.map((item) => item.id));

  for (const project of projects) {
    const source = `Project: ${project.title}`;

    validateReferences(project.technologyIds, technologyIds, source, issues);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
      issues.push({
        source,
        message: `Invalid project slug: "${project.slug}".`,
      });
    }
  }

  for (const skill of skills) {
    validateReferences(
      skill.technologyIds,
      technologyIds,
      `Skill: ${skill.title}`,
      issues,
    );
  }

  for (const item of experience) {
    const source = `Experience: ${item.company}`;

    validateReferences(item.technologyIds, technologyIds, source, issues);
    validateReferences(
      item.relatedProjectIds ?? [],
      projectIds,
      source,
      issues,
    );

    const { startDate, endDate } = item.period;

    if (!isValidMonth(startDate)) {
      issues.push({
        source,
        message: `Invalid start date: "${startDate}".`,
      });
    }

    if (endDate !== undefined) {
      if (!isValidMonth(endDate)) {
        issues.push({
          source,
          message: `Invalid end date: "${endDate}".`,
        });
      } else if (isValidMonth(startDate) && endDate < startDate) {
        issues.push({
          source,
          message: "End date cannot precede the start date.",
        });
      }
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
