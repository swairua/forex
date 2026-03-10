import { motion } from "framer-motion";
import { BookOpen, Users, Target, BarChart3, Brain, TrendingUp, Shield, Clock, MessageSquare, Wrench, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/Logo";
import heroImage from "@/assets/hero-trading.jpg";

const LINKS = {
  startLearning: "https://kennedynespot.com/strategy",
  accessTools: "https://one.exnesstrack.org/a/17eqnrbs54",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0, 0, 0.2, 1] as const },
  }),
};

const features = [
  { icon: BookOpen, title: "Structured Forex Learning Modules", desc: "Step-by-step curriculum from basics to advanced concepts" },
  { icon: Users, title: "Community-Based Learning", desc: "Learn alongside peers with accountability and support" },
  { icon: Target, title: "Strategy Development Sessions", desc: "Build your own trading framework with structured guidance" },
  { icon: BarChart3, title: "Risk Management Training", desc: "Learn to protect capital before chasing returns" },
];

const communityTopics = [
  { icon: TrendingUp, text: "Forex market basics — major pairs, sessions, volatility" },
  { icon: BarChart3, text: "Technical & fundamental analysis principles" },
  { icon: Shield, text: "Risk management frameworks" },
  { icon: Brain, text: "Trading discipline & consistency training" },
  { icon: Target, text: "Live chart breakdown sessions" },
  { icon: MessageSquare, text: "Peer discussion and accountability" },
];

const mentorBenefits = [
  { icon: Users, text: "Learn alongside other traders" },
  { icon: Clock, text: "Weekly educational sessions" },
  { icon: Target, text: "Structured trading framework" },
  { icon: MessageSquare, text: "Ongoing market discussions" },
  { icon: Wrench, text: "Access to recommended trading tools" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-900/90 dark:border-border/50 dark:bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-28 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Logo size="lg" />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={LINKS.startLearning} target="_blank" rel="noopener noreferrer">
                Start Learning
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-40 pb-16 md:pt-48 md:pb-24">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="container relative mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="flex justify-center mb-6">
            <Logo size="xl" />
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Structured Forex Education & Trading Community
            </span>
          </motion.div>

          <motion.h1
            className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            Learn Forex with a{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Structured System
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            A forex-focused educational community designed for beginners and intermediate traders
            who want to understand the market properly.
          </motion.p>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-base text-muted-foreground"
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
          >
            Learn how currency markets work, risk management principles, trading psychology,
            and structured strategy development — all within a supportive learning environment.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
          >
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 text-base font-semibold shadow-lg shadow-accent/25">
              <a href={LINKS.startLearning} target="_blank" rel="noopener noreferrer">
                Start Learning
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 px-8 text-base font-semibold">
              <a href={LINKS.accessTools} target="_blank" rel="noopener noreferrer">
                Access Learning Tools
              </a>
            </Button>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-xl border border-border/50 shadow-2xl shadow-primary/10"
            initial="hidden" animate="visible" variants={fadeUp} custom={5}
          >
            <img
              src={heroImage}
              alt="Professional forex trading dashboard showing candlestick charts and market data"
              className="w-full h-auto"
              loading="eager"
            />
          </motion.div>

          {/* Risk Disclaimer Banner */}
          <motion.div
            className="mx-auto mt-10 max-w-2xl rounded-lg border border-destructive/20 bg-destructive/5 p-4"
            initial="hidden" animate="visible" variants={fadeUp} custom={6}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
              <p className="text-left text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Risk Disclaimer:</strong> Trading forex and derivatives involves
                significant risk and may not be suitable for all investors. This website provides educational content
                only and does not provide investment advice, financial advice, or trading recommendations. Past
                performance is not indicative of future results.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              What You'll Get Access To
            </h2>
            <p className="mt-3 text-muted-foreground">Educational resources designed to build real understanding</p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
              >
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-card">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <f.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Focus Section */}
      <section className="border-y border-border/50 bg-secondary/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <h2 className="font-display text-3xl font-bold md:text-4xl">Community Focus</h2>
            <p className="mt-3 text-muted-foreground">
              This platform is designed for educational purposes to help traders build structured
              knowledge before participating in live markets.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            {communityTopics.map((item, i) => (
              <motion.div
                key={item.text}
                className="flex items-start gap-3 rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur-sm"
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
              >
                <item.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                <span className="text-sm text-foreground">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Mentor Support */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={0}
            >
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Team & Mentor Support
              </h2>
              <p className="mt-4 text-muted-foreground">
                Our goal is education, not financial promises. Learn within a structured environment
                built for long-term skill development.
              </p>
            </motion.div>

            <div className="space-y-3">
              {mentorBenefits.map((item, i) => (
                <motion.div
                  key={item.text}
                  className="flex items-center gap-3 rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur-sm"
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={fadeUp} custom={i + 1}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-y border-border/50 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]" />
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              🔵 Join the Forex Learning Community
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start learning with a structured approach today.
            </p>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
          >
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 text-base font-semibold shadow-lg shadow-accent/25 animate-pulse-glow">
              <a href={LINKS.startLearning} target="_blank" rel="noopener noreferrer">
                Start Learning
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 px-8 text-base font-semibold">
              <a href={LINKS.accessTools} target="_blank" rel="noopener noreferrer">
                Access Learning Tools
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Full Disclaimer */}
      <section className="bg-secondary/20 py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="rounded-lg border border-border/50 bg-card/50 p-6 backdrop-blur-sm">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Important Disclaimer
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              This website provides educational content only and does not provide investment advice,
              financial advice, trading advice, or recommendations. Trading forex and derivatives
              involves significant risk and may not be suitable for all investors. You should
              carefully consider whether trading is appropriate for you based on your experience and
              financial situation.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The content on this site is for informational and educational purposes only and should
              not be construed as professional financial advice. Any references to trading results
              are for educational illustration only and do not guarantee future performance. You
              could lose some or all of your invested capital. Do not trade with money you cannot
              afford to lose.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/90 dark:border-border/50 dark:bg-background py-10">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <Logo size="sm" />
                <span className="font-display font-bold text-white dark:text-foreground">
                  KenneDyne<span className="text-primary"> Spot</span>
                </span>
              </div>
              <p className="mt-3 text-xs text-gray-300 dark:text-muted-foreground">
                Forex-focused educational community for aspiring traders.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-white dark:text-foreground">Resources</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={LINKS.startLearning} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    Start Learning
                  </a>
                </li>
                <li>
                  <a href={LINKS.accessTools} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    Learning Tools
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-white dark:text-foreground">Legal</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link to="/privacy-policy" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-service" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/risk-disclosure" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    Risk Disclosure
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-white dark:text-foreground">Contact</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href="https://kennedynespot.com" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-300 dark:text-muted-foreground transition-colors hover:text-primary">
                    kennedynespot.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-700 dark:border-border/50 pt-6 text-center">
            <p className="text-xs text-gray-300 dark:text-muted-foreground">
              © {new Date().getFullYear()} KenneDyne Spot. All rights reserved. This website is for educational purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
