import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavbarClient } from "@/components/navbar-client";

export const metadata: Metadata = {
  title: "Docs | PropVera",
  description: "How to use PropVera: buying, fractional shares, listing, fees, contracts and security.",
};

const sections = [
  ["start", "Getting started"],
  ["roles", "Who does what"],
  ["whole", "Buying a whole property"],
  ["fractional", "Fractional shares"],
  ["partners", "Listing as a partner"],
  ["fees", "Fees"],
  ["contracts", "Contracts"],
  ["security", "Security and limitations"],
  ["developers", "Running it locally"],
];

const contracts = [
  ["PropVera", "0x445d64454aEe5dDB67413b9e8334767AFEd06f21"],
  ["PropVeraFractionalToken", "0xb7Aa8b8Be8fd0d07F5d00a94DCb7A187f69b21ff"],
  ["MockUSDC", "0x6C24c00a08e088f84b7e72588509b93133BCEd5b"],
  ["USDCFaucet", "0x10e60A87ceFF98456F69663f24483bC9b8a662B7"],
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
              PropVera runs on Cronos Testnet. No real money or property changes hands yet. For background
              and the roadmap, see <Link href="/about" className="text-primary underline">About</Link>.
            </p>
          </header>

          <Section id="start" title="Getting started">
            <Steps items={[
              "Add Cronos Testnet to your wallet: chain ID 338, RPC https://evm-t3.cronos.org/, currency TCRO.",
              "Get test TCRO from the Cronos faucet to pay for gas.",
              "Connect your wallet in the top bar.",
              "Press Get USDC to receive 10,000 test USDC.",
            ]} />
          </Section>

          <Section id="roles" title="Who does what">
            <Bullets items={[
              "Buyers purchase whole properties or shares, and trade shares.",
              "Sellers create property listings. In stage one, these are approved real estate companies.",
              "Admins verify listings, split properties into shares, send dividends and allow share refunds.",
              "The contract owner adds or removes admins and withdraws funds from the contract.",
            ]} />
          </Section>

          <Section id="whole" title="Buying a whole property">
            <Steps items={[
              "Pick a verified property in the Marketplace.",
              "Approve the USDC amount, then pay. The contract holds the funds.",
              "Confirm the purchase in your Dashboard. The seller is paid and the property token moves to you.",
            ]} />
            <p>Before confirming, you can cancel and get 99% of your payment back.</p>
          </Section>

          <Section id="fractional" title="Fractional shares">
            <Bullets items={[
              "An admin splits a verified property into a set number of shares. Share price is the property price divided by that number.",
              "Buy shares on the Fractional page. If a single wallet buys all of a property’s shares, it receives the property token.",
              "List shares on the share market for other investors, or transfer them directly. Use PropVera to move shares, as a plain token transfer in your wallet does not update your recorded ownership.",
              "Dividends are paid in USDC, in proportion to shares held, when an admin sends them.",
              "You can return shares for a refund at the original share price only when an admin has enabled it for that property.",
            ]} />
          </Section>

          <Section id="partners" title="Listing as a partner">
            <p>
              Stage one is limited to approved real estate companies selling whole properties or offering
              them in shares. Email{" "}
              <a className="text-primary underline" href="mailto:anitherock44@gmail.com">anitherock44@gmail.com</a>{" "}
              to apply.
            </p>
            <Steps items={[
              "PropVera reviews and approves your company.",
              "Register your wallet on the Seller page.",
              "Upload a property image and enter its details and price.",
              "An admin verifies the listing. It then appears to buyers.",
              "For shares, an admin fractionalizes the property.",
            ]} />
            <p className="text-sm text-muted">
              Testnet note: company approval is not yet enforced by the contract, so any wallet can register
              as a seller. Listings still need admin verification before they can be bought.
            </p>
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

          <Section id="contracts" title="Contracts">
            <dl className="space-y-3">
              {contracts.map(([name, address]) => (
                <div key={name}>
                  <dt className="font-semibold">{name}</dt>
                  <dd>
                    <a
                      href={`https://explorer.cronos.org/testnet/address/${address}`}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-mono text-sm text-primary underline"
                    >
                      {address}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="security" title="Security and limitations">
            <Bullets items={[
              "The contracts use OpenZeppelin libraries, including reentrancy protection and safe token transfers.",
              "A property with fractional buyers or unsold shares cannot be delisted.",
              "The contracts have not had a professional audit. Do not use them with real funds.",
              "Admins and the owner are trusted roles. The owner can withdraw USDC held by the contract.",
              "A token on PropVera is not by itself a legal title. Legal ownership depends on agreements with the listing company and local law.",
            ]} />
          </Section>

          <Section id="developers" title="Running it locally">
            <p>You need Node.js 18 or newer and pnpm.</p>
            <pre className="overflow-x-auto rounded-lg bg-foreground p-4 text-sm text-background"><code>{`git clone https://github.com/rocknwa/Prop-Vera.git
cd Prop-Vera/smart-contract
npm install
npx hardhat test

cd ../frontend
pnpm install
cp .env.example .env.local
pnpm dev`}</code></pre>
          </Section>
        </main>
      </div>
    </>
  );
}
