import { site } from "@/config/site";
import type { PageKey } from "@/lib/page-blocks";
import { getBusiness } from "@/services/settings";
import { getPageContent } from "@/services/content";
import { PageBanner } from "@/components/ui/primitives";
import { RichText } from "@/components/rich-text";

/**
 * Banner-plus-content layout for policy pages. Edit the policy text in the
 * page file under src/app/(site)/.
 */
export async function PolicyPage({
  title,
  updated,
  pageKey,
  children,
}: {
  title: string;
  /** leave out until the owner has approved the text */
  updated?: string;
  pageKey: PageKey;
  children: React.ReactNode;
}) {
  const [b, content] = await Promise.all([getBusiness(), getPageContent(pageKey)]);
  const custom = content?.fields.body;
  const lastUpdated = content?.fields.updated ?? updated;
  return (
    <>
      <PageBanner eyebrow="Policies" title={title} subtitle={lastUpdated ? `Last updated: ${lastUpdated}` : undefined} />
      <section className="section">
        <article className="container-read prose-page">
          {custom ? (
            <RichText text={custom} />
          ) : (
            children
          )}
          <h2>Contact</h2>
          <p>
            Questions about this policy? Contact {site.name} on {b.phone}
            {b.email && (
              <>
                {" "}
                or <a href={`mailto:${b.email}`} className="wrap-anywhere">{b.email}</a>
              </>
            )}
            .
          </p>
        </article>
      </section>
    </>
  );
}
