import { Audiences } from "@/components/marketing/audiences";
import { Beyond } from "@/components/marketing/beyond";
import { Discover } from "@/components/marketing/discover";
import { Choose } from "@/components/marketing/choose";
import { Assessment, ForOperators } from "@/components/marketing/operators";
import { Payments } from "@/components/marketing/payments";
import { Closing } from "@/components/marketing/closing";
import { Features } from "@/components/marketing/features";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Problem } from "@/components/marketing/problem";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <Choose />
        <Discover />
        <Problem />
        <Features />
        <HowItWorks />
        <Audiences />
        <Beyond />
        <ForOperators />
        <Assessment />
        <Payments />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
