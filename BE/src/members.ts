import fs from "node:fs";
import path from "node:path";
import {
  type Member,
  type Role,
  type TeamDataset,
  TeamDatasetSchema,
} from "./schemas.js";

function resolveSeedDataPath(): string {
  if (process.env.SEED_DATA_PATH) {
    return process.env.SEED_DATA_PATH;
  }
  const fromModule = path.resolve(
    import.meta.dirname,
    "../../docs/product/team-seed-data.json",
  );
  if (fs.existsSync(fromModule)) {
    return fromModule;
  }
  return path.resolve(process.cwd(), "docs/product/team-seed-data.json");
}

let cachedDataset: TeamDataset | null = null;

/**
 * Loads and validates the canonical team dataset from docs/product/team-seed-data.json.
 */
export function getTeamDataset(): TeamDataset {
  if (cachedDataset) {
    return cachedDataset;
  }

  const raw = fs.readFileSync(resolveSeedDataPath(), "utf-8");
  const parsedJson: unknown = JSON.parse(raw);
  cachedDataset = TeamDatasetSchema.parse(parsedJson);
  return cachedDataset;
}

/**
 * Returns team overview and members optionally filtered by role.
 */
export function listMembers(role?: Role): TeamDataset {
  const dataset = getTeamDataset();
  if (!role) {
    return dataset;
  }

  return {
    team: dataset.team,
    members: dataset.members.filter((member) => member.role === role),
  };
}

/**
 * Finds a single member by id, returning null if not found.
 */
export function getMemberById(id: string): Member | null {
  const dataset = getTeamDataset();
  return dataset.members.find((member) => member.id === id) ?? null;
}
