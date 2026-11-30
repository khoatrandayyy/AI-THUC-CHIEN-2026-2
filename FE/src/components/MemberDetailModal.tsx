"use client";

import { useEffect, useState } from "react";
import { Briefcase, FolderGit2, Github, Linkedin, Mail, X } from "lucide-react";
import {
  type Member,
  MemberDetailResponseSchema,
} from "@/lib/schemas";
import { MemberAvatar } from "./MemberAvatar";
import { RoleBadge } from "./RoleBadge";

type MemberDetailModalProps = {
  memberId: string | null;
  onClose: () => void;
};

export function MemberDetailModal({
  memberId,
  onClose,
}: MemberDetailModalProps) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!memberId) {
      setMember(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`/api/members/${encodeURIComponent(memberId)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Không thể tải hồ sơ thành viên (HTTP ${res.status}).`);
        }
        const raw: unknown = await res.json();
        const parsed = MemberDetailResponseSchema.parse(raw);
        setMember(parsed.member);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Đã xảy ra lỗi khi tải thông tin thành viên.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [memberId, reloadKey]);

  useEffect(() => {
    if (!memberId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [memberId, onClose]);

  if (!memberId) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Chi tiết thành viên"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hồ sơ"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        {loading ? (
          <div className="space-y-4 py-4" data-testid="detail-loading">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 animate-pulse rounded-2xl bg-slate-200" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
              </div>
            </div>
            <div className="h-16 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        ) : error ? (
          <div className="py-8 text-center" role="alert">
            <p className="text-sm font-medium text-rose-600">{error}</p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Thử lại
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
          </div>
        ) : member ? (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 pr-8 sm:flex-row sm:items-center">
              <MemberAvatar src={member.avatarUrl} alt={member.fullName} size="lg" />
              <div className="space-y-1.5">
                <RoleBadge role={member.role} showFullLabel />
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  {member.fullName}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {member.bio}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Briefcase className="h-4 w-4 text-indigo-600" />
                <span>Kinh nghiệm</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {member.experience}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">Kỹ năng chính</h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <FolderGit2 className="h-4 w-4 text-indigo-600" />
                <span>Dự án tiêu biểu</span>
              </div>
              <ul className="mt-2 space-y-2">
                {member.featuredProjects.map((project) => (
                  <li
                    key={project}
                    className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{project}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h4 className="text-sm font-semibold text-slate-900">Kênh liên hệ</h4>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${member.contactLinks.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                  <Mail className="h-4 w-4" />
                  <span>{member.contactLinks.email}</span>
                </a>
                {member.contactLinks.linkedin ? (
                  <a
                    href={member.contactLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <Linkedin className="h-4 w-4 text-sky-700" />
                    <span>LinkedIn</span>
                  </a>
                ) : null}
                {member.contactLinks.github ? (
                  <a
                    href={member.contactLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <Github className="h-4 w-4 text-slate-900" />
                    <span>GitHub</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
