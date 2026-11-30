import { describe, expect, it } from "vitest";
import { getMemberById, getTeamDataset, listMembers } from "../members.js";
import { ROLES } from "../schemas.js";

describe("BE Team Members Domain (FR-05)", () => {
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
      expect(member.featuredProjects).toContain(
        "Profile website giới thiệu Team",
      );
    }
  });

  it("returns member details when id exists and null when missing", () => {
    const pm = getMemberById("pm-01");
    expect(pm).not.toBeNull();
    expect(pm?.role).toBe("PM");

    expect(getMemberById("non-existent-id")).toBeNull();
  });
});
