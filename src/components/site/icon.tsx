import {
  Settings2,
  Ruler,
  Flame,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Settings2,
  Ruler,
  Flame,
  Wrench,
};

export function CapabilityIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] ?? Settings2;
  return <Icon className={className} aria-hidden="true" />;
}
