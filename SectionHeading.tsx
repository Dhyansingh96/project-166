interface SectionHeadingProps {
  heading: string;
  subheading?: string;
}

export default function SectionHeading({ heading, subheading }: SectionHeadingProps) {
  return (
    <header className="mb-6">
      <h1 className="font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
        {heading}
      </h1>
      {subheading && (
        <h2 className="mt-3 font-serif text-xl font-medium text-sage-600 sm:text-2xl">
          {subheading}
        </h2>
      )}
    </header>
  );
}
