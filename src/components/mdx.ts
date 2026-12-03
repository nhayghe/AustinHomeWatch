/**
 * Components available inside every location, audience and guide MDX body
 * without an import: <InlineCta />, <ChecklistOffer />, <SampleReport />,
 * <ChecklistSummary />, <ChecklistFull />, <CoverageNote />, <NotWhatWeDo />,
 * <PricingTags />, <HowItWorksSteps />, <Tag />.
 * Markdown links ([label](/path/)) render through SafeLink, which applies the
 * link helper: a link to a page that does not exist yet renders as plain text.
 */
import SafeLink from './SafeLink.astro';
import InlineCta from './InlineCta.astro';
import ChecklistOffer from './ChecklistOffer.astro';
import SampleReport from './SampleReport.astro';
import ChecklistSummary from './ChecklistSummary.astro';
import ChecklistFull from './ChecklistFull.astro';
import CoverageNote from './CoverageNote.astro';
import NotWhatWeDo from './NotWhatWeDo.astro';
import PricingTags from './PricingTags.astro';
import HowItWorksSteps from './HowItWorksSteps.astro';
import RelatedLinks from './RelatedLinks.astro';
import Tag from './Tag.astro';

export const mdxComponents = {
  a: SafeLink,
  InlineCta,
  ChecklistOffer,
  SampleReport,
  ChecklistSummary,
  ChecklistFull,
  CoverageNote,
  NotWhatWeDo,
  PricingTags,
  HowItWorksSteps,
  RelatedLinks,
  Tag,
};
