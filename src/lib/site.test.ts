import { describe, expect, it } from "vitest";

import { site, upcomingTools } from "./site";

describe("site config", () => {
  it("lists the four planned tools", () => {
    expect(upcomingTools).toHaveLength(4);
  });

  it("gives every tool a name and a description", () => {
    for (const tool of upcomingTools) {
      expect(tool.name.trim()).not.toBe("");
      expect(tool.description.trim()).not.toBe("");
    }
  });

  it("uses unique tool names", () => {
    const names = upcomingTools.map((tool) => tool.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("links to the public GitHub repository over HTTPS", () => {
    expect(site.githubUrl).toMatch(/^https:\/\/github\.com\/[\w-]+\/netlab$/);
  });
});
