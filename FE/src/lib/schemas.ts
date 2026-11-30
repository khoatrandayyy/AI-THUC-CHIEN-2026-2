import { z } from "zod";

export const ROLES = ["PM", "BA", "FE", "BE"] as const;

export const RoleSchema = z.enum(ROLES);
export type Role = z.infer<typeof RoleSchema>;

export const FilterRoleSchema = z.enum(["All", ...ROLES]);
export type FilterRole = z.infer<typeof FilterRoleSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  role: RoleSchema,
  avatarUrl: z.string().url(),
  bio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.string().min(1),
  featuredProjects: z.array(z.string().min(1)).min(1),
  contactLinks: ContactLinksSchema,
});
export type Member = z.infer<typeof MemberSchema>;

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
});
export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const TeamDatasetSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema).min(1),
});
export type TeamDataset = z.infer<typeof TeamDatasetSchema>;

export const MembersListResponseSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema),
});
export type MembersListResponse = z.infer<typeof MembersListResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

export const ApiErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
  }),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;
