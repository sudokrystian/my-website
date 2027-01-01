import projects from "./projectData";
import { resources } from "../../i18n";

it("keeps a unique public ID and translation key for each project", () => {
  expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length);
  const keys = projects.map(({ key }) => key).sort();
  for (const locale of Object.values(resources)) {
    expect(Object.keys(locale.projects.items).sort()).toEqual(keys);
  }
});

it("provides Polish summaries and descriptions for every project", () => {
  projects.forEach(({ key }) => {
    const english = resources.en.projects.items[key];
    const polish = resources.pl.projects.items[key];
    expect(polish.summary).not.toBe(english.summary);
    expect(polish.description).not.toBe(english.description);
  });
});
