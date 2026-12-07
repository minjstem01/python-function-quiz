import { LEARN_PAGE_META, LEARN_SECTIONS } from "@/data/learn";
import { LearnView } from "./LearnView";

export default function LearnPage() {
  return (
    <LearnView
      title={LEARN_PAGE_META.title}
      subtitle={LEARN_PAGE_META.subtitle}
      ctaLabel={LEARN_PAGE_META.ctaLabel}
      ctaHref={LEARN_PAGE_META.ctaHref}
      sections={LEARN_SECTIONS}
    />
  );
}
