
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Sparkles, Brain, TrendingUp, Target, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Suji OS - AI-powered learning platform</title>
        <meta name="description" content="Master IIT/JEE, coding, English, and essential skills with personalized AI mentoring and progress tracking." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <header className="border-b border-border/40 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Suji OS
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="px-4 py-2 text-foreground hover:text-primary transition-colors duration-200"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 active:scale-[0.98]"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.1),transparent_50%)]" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                  Your personal AI mentor for{' '}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    IIT/JEE, coding, and beyond
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                  Master competitive exams, programming skills, and English with personalized learning paths, AI-powered mentoring, and real-time progress tracking.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                  <Link
                    to="/signup"
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    Get started free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="w-full sm:w-auto px-8 py-4 bg-muted/50 text-foreground font-medium rounded-lg hover:bg-muted transition-all duration-200 active:scale-[0.98]"
                  >
                    Sign in
                  </Link>
                </div>

                <div className="bg-card/30 backdrop-blur-xl border border-border/40 rounded-2xl p-8 shadow-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 mb-4">
                        <Brain className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">AI-powered learning</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Get personalized study plans and instant answers from your AI mentor
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/20 mb-4">
                        <TrendingUp className="w-6 h-6 text-secondary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Progress tracking</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Monitor your growth across JEE, coding, English, and skills
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 mb-4">
                        <Target className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Personalized roadmaps</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Follow custom learning paths designed for your goals
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                  Ready to transform your learning?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Join students who are achieving their goals with Suji OS
                </p>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 active:scale-[0.98]"
                >
                  Start learning now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-border/40 py-8 bg-card/30 backdrop-blur-xl">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-foreground">Suji OS</span>
              </div>

              <p className="text-sm text-muted-foreground">
                © 2026 Suji OS. All rights reserved.
              </p>

              <div className="flex items-center gap-6">
                <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Privacy Policy
                </Link>
                <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomePage;
