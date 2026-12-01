import type { PublicBlogPost } from "@/lib/blog";
import type { IconName } from "@/components/ui/public-icon";

export interface BlogCategoryTheme {
  icon: IconName;
  ink: string;
  hoverText: string;
  cardBorderHover: string;
  activeTab: string;
  articleAccentBorder: string;
}

export function getBlogCategoryTheme(
  ecosystem: PublicBlogPost["ecosystem"],
  slug: string
): BlogCategoryTheme {
  const key = ecosystem ?? slug;
  if (key === "creative") {
    return {
      icon: "palette",
      ink: "text-[#4c630e]",
      hoverText: "group-hover:text-[#4c630e] hover:text-[#4c630e]",
      cardBorderHover: "hover:border-[#97b926]/50",
      activeTab: "bg-[#4c630e] text-white border-[#4c630e] shadow-sm",
      articleAccentBorder: "border-[#5d7712]",
    };
  }
  if (key === "business") {
    return {
      icon: "workflow",
      ink: "text-[#5540ba]",
      hoverText: "group-hover:text-[#5540ba] hover:text-[#5540ba]",
      cardBorderHover: "hover:border-[#6956dc]/50",
      activeTab: "bg-[#5540ba] text-white border-[#5540ba] shadow-sm",
      articleAccentBorder: "border-[#5540ba]",
    };
  }
  return {
    icon: "browser",
    ink: "text-[#9a3f00]",
    hoverText: "group-hover:text-[#9a3f00] hover:text-[#9a3f00]",
    cardBorderHover: "hover:border-[#ee961e]/50",
    activeTab: "bg-[#b84300] text-white border-[#b84300] shadow-sm",
    articleAccentBorder: "border-[#c25700]",
  };
}
