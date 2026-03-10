import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const TermsOfService = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
        <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
      </Button>

      <h1 className="font-display text-3xl font-bold">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: March 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">1. Educational Purpose</h2>
          <p>This website and its content are provided for educational and informational purposes only. Nothing on this site constitutes investment advice, financial advice, trading advice, or any other sort of advice. You should not treat any of the website's content as such.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">2. No Guarantees</h2>
          <p>We do not guarantee any specific results or profits from using our educational materials. Trading forex and derivatives carries a high level of risk and may not be suitable for all investors. The possibility exists that you could sustain a loss of some or all of your initial investment.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">3. User Responsibility</h2>
          <p>You acknowledge that any trading decisions are your own responsibility. You should carefully consider your investment objectives, level of experience, and risk appetite before making any investment decisions. If in doubt, seek advice from an independent financial advisor.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">4. Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, and educational materials, is the property of KenneDyne Spot and is protected by applicable copyright laws. You may not reproduce or redistribute this content without written permission.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">5. Third-Party Links</h2>
          <p>This website may contain links to third-party websites or services. We are not responsible for the content, accuracy, or practices of any third-party sites. These links are provided for convenience and do not signify endorsement.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">6. Limitation of Liability</h2>
          <p>KenneDyne Spot shall not be liable for any loss or damage arising from your use of this website or reliance on any information provided herein. This includes, without limitation, any direct, indirect, incidental, or consequential damages.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">7. Changes to Terms</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the updated terms.</p>
        </section>
      </div>
    </div>
  </div>
);

export default TermsOfService;
