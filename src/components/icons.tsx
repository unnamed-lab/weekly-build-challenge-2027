import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  BookOpenCheckIcon,
  Calendar01Icon,
  Cancel01Icon,
  ClipboardListIcon,
  Copy01Icon,
  Download01Icon,
  GitBranchIcon,
  Link01Icon,
  Menu01Icon,
  Moon02Icon,
  Presentation01Icon,
  RefreshIcon,
  Rocket01Icon,
  Search01Icon,
  SearchRemoveIcon,
  Share01Icon,
  ShieldAlertIcon,
  SmartPhone01Icon,
  Sun01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

/**
 * Site icon system: Hugeicons (stroke-rounded, free set) behind the same
 * component names the UI already uses. Brand marks (GitHub/X) live in
 * github-icon.tsx / x-icon.tsx — they are separate brand marks.
 */
interface IconProps {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

function createIcon(icon: IconSvgElement) {
  return function Icon({ className, ...rest }: IconProps) {
    return <HugeiconsIcon icon={icon} className={className} {...rest} />;
  };
}

export const Menu = createIcon(Menu01Icon);
export const X = createIcon(Cancel01Icon);
export const Moon = createIcon(Moon02Icon);
export const Sun = createIcon(Sun01Icon);
export const RotateCcw = createIcon(RefreshIcon);
export const Search = createIcon(Search01Icon);
export const SearchX = createIcon(SearchRemoveIcon);
export const Check = createIcon(Tick01Icon);
export const Copy = createIcon(Copy01Icon);
export const ArrowRight = createIcon(ArrowRight01Icon);
export const ArrowLeft = createIcon(ArrowLeft01Icon);
export const CalendarDays = createIcon(Calendar01Icon);
export const CalendarRange = createIcon(Calendar01Icon);
export const GitBranch = createIcon(GitBranchIcon);
export const Presentation = createIcon(Presentation01Icon);
export const Rocket = createIcon(Rocket01Icon);
export const Download = createIcon(Download01Icon);
export const Link2 = createIcon(Link01Icon);
export const MonitorSmartphone = createIcon(SmartPhone01Icon);
export const BookOpenCheck = createIcon(BookOpenCheckIcon);
export const ClipboardList = createIcon(ClipboardListIcon);
export const Share2 = createIcon(Share01Icon);
export const ShieldAlert = createIcon(ShieldAlertIcon);
export const TriangleAlert = createIcon(Alert02Icon);
