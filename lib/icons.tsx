import {
  BookOpen,
  Brain,
  Braces,
  ChartColumnBig,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Rocket,
  Sparkles
} from "lucide-react";
import type { ComponentProps } from "react";

interface CourseIconProps extends ComponentProps<typeof BookOpen> {
  name: string;
}

export function CourseIcon({ name, ...props }: CourseIconProps) {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  switch (normalized) {
    case "brain":
      return <Brain {...props} />;
    case "braces":
      return <Braces {...props} />;
    case "chart":
    case "chartcolumnbig":
      return <ChartColumnBig {...props} />;
    case "circuit":
    case "circuitboard":
      return <CircuitBoard {...props} />;
    case "code":
    case "code2":
      return <Code2 {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "database":
      return <Database {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "graduationcap":
      return <GraduationCap {...props} />;
    case "rocket":
      return <Rocket {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "book":
    case "bookopen":
    default:
      return <BookOpen {...props} />;
  }
}
