import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { cicdStages, ecosystemScenarios, technologyCategories, technologyInventory, requiredTechnologyIds, validateTechnologyRegistry } from "../lib/technology-ecosystem.ts";

test("registry accounts for the complete published technology inventory", () => {
  const result = validateTechnologyRegistry();
  assert.deepEqual(result.duplicateIds, []);
  assert.deepEqual(result.missingRequired, []);
  assert.deepEqual(result.missingLogo, []);
  assert.deepEqual(result.invalidScenarioReferences, []);
  assert.equal(technologyInventory.length, 52);
  for (const technology of technologyInventory) {
    assert.ok(technology.id.length > 0);
    assert.ok(technology.name.length > 0);
    assert.ok(technology.description.length > 0);
    assert.ok(technology.role.length > 0);
    assert.ok(technology.source.length > 0);
    assert.ok(technologyCategories.includes(technology.category));
    if (technology.logo) assert.ok(existsSync(resolve(process.cwd(), "public", technology.logo.replace(/^\//, ""))), `${technology.id} logo must exist at ${technology.logo}`);
  }
});

test("the nine required core technologies have authentic local marks and remain publishable", () => {
  for (const id of requiredTechnologyIds) {
    const technology = technologyInventory.find((item) => item.id === id);
    assert.ok(technology, `${id} must exist`);
    assert.ok(technology?.logo, `${id} must have a logo`);
    assert.ok(technology?.name, `${id} must have a visible display name`);
  }
});

test("all seven illustrative architecture scenarios reference known technologies", () => {
  assert.deepEqual(ecosystemScenarios.map(({ id }) => id), ["fullstack", "modern-cloud", "cloud", "cicd", "ai", "enterprise", "mobile"]);
  assert.equal(new Set(ecosystemScenarios.map(({ id }) => id)).size, ecosystemScenarios.length);
  for (const scenario of ecosystemScenarios) {
    assert.ok(scenario.stages.length > 0);
    for (const id of [...scenario.stages.flatMap((stage) => stage.technologies), ...(scenario.support ?? [])]) {
      assert.ok(technologyInventory.some((technology) => technology.id === id), `${scenario.id} references unknown technology ${id}`);
    }
  }
});

test("the CI/CD flow names the six requested stages and links configured technologies", () => {
  assert.deepEqual(cicdStages.map(({ label }) => label), ["COMMIT", "VALIDATE", "TEST", "BUILD", "DEPLOY", "MONITOR"]);
  for (const stage of cicdStages) for (const id of stage.technologies) assert.ok(technologyInventory.some((technology) => technology.id === id));
});

test("The Nova Approach exact brand copy and five disciplines are configured", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(resolve(process.cwd(), "app/(public)/components/NovaApproach.tsx"), "utf8");
  for (const phrase of ["THE NOVA APPROACH", "We listen first.", "We engineer with purpose.", "We connect technology.", "Technology is not one-size-fits-all. From software architecture and cloud infrastructure to intelligent automation and continuous delivery, we bring the right technologies together around your business.", ...["Architecture", "Engineering", "Integration", "DevOps", "Automation"]]) assert.ok(source.includes(phrase), `Missing required copy: ${phrase}`);
});
