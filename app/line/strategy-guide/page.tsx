import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StrategyConceptChart from "@/components/StrategyConceptChart";
import { TRADING_STRATEGIES } from "@/lib/trading-strategies";

const pageUrl = "https://www.bulltalk.jp/line/strategy-guide";
const description =
  "Bulltalkで実践・検証している株式売買戦略の考え方、特徴、活用場面とリスクを模式図付きで解説します。";

export const metadata: Metadata = {
  title: "Bulltalk 売買戦略ガイド",
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "Bulltalk",
    title: "Bulltalk 売買戦略ガイド",
    description,
    url: pageUrl,
  },
};

export default function StrategyGuidePage() {
  return (
    <>
      <Header />
      <main id="strategy-guide">
        <section className="brand-hero brand-hero--quiet px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 font-inter text-[11px] font-bold tracking-[0.16em] text-gold sm:text-xs">
              BULLTALK TRADING STRATEGIES
            </p>
            <h1 className="text-3xl font-bold leading-snug sm:text-4xl">
              Bulltalk 売買戦略ガイド
            </h1>
            <p className="mt-4 text-base text-white/80 sm:text-lg">
              株式トレードの戦略と考え方
            </p>
            <span className="mt-5 inline-flex rounded-full border border-white/25 px-4 py-1 text-xs font-medium text-white/90">
              公式LINE登録特典
            </span>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white px-4 py-8 sm:py-10" aria-label="ガイドのご案内">
          <div className="mx-auto max-w-4xl">
            <div className="space-y-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              <p>
                Bulltalkでは、株価の値動きや市場の需給を分析し、複数の売買戦略を実際の取引を通じて検証しています。
              </p>
              <p>
                このページでは、主に短期売買で活用している戦略について、それぞれの考え方や特徴を解説します。
              </p>
            </div>
            <nav className="mt-7" aria-label="戦略別の目次">
              <p className="mb-3 text-sm font-bold text-navy">戦略を選ぶ</p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {TRADING_STRATEGIES.map((strategy) => (
                  <li key={strategy.id}>
                    <a
                      href={`#${strategy.id}`}
                      aria-label={`STRATEGY ${strategy.code} ${strategy.name}へ`}
                      className="flex h-full min-h-[64px] items-center gap-2 rounded-xl border border-slate-200 bg-offwhite px-3 py-3 text-sm leading-snug text-navy transition-colors hover:border-slate-400 hover:bg-light-navy"
                    >
                      <span className="shrink-0 font-inter text-xs font-bold text-[#88672d]">{strategy.code}</span>
                      <span className="font-medium">{strategy.navLabel}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <div className="bg-offwhite px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
            {TRADING_STRATEGIES.map((strategy) => (
              <section
                key={strategy.id}
                id={strategy.id}
                aria-labelledby={`${strategy.id}-heading`}
                className="card scroll-mt-24 p-5 sm:p-8"
              >
                <div className="mb-6 border-b border-slate-200 pb-5">
                  <p className="mb-2 font-inter text-xs font-bold tracking-widest text-[#88672d]">
                    STRATEGY {strategy.code}
                  </p>
                  <h2 id={`${strategy.id}-heading`} className="text-xl font-bold leading-relaxed text-navy sm:text-2xl">
                    {strategy.name}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {strategy.summary}
                  </p>
                </div>
                <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
                  <div className="space-y-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                    <div>
                      <h3 className="mb-2 text-base font-bold text-navy">戦略の考え方</h3>
                      <div className="space-y-3">
                        {strategy.principles.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-2 text-base font-bold text-navy">向いている相場</h3>
                      <p>{strategy.suitableMarket}</p>
                    </div>
                    <div className="rounded-r-xl border-l-2 border-gold bg-light-gold px-4 py-3">
                      <h3 className="mb-1 text-base font-bold text-navy">注意点</h3>
                      <p className="text-sm leading-7">{strategy.caution}</p>
                    </div>
                  </div>
                  <StrategyConceptChart
                    kind={strategy.chartKind}
                    id={strategy.id}
                    title={`${strategy.name}の模式図`}
                    description={strategy.chartDescription}
                  />
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="border-y border-slate-200 bg-white px-4 py-12" aria-labelledby="trade-results-heading">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="trade-results-heading" className="section-title text-center">実際の取引結果をチェック</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Bulltalkでは、これらの売買戦略を実際の株式取引を通じて検証し、取引結果や振り返りをInstagram・Xで公開しています。
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { name: "Instagram", href: "https://www.instagram.com/bulltalk_jp" },
                { name: "X", href: "https://x.com/bulltalk_jp" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy inline-flex min-h-[52px] items-center justify-center gap-3 px-4 py-3 text-sm"
                >
                  {social.name}で取引結果を見る
                  <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-offwhite px-4 py-10" aria-labelledby="guide-disclaimer-heading">
          <div className="mx-auto max-w-4xl text-sm leading-7 text-slate-600">
            <h2 id="guide-disclaimer-heading" className="mb-3 text-base font-bold text-navy">免責事項</h2>
            <p>
              本ページは、株式投資に関する一般的な知識および売買戦略の考え方を紹介することを目的としています。特定の金融商品の売買を推奨するものではありません。
            </p>
            <p className="mt-3">
              紹介している戦略は検証中のものであり、収益性や将来の運用成果を保証するものではありません。株式取引には元本割れ等のリスクがあります。投資判断はご自身の判断と責任で行ってください。
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
