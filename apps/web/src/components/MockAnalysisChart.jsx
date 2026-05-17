
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const MockAnalysisChart = ({ mockTests }) => {
  if (!mockTests || mockTests.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center glassmorphic rounded-2xl text-muted-foreground">
        No mock test data available yet.
      </div>
    );
  }

  const lineData = mockTests.map(test => ({
    name: `Mock ${test.mockNumber}`,
    score: test.totalScore
  }));

  const latestTest = mockTests[mockTests.length - 1];
  const barData = [
    { name: 'Physics', score: latestTest.physicsScore || 0 },
    { name: 'Chemistry', score: latestTest.chemistryScore || 0 },
    { name: 'Math', score: latestTest.mathScore || 0 }
  ];

  const pieData = [
    { name: 'Silly Mistakes', value: latestTest.sillyMistakes || 0 },
    { name: 'Concept', value: latestTest.conceptMistakes || 0 },
    { name: 'Time Mgmt', value: latestTest.timeManagementIssues || 0 }
  ].filter(d => d.value > 0);

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--destructive))'];

  return (
    <div className="space-y-8">
      <div className="glassmorphic rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-6">Score Progression</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glassmorphic rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-6">Latest Subject Performance</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="score" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glassmorphic rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-6">Error Distribution</h3>
          {pieData.length > 0 ? (
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
              No errors logged for latest test.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MockAnalysisChart;
