import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function About() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl space-y-5 px-5 py-16 text-lg">
        <h1 className="font-display text-4xl font-bold">About RentSafe</h1>
        <p>Every tenancy should have a clear, organised record that both sides can see and respond to.</p>
        <p>RentSafe Ghana is a prototype being built around that idea. It uses sample data, and it is not a government platform, legal adviser or dispute-resolution service.</p>
        <p className="text-muted">We value transparency, fairness to both sides, and saying only what is true about what the product can do.</p>
      </main>
      <SiteFooter />
    </>
  );
}
