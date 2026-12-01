import Image from "next/image";

type SocialGlyphName = "instagram-white" | "whatsapp-white" | "whatsapp-black";

export function SocialGlyph({ name }: { name: SocialGlyphName }) {
  return (
    <Image
      src={`/brand/social/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={22}
      height={22}
      className="shrink-0"
      unoptimized
    />
  );
}
