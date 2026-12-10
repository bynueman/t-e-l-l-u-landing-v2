import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { ArrowsInSimpleIcon } from "@phosphor-icons/react/dist/ssr/ArrowsInSimple";
import { ArrowsOutSimpleIcon } from "@phosphor-icons/react/dist/ssr/ArrowsOutSimple";
import { BrowserIcon } from "@phosphor-icons/react/dist/ssr/Browser";
import { CalculatorIcon } from "@phosphor-icons/react/dist/ssr/Calculator";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { ChatTextIcon } from "@phosphor-icons/react/dist/ssr/ChatText";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { CopyIcon } from "@phosphor-icons/react/dist/ssr/Copy";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { DatabaseIcon } from "@phosphor-icons/react/dist/ssr/Database";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { KeyReturnIcon } from "@phosphor-icons/react/dist/ssr/KeyReturn";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PenNibIcon } from "@phosphor-icons/react/dist/ssr/PenNib";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { ShoppingCartIcon } from "@phosphor-icons/react/dist/ssr/ShoppingCart";
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/ssr/TreeStructure";
import { WrenchIcon } from "@phosphor-icons/react/dist/ssr/Wrench";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

const artwork = {
  app: SquaresFourIcon,
  "arrow-down": ArrowDownIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-up-right": ArrowUpRightIcon,
  browser: BrowserIcon,
  calculator: CalculatorIcon,
  check: CheckIcon,
  "chevron-down": CaretDownIcon,
  "chevron-right": CaretRightIcon,
  clipboard: ClipboardTextIcon,
  code: CodeIcon,
  copy: CopyIcon,
  "credit-card": CreditCardIcon,
  database: DatabaseIcon,
  enter: KeyReturnIcon,
  external: ArrowUpRightIcon,
  globe: GlobeIcon,
  layers: StackIcon,
  lock: LockSimpleIcon,
  mail: EnvelopeSimpleIcon,
  "map-pin": MapPinIcon,
  maximize: ArrowsOutSimpleIcon,
  minimize: ArrowsInSimpleIcon,
  menu: ListIcon,
  message: ChatTextIcon,
  palette: PenNibIcon,
  plus: PlusIcon,
  refresh: ArrowsClockwiseIcon,
  reset: ArrowCounterClockwiseIcon,
  search: MagnifyingGlassIcon,
  share: ShareNetworkIcon,
  shield: ShieldCheckIcon,
  sparkles: SparkleIcon,
  cart: ShoppingCartIcon,
  workflow: TreeStructureIcon,
  wrench: WrenchIcon,
  x: XIcon,
} as const;

export type IconName = keyof typeof artwork;
export type IconTone = "technology" | "creative" | "business" | "neutral";

export const ecosystemIcons = {
  technology: "browser",
  creative: "palette",
  business: "workflow",
} as const satisfies Record<Exclude<IconTone, "neutral">, IconName>;

export function Icon({
  name,
  className = "",
  size = 20,
  weight = "regular",
}: {
  name: IconName;
  className?: string;
  size?: number;
  weight?: "regular" | "duotone";
}) {
  const Glyph = artwork[name];
  return (
    <Glyph
      className={`icon ${className}`}
      aria-hidden="true"
      focusable="false"
      size={size}
      weight={weight}
    />
  );
}

export function IconBadge({ name, tone = "neutral" }: { name: IconName; tone?: IconTone }) {
  return (
    <span aria-hidden="true" className={`icon-badge icon-tone-${tone}`}>
      <Icon name={name} size={18} />
    </span>
  );
}

export function DropdownIcon({ open }: { open: boolean }) {
  return (
    <Icon
      name="chevron-down"
      size={18}
      className={`motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`}
    />
  );
}
