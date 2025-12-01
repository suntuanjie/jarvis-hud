import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Shield, Cpu, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: '系统运行时间', value: '99.9%', icon: TrendingUp, color: 'from-green-400 to-emerald-600' },
    { label: '活跃进程', value: '47', icon: Cpu, color: 'from-cyan-400 to-blue-600' },
    { label: '安全级别', value: 'MAX', icon: Shield, color: 'from-purple-400 to-pink-600' },
    { label: '性能指数', value: '98', icon: Zap, color: 'from-orange-400 to-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">
      {/* Header */}
      <div className="mb-12 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-2">
              欢迎回来
            </h1>
            <p className="text-cyan-600 text-lg">系统已准备就绪，所有功能正常运行</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-light text-cyan-300">
              {time.toLocaleTimeString('zh-CN')}
            </div>
            <div className="text-sm text-cyan-700 mt-1">
              {time.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
        
        {/* 进度条装饰 */}
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full animate-shimmer" 
               style={{ width: '100%', backgroundSize: '200% 100%' }}></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* 光效背景 */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-xs font-mono text-cyan-600 opacity-50">
                    #{String(index + 1).padStart(2, '0')}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm text-cyan-700 font-medium">{stat.label}</div>
              </div>
              
              {/* 悬停光效线 */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          );
        })}
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* JARVIS HUD Card */}
        <Link to="/jarvis" className="group">
          <div className="relative bg-gradient-to-br from-cyan-950/50 to-blue-950/30 backdrop-blur-lg border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] overflow-hidden">
            {/* 背景动画 */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-500"></div>
            
            {/* 网格装饰 */}
            <div className="absolute inset-0 opacity-10" 
                 style={{
                   backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)',
                   backgroundSize: '30px 30px'
                 }}>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors">
                    JARVIS HUD
                  </h3>
                  <p className="text-cyan-700 mb-4">
                    手势控制的3D地球交互系统
                  </p>
                </div>
                <ArrowRight className="w-6 h-6 text-cyan-500 group-hover:translate-x-1 transition-transform" />
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(0,255,0,0.8)]"></div>
                <span className="text-xs text-cyan-600 font-mono">已激活 | 实时追踪</span>
              </div>
            </div>
          </div>
        </Link>

        {/* More Features Card */}
        <div className="relative bg-gradient-to-br from-purple-950/50 to-pink-950/30 backdrop-blur-lg border border-purple-500/30 rounded-2xl p-8 hover:border-purple-500/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-purple-300 mb-2">
              更多功能
            </h3>
            <p className="text-purple-700 mb-4">
              数据分析、系统监控等功能正在开发中...
            </p>
            
            <div className="space-y-2">
              {['数据可视化', '实时监控', '智能分析'].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-purple-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Log */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-cyan-300">系统日志</h3>
          <div className="text-xs text-cyan-700 font-mono">实时更新</div>
        </div>
        
        <div className="space-y-2 font-mono text-sm max-h-48 overflow-auto custom-scrollbar">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="text-cyan-700 hover:text-cyan-500 hover:bg-cyan-500/5 px-2 py-1 rounded transition-colors">
              <span className="text-cyan-600 opacity-50">[{time.toLocaleTimeString()}]</span>
              {' '}
              <span className="text-green-500">✓</span>
              {' '}
              Module #{String(Math.floor(Math.random() * 100)).padStart(3, '0')} initialized successfully
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

