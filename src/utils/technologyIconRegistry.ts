import type { ElementType } from "react";
import { FaWindows } from "react-icons/fa";

import {
  SiUnity,
  SiCplusplus,
  SiC,
  SiFirebase,
  SiSocketdotio,
  SiGit,
  SiAndroid,
  SiApple,
  SiGoogle,
  SiFacebook,
  SiGoogleadmob,
} from "react-icons/si";

import {
  Activity,
  Bluetooth,
  Boxes,
  Brain,
  Bug,
  CalendarDays,
  ChartNoAxesColumn,
  Code,
  Download,
  Gamepad2,
  Gauge,
  LayoutGrid,
  Monitor,
  Network,
  Shield,
  ShoppingCart,
  TestTube,
  Wrench,
} from "lucide-react";

interface TechnologyIconDefinition {
  icon: ElementType;
  color: string;
}

const technologyIconRegistry: Readonly<
  Record<string, TechnologyIconDefinition>
> = {
  unity: { icon: SiUnity, color: "#FAFAFA" },
  csharp: { icon: Code, color: "#C084FC" },
  cpp: { icon: SiCplusplus, color: "#60A5FA" },
  c: { icon: SiC, color: "#93C5FD" },

  firebase: { icon: SiFirebase, color: "#FFCA28" },
  socketio: { icon: SiSocketdotio, color: "#FAFAFA" },

  git: { icon: SiGit, color: "#F97316" },
  visualstudio: { icon: Monitor, color: "#A78BFA" },

  android: { icon: SiAndroid, color: "#3DDC84" },
  apple: { icon: SiApple, color: "#FAFAFA" },
  windows: { icon: FaWindows, color: "#0078D4" },
  google: { icon: SiGoogle, color: "#60A5FA" },
  facebook: { icon: SiFacebook, color: "#60A5FA" },

  admob: { icon: SiGoogleadmob, color: "#FBBF24" },

  gamepad: { icon: Gamepad2, color: "#A5B4FC" },
  boxes: { icon: Boxes, color: "#A5B4FC" },
  network: { icon: Network, color: "#60A5FA" },
  calendar: { icon: CalendarDays, color: "#A5B4FC" },
  layout: { icon: LayoutGrid, color: "#A5B4FC" },

  bluetooth: { icon: Bluetooth, color: "#60A5FA" },
  download: { icon: Download, color: "#A5B4FC" },

  analytics: { icon: ChartNoAxesColumn, color: "#34D399" },
  "shopping-cart": { icon: ShoppingCart, color: "#FBBF24" },

  gauge: { icon: Gauge, color: "#34D399" },
  activity: { icon: Activity, color: "#34D399" },
  "test-tube": { icon: TestTube, color: "#A5B4FC" },
  shield: { icon: Shield, color: "#60A5FA" },
  bug: { icon: Bug, color: "#FB923C" },
  code: { icon: Code, color: "#A5B4FC" },

  brain: { icon: Brain, color: "#C084FC" },
  wrench: { icon: Wrench, color: "#A1A1AA" },
};

export function getTechnologyIcon(
  key?: string,
): TechnologyIconDefinition | undefined {
  if (!key || !Object.hasOwn(technologyIconRegistry, key)) {
    return undefined;
  }

  return technologyIconRegistry[key];
}
