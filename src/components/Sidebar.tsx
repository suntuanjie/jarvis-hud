import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Globe, Activity, Cpu, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  path: string;
  icon: React.ComponentType<any>;
}

const menuItems: MenuItem[] = [
  { id: 'home', name: '主控台', path: '/', icon: Home },
  { id: 'jarvis', name: 'JARVIS HUD', path: '/jarvis', icon: Globe },
  { id: 'analytics', name: '数据分析', path: '/analytics', icon: Activity },
  { id: 'system', name: '系统监控', path: '/system', icon: Cpu },
  { id: 'settings', name: '设置', path: '/settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div 
      className={`relative h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-black border-r border-cyan-500/30 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* 背景光效 */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
      
      {/* Logo区域 */}
      <div className="relative p-6 border-b border-cyan-500/20">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex-1">
              <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-tight">
                UNITE
              </h1>
              <p className="text-xs text-cyan-600 mt-1 font-light">HUD System v2.0</p>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all duration-200 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] group"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
            )}
          </button>
        </div>
      </div>

      {/* 菜单列表 */}
      <nav className="relative p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`
                group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 overflow-hidden
                ${isActive 
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 shadow-[0_0_20px_rgba(0,255,255,0.2)]' 
                  : 'text-cyan-600 hover:text-cyan-400 hover:bg-cyan-500/10'
                }
              `}
            >
              {/* 激活状态的光效条 */}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-cyan-500 to-blue-500 rounded-r-full shadow-[0_0_10px_rgba(0,255,255,0.5)]">
                  <div className="absolute inset-0 bg-cyan-400 blur-sm opacity-50 animate-pulse" />
                </div>
              )}
              
              {/* 悬停光效 */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/0 to-transparent group-hover:via-cyan-400/5 transition-all duration-500" />
              
              {/* 图标 */}
              <div className={`
                relative z-10 p-2 rounded-lg transition-all duration-300
                ${isActive 
                  ? 'bg-cyan-500/20 shadow-[0_0_10px_rgba(0,255,255,0.3)]' 
                  : 'bg-slate-800/50 group-hover:bg-cyan-500/10'
                }
              `}>
                <Icon className={`
                  w-5 h-5 transition-all duration-300
                  ${isActive ? 'text-cyan-300' : 'text-cyan-600 group-hover:text-cyan-400'}
                `} />
              </div>
              
              {/* 文字 */}
              {!collapsed && (
                <span className={`
                  relative z-10 font-medium transition-all duration-300
                  ${isActive ? 'text-cyan-300 font-semibold' : 'group-hover:translate-x-1'}
                `}>
                  {item.name}
                </span>
              )}
              
              {/* 激活指示器 */}
              {isActive && !collapsed && (
                <div className="ml-auto">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,255,255,0.8)] animate-pulse" />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        {!collapsed && (
          <div className="mt-4 p-3 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(0,255,0,0.8)] animate-pulse" />
              <span className="text-xs text-cyan-400 font-semibold">系统在线</span>
            </div>
            <div className="text-[10px] text-cyan-700 font-mono">
              Uptime: 99.9% | Latency: 12ms
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

