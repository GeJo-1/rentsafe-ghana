import { Block, InfoPage } from "@/components/marketing/info-page";

export default function Terms() {
  return (
    <InfoPage title="Terms of use" note="Draft for a prototype, not yet reviewed by a lawyer.">
      <Block heading="What this is"><p>A demonstration of a rental and accommodation product. Listings, people, prices, payments and receipts are invented or simulated.</p></Block>
      <Block heading="What it is not"><p>RentSafe is not a government platform, legal adviser, payment provider or dispute-resolution service. Nothing here creates a booking, tenancy, payment or official complaint.</p></Block>
      <Block heading="Using it"><p>Only add content you have the right to use. Do not upload anything unlawful or anything about real people without their permission.</p></Block>
      <Block heading="No promises"><p>The demo may change or stop at any time, and saved demo data can be lost. Do not rely on it for real records.</p></Block>
    </InfoPage>
  );
}
