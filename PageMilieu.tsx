import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';

const tableRows: string[][] = [
  [
    'Rigid stages or universal maturational/genetic timetables',
    'Nonlinear change, variability, and self-organization across multiple time scales',
  ],
  [
    'Binary splits (nature vs. nurture, genes vs. environment, mind vs. body)',
    'Integrated organism in context across interacting subsystems',
  ],
  [
    'Primarily isolated or controlled laboratory setups',
    'Real world examples of other early childhood settings, as well as multiple children, can be used to describe the concepts presented in the text.',
  ],
];

export default function PageMilieu() {
  return (
    <div className="page-enter">
      <SectionHeading heading="3. Social and Political Milieu during Development of the Theory" />

      <div className="overflow-x-auto rounded-lg border border-sage-200 bg-cream-50">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-sage-100">
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">
                Earlier / Contrasting View
              </th>
              <th className="border-b border-sage-200 px-4 py-3 font-semibold text-charcoal">
                Dynamic Systems Shift
              </th>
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

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104624.png"
          alt="Classroom picture"
        />
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104647 copy.png"
          alt="Outdoor play with children / educator"
        />
      </div>
    </div>
  );
}
