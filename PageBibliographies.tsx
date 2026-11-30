import SectionHeading from '@/components/SectionHeading';
import SubHeading from '@/components/SubHeading';

interface Entry {
  subheading: string;
  nestedSubheading?: string;
  text: string;
  reference: string;
}

const entries: Entry[] = [
  {
    subheading: '1. Jacobson & Degotardi (2022a)',
    text: 'Jacobson and Degotardi (2022a) use Dynamic Systems Theory (DST) to observe interaction of infants and educators in free play in early childhood education and care settings. Researchers coded the attention state of infants during eight segments of each of the four educators, for a total of 72 segments. Attention states were coded as Entry, Noticing, Communicating, Attention to Frame, Attention Shift and Leave. Using State Space Grids (SSGs) they analyzed the data. Joint attention was found to be more flexible and responsive in nature, and was initiated and maintained by both infants and educators. This study was conducted in a ‘natural’ setting and therefore reflects the nature of busy early childhood settings better than other similar studies conducted in controlled environment studies. Though well conducted, the small sample size of eight infants, and the single early childhood setting used in the study, limit generalizability of the findings. Also, further analysis of the data using methods other than coding of attentional states may have provided insight into the nature of children’s play. Early childhood educators may find it encouraging that temporary disruptions to the child’s attention do not negatively impact learning provided the educator uses responsive strategies to return focus to the learning activity.',
    reference:
      'Jacobson, S., & Degotardi, S. (2022). A dynamic systems approach to joint attention in an infant-toddler early childhood centre. Learning, Culture and Social Interaction, 32, Article 100574. https://doi.org/10.1016/j.lcsi.2021.100574',
  },
  {
    subheading: '2',
    text: 'In this article, Jacobson and Degotardi (2022b) use the principles of dynamic systems theory (self-organization, emergence, feedback loops and openness to the environment) to illustrate how State Space Grids (SSGs) can be used to represent joint attention. Using 150 infants in a longitudinal study (aged 12-20 months) and 8 infants in the same classroom (aged 13-18 months) they illustrate joint attention frames, interaction pathways and attractor states. There are positive elements to the example including applying abstract DST concepts to joint attention between infants and early childhood educators. Coding this type of data can be lengthy and very complex. One drawback of SSG is that as more visits are made to the attractor the grid can quickly become cluttered. These limitations make SSGs more difficult for early childhood educators to use without specific training in video analysis. From an educational viewpoint, we should support educators to look more closely at the child/ educator interactions to consider barriers to children’s learning and what supports children’s collaborative engagement in the classroom.',
    reference:
      'Jacobson, S., & Degotardi, S. (2022). A dynamic systems methodological approach to understanding the collaborative nature of joint attention in early childhood settings. Australasian Journal of Early Childhood, 47(4), 320-334. https://doi.org/10.1177/18369391221130784',
  },
  {
    subheading: '3',
    text: 'Newell, Liu, and Mayer-Kress (2003) use Waddington’s epigenetic landscape and its attractors across different timescales to describe infant motor development within a dynamical systems approach. In this paper, they investigate how infants transition through various prone postures to creeping, sitting, standing, and walking. They claim that changes in the motor system to accomplish various motor postures are not hard-wired in the genetic system of the infant. Rather, they are a function of changing attractors, task constraints and intentions of the infant. This paper is successful in describing several motor systems in dynamical systems terminology. For example, use of control parameters to manipulate attractor states to achieve various goal directed movements of the infant. At times, the authors use too many metaphors. This may confuse some readers and some students may benefit from more clear examples and explanations as to why certain movements of the infant occurred in the way they did. Also, the prone-progression landscape, presented in this paper, is mostly based on conceptual models, rather than actual measurement of infant development, and thus should be subject to more validation using more diverse populations of infants and environmental conditions.',
    reference:
      'Newell, K. M., Liu, Y.-T., & Mayer-Kress, G. (2003). A dynamical systems interpretation of epigenetic landscapes for infant motor development. Infant Behavior & Development, 26(4), 449–472. https://doi.org/10.1016/j.infbeh.2003.08.003',
  },
  {
    subheading: '4 Twenty years and going strong: A dynamic systems revolution in motor and cognitive development',
    nestedSubheading: 'Spencer, Perone, & Buss (2011)',
    text: 'Spencer, Perone, and Buss (2011) describe 20 years of research on dynamic system theory in motor and cognitive development. They describe research on ‘organism in context’, self-organization and soft assembly in motor development. Some studies on infant stepping by Thelen are described, as well as work on dynamic field theory. Dynamic field theory is a model based on neurophysiological mechanisms and is used to explain infant’s perseverative reaching to the ‘A’ position in the ‘A’ not ‘B’ task. They incorporate examples of embodied, motor aspects of cognition and incorporate models of the brain and mind. Some of the major hurdles they identify in using this approach are fuzzy, vague borders in the systems they study and lack of clarity on the time scale of the processes they model. Overall, this approach is more holistic than other methods as it integrates across multiple levels of analysis and, as such, is more appropriate to challenge users’ preconceptions regarding dualistic views on nature versus nurture or mind versus body.',
    reference:
      'Spencer, J. P., Perone, S., & Buss, A. T. (2011). Twenty years and going strong: A dynamic systems revolution in motor and cognitive development. Child Development Perspectives, 5(4), 260–266. https://doi.org/10.1111/j.1750-8606.2011.00194.x',
  },
  {
    subheading: '5 Contributions of dynamic systems theory to cognitive development',
    text: 'Spencer, Austin, and Schutte (2012) draw on Dynamic Field Theory (DFT) and dynamic neural fields (DNFs) to explain cognitive development of infants in some studies. Examples include explaining why infants continue to reach toward the ‘A’ location in the ‘A-not-B’ task, and when explaining behavior of children aged 3-5 years old in the ‘sandbox task’ designed to test spatial memory. These examples employ principles of excitation and inhibition as well as Hebb’s rule, to account for modifications in the infant’s interaction with the environment to support the infant’s spatial memory of, for example, the position toward the center of the field. This review ends in 2011, and so there is no discussion of developments in this area since then. These authors mention that formal dynamic neural field models have yet to find much clinical or neurophysiological application. Young children’s use of visual cues as aids in spatial memory tasks is relevant to current practice in early childhood education.',
    reference:
      'Spencer, J. P., Austin, A., & Schutte, A. R. (2012). Contributions of dynamic systems theory to cognitive development. Cognitive Development, 27(4), 401–418. https://doi.org/10.1016/j.cogdev.2012.07.006',
  },
];

interface EntryProps {
  entry: Entry;
}

function BibliographyEntry({ entry }: EntryProps) {
  return (
    <article className="rounded-lg border border-sage-200 bg-cream-50 p-6 shadow-sm">
      <SubHeading>{entry.subheading}</SubHeading>
      {entry.nestedSubheading && (
        <h4 className="-mt-1 mb-3 font-serif text-lg font-medium text-sage-600">
          {entry.nestedSubheading}
        </h4>
      )}
      <p className="prose-body">{entry.text}</p>
      <p className="mt-4 rounded border-l-4 border-wood-200 bg-cream-100 px-4 py-3 text-sm leading-relaxed text-charcoal-soft">
        {entry.reference}
      </p>
    </article>
  );
}

export default function PageBibliographies() {
  return (
    <div className="page-enter">
      <SectionHeading heading="Part b" />

      <div className="space-y-8">
        {entries.map((entry, i) => (
          <BibliographyEntry key={i} entry={entry} />
        ))}
      </div>
    </div>
  );
}
