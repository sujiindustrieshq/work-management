
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const ComingSoonPage = () => {
  const location = useLocation();
  const pageName = location.pathname.slice(1).charAt(0).toUpperCase() + location.pathname.slice(2);

  return (
    <>
      <Helmet>
        <title>{`${pageName} - Suji OS`}</title>
        <meta name="description" content={`${pageName} feature coming soon to Suji OS.`} />
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Coming soon
          </h1>
          <p className="text-lg text-muted-foreground">
            We're working hard to bring you the {pageName.toLowerCase()} feature. Stay tuned for updates.
          </p>
        </div>
      </div>
    </>
  );
};

export default ComingSoonPage;
