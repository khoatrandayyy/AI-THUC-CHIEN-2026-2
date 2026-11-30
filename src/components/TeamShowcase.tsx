"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDownRight,
  Mail,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import {
  type FilterRole,
  type Member,
  MembersListResponseSchema,
  ROLES,
  type TeamInfo,
} from "@/lib/schemas";
import { MemberAvatar } from "./MemberAvatar";
import { MemberDetailModal } from "./MemberDetailModal";
import { RoleBadge } from "./RoleBadge";

const FILTER_OPTIONS: readonly FilterRole[] = ["All", ...ROLES];

const DEFAULT_TEAM_INFO: TeamInfo = {
  name: "Core Product & Engineering Team",
  slogan: "Build fast, ship clean, solve real user problems.",
  description:
    "Đội ngũ 4 thành viên chuyên trách từ định hình sản phẩm, phân tích nghiệp vụ đến phát triển giao diện và hệ thống backend.",
};

export function TeamShowcase() {
  const [team, setTeam] = useState<TeamInfo>(DEFAULT_TEAM_INFO);
  const [members, setMembers] = useState<Member[]>([]);
  const [activeRole, setActiveRole] = useState<FilterRole>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const fetchMembers = useCallback(
    async (role: FilterRole, signal?: AbortSignal) => {
      setLoading(true);
      setError(null);

      const endpoint =
        role === "All"
          ? "/api/members"
          : `/api/members?role=${encodeURIComponent(role)}`;

      try {
        const res = await fetch(endpoint, { signal });
        if (!res.ok) {
          throw new Error(`Không thể tải danh sách thành viên (HTTP ${res.status}).`);
        }
        const raw: unknown = await res.json();
        const parsed = MembersListResponseSchema.parse(raw);

        setTeam(parsed.team);
        setMembers(parsed.members);

        if (parsed.members.length === 0) {
          setError("Chưa có thành viên nào phù hợp với bộ lọc hiện tại.");
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setMembers([]);
        setError(
          err instanceof Error
            ? err.message
            : "Đã xảy ra lỗi kết nối khi tải dữ liệu đội ngũ.",
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchMembers(activeRole, controller.signal);
    return () => controller.abort();
  }, [activeRole, fetchMembers]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* FR-01: Hero / About Section & CTA */}
      <header className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span>PM · BA · FE · BE</span>
          </div>

          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            {team.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-indigo-200 sm:text-xl">
            {team.slogan}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {team.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#team-members"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              <Users className="h-4 w-4" />
              <span>Khám phá đội ngũ</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:tranledangkhoa75@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="team-members" className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Đội ngũ nòng cốt
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Chọn vai trò để lọc nhanh hoặc nhấn vào từng thành viên để xem hồ sơ chi tiết.
            </p>
          </div>

          {/* FR-04: Role Filter (All, PM, BA, FE, BE) */}
          <div
            role="group"
            aria-label="Lọc thành viên theo vai trò"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((roleOption) => {
              const isSelected = activeRole === roleOption;
              return (
                <button
                  key={roleOption}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveRole(roleOption)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                  }`}
                >
                  {roleOption}
                </button>
              );
            })}
          </div>
        </div>

        {/* FR-06: Loading Skeleton */}
        {loading ? (
          <div
            data-testid="members-loading"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex h-72 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-200" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-14 animate-pulse rounded-full bg-slate-200" />
                      <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
                    <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
                <div className="h-10 w-full animate-pulse rounded-xl bg-slate-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          /* FR-06: Friendly Error / Empty State with Retry */
          <div
            role="alert"
            className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-rose-200 bg-rose-50/70 px-6 py-12 text-center"
          >
            <AlertCircle className="h-10 w-10 text-rose-500" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              Không thể hiển thị danh sách thành viên
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-600">{error}</p>
            <button
              type="button"
              onClick={() => void fetchMembers(activeRole)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Thử lại</span>
            </button>
          </div>
        ) : (
          /* FR-02 & NFR-01: Responsive Team Members Grid */
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <article
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <MemberAvatar src={member.avatarUrl} alt={member.fullName} />
                    <div className="min-w-0 flex-1">
                      <RoleBadge role={member.role} />
                      <h3 className="mt-1.5 truncate text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                        {member.fullName}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedMemberId(member.id);
                  }}
                  className="mt-6 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                >
                  Xem chi tiết
                </button>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {team.name}. Built with Next.js & TypeScript.</p>
          <a
            href="mailto:tranledangkhoa75@gmail.com"
            className="inline-flex items-center gap-1.5 font-medium text-indigo-600 hover:text-indigo-700"
          >
            <Mail className="h-4 w-4" />
            <span>tranledangkhoa75@gmail.com</span>
          </a>
        </div>
      </footer>

      {/* FR-03: Member Detail View */}
      <MemberDetailModal
        memberId={selectedMemberId}
        onClose={() => setSelectedMemberId(null)}
      />
    </div>
  );
}
