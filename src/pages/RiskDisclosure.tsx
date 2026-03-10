import { Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const RiskDisclosure = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
        <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
      </Button>

      <div className="mb-6 flex items-center gap-3">
        <AlertTriangle className="h-8 w-8 text-destructive" />
        <h1 className="font-display text-3xl font-bold">Risk Disclosure</h1>
      </div>
      <p className="text-sm text-muted-foreground">Last updated: March 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
          <p className="font-semibold text-foreground">
            Trading foreign exchange (forex) and contracts for difference (CFDs) on margin carries a high level of risk and may not be suitable for all investors.
          </p>
        </div>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">High Risk Investment</h2>
          <p>Trading forex and derivatives involves substantial risk of loss and is not appropriate for all investors. The high degree of leverage can work against you as well as for you. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite. The possibility exists that you could sustain a loss of some or all of your initial investment, and therefore you should not invest money that you cannot afford to lose.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">No Financial Advice</h2>
          <p>The content provided on this website is for educational and informational purposes only. It should not be considered as financial, investment, or trading advice. We are not registered financial advisors, and no information presented here should be interpreted as a recommendation to buy or sell any financial instrument.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Past Performance</h2>
          <p>Past performance is not indicative of future results. Any trading results or examples referenced on this website are for educational illustration purposes only and do not represent actual trades or guarantee future performance. Individual results will vary.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Your Responsibility</h2>
          <p>You are solely responsible for your own trading decisions. Before placing any real trades, we strongly recommend that you consult with a qualified independent financial advisor and ensure you fully understand the risks involved. Only trade with money you can afford to lose.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Affiliate & Partner Disclosure</h2>
          <p>This website may contain affiliate links to third-party brokers and trading platforms. We may receive compensation if you open an account through these links. This does not affect our educational content, and we encourage all users to conduct their own research before choosing any broker or platform.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Regulatory Notice</h2>
          <p>Forex trading regulations vary by jurisdiction. It is your responsibility to ensure that your trading activities comply with the laws and regulations of your country or region. Some products and services may not be available in all jurisdictions.</p>
        </section>
      </div>
    </div>
  </div>
);

export default RiskDisclosure;
