import React from 'react';
import { BarChart3, TrendingUp, Activity, PieChart } from 'lucide-react';

const Analytics: React.FC = () => {
  const chartData = [
    { label: '周一', value: 65 },
    { label: '周二', value: 78 },
    { label: '周三', value: 90 },
    { label: '周四', value: 72 },
    { label: '周五', value: 85 },
    { label: '周六', value: 55 },
    { label: '周日', value: 48 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
          数据分析
        </h1>
        <p className="text-cyan-600">实时数据监控与可视化分析</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: '总用户数', value: '12,459', change: '+12.5%', icon: Activity, color: 'cyan' },
          { title: '活跃会话', value: '3,251', change: '+8.2%', icon: TrendingUp, color: 'green' },
          { title: '转化率', value: '24.8%', change: '+3.1%', icon: PieChart, color: 'purple' },
        ].map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${metric.color}-500/20`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-400`} />
                </div>
                <span className="text-sm text-green-400 font-semibold">{metric.change}</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
              <div className="text-sm text-cyan-700">{metric.title}</div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-cyan-300">每周活动趋势</h2>
          </div>
          <div className="text-sm text-cyan-700">最近7天</div>
        </div>
        
        {/* Simple Bar Chart */}
        <div className="flex items-end gap-4 h-64">
          {chartData.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-slate-800 rounded-t-xl overflow-hidden relative" style={{ height: '100%' }}>
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-xl transition-all duration-500 hover:from-cyan-400 hover:to-blue-400 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]"
                  style={{ height: `${item.value}%` }}
                >
                  <div className="absolute top-2 left-0 right-0 text-center text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.value}%
                  </div>
                </div>
              </div>
              <div className="text-xs text-cyan-700 font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-cyan-300 mb-4">详细数据</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyan-500/20">
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">指标</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">当前值</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">变化</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-cyan-400">状态</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {[
                { metric: 'CPU使用率', value: '42%', change: '-5%', status: 'normal' },
                { metric: '内存使用', value: '6.2GB', change: '+0.3GB', status: 'normal' },
                { metric: '网络流量', value: '1.2TB', change: '+15%', status: 'high' },
                { metric: '请求响应时间', value: '124ms', change: '-8ms', status: 'good' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                  <td className="py-3 px-4 text-cyan-300">{row.metric}</td>
                  <td className="py-3 px-4 text-white font-semibold">{row.value}</td>
                  <td className={`py-3 px-4 ${row.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {row.change}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      row.status === 'good' ? 'bg-green-500/20 text-green-400' :
                      row.status === 'high' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-cyan-500/20 text-cyan-400'
                    }`}>
                      {row.status === 'good' ? '优秀' : row.status === 'high' ? '偏高' : '正常'}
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

export default Analytics;

