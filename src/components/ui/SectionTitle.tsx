type SectionTitleProps = {
  title: string;
  subtitle?: string;
  id?: string;
};

export function SectionTitle({ title, subtitle, id }: SectionTitleProps) {
  return (
    <div className="mb-12 text-center sm:mb-16">
      <h2 id={id} className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
