import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';

const references: string[] = [
  'Thelen, E., & Smith, L. B. (2007). Dynamic systems theories. In W. Damon & R. M. Lerner (Eds.), Handbook of child psychology: Theoretical models of human development (6th ed.). Wiley. https://doi.org/10.1002/9780470147658.chpsy0106',
  'Spencer, J. P., Perone, S., & Buss, A. T. (2011). Twenty years and going strong: A dynamic systems revolution in motor and cognitive development. Child Development Perspectives, 5(4), 260–266. https://doi.org/10.1111/j.1750-8606.2011.00194.x',
  'Fogel, A. (1993). Developing through relationships: Origins of communication, self, and culture. University of Chicago Press.',
  'Jacobson, S., & Degotardi, S. (2022a). A dynamic systems approach to joint attention in an infant-toddler early childhood centre. Learning, Culture and Social Interaction, 32, Article 100574. https://doi.org/10.1016/j.lcsi.2021.100574',
  'Jacobson, S., & Degotardi, S. (2022b). A dynamic systems methodological approach to understanding the collaborative nature of joint attention in early childhood settings. Australasian Journal of Early Childhood, 47(4), 320–334. https://doi.org/10.1177/18369391221130784',
  'Newell, K. M., Liu, Y.-T., & Mayer-Kress, G. (2003). A dynamical systems interpretation of epigenetic landscapes for infant motor development. Infant Behavior & Development, 26(4), 449–472. https://doi.org/10.1016/j.infbeh.2003.08.003',
  'Spencer, J. P., Austin, A., & Schutte, A. R. (2012). Contributions of dynamic systems theory to cognitive development. Cognitive Development, 27(4), 401–418. https://doi.org/10.1016/j.cogdev.2012.07.006',
  'Thelen, E., & Smith, L. B. (1994). A dynamic systems approach to the development of cognition and action. MIT Press.',
  'Thelen, E., & Smith, L. B. (2006). Dynamic systems theories. In R. M. Lerner (Ed.), Handbook of child psychology: Vol. 1. Theoretical models of human development (6th ed., pp. 258–312). John Wiley & Sons.',
  'van Geert, P. (1998). A dynamic systems model of basic developmental mechanisms: Piaget, Vygotsky, and beyond. Psychological Review, 105(4), 634–677. https://doi.org/10.1037/0033-295X.105.4.634',
  'Waddington, C. H. (1957). The strategy of the genes: A discussion of some aspects of theoretical biology. George Allen & Unwin.',
];

export default function PageReferences() {
  return (
    <div className="page-enter">
      <SectionHeading heading="References" />

      <ol className="prose-body list-decimal space-y-4 pl-6">
        {references.map((reference, i) => (
          <li key={i} className="leading-relaxed">
            {reference}
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104332.png"
          alt="Child exploring the world — exit / closing visual"
        />
      </div>
    </div>
  );
}
