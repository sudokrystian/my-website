import {
  educationData,
  experienceDetails,
  experienceSummaries,
} from "./experienceData";
import { polishExperience } from "./experienceData.pl";
import projects from "./projectData";
import { polishProjects } from "./projectData.pl";

it("provides Polish copy for every project without changing its links or order", () => {
  expect(polishProjects.map(({ id }) => id)).toEqual(
    projects.map(({ id }) => id),
  );
  projects.forEach((project, index) => {
    const translated = polishProjects[index];
    expect(translated.projectUrl).toBe(project.projectUrl);
    expect(translated.summary).not.toBe(project.summary);
    expect(translated.projectDescription).not.toBe(project.projectDescription);
  });
});

it("covers every company and school in the Polish timeline and About page", () => {
  experienceDetails.forEach((job, index) => {
    const translated = polishExperience.experienceDetails[index];
    expect(translated.id).toBe(job.id);
    expect(translated.sections).toHaveLength(job.sections.length);
    expect(translated.sections).not.toEqual(job.sections);
  });
  experienceSummaries.forEach((entry, index) => {
    expect(polishExperience.experienceSummaries[index].groups).not.toEqual(
      entry.groups,
    );
  });
  educationData.forEach((entry, index) => {
    expect(polishExperience.educationData[index].bullets).not.toEqual(
      entry.bullets,
    );
  });
});
