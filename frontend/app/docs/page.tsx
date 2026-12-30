import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavbarClient } from "@/components/navbar-client";

export const metadata: Metadata = {
  title: "Docs | PropVera",
  description: "How to use PropVera: buying, shares, selling, listing and fees.",
};

const sections = [
  ["start", "Get set up"],
  ["browse", "Find a property"],
  ["whole", "Buy a whole property"],
  ["fractional", "Buy shares"],
  ["portfolio", "Manage your shares"],
  ["dividends", "Earn dividends"],
  ["market", "Buy from other investors"],
  ["partners", "List a property"],
  ["fees", "Fees"],
  ["help", "Common questions"],
  ["know", "Before you use it"],
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

const Steps = ({ items }: { items: string[] }) => (
  <ol className="list-decimal space-y-1 pl-5">
    {items.map((i) => <li key={i}>{i}</li>)}
  </ol>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">
    {items.map((i) => <li key={i}>{i}</li>)}
  </ul>
);

export default function DocsPage() {
  return (
    <>
      <NavbarClient />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:px-8">
        <nav aria-label="On this page" className="mb-10 lg:mb-0">
          <ul className="space-y-1 text-sm lg:sticky lg:top-24">
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1 text-muted hover:text-primary">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="max-w-2xl space-y-12">
          <header className="space-y-3">
            <h1 className="text-4xl font-bold">Documentation</h1>
            <p className="text-muted">
              How to use PropVera, screen by screen. It currently runs on Cronos Testnet. For background
              and the roadmap, see <Link href="/about" className="text-primary underline">About</Link>.
            </p>
          </header>

          <Section id="start" title="Get set up">
            <Steps items={[
              "Select Sign in or connect in the top bar.",
              "If you see the notice that you need test TCRO, select Get test TCRO. Your address is copied, so paste it into the faucet, then return to PropVera.",
              "Select Get USDC to receive 10,000 test USDC. On a phone, it is inside the menu.",
            ]} />
            <p>Select your address in the top bar to see your balances, copy the address or disconnect.</p>
          </Section>

          <Section id="browse" title="Find a property">
            <p>Open the <Link href="/marketplace" className="text-primary underline">Marketplace</Link> to see verified properties. Filter by All Assets, Whole Purchase or Fractional. The <Link href="/fractional" className="text-primary underline">Fractional</Link> page lists properties sold in shares, with the price per share and how much has sold.</p>
            <p>Select a property to see its photo, description, location, type, size, seller and price.</p>
          </Section>

          <Section id="whole" title="Buy a whole property">
            <Steps items={[
              "On the property page, select Step 1: Approve USDC and confirm in your wallet.",
              "When the approval goes through, select Step 2: Buy Property. Your payment is held by the contract.",
              "Select Confirm Payment to pay the seller and receive the property token.",
            ]} />
            <p>A pending purchase also appears in your Dashboard under Pending. Until you confirm, you can select Cancel (99% refund).</p>
          </Section>

          <Section id="fractional" title="Buy shares">
            <Steps items={[
              "On the property page, enter the number of shares. The total cost appears below the field.",
              "Select Step 1: Approve USDC.",
              "Select Step 2: Buy Shares.",
            ]} />
            <p>Your holding then shows under Current Holders and in your Dashboard. Shares appear as PVF in the app.</p>
          </Section>

          <Section id="portfolio" title="Manage your shares">
            <p>Your <Link href="/dashboard" className="text-primary underline">Dashboard</Link> shows your USDC balance, PVF balance, total invested and positions, with tabs for Overview, Fractional, Pending and My Listings. In the Fractional tab you can:</p>
            <Bullets items={[
              "Transfer shares: enter the recipient’s wallet address and an amount, select Approve if asked, then Transfer.",
              "Sell shares: enter the number of shares and a price per share, select Approve if asked, then List.",
            ]} />
            <p>To withdraw a listing, open My Listings and select Cancel. Your shares return to your wallet.</p>
          </Section>

          <Section id="dividends" title="Earn dividends">
            <p>
              Owning shares can earn you a portion of the income from a property, such as rent. When income is
              distributed for that property, PropVera sends USDC to your wallet. There is nothing to claim.
            </p>
            <p>Your payout matches your portion of all the property’s shares:</p>
            <p className="font-semibold">Your payout = amount distributed × your shares ÷ total shares</p>
            <p>
              For example, if you hold 50 of 1,000 shares and 2,000 USDC is distributed, you receive 100 USDC.
            </p>
            <Bullets items={[
              "Payments are sent by PropVera admins. There is no fixed schedule, and returns are not guaranteed.",
              "Shares you have listed but not yet sold still count as yours.",
              "Once shares are sold or transferred, later payouts go to the new holder.",
            ]} />
          </Section>

          <Section id="market" title="Buy from other investors">
            <p>Open <Link href="/share-market" className="text-primary underline">Shares</Link> to see every active listing, or filter by asset ID.</p>
            <Steps items={[
              "Select Approve USDC on the listing you want.",
              "Select Buy. You buy the whole listing, not part of it.",
            ]} />
          </Section>

          <Section id="partners" title="List a property">
            <p>Stage one is for approved real estate companies selling whole properties or offering them in shares. Email <a className="text-primary underline" href="mailto:anitherock44@gmail.com">anitherock44@gmail.com</a> to apply.</p>
            <Steps items={[
              "Once approved, open the Seller page and select Register as Seller.",
              "Under List New Property, enter the name and price, plus location, type, size and description.",
              "Choose a photo (up to 10MB) and select Upload to IPFS.",
              "Select Create Asset NFT. The listing shows Pending Review.",
              "After our review it shows Verified and appears in the Marketplace. For a share sale, PropVera then splits it into shares.",
            ]} />
            <p>My Assets shows each listing’s status and any pending buyer. You can delist a property that has not been sold or split into shares, and a paying buyer is refunded.</p>
            <p className="text-sm text-muted">Testnet note: company approval is not yet enforced by the contract. Every listing still needs review before it can be bought.</p>
          </Section>

          <Section id="fees" title="Fees">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 pr-4">Action</th><th className="py-2 pr-4">Fee</th><th className="py-2">Paid by</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Whole property sale", "3%", "Seller"],
                    ["Share market sale", "2%", "Seller of the shares"],
                    ["Cancelling a whole purchase", "1%", "Buyer"],
                    ["Buying new shares", "None", ""],
                    ["Direct share transfer", "None", ""],
                  ].map(([a, f, p]) => (
                    <tr key={a} className="border-b border-border">
                      <td className="py-2 pr-4">{a}</td><td className="py-2 pr-4">{f}</td><td className="py-2">{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted">Network gas, paid in TCRO, is separate.</p>
          </Section>

          <Section id="help" title="Common questions">
            <div>
              <h3 className="font-semibold">Why do I have to approve first?</h3>
              <p>Approval lets PropVera move the amount needed for that action. It is a separate wallet confirmation before the purchase, transfer or listing.</p>
            </div>
            <div>
              <h3 className="font-semibold">Why is a button not working?</h3>
              <p>Check that your wallet is connected and you have TCRO for gas and enough USDC. Wait for the confirmation message before the next step.</p>
            </div>
            <div>
              <h3 className="font-semibold">Can I return shares for a refund?</h3>
              <p>There is no refund button for shares in the app yet. You can list them for sale instead.</p>
            </div>
          </Section>

          <Section id="know" title="Before you use it">
            <Bullets items={[
              "PropVera is on Cronos Testnet. No real money or property changes hands.",
              "The contracts have not had a professional audit.",
              "A property token is not by itself a legal title. Legal ownership depends on agreements with the listing company and local law.",
              "Move shares only through PropVera, so your recorded ownership stays correct.",
            ]} />
            <p>
              You can check transactions on the{" "}
              <a className="text-primary underline" target="_blank" rel="noreferrer" href="https://explorer.cronos.org/testnet/address/0x445d64454aEe5dDB67413b9e8334767AFEd06f21">Cronos explorer</a>.
            </p>
          </Section>
        </main>
      </div>
    </>
  );
}
