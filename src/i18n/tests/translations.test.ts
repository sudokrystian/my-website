import { createI18n, resources, type Language } from "../index";

function placeholders(text: string) {
  return [...text.matchAll(/{{-?\s*([^,}]+).*?}}/g)]
    .map((match) => match[1].trim())
    .sort();
}

// Compare logical keys while checking each locale's own cardinal plural forms.
function signatures(language: Language, messages: object) {
  const categories = new Intl.PluralRules(language).resolvedOptions()
    .pluralCategories;
  const result: Record<string, string[]> = {};
  function visit(group: object, prefix: string) {
    for (const [name, value] of Object.entries(group)) {
      const path = prefix + name;
      if (value && typeof value === "object") {
        visit(value, path + ".");
        continue;
      }
      expect(value, path).toBeTypeOf("string");
      expect(value.trim(), path).not.toBe("");
      const plural = name.match(/^(.+)_(one|two|few|many|other)$/);
      const key = plural ? prefix + plural[1] : path;
      if (plural) {
        expect(categories, path).toContain(plural[2]);
        for (const form of categories) {
          expect(group, path).toHaveProperty(plural[1] + "_" + form);
        }
      }
      const inputs = placeholders(value);
      if (result[key]) expect(inputs, path).toEqual(result[key]);
      result[key] = inputs;
    }
  }
  visit(messages, "");
  return result;
}

it("keeps English and Polish keys and interpolation variables in sync", () => {
  expect(signatures("pl", resources.pl)).toEqual(
    signatures("en", resources.en),
  );
});

it("requires the Polish few and many forms and allows reordered variables", () => {
  const english = {
    gates_one: "{{name}}: {{count}} gate",
    gates_other: "{{name}}: {{count}} gates",
  };
  const polish = {
    gates_one: "{{count}} bramka – {{name}}",
    gates_other: "{{count}} bramki – {{name}}",
  };
  expect(() => signatures("pl", polish)).toThrow();
  expect(
    signatures("pl", {
      ...polish,
      gates_few: "{{count}} bramki – {{name}}",
      gates_many: "{{count}} bramek – {{name}}",
    }),
  ).toEqual(signatures("en", english));
});

it("falls back to English when a Polish namespace is unavailable", () => {
  const i18n = createI18n("pl").cloneInstance({ forkResourceStore: true });
  i18n.removeResourceBundle("pl", "common");
  expect(i18n.t("gameError.title")).toBe(resources.en.common.gameError.title);
});
