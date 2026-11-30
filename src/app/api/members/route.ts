import { NextRequest, NextResponse } from "next/server";
import { listMembers } from "@/lib/members";
import { RoleSchema } from "@/lib/schemas";

/**
 * GET /api/members?role=PM|BA|FE|BE
 * Returns the team metadata and list of members (optionally filtered by role).
 */
export async function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (!roleParam || roleParam === "All") {
    const dataset = listMembers();
    return NextResponse.json(dataset, { status: 200 });
  }

  const parsedRole = RoleSchema.safeParse(roleParam);
  if (!parsedRole.success) {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_ROLE",
          message: `Vai trò '${roleParam}' không hợp lệ. Chỉ hỗ trợ: PM, BA, FE, BE.`,
        },
      },
      { status: 400 },
    );
  }

  const dataset = listMembers(parsedRole.data);
  return NextResponse.json(dataset, { status: 200 });
}
