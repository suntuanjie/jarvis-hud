import React, { useState, useEffect } from 'react';
import { Cpu, HardDrive, Wifi, Zap, AlertCircle, CheckCircle } from 'lucide-react';

const System: React.FC = () => {
  const [cpuUsage, setCpuUsage] = useState(42);
  const [memUsage, setMemUsage] = useState(67);
  const [diskUsage, setDiskUsage] = useState(54);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() - 0.5) * 10)));
      setMemUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() - 0.5) * 5)));
      setDiskUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() - 0.5) * 2)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const processes = [
    { name: 'Unity Renderer', cpu: 23.4, mem: 1024, status: 'running' },
    { name: 'MediaPipe Vision', cpu: 15.2, mem: 512, status: 'running' },
    { name: 'Three.js Engine', cpu: 8.7, mem: 256, status: 'running' },
    { name: 'WebSocket Server', cpu: 2.1, mem: 128, status: 'running' },
    { name: 'Background Sync', cpu: 0.5, mem: 64, status: 'idle' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
          系统监控
        </h1>
        <p className="text-cyan-600">实时系统资源与性能监控</p>
      </div>

      {/* Resource Monitors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'CPU使用率', value: cpuUsage, icon: Cpu, color: 'cyan', unit: '%' },
          { label: '内存占用', value: memUsage, icon: HardDrive, color: 'purple', unit: '%' },
          { label: '磁盘I/O', value: diskUsage, icon: Zap, color: 'orange', unit: '%' },
        ].map((resource, idx) => {
          const Icon = resource.icon;
          const isHigh = resource.value > 80;
          const isWarning = resource.value > 60 && resource.value <= 80;
          
          return (
            <div key={idx} className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-${resource.color}-500/20`}>
                    <Icon className={`w-6 h-6 text-${resource.color}-400`} />
                  </div>
                  <h3 className="text-lg font-bold text-cyan-300">{resource.label}</h3>
                </div>
                {isHigh && <AlertCircle className="w-5 h-5 text-red-400 animate-pulse" />}
                {!isHigh && !isWarning && <CheckCircle className="w-5 h-5 text-green-400" />}
              </div>
              
              <div className="text-4xl font-black text-white mb-3">
                {resource.value.toFixed(1)}{resource.unit}
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`absolute top-0 left-0 h-full rounded-full transition-all duration-500 ${
                    isHigh ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                    isWarning ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                    'bg-gradient-to-r from-cyan-500 to-blue-500'
                  }`}
                  style={{ width: `${resource.value}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                </div>
              </div>
              
              <div className="mt-2 text-xs text-cyan-700">
                {isHigh ? '⚠️ 使用率偏高' : isWarning ? '⚡ 使用率中等' : '✓ 运行正常'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Network Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Wifi className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-cyan-300">网络状态</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { label: '下载速度', value: '125.3 MB/s', status: 'good' },
              { label: '上传速度', value: '48.7 MB/s', status: 'good' },
              { label: '延迟', value: '12 ms', status: 'excellent' },
              { label: '丢包率', value: '0.02%', status: 'excellent' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-cyan-500/10 last:border-0">
                <span className="text-cyan-700">{item.label}</span>
                <span className="text-white font-bold font-mono">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Info */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-cyan-300 mb-6">系统信息</h2>
          
          <div className="space-y-4 font-mono text-sm">
            {[
              { label: '操作系统', value: 'UNITE HUD OS v2.0' },
              { label: '内核版本', value: '5.15.0-LTS' },
              { label: '运行时间', value: '15天 8小时' },
              { label: '进程数', value: '247 个' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-cyan-500/10 last:border-0">
                <span className="text-cyan-700">{item.label}</span>
                <span className="text-cyan-300">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process List */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-cyan-300 mb-4">运行进程</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyan-500/20">
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">进程名称</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">CPU %</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">内存 (MB)</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">状态</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {processes.map((proc, idx) => (
                <tr key={idx} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                  <td className="py-3 px-4 text-cyan-300">{proc.name}</td>
                  <td className="py-3 px-4 text-white">{proc.cpu.toFixed(1)}%</td>
                  <td className="py-3 px-4 text-white">{proc.mem} MB</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                      proc.status === 'running' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-cyan-500/20 text-cyan-400'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        proc.status === 'running' ? 'bg-green-400 animate-pulse' : 'bg-cyan-400'
                      }`}></div>
                      {proc.status === 'running' ? '运行中' : '空闲'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default System;

