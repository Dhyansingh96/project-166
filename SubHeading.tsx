interface SubHeadingProps {
  children: React.ReactNode;
}

export default function SubHeading({ children }: SubHeadingProps) {
  return (
    <h3 className="mb-3 mt-8 font-serif text-xl font-semibold text-charcoal first:mt-0">
      {children}
    </h3>
  );
}
