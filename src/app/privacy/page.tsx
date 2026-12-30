import { Block, InfoPage } from "@/components/marketing/info-page";

export default function Privacy() {
  return (
    <InfoPage title="Privacy" note="Draft for a prototype, not yet reviewed by a lawyer. It is not a privacy policy for a live service.">
      <Block heading="What the demo keeps"><p>What you type in the demo, and photos or files you add, are saved in your own browser. The app does not send them to a RentSafe server, and there is none.</p></Block>
      <Block heading="What a host may see"><p>The website is served by a hosting company, which may log ordinary technical details of visits, such as IP address and browser type.</p></Block>
      <Block heading="What to leave out"><p>Use made-up names and documents. Do not enter real identity numbers, payment details, passwords or private records. There is no real security yet.</p></Block>
      <Block heading="Removing your data"><p>Use Reset whole demo on the sign-in page, or clear this site’s data in your browser.</p></Block>
    </InfoPage>
  );
}
