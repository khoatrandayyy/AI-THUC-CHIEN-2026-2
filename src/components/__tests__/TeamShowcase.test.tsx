import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamShowcase } from "../TeamShowcase";
import type { Member, TeamInfo } from "@/lib/schemas";

const MOCK_TEAM: TeamInfo = {
  name: "Core Product & Engineering Team",
  slogan: "Build fast, ship clean, solve real user problems.",
  description: "Đội ngũ 4 thành viên chuyên trách PM, BA, FE, BE.",
};

const MOCK_MEMBERS: Member[] = [
  {
    id: "pm-01",
    fullName: "Nguyễn Minh Anh",
    role: "PM",
    avatarUrl: "https://example.com/pm.png",
    bio: "Product Manager điều phối lộ trình.",
    skills: ["Product Strategy", "Agile/Scrum"],
    experience: "4+ năm quản lý sản phẩm.",
    featuredProjects: ["Website giới thiệu Team MVP"],
    contactLinks: {
      email: "tranledangkhoa75@gmail.com",
      linkedin: "https://linkedin.com/in/pm-team-member",
      github: "https://github.com/khoatrandayyy",
    },
  },
  {
    id: "ba-01",
    fullName: "Trần Thảo Vy",
    role: "BA",
    avatarUrl: "https://example.com/ba.png",
    bio: "Business Analyst chuẩn hóa SRS.",
    skills: ["SRS/PRD", "User Stories"],
    experience: "3+ năm phân tích nghiệp vụ.",
    featuredProjects: ["Chuẩn hóa SRS Team Website"],
    contactLinks: {
      email: "tranledangkhoa75@gmail.com",
    },
  },
  {
    id: "fe-01",
    fullName: "Lê Hoàng Nam",
    role: "FE",
    avatarUrl: "https://example.com/fe.png",
    bio: "Frontend Developer React/Next.js.",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    experience: "3+ năm xây dựng SPA/SSR.",
    featuredProjects: ["Team Showcase UI"],
    contactLinks: {
      email: "tranledangkhoa75@gmail.com",
    },
  },
  {
    id: "be-01",
    fullName: "Phạm Quốc Bảo",
    role: "BE",
    avatarUrl: "https://example.com/be.png",
    bio: "Backend Developer REST API.",
    skills: ["Node.js", "TypeScript"],
    experience: "4+ năm phát triển API.",
    featuredProjects: ["Team Members REST API"],
    contactLinks: {
      email: "tranledangkhoa75@gmail.com",
    },
  },
];

function createFetchMock() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url === "/api/members") {
      return new Response(
        JSON.stringify({ team: MOCK_TEAM, members: MOCK_MEMBERS }),
        { status: 200 },
      );
    }
    if (url.startsWith("/api/members?role=")) {
      const role = url.split("role=")[1];
      const filtered = MOCK_MEMBERS.filter((m) => m.role === role);
      return new Response(
        JSON.stringify({ team: MOCK_TEAM, members: filtered }),
        { status: 200 },
      );
    }
    if (url.startsWith("/api/members/")) {
      const id = url.split("/api/members/")[1];
      const found = MOCK_MEMBERS.find((m) => m.id === id);
      if (!found) {
        return new Response(
          JSON.stringify({ error: { code: "MEMBER_NOT_FOUND", message: "Not found" } }),
          { status: 404 },
        );
      }
      return new Response(JSON.stringify({ member: found }), { status: 200 });
    }
    return new Response("Not Found", { status: 404 });
  });
}

describe("TeamShowcase UI (FR-01, FR-02, FR-03, FR-04, FR-06, NFR-01)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders Hero/About with CTA and loads all 4 role cards from API", async () => {
    vi.stubGlobal("fetch", createFetchMock());
    render(<TeamShowcase />);

    expect(screen.getByRole("link", { name: /Khám phá đội ngũ/i })).toHaveAttribute(
      "href",
      "#team-members",
    );

    expect(await screen.findByText("Nguyễn Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Thảo Vy")).toBeInTheDocument();
    expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
    expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
  });

  it("filters members by role when clicking Role Filter buttons (FR-04)", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", createFetchMock());
    render(<TeamShowcase />);

    await screen.findByText("Nguyễn Minh Anh");

    const feButton = screen.getByRole("button", { name: "FE" });
    await user.click(feButton);

    await waitFor(() => {
      expect(feButton).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
      expect(screen.queryByText("Nguyễn Minh Anh")).not.toBeInTheDocument();
    });
  });

  it("opens Member Detail Modal with experience, projects, and contact links (FR-03)", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", createFetchMock());
    render(<TeamShowcase />);

    await screen.findByText("Nguyễn Minh Anh");

    const detailButtons = screen.getAllByRole("button", { name: "Xem chi tiết" });
    await user.click(detailButtons[0]!);

    const dialog = await screen.findByRole("dialog", { name: "Chi tiết thành viên" });
    expect(dialog).toBeInTheDocument();
    expect(await screen.findByText("4+ năm quản lý sản phẩm.")).toBeInTheDocument();
    expect(screen.getByText("Website giới thiệu Team MVP")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /tranledangkhoa75@gmail\.com/i }).length,
    ).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole("button", { name: "Đóng hồ sơ" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows error alert and recovers when clicking Retry (FR-06)", async () => {
    const user = userEvent.setup();
    let shouldFail = true;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        if (shouldFail) {
          return new Response("Server Error", { status: 500 });
        }
        return new Response(
          JSON.stringify({ team: MOCK_TEAM, members: MOCK_MEMBERS }),
          { status: 200 },
        );
      }),
    );

    render(<TeamShowcase />);

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    shouldFail = false;

    await user.click(screen.getByRole("button", { name: "Thử lại" }));
    expect(await screen.findByText("Nguyễn Minh Anh")).toBeInTheDocument();
  });

  it("falls back to initials badge when avatar image fails to load (NFR-01)", async () => {
    vi.stubGlobal("fetch", createFetchMock());
    render(<TeamShowcase />);

    const img = await screen.findByAltText("Nguyễn Minh Anh");
    fireEvent.error(img);

    expect(screen.getByRole("img", { name: "Nguyễn Minh Anh" })).toHaveTextContent(
      "NA",
    );
  });
});
