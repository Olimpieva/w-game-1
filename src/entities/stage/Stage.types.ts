import type { rewardStages, stages } from "./Stage.config";

export type Stage = (typeof stages)[number];
export type RewardStage = (typeof rewardStages)[number];
export type Reward = RewardStage["reward"];
export type Checkpoint = "start" | Reward | "wedding";
