
import React from 'react';
import { Helmet } from 'react-helmet';
import { Bot } from 'lucide-react';
import IntegratedAiChat from '@/components/integrated-ai-chat.jsx';

const AIMentorPage = () => {
  return (
    <>
      <Helmet>
        <title>AI Mentor - Suji OS</title>
        <meta name="description" content="Chat with your personal AI mentor for guidance on JEE, coding, English, and skill development." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground" style={{ letterSpacing: '-0.02em' }}>
                  AI Mentor
                </h1>
              </div>
              <p className="text-muted-foreground">
                Get personalized guidance for IIT/JEE preparation, coding, English learning, and skill development
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-xl border border-border/40 rounded-2xl overflow-hidden shadow-lg h-[calc(100vh-16rem)]">
              <IntegratedAiChat />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIMentorPage;
