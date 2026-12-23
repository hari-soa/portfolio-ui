import { ALL_PROJECTS_FILTER, PROJECT_STATUS_LABELS } from "./labels";

export const PROJECT_FILTERS = [
  ALL_PROJECTS_FILTER,
  "COMPLETED",
  "IN_PROGRESS",
  "UPCOMING",
];

export const getFilterLabel = (filter) =>
  filter === ALL_PROJECTS_FILTER ? "All" : PROJECT_STATUS_LABELS[filter];

export const STATUS_BADGE_CLASSES = {
  COMPLETED: "bg-completedBg text-completedText",
  IN_PROGRESS: "bg-progressBg text-progressText",
  UPCOMING: "bg-upcomingBg text-upcomingText",
};
