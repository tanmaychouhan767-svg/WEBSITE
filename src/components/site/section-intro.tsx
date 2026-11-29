type SectionIntroProps = {
  eyebrow: string;
  heading: string;
  emphasis?: string;
  description?: string;
};

export function SectionIntro({
  eyebrow,
  heading,
  emphasis,
  description,
}: SectionIntroProps) {
  return (
    <div className="intro">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>
          {heading}
          {emphasis && (
            <>
              {" "}
              <em>{emphasis}</em>
            </>
          )}
        </h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
