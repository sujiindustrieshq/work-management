
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Settings as SettingsIcon, Bell, Target } from 'lucide-react';
import { toast } from 'sonner';

const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState('09:00');
  const [learningGoals, setLearningGoals] = useState({
    jee: true,
    coding: true,
    english: false,
    skills: true,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <>
      <Helmet>
        <title>Settings - Suji OS</title>
        <meta name="description" content="Customize your Suji OS learning experience with personalized settings." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              Settings
            </h1>
            <p className="text-muted-foreground mb-8">Customize your learning experience</p>

            <div className="space-y-6">
              <div className="bg-card/30 backdrop-blur-xl border border-border/40 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-foreground font-medium">Enable notifications</p>
                      <p className="text-sm text-muted-foreground">Receive updates about your progress</p>
                    </div>
                    <button
                      onClick={() => setNotifications(!notifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                        notifications ? 'bg-primary' : 'bg-muted'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                          notifications ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div>
                    <label htmlFor="reminder" className="block text-foreground font-medium mb-2">
                      Daily reminder time
                    </label>
                    <input
                      id="reminder"
                      type="time"
                      value={dailyReminder}
                      onChange={(e) => setDailyReminder(e.target.value)}
                      className="w-full px-4 py-3 bg-background/50 border border-border/40 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-card/30 backdrop-blur-xl border border-border/40 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-secondary" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground">Learning goals</h2>
                </div>

                <div className="space-y-3">
                  {Object.entries(learningGoals).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <button
                        onClick={() => setLearningGoals({ ...learningGoals, [key]: !value })}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                          value ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                            value ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSave}
                className="w-full py-3 px-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 active:scale-[0.98]"
              >
                Save settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsPage;
