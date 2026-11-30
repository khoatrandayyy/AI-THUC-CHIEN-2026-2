import cors from "cors";
import express, { type Request, type Response } from "express";
import { getMemberById, getTeamDataset, listMembers } from "./members.js";
import { ROLES, RoleSchema } from "./schemas.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/api/team", (_req: Request, res: Response) => {
    const dataset = getTeamDataset();
    res.status(200).json({
      team: dataset.team,
      totalMembers: dataset.members.length,
      roles: ROLES,
    });
  });

  app.get("/api/members", (req: Request, res: Response) => {
    const rawRole = req.query.role;
    const roleParam = typeof rawRole === "string" ? rawRole : undefined;

    if (!roleParam || roleParam === "All") {
      res.status(200).json(listMembers());
      return;
    }

    const parsedRole = RoleSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      res.status(400).json({
        error: {
          code: "INVALID_ROLE",
          message: `Vai trò '${roleParam}' không hợp lệ. Chỉ hỗ trợ: PM, BA, FE, BE.`,
        },
      });
      return;
    }

    res.status(200).json(listMembers(parsedRole.data));
  });

  app.get("/api/members/:id", (req: Request, res: Response) => {
    const id = String(req.params.id ?? "");
    const member = getMemberById(id);

    if (!member) {
      res.status(404).json({
        error: {
          code: "MEMBER_NOT_FOUND",
          message: `Không tìm thấy thành viên với mã '${id}'.`,
        },
      });
      return;
    }

    res.status(200).json({ member });
  });

  return app;
}
