
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { Clock, Activity, Target, GitCommit } from 'lucide-react';
import { Project } from '../../types';

interface AnalyticsTabProps {
  project: Project;
}

const AnalyticsTab: React.FC<AnalyticsTabProps> = ({ project }) => {
  const weeklyData = [
    { name: 'Mon', sessions: 2.5, commits: 3 },
    { name: 'Tue', sessions: 4.0, commits: 1 },
    { name: 'Wed', sessions: 3.2, commits: 5 },
    { name: 'Thu', sessions: 6.8, commits: 12 },
    { name: 'Fri', sessions: 4.1, commits: 4 },
    { name: 'Sat', sessions: 1.5, commits: 0 },
    { name: 'Sun', sessions: 0.5, commits: 1 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: 'Total Dev Time', val: '42.5h', sub: '+12% from last week', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Active Sessions', val: '18', sub: 'Average 2.3h / session', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Commits', val: '142', sub: '85th percentile', icon: GitCommit, color: 'text-purple-500', bg: 'bg-purple-50' },
          { label: 'Success Rate', val: '98.2%', sub: 'CI/CD pipeline stable', icon: Target, color: 'text-amber-500', bg: 'bg-amber-50' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-black mt-1">{stat.val}</p>
            <p className="text-[10px] text-gray-400 mt-1 font-medium">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg">Development Effort</h3>
              <p className="text-xs text-gray-400">Time spent per day this week (hours)</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold text-gray-500 uppercase">Focus</span>
              </div>
            </div>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px'}}
                  cursor={{stroke: '#2563eb', strokeWidth: 1}}
                />
                <Area type="monotone" dataKey="sessions" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSessions)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg">Git Activity</h3>
              <p className="text-xs text-gray-400">Commit frequency per day</p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-gray-500 uppercase">Commits</span>
            </div>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px'}}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="commits" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AnalyticsTab;
