import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import SubHeading from '@/components/SubHeading';

const tableRows: string[][] = [
  [
    'Origin of behavior',
    'Fixed genetic programs, maturation, or rigid stages',
    'Emerges from interacting biological, bodily, task, and environmental factors',
    'Explains individual differences and non-linear progress easily',
  ],
  [
    'Role of body & setting',
    'Body/environment treated as secondary or separate from "mind" or "stage"',
    'Body, perception, emotion, and setting are coupled and softly assembled',
    'Helps students connect theory to real-world play and movement',
  ],
  [
    'Change over time',
    'Smooth or fixed step-by-step progression',
    'Shifts in stability, variability, and transitions across time scales',
    'Shows why uneven days or sudden shifts happen in development',
  ],
];

export default function PageOrigins() {
  return (
    <div className="page-enter">
      <SectionHeading
        heading="2. Originators, Dates, and Methods of the Theory’s Development"
      />

      <SubHeading>Early, non-psychology related, roots of the theory (1970s)</SubHeading>
      <ul className="prose-body list-disc space-y-2 pl-6">
        <li>
          Nonlinear dynamical systems, chaos and complexity theories and systems theory serve as
          the conceptual framework for this model of development.
        </li>
        <li>Dynamic systems have no simple, linear causal relationships.</li>
      </ul>

      <SubHeading>Initial introduction to developmental science (late 1980s to early 1990s)</SubHeading>
      <ul className="prose-body list-disc space-y-2 pl-6">
        <li>
          Applying DST to motor and cognitive development are Esther Thelen and Linda B. Smith.
        </li>
        <li>
          Analyzing initial dyadic, caregiver-infant interactions and communications from a
          dynamic systems approach is Alan Fogel.
        </li>
        <li>
          Using various methods to model individual development trajectories are Karl Newell,
          Peter Molenaar, Paul van Geert, and Kurt Fischer.
        </li>
      </ul>

      <SubHeading>Early Discoveries contrary to existing assumptions.</SubHeading>
      <ul className="prose-body list-disc space-y-2 pl-6">
        <li>
          Stepping behavior in infants, as with other behaviors, is not the result of
          &lsquo;predetermined&rsquo; instructions within genetic programming, as single factor
          theories suggest. Genes, along with other factors, create constraints, which, when
          coupled with other influences such as infant leg weight or water, result in
          self-assembled steps.
        </li>
        <li>
          Soft assembly. Movements and actions are generated &lsquo;on the spot&rsquo; through
          interactions of body and environment and the activity to be performed, as opposed to
          being stored and retrieved.
        </li>
        <li>Learning and behavior occur over various, different scales of time and are interconnected.</li>
      </ul>

      <div className="mt-8 md:float-right md:ml-8 md:w-80">
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104403.png"
          alt="First steps of a baby with hands support / infant stepping"
          className="w-full"
        />
      </div>

      <SubHeading>Why this is relevant to students and professors of development.</SubHeading>
      <ul className="prose-body list-disc space-y-2 pl-6">
        <li>Helps explain reasons for differences, regressions and leaps in development.</li>
        <li>Abstract concepts within development theory are shown with examples in practice.</li>
      </ul>

      <div className="mt-10 overflow-x-auto rounded-lg border border-sage-200 bg-cream-50">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-sage-100">
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">Topic Area</th>
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">What Earlier Models Emphasized</th>
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">What Early Dynamic Systems Discoveries Showed</th>
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">Why It Matters for Understanding the Theory</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row) => (
              <tr key={row[0]} className="odd:bg-cream-100 even:bg-cream-50">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className="border-b border-sage-100 px-4 py-3 align-top leading-relaxed text-charcoal-soft last:border-b-0"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="clear-both" />
    </div>
  );
}
