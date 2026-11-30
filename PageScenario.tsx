import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import SubHeading from '@/components/SubHeading';

export default function PageScenario() {
  return (
    <div className="page-enter">
      <SectionHeading heading="scenario" />

      <h2 className="font-serif text-2xl font-medium text-sage-600">
        Scenario Interpretation: Dynamic Systems Theory
      </h2>

      <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Motor development</h3>

      <SubHeading>Scenario: Learning to Climb</SubHeading>

      <p className="prose-body">
        Noah is in a park at an early childhood centre with some climbing equipment, a climbing
        frame with two small steps and with a platform. He observes that other children are
        bouncing off after getting off the floor and he wants to get off the floor, too. Noah
        places 1 foot on the bottom step then slips and steps backwards. Too much attention to
        teacher, not his favourite. The educator remains close-supportive and lets him know he
        has time and that it is OK if he can't hold the side. After Noah tries again using two
        hands to help. Slowly and uncertainly climbs onto first step and steps onto platform.
        Over the next few days, Noah attempts this a number of times, and he improves. He starts
        to climb without the support and he learns to position his feet, and to balance his body
        while moving. But not always he's successful. He is able to climb well when he is dry,
        but not all the time, particularly when children are present. With practice, exploration
        and encouragement, over time Noah learns to be more on control and learns to feel more
        confident climbing.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104703 copy.png"
          alt="Child climbing playground equipment"
        />
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104723 copy.png"
          alt="Toddler climbing"
        />
        <ImageSlot
          src="/uploads/Screenshot_2026-11-30_104740 copy.png"
          alt="Educator supporting climbing"
        />
      </div>

      <SubHeading>The interpretation approach based on Dynamic Systems Theory.</SubHeading>

      <div className="prose-body space-y-4">
        <p>
          The theory of multiple factors (non one factor, affecting development) is called
          Dynamic Systems Theory (DST). The factors that impact Noah's climbing ability include
          his physical strength, balance, co-ordination, sensory information, motivation and
          emotions, environment and his educator's support. These elements are interwoven and
          change over time (Thelen &amp; Smith, 2007).
        </p>
        <p>
          The evidence of the physical and motor development of Noah is in his attempts to climb
          by lying on his side, grasping the side of the structure, moving his feet and
          manipulating his body. He uses his muscles, balance, co-ordination/carrying postures to
          create the movement. But, when he gets to a certain age, he doesn't. Being constructed
          through repetition and modifications. Spencer et al. (2011) conduct a literature search
          on Dynamic Systems Theory and discuss how it has been used to move the study of motor
          and cognitive development forward as dynamic processes that occur as a result of
          interactions between subsystems of a developing system.Sensory development also is a
          factor. Seeing information helps Noah guide his feet and to see where they are going.
          He is given feedback on his weight movement and through touch as he holds the climbing
          structure. This experience gives him feedback on what he has done wrong to enable him
          to change his next action. He experiences movement and exploration in tandem with his
          actions and thus learns through movement.
        </p>
        <p>
          This is also related to his emotional development. As he loosens his grip, Noah is
          reluctant and unsure at first. The teacher's nonchalant manner and confidence can help
          him to feel comfortable enough to try it again. As he develops confidence and develops
          his interest in things, he is likely to investigate, and he may make his choices and
          movements based on his feelings. This is a demonstration of the link between emotions
          and motor development, rather than between two types of development.
        </p>
        <p>
          The environment, too, and the educator, are a factor with Noah. The level of his
          attempts will be affected by the surface he is standing on, whether or not there is
          hand support, other children in proximity and the educator's reaction or response.
          Noah can practise at his own speed if the educator provides him with the time to
          practise and ensures his safety. His performance may be affected by any change in
          these factors.
        </p>
        <p>
          Dynamic Systems Theory approach does not view Noah's development in a linear way. They
          can all be a form of learning; his success at the time his success comes, his failure
          at a different time. A more stable climbing pattern gradually emerges as a result of
          repeated practice and feedback, and interaction with his/her environment. The example
          shows how teachers can help develop the children's growth as they observe them, as
          they prepare the setting for the children to explore safely and not try to learn at
          the same time as the setting is being prepared.
        </p>
      </div>
    </div>
  );
}
