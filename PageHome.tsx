import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import SubHeading from '@/components/SubHeading';

export default function PageHome() {
  return (
    <div className="page-enter">
      <SectionHeading
        heading="Part A: Introducing Dynamic Systems Theory (Complete Section in Order)"
      />

      <div className="mb-8 grid gap-8 md:grid-cols-[7fr_3fr] md:items-start">
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104332 copy.png"
          alt="Home / entry visual"
          className="w-full"
        />

        <div className="rounded-lg border border-sage-200 bg-cream-50 p-6 shadow-sm">
          <div className="space-y-3 font-serif text-base leading-relaxed text-charcoal sm:text-lg">
            <p>EDUC 166 02 - Fall 2026 Child Development</p>
            <p>Etovre vese</p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm tracking-[0.08em] sm:text-base">
              <span>RAVI</span>
              <span className="text-sage-400">·</span>
              <span>KHUSHLEEN</span>
              <span className="text-sage-400">·</span>
              <span>ADELINE</span>
              <span className="text-sage-400">·</span>
              <span>DALVEER</span>
              <span className="text-sage-400">·</span>
              <span>JASLEEN</span>
            </p>
            <p>Date: 11/29/2026</p>
          </div>
        </div>
      </div>

      <SubHeading>1. Introduction to Dynamic Systems Theory</SubHeading>

      <p className="prose-body">
        The Dynamic Systems Theory (DST) states that development is continuous, gradual, and
        multidirectional, and results from a series of self-organizing interactions among many
        components within an individual and her environment.&nbsp; These interactions can take
        place on many different time scales, from moment to moment to long-term. Unlike other
        developmental theories, the individual is studied as the system in question, with
        stability and change in her state occurring because of numerous, complicated, interacting
        and constraining influences.
      </p>

      <blockquote className="mt-8 rounded-lg border-l-4 border-terracotta-400 bg-sage-50 px-6 py-5">
        <p className="font-serif text-lg italic leading-relaxed text-charcoal">
          &ldquo;Change does not always arrive in a straight line; often it gathers quietly until
          a new balance takes shape.&rdquo;
        </p>
      </blockquote>
    </div>
  );
}
