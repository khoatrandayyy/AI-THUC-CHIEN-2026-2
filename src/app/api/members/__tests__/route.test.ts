import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as getMembers } from "../route";
import { GET as getMemberByIdRoute } from "../[id]/route";
import {
  ApiErrorResponseSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
} from "@/lib/schemas";

describe("GET /api/members", () => {
  it("returns 200 and all 4 members when no role query is provided", async () => {
    const req = new NextRequest("http://localhost:3000/api/members");
    const res = await getMembers(req);
    expect(res.status).toBe(200);

    const body = MembersListResponseSchema.parse(await res.json());
    expect(body.members).toHaveLength(4);
  });

  it("returns 200 and only FE members when ?role=FE is provided", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=FE");
    const res = await getMembers(req);
    expect(res.status).toBe(200);

    const body = MembersListResponseSchema.parse(await res.json());
    expect(body.members).toHaveLength(1);
    expect(body.members[0]?.role).toBe("FE");
  });

  it("returns 400 when an invalid role query is provided", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=CEO");
    const res = await getMembers(req);
    expect(res.status).toBe(400);

    const body = ApiErrorResponseSchema.parse(await res.json());
    expect(body.error.code).toBe("INVALID_ROLE");
  });
});

describe("GET /api/members/[id]", () => {
  it("returns 200 and member detail for existing id", async () => {
    const req = new NextRequest("http://localhost:3000/api/members/be-01");
    const res = await getMemberByIdRoute(req, {
      params: Promise.resolve({ id: "be-01" }),
    });
    expect(res.status).toBe(200);

    const body = MemberDetailResponseSchema.parse(await res.json());
    expect(body.member.id).toBe("be-01");
    expect(body.member.role).toBe("BE");
  });

  it("returns 404 with standard error payload for unknown id", async () => {
    const req = new NextRequest("http://localhost:3000/api/members/unknown-99");
    const res = await getMemberByIdRoute(req, {
      params: Promise.resolve({ id: "unknown-99" }),
    });
    expect(res.status).toBe(404);

    const body = ApiErrorResponseSchema.parse(await res.json());
    expect(body.error.code).toBe("MEMBER_NOT_FOUND");
  });
});
