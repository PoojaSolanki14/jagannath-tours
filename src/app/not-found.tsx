import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getBusiness } from "@/services/settings";

export default async function NotFound() {
  const b = await getBusiness();
  return (
    <>
    <Header phone={b.phone} whatsapp={b.whatsapp} />
    <section className="bg-kumkum-pattern relative flex flex-1 items-center overflow-hidden py-24">
      <div className="mandala pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-page relative text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 text-5xl text-white md:text-7xl">404</h1>
        <div className="ornament mx-auto mt-5" />
        <p className="mx-auto mt-5 max-w-md text-white/75">
          The page you are looking for has moved or doesn&apos;t exist. Let&apos;s get you back on the road.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary", "lg")}>
            Go to homepage
          </Link>
          <Link href="/contact-us" className={buttonClass("outline-haldi", "lg")}>
            Contact us
          </Link>
        </div>
      </div>
    </section>
    <Footer />
    </>
  );
}
