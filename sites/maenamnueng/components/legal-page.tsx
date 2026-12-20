import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";

export function LegalPage({
  crumb,
  eyebrow,
  title,
  lede,
  sections,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  lede: string;
  sections: { title: string; body: string }[];
}) {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: crumb }]} />
      <div className="mt-8">
        <PageIntro eyebrow={eyebrow} title={title} lede={lede} />
      </div>
      <ol className="mt-10 max-w-3xl space-y-8">
        {sections.map((section, index) => (
          <li key={section.title}>
            <h2 className="text-xl font-semibold text-burgundy">
              {index + 1}. {section.title}
            </h2>
            <p className="mt-3 leading-8 text-charcoal/85">{section.body}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
