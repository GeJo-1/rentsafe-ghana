import Link from "next/link";
import { Block, InfoPage } from "@/components/marketing/info-page";

export default function Contact() {
  return (
    <InfoPage title="Contact">
      <Block heading="Support"><p>Support contacts have not been set up yet. Start with the <Link href="/help" className="text-primary underline">Help page</Link>.</p></Block>
      <Block heading="Organisations"><p>The <Link href="/partnerships" className="text-primary underline">partnership form</Link> previews how enquiries will work. It does not send anything.</p></Block>
      <Block heading="Rent disputes"><p>RentSafe cannot decide a dispute. Contact the Rent Control office for the area where the property is.</p></Block>
    </InfoPage>
  );
}
