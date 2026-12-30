import type { Metadata } from "next";
import Link from "next/link";
import { NavbarClient } from "@/components/navbar-client";

export const metadata: Metadata = {
  title: "About | PropVera",
  description: "What PropVera is, how stage one works with approved real estate partners, and the roadmap.",
};

const problems = [
  ["High entry cost", "Buying property usually takes more money than most people can put into one asset."],
  ["Hard to sell", "A property can take months to sell, so money stays locked in."],
  ["Unclear records", "Ownership records are often fragmented and hard to check."],
  ["Distance", "Most buyers are limited to property they can visit and deal with in person."],
];

const partners = [
  {
    title: "Whole-property partners",
    body: "Real estate companies that sell complete properties. A buyer pays in USDC, the funds are held in the contract, and the property token moves to the buyer when they confirm.",
  },
  {
    title: "Fractional partners",
    body: "Companies and housing agencies that offer property in shares. Investors buy part of a property and can sell those shares to other investors on PropVera.",
  },
];

const roadmap = [
  {
    stage: "Foundation",
    status: "Complete",
    goal: "The core protocol, running on Cronos Testnet.",
    items: [
      "Smart contracts for listing, verification, purchase, fractional shares and share trading",
      "Web app for buyers, sellers and admins",
      "Property image uploads to IPFS",
      "Test USDC faucet",
    ],
  },
  {
    stage: "Stage 1: Approved partners",
    status: "Next",
    goal: "Only approved real estate companies can list assets.",
    items: [
      "Partner with 5 to 10 developers and agencies, for both whole and fractional sales",
      "Company vetting and on-chain approval of partner wallets",
      "Professional smart contract audit before real funds",
      "Gasless transactions and card or bank on-ramps",
      "AI assistant for onboarding and support",
      "CRO staking for a share of platform fees",
    ],
    target: "Targets: 50+ properties, 1,000+ investors, $2M to $10M in value locked.",
  },
  {
    stage: "Stage 2: Open platform",
    status: "Planned",
    goal: "Individual sellers can apply, with identity checks.",
    items: [
      "Seller registration with KYC and AML checks",
      "Randomly assigned inspectors, such as lawyers, to verify purchases",
      "Fractional shares usable as collateral in Cronos lending protocols",
      "AI property valuation",
      "Expansion to 5+ countries",
    ],
    target: "Targets: 500+ sellers, 5,000 to 10,000 investors, $10M to $40M in value locked.",
  },
  {
    stage: "Stage 3: Ecosystem",
    status: "Planned",
    goal: "Deeper liquidity for property shares.",
    items: [
      "Liquidity pools on Cronos exchanges",
      "Diversified property portfolio products",
      "Cross-chain access",
    ],
    target: "Targets: 20,000+ investors, $40M to $150M in value locked.",
  },
  {
    stage: "Stage 4: Community governance",
    status: "Planned",
    goal: "Token holders help run the platform.",
    items: [
      "PropVera DAO and governance token",
      "Voting on fees and platform settings",
      "Regulatory compliance in 20+ countries",
    ],
    target: "Targets: $150M to $500M+ in value locked.",
  },
];

export default function AboutPage() {
  return (
    <>
      <NavbarClient />
      <main className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-16">
          <header className="space-y-4">
            <h1 className="text-4xl font-bold text-balance sm:text-5xl">Property you can own in full or in part</h1>
            <p className="text-lg text-muted">
              PropVera is a real estate marketplace on Cronos. Properties are recorded as on-chain tokens,
              payments are made in USDC, and verified assets can be split into shares. It currently runs on
              Cronos Testnet with test funds only.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">The problem</h2>
            <dl className="grid gap-6 sm:grid-cols-2">
              {problems.map(([term, text]) => (
                <div key={term}>
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-1 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Stage one: approved partners only</h2>
            <p className="text-muted">
              We are starting with real estate companies rather than open listings. A company must be
              approved by PropVera before it can list, and each listing is still reviewed before it goes live.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {partners.map((p) => (
                <div key={p.title} className="rounded-lg border border-border bg-white p-5">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.body}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">
              Interested in listing? Email{" "}
              <a className="text-primary underline" href="mailto:anitherock44@gmail.com">anitherock44@gmail.com</a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Earning from shares</h2>
            <p className="text-muted">
              When income from a property, such as rent, is distributed, each shareholder receives USDC in
              proportion to the shares they hold. You can also offer your shares to other investors.
              Payouts have no fixed schedule, and neither income nor a sale is guaranteed.
            </p>
            <p>
              <Link href="/docs#dividends" className="text-primary underline">See how payouts are calculated</Link>
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold">Roadmap</h2>
            <ol className="space-y-10 border-l-2 border-border pl-6">
              {roadmap.map((r) => (
                <li key={r.stage} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-primary ${
                      r.status === "Complete" ? "bg-primary" : "bg-background"
                    }`}
                  />
                  <h3 className="text-lg font-semibold">{r.stage}</h3>
                  <p className="text-sm font-medium text-primary">{r.status}</p>
                  <p className="mt-2">{r.goal}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                    {r.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  {r.target && <p className="mt-2 text-sm text-muted">{r.target}</p>}
                </li>
              ))}
            </ol>
          </section>

          <p>
            For fees, contract addresses and step-by-step guides, read the{" "}
            <Link href="/docs" className="text-primary underline">documentation</Link>.
          </p>
        </div>
      </main>
    </>
  );
}
