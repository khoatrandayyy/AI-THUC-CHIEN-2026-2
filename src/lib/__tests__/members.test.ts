import { describe, expect, it } from "vitest";
import { getMemberById, getTeamDataset, listMembers } from "../members";
import { ROLES } from "../schemas";

describe("Team Members Domain (FR-05)", () => {
  it("loads valid seed data with all 4 core roles (PM, BA, FE, BE)", () => {
    const dataset = getTeamDataset();
    expect(dataset.team.name).toBe("Core Product & Engineering Team");
    expect(dataset.members).toHaveLength(4);

    const roles = dataset.members.map((m) => m.role);
    for (const expectedRole of ROLES) {
      expect(roles).toContain(expectedRole);
    }
  });

  it.each(ROLES)("filters members accurately by role %s", (role) => {
    const result = listMembers(role);
    expect(result.members.length).toBeGreaterThanOrEqual(1);
    for (const member of result.members) {
      expect(member.role).toBe(role);
      expect(member.contactLinks.email).toBe("tranledangkhoa75@gmail.com");
    }
  });

  it("returns member details when id exists and null when missing", () => {
    const pm = getMemberById("pm-01");
    expect(pm).not.toBeNull();
    expect(pm?.role).toBe("PM");
    expect(pm?.featuredProjects.length).toBeGreaterThan(0);

    const missing = getMemberById("non-existent-id");
    expect(missing).toBeNull();
  });
});
