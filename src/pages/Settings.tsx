import React, { useState } from 'react';
import { Settings as SettingsIcon, Palette, Bell, Lock, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [theme, setTheme] = useState('dark');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
          设置
        </h1>
        <p className="text-cyan-600">系统配置与个性化选项</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Appearance */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-purple-500/20">
              <Palette className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold text-cyan-300">外观</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-cyan-700 mb-2 block">主题</label>
              <div className="grid grid-cols-3 gap-3">
                {['dark', 'light', 'auto'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`py-3 px-4 rounded-xl border transition-all duration-300 ${
                      theme === t
                        ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                        : 'border-cyan-500/20 bg-slate-800/50 text-cyan-700 hover:border-cyan-500/40'
                    }`}
                  >
                    {t === 'dark' ? '深色' : t === 'light' ? '浅色' : '自动'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-cyan-500/20">
              <Bell className="w-6 h-6 text-cyan-400" />
            </div>
            <h2 className="text-xl font-bold text-cyan-300">通知</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-cyan-500/10">
              <div>
                <div className="text-white font-medium mb-1">启用通知</div>
                <div className="text-sm text-cyan-700">接收系统更新和警报</div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                  notifications ? 'bg-cyan-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-300 ${
                    notifications ? 'translate-x-8' : 'translate-x-1'
                  }`}
                ></div>
              </button>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-white font-medium mb-1">自动保存</div>
                <div className="text-sm text-cyan-700">自动保存工作进度</div>
              </div>
              <button
                onClick={() => setAutoSave(!autoSave)}
                className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                  autoSave ? 'bg-cyan-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-300 ${
                    autoSave ? 'translate-x-8' : 'translate-x-1'
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-green-500/20">
              <Lock className="w-6 h-6 text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-cyan-300">安全</h2>
          </div>
          
          <div className="space-y-3">
            {[
              { label: '双因素认证', value: '已启用', status: 'active' },
              { label: '会话超时', value: '30分钟', status: 'normal' },
              { label: '最后登录', value: '2024-12-01 10:24', status: 'normal' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-cyan-500/10 last:border-0">
                <span className="text-cyan-700">{item.label}</span>
                <span className={`font-semibold ${
                  item.status === 'active' ? 'text-green-400' : 'text-cyan-300'
                }`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Language */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-orange-500/20">
              <Globe className="w-6 h-6 text-orange-400" />
            </div>
            <h2 className="text-xl font-bold text-cyan-300">语言与区域</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-cyan-700 mb-2 block">界面语言</label>
              <select className="w-full py-3 px-4 rounded-xl border border-cyan-500/20 bg-slate-800/50 text-cyan-300 focus:outline-none focus:border-cyan-500/50 transition-colors">
                <option>简体中文</option>
                <option>English</option>
                <option>日本語</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm text-cyan-700 mb-2 block">时区</label>
              <select className="w-full py-3 px-4 rounded-xl border border-cyan-500/20 bg-slate-800/50 text-cyan-300 focus:outline-none focus:border-cyan-500/50 transition-colors">
                <option>UTC+8 北京时间</option>
                <option>UTC+0 格林威治时间</option>
                <option>UTC-5 东部时间</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <button className="px-6 py-3 rounded-xl border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300">
            重置
          </button>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300">
            保存更改
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

