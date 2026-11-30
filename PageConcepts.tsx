import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';

const coreConcepts: string[] = [
  'Self-organization is the process of components of a system interacting to produce complex patterns in the system, without any central organizer or template.',
  'Patterns and behaviors can emerge in a system over time as a result of interaction of lower level, simpler processes in the system.',
  'Behavior is soft-assembled as a result of interaction between the body of the individual and environmental factors, for the task at hand.',
  'Behavioral patterns to which a system naturally drifts to and restores after an external influence can be defined as attractor states.',
  'Transitions in behavior are represented as bifurcations. External disturbances that tend to shift a system out of an attractor state are perturbations.',
  'Order parameters can be used to describe behavioral patterns and control parameters can be changed to bring about a shift in the system’s state.',
  'Dynamic and interactive process where individuals mutually adjust their behavior over some time scale is co-regulation.',
];

export default function PageConcepts() {
  return (
    <div className="page-enter">
      <SectionHeading heading="4. Core Concepts and Vocabulary" />

      <div className="md:flex md:gap-10">
        <div className="flex-1">
          <ul className="prose-body list-disc space-y-3 pl-6">
            {coreConcepts.map((concept, i) => (
              <li key={i}>{concept}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-8 md:mt-0 md:w-80 md:shrink-0">
          <ImageSlot
            src="/uploads/Screenshot_2026-11-30_104535.png"
            alt="Joint attention / mutual interaction / co-regulation"
          />
          <ImageSlot
            src="/uploads/Screenshot_2026-11-30_104554.png"
            alt="Spatial / sandbox play"
          />
        </div>
      </div>
    </div>
  );
}
