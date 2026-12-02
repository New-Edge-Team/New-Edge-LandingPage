import { ButtonLink } from "@/shared/components/ButtonLink";
import { siteConfig } from "@/shared/config/site";

type CtaButtonsProps = {
  align?: "start" | "center";
  className?: string;
};

export function CtaButtons({ align = "center", className = "" }: CtaButtonsProps) {
  const justify = align === "center" ? "justify-center" : "justify-start";

  return (
    <div className={`flex flex-wrap gap-4 ${justify} ${className}`}>
      <ButtonLink href={siteConfig.phoneHref}>Call us now</ButtonLink>
      <ButtonLink href={siteConfig.inspectionAnchor} variant="secondary">
        Get your FREE inspection
      </ButtonLink>
    </div>
  );
}
