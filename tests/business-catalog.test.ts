import { describe, expect, it } from "vitest";
import { cases, skills } from "../src/lib/business/catalog";
import { GET } from "../src/app/api/v1/business/route";

describe("business research catalog", () => {
  it("uses unique IDs and never claims verified sales for E0", () => {
    expect(cases).toHaveLength(30);
    expect(new Set(cases.map(c=>c.id)).size).toBe(cases.length);
    expect(cases.every(c=>c.evidenceLevel==="E0"&&c.orders===null&&c.revenue===null)).toBe(true);
    expect(skills).toHaveLength(3);
  });
  it("paginates and filters the catalog", async () => {
    const response=GET(new Request("https://example.test/api/v1/business?category=image&limit=2"));
    const result=await response.json();
    expect(result.cases).toHaveLength(2);
    expect(result.cases.every((c:{category:string})=>c.category==="image")).toBe(true);
  });
  it("returns 404 for an unknown id", () => {
    expect(GET(new Request("https://example.test/api/v1/business?id=unknown")).status).toBe(404);
  });
});
