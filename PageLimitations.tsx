import SectionHeading from '@/components/SectionHeading';
import SubHeading from '@/components/SubHeading';

const examples: string[] = [
  'Kinesthesis and Equilibrium:  A toddler negotiating minor, elevated obstacles while transitioning between various levels of the body (e.g. from sitting to kneeling to standing) on surfaces of varying densities.',
  'Ludic Object Exploration and Manipulation: Children using blocks, both as individual objects and in combination with other objects, to extend and organize space based on physical constraints like arm span, hand size and strength, and the actions of others.',
  'Sustained Attention vs. Divided Attention: A toddler who is able to focus on the pages of a book with an educator but is occasionally drawn to visual stimuli such as a peer moving past, or playing nearby, and then returning her gaze to the book.',
  'Spatial Intelligence and Working Memory: A preschool age child’s ability to use landmarks to locate an object within the play space, having been to that area several times prior.',
  'Pedagogical Strategy: An educator allowing a child sufficient time to process, evaluate, and reflect on her physical behavior, and providing scaffolding as necessary.',
  'To return to the critiques and historical accounts discussed in Part A, educators and researchers have as yet been unable to identify any one discrete cause, or demarcate where a child’s ‘system’ ends and ‘something else’ begins. Nor should visual metaphors used by children be taken too literally.',
];

export default function PageLimitations() {
  return (
    <div className="page-enter">
      <SectionHeading heading="5. Limitations and Critiques" />

      <ul className="prose-body list-disc space-y-3 pl-6">
        <li>As behavior is softly assembled, boundaries of ‘systems’ are ambiguous.</li>
        <li>
          It is impossible to find single, discrete factors to describe trajectories of
          individual, dynamic systems, let alone define their ‘cause’ or ‘destination’.
        </li>
        <li>
          There are limits to using mathematical, computational and biological metaphors (such as
          Waddington’s epigenetic landscape) to develop treatments for neurological disorders.
        </li>
      </ul>

      <SubHeading>Examples</SubHeading>
      <ul className="prose-body list-disc space-y-3 pl-6">
        {examples.map((example, i) => (
          <li key={i}>{example}</li>
        ))}
      </ul>
    </div>
  );
}
