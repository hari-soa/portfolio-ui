import { Code2, Cpu, Database, Layers, Wrench } from "lucide-react";

export const DEFAULT_CATEGORY_ICON = "code";

export const CATEGORY_ICONS = {
  code: Code2,
  cpu: Cpu,
  database: Database,
  wrench: Wrench,
  layers: Layers,
};

export const CATEGORY_ICON_NAMES = Object.keys(CATEGORY_ICONS);

export const getCategoryIcon = (iconName) =>
  CATEGORY_ICONS[iconName] || CATEGORY_ICONS[DEFAULT_CATEGORY_ICON];
