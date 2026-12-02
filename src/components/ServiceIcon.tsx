import { Cloud, Code2, Smartphone } from "lucide-react";
import type { ComponentType } from "react";

const ICONS: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  code: Code2,
  cloud: Cloud,
  mobile: Smartphone,
};

export default function ServiceIcon({
  name,
  size = 26,
}: {
  name: string;
  size?: number;
}) {
  const Icon = ICONS[name] ?? Code2;
  return <Icon size={size} strokeWidth={1.8} />;
}
