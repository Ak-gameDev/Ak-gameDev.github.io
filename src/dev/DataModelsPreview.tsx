import { CheckCircle, AlertCircle, Database } from "lucide-react";
import { technologies, projects, skills, experience } from "@/data";

import { Card, Badge } from "@/components/common";
import {
  sampleProfile,
  sampleProjects,
  sampleTechnologies,
  sampleSkills,
  sampleExperience,
  sampleSocialLinks,
  sampleNavigation,
  sampleContactForm,
} from "@/data/sampleData";

import { validateContent } from "@/utils/validateContent";

const validation = validateContent({
  technologies: sampleTechnologies,
  projects: sampleProjects,
  skills: sampleSkills,
  experience: sampleExperience,
});

const productionValidation = validateContent({
  technologies,
  projects,
  skills,
  experience,
});

const datasets = [
  { title: "Profile", data: sampleProfile },
  { title: "Projects", data: sampleProjects },
  { title: "Technologies", data: sampleTechnologies },
  { title: "Skills", data: sampleSkills },
  { title: "Experience", data: sampleExperience },
  { title: "Social Links", data: sampleSocialLinks },
  { title: "Navigation", data: sampleNavigation },
  { title: "Contact Form", data: sampleContactForm },
];

export default function DataModelsPreview() {
  return (
    <div className="space-y-8 p-6 lg:p-10">
      <header className="space-y-3">
        <Badge variant="primary">DATA ARCHITECTURE</Badge>

        <h1 className="text-4xl font-bold">
          Data <span className="text-accent">Models.</span>
        </h1>

        <p className="text-secondary">
          Inspect our temporary sample data and validation results.
        </p>
      </header>

      <Card className="space-y-4">
        <div className="flex items-center gap-3">
          {validation.valid ? (
            <CheckCircle size={24} className="text-success" />
          ) : (
            <AlertCircle size={24} className="text-error" />
          )}

          <h2 className="text-xl">
            {validation.valid
              ? "Content validation passed"
              : "Content validation failed"}
          </h2>
        </div>

        {validation.valid ? (
          <p className="text-sm text-secondary">
            No issues were detected by the current content validation rules.
          </p>
        ) : (
          <ul className="space-y-3">
            {validation.issues.map((issue, index) => (
              <li
                key={`${issue.source}-${index}`}
                className="rounded-button bg-error/10 p-3"
              >
                <p className="font-medium text-error">{issue.source}</p>

                <p className="text-sm text-secondary">{issue.message}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center gap-3">
          {productionValidation.valid ? (
            <CheckCircle size={24} className="text-success" />
          ) : (
            <AlertCircle size={24} className="text-error" />
          )}

          <h2 className="text-xl">
            {productionValidation.valid
              ? "Production content validation passed"
              : "Production content validation failed"}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Technologies", count: technologies.length },
            { label: "Skill Categories", count: skills.length },
            { label: "Experience", count: experience.length },
            { label: "Projects", count: projects.length },
          ].map(({ label, count }) => (
            <div key={label} className="rounded-button bg-surface-elevated p-4">
              <p className="font-heading text-2xl font-bold text-accent">
                {count}
              </p>

              <p className="text-sm text-secondary">{label}</p>
            </div>
          ))}
        </div>

        {!productionValidation.valid && (
          <ul className="space-y-2">
            {productionValidation.issues.map((issue, index) => (
              <li
                key={`${issue.source}-${index}`}
                className="rounded-button bg-error/10 p-3"
              >
                <p className="font-medium text-error">{issue.source}</p>
                <p className="text-sm text-secondary">{issue.message}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {datasets.map(({ title, data }) => (
          <Card key={title} className="space-y-3">
            <Database size={24} className="text-accent" />

            <h2 className="text-lg">{title}</h2>

            <p className="font-heading text-3xl font-bold text-accent">
              {Array.isArray(data) ? data.length : 1}
            </p>

            <p className="text-sm text-secondary">Sample records</p>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl">Inspect Data</h2>

        {datasets.map(({ title, data }) => (
          <details
            key={title}
            className="rounded-card border border-border bg-surface"
          >
            <summary className="cursor-pointer p-4 font-medium">
              {title}
            </summary>

            <pre className="overflow-x-auto border-t border-border p-4 text-xs leading-relaxed text-secondary">
              {JSON.stringify(data, null, 2)}
            </pre>
          </details>
        ))}
      </div>
    </div>
  );
}
