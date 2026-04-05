import { motion, AnimatePresence } from 'framer-motion';
import { Play, Square, Terminal, Activity, ShieldAlert, Wifi, Database } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface LogEntry {
  timestamp: string;
  type: 'INFO' | 'WARNING' | 'ALERT';
  message: string;
}

export default function DDoSAttackSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [attackType, setAttackType] = useState('UDP Flood');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [data, setData] = useState<{ time: string; requests: number }[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        const newRequestCount = Math.floor(Math.random() * 500) + (isRunning ? 800 : 50);
        setData(prev => {
          const newData = [...prev, { time: new Date().toLocaleTimeString(), requests: newRequestCount }];
          return newData.slice(-20);
        });

        const logTypes: ('INFO' | 'WARNING' | 'ALERT')[] = ['INFO', 'WARNING', 'ALERT'];
        const messages = [
          `Incoming packet from 192.168.1.${Math.floor(Math.random() * 255)}`,
          `High traffic detected on port ${Math.floor(Math.random() * 65535)}`,
          `Potential ${attackType} detected!`,
          `Rate limiting applied to IP 45.23.11.${Math.floor(Math.random() * 255)}`
        ];

        setLogs(prev => [
          ...prev,
          {
            timestamp: new Date().toLocaleTimeString(),
            type: logTypes[Math.floor(Math.random() * logTypes.length)],
            message: messages[Math.floor(Math.random() * messages.length)]
          }
        ].slice(-50));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isRunning, attackType]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const startSimulation = () => {
    setIsRunning(true);
    setLogs([{ timestamp: new Date().toLocaleTimeString(), type: 'INFO', message: 'Simulation started...' }]);
  };

  const stopSimulation = () => {
    setIsRunning(false);
    setLogs(prev => [...prev, { timestamp: new Date().toLocaleTimeString(), type: 'INFO', message: 'Simulation stopped.' }]);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xl">
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-blue-600" />
          <span className="font-bold text-slate-900">DDoS Simulation Dashboard</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`} />
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            {isRunning ? 'System Under Attack' : 'System Stable'}
          </span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Attack Configuration</label>
            <select 
              value={attackType}
              onChange={(e) => setAttackType(e.target.value)}
              disabled={isRunning}
              className="w-full bg-white border border-slate-300 text-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option>UDP Flood</option>
              <option>SYN Flood</option>
              <option>HTTP GET Flood</option>
              <option>ICMP Echo Flood</option>
            </select>
          </div>

          <div className="flex gap-3">
            {!isRunning ? (
              <button
                onClick={startSimulation}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/20"
              >
                <Play className="w-4 h-4" /> Start Simulation
              </button>
            ) : (
              <button
                onClick={stopSimulation}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-600/20"
              >
                <Square className="w-4 h-4" /> Stop Simulation
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Activity className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Requests/s</span>
              </div>
              <div className="text-2xl font-mono font-bold text-blue-600">
                {isRunning ? Math.floor(Math.random() * 1000) + 1200 : 42}
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Wifi className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Bandwidth</span>
              </div>
              <div className="text-2xl font-mono font-bold text-purple-600">
                {isRunning ? (Math.random() * 10 + 15).toFixed(1) : 0.2} <span className="text-xs">Gbps</span>
              </div>
            </div>
          </div>
        </div>

        {/* Graph */}
        <div className="lg:col-span-2 bg-slate-50 p-4 rounded-lg border border-slate-200 min-h-[300px]">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-4">Real-time Traffic Analysis</label>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" hide />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                  itemStyle={{ color: '#2563eb' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="requests" 
                  stroke="#2563eb" 
                  fillOpacity={1} 
                  fill="url(#colorRequests)" 
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Logs */}
        <div className="lg:col-span-3 bg-slate-50 rounded-lg border border-slate-200 overflow-hidden">
          <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">System Logs</span>
          </div>
          <div className="p-4 h-48 overflow-y-auto font-mono text-xs space-y-1 bg-white">
            <AnimatePresence initial={false}>
              {logs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3"
                >
                  <span className="text-slate-400">[{log.timestamp}]</span>
                  <span className={
                    log.type === 'ALERT' ? 'text-red-600 font-bold' :
                    log.type === 'WARNING' ? 'text-yellow-600' :
                    'text-blue-600'
                  }>
                    {log.type}
                  </span>
                  <span className="text-slate-600">{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={logEndRef} />
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-blue-50 text-blue-600 text-[10px] text-center border-t border-slate-200 font-medium uppercase tracking-wider">
        ⚠️ This is a simulated environment for educational purposes. No real network traffic is generated.
      </div>
    </div>
  );
}
