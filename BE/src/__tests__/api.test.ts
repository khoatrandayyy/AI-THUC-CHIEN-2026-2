import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { ApiErrorResponseSchema, TeamDatasetSchema, MemberSchema } from "../schemas.js";

let baseUrl = "";
let server: ReturnType<ReturnType<typeof createApp>["listen"]>;

beforeAll(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address() as AddressInfo;
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe("BE REST API Contract", () => {
  it("GET /health returns 200 ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("GET /api/team returns team overview and role summary", async () => {
    const res = await fetch(`${baseUrl}/api/team`);
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      team: { name: string };
      totalMembers: number;
      roles: string[];
    };
    expect(body.team.name).toBe("Core Product & Engineering Team");
    expect(body.totalMembers).toBe(4);
    expect(body.roles).toEqual(["PM", "BA", "FE", "BE"]);
  });

  it("GET /api/members returns all 4 members", async () => {
    const res = await fetch(`${baseUrl}/api/members`);
    expect(res.status).toBe(200);
    const body = TeamDatasetSchema.parse(await res.json());
    expect(body.members).toHaveLength(4);
  });

  it("GET /api/members?role=FE returns only FE member", async () => {
    const res = await fetch(`${baseUrl}/api/members?role=FE`);
    expect(res.status).toBe(200);
    const body = TeamDatasetSchema.parse(await res.json());
    expect(body.members).toHaveLength(1);
    expect(body.members[0]?.role).toBe("FE");
  });

  it("GET /api/members?role=INVALID returns 400", async () => {
    const res = await fetch(`${baseUrl}/api/members?role=CEO`);
    expect(res.status).toBe(400);
    const body = ApiErrorResponseSchema.parse(await res.json());
    expect(body.error.code).toBe("INVALID_ROLE");
  });

  it("GET /api/members/be-01 returns 200 and member detail", async () => {
    const res = await fetch(`${baseUrl}/api/members/be-01`);
    expect(res.status).toBe(200);
    const raw = (await res.json()) as { member: unknown };
    const member = MemberSchema.parse(raw.member);
    expect(member.id).toBe("be-01");
  });

  it("GET /api/members/unknown returns 404", async () => {
    const res = await fetch(`${baseUrl}/api/members/unknown`);
    expect(res.status).toBe(404);
    const body = ApiErrorResponseSchema.parse(await res.json());
    expect(body.error.code).toBe("MEMBER_NOT_FOUND");
  });
});
