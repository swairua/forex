import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
        <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
      </Button>

      <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: March 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">1. Information We Collect</h2>
          <p>We may collect information you provide directly, such as your name and email address when you sign up for our educational services. We also collect standard web analytics data including IP addresses, browser type, pages visited, and time spent on the site.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">2. How We Use Your Information</h2>
          <p>We use collected information to provide and improve our educational services, send relevant educational content and updates, communicate with you about your account, and comply with legal obligations.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">3. Cookies & Tracking</h2>
          <p>This website uses cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookies through your browser settings.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">4. Third-Party Services</h2>
          <p>We may use third-party services including analytics providers, advertising platforms (such as Google Ads and Facebook Ads), and partner platforms. These services may collect information about your online activities. We encourage you to review their respective privacy policies.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">5. Data Security</h2>
          <p>We implement reasonable security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">6. Your Rights</h2>
          <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us. You may also opt out of marketing communications at any time.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">7. Contact</h2>
          <p>For privacy-related inquiries, please visit <a href="https://kennedynespot.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">kennedynespot.com</a>.</p>
        </section>
      </div>
    </div>
  </div>
);

export default PrivacyPolicy;
