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
  updated: string;
  pageKey: PageKey;
  children: React.ReactNode;
}) {
  const [b, content] = await Promise.all([getBusiness(), getPageContent(pageKey)]);
  const custom = content?.fields.body;
  return (
    <>
      <PageBanner eyebrow="Policies" title={title} subtitle={`Last updated: ${content?.fields.updated ?? updated}`} />
      <section className="section">
        <article className="container-read prose-page">
          {custom ? (
            <RichText text={custom} />
          ) : (
            <>
              <p className="rounded-[8px] border border-haldi/40 bg-haldi-soft p-4 text-sm text-ink">
                <strong>Note for the business owner:</strong> this is a starting template. Review it with your own terms and, if
                possible, a legal adviser, then update this page before launch.
              </p>
              {children}
            </>
          )}
          <h2>Contact</h2>
          <p>
            Questions about this policy? Contact {site.name} at <a href={`mailto:${b.email}`}>{b.email}</a> or {b.phone}.
          </p>
        </article>
      </section>
    </>
  );
}
