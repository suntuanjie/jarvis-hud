import React, { useState, useRef } from 'react';
import { 
  RefreshCw, 
  FileCode, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Terminal,
  ShieldAlert
} from 'lucide-react';

// 模拟文件列表
const DEMO_FILES = [
  { id: 'refraction', name: '光的折射演示', path: '/demos/refraction/index.html' },
  { id: 'DNA', name: 'DNA结构演示', path: '/demos/DNA/index.html' },
  { id: 'fraction', name: '分子演示', path: '/demos/fraction/index.html' },
  { id: '3D-Chart', name: '3D-Chart演示', path: '/demos/chart/index.html' }
];

interface LogEntry {
  type: 'log' | 'warn' | 'error' | 'info';
  message: string;
  timestamp: string;
}

const HtmlViewer: React.FC = () => {
  const [currentFile, setCurrentFile] = useState(DEMO_FILES[0]);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showConsole, setShowConsole] = useState(false);
  const [isScriptsEnabled, setIsScriptsEnabled] = useState(true);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [iframeKey, setIframeKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const viewSizes = {
    desktop: 'w-full h-full',
    tablet: 'w-[768px] h-[1024px]',
    mobile: 'w-[375px] h-[667px]'
  };

  const handleRefresh = () => {
    setLogs([]);
    setIframeKey(prev => prev + 1);
  };

  const handleIframeLoad = () => {
    const iframe = iframeRef.current;
    if (!iframe || !iframe.contentWindow) return;

    try {
      const win = iframe.contentWindow as any;
      
      const originalLog = win.console.log;
      const originalWarn = win.console.warn;
      const originalError = win.console.error;

      const addLog = (type: LogEntry['type'], args: any[]) => {
        const message = args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
        ).join(' ');
        
        setLogs(prev => [...prev, {
          type,
          message,
          timestamp: new Date().toLocaleTimeString()
        }]);
      };

      win.console.log = (...args: any[]) => {
        addLog('log', args);
        if (originalLog) originalLog.apply(win.console, args);
      };
      
      win.console.warn = (...args: any[]) => {
        addLog('warn', args);
        if (originalWarn) originalWarn.apply(win.console, args);
      };

      win.console.error = (...args: any[]) => {
        addLog('error', args);
        if (originalError) originalError.apply(win.console, args);
      };

    } catch (e) {
      console.warn('无法注入控制台捕获脚本 (可能是跨域限制):', e);
      setLogs(prev => [...prev, {
        type: 'error',
        message: '无法连接到页面控制台 (Cross-Origin)',
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  };

  const sandboxAttr = `allow-same-origin allow-forms allow-popups allow-modals ${isScriptsEnabled ? 'allow-scripts' : ''}`;

  return (
    <div className="flex h-full bg-slate-900 text-cyan-500 overflow-hidden">
      
      {/* 左侧侧边栏 */}
      <div className="w-64 bg-slate-900/50 border-r border-cyan-500/20 flex flex-col">
        <div className="p-4 border-b border-cyan-500/20">
          <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
            <FileCode className="w-5 h-5" />
            页面展示
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="text-xs text-cyan-700 font-mono mb-2 px-2 uppercase">Local Files</div>
          {DEMO_FILES.map(file => (
            <button
              key={file.id}
              onClick={() => { setCurrentFile(file); handleRefresh(); }}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
                currentFile.id === file.id 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                  : 'hover:bg-cyan-500/10 text-cyan-600'
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-cyan-500/20 bg-slate-800/30">
          <div className="text-xs text-cyan-700 font-mono mb-3 uppercase flex items-center gap-1">
            <ShieldAlert className="w-3 h-3" />
            Security Context
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-cyan-500">启用脚本 (JS)</span>
            <button
              onClick={() => { setIsScriptsEnabled(!isScriptsEnabled); handleRefresh(); }}
              className={`relative w-10 h-5 rounded-full transition-colors ${
                isScriptsEnabled ? 'bg-cyan-500' : 'bg-slate-700'
              }`}
            >
              <div className={`absolute top-1 left-1 w-3 h-3 rounded-full bg-white transition-transform ${
                isScriptsEnabled ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
          <p className="text-[10px] text-cyan-700 leading-tight">
            {isScriptsEnabled ? '警告: 脚本已允许执行。' : '安全模式: 脚本已被浏览器沙箱拦截。'}
          </p>
        </div>
      </div>

      {/* 右侧主区域 */}
      <div className="flex-1 flex flex-col relative bg-slate-950">
        
        <div className="h-14 border-b border-cyan-500/20 flex items-center justify-between px-4 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-800 rounded-lg p-1 border border-cyan-500/20">
              <button onClick={() => setViewMode('desktop')} className={`p-1.5 rounded ${viewMode === 'desktop' ? 'bg-cyan-500/20 text-cyan-300' : 'text-cyan-700 hover:text-cyan-500'}`} title="Desktop">
                <Monitor className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('tablet')} className={`p-1.5 rounded ${viewMode === 'tablet' ? 'bg-cyan-500/20 text-cyan-300' : 'text-cyan-700 hover:text-cyan-500'}`} title="Tablet">
                <Tablet className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('mobile')} className={`p-1.5 rounded ${viewMode === 'mobile' ? 'bg-cyan-500/20 text-cyan-300' : 'text-cyan-700 hover:text-cyan-500'}`} title="Mobile">
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
            <div className="h-6 w-px bg-cyan-500/20 mx-2" />
            <span className="text-sm text-cyan-600 font-mono truncate max-w-[200px]">
              {currentFile.path}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleRefresh} 
              className="p-2 text-cyan-500 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-colors"
              title="Reload Frame"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setShowConsole(!showConsole)} 
              className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                showConsole ? 'bg-cyan-500/20 text-cyan-300' : 'text-cyan-500 hover:bg-cyan-500/10'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-mono hidden sm:inline">CONSOLE</span>
            </button>
          </div>
        </div>

        <div className="flex-1 relative overflow-auto flex justify-center bg-black/50 p-4">
          <div className={`${viewSizes[viewMode]} transition-all duration-300 bg-white shadow-[0_0_50px_rgba(0,255,255,0.1)] relative`}>
            <iframe
              key={iframeKey}
              ref={iframeRef}
              src={currentFile.path}
              className="w-full h-full border-none bg-white"
              sandbox={sandboxAttr}
              onLoad={handleIframeLoad}
              title="Preview"
            />
          </div>
        </div>

        {showConsole && (
          <div className="h-48 bg-slate-900 border-t border-cyan-500/30 flex flex-col absolute bottom-0 left-0 right-0 z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
            <div className="h-8 bg-slate-800/50 flex items-center justify-between px-4 border-b border-cyan-500/10">
              <span className="text-xs font-mono text-cyan-600">Console Output</span>
              <button onClick={() => setLogs([])} className="text-xs text-cyan-600 hover:text-cyan-400">Clear</button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 font-mono text-xs space-y-1 bg-black/80">
              {logs.length === 0 && (
                <div className="text-slate-600 italic p-2">Waiting for logs...</div>
              )}
              {logs.map((log, idx) => (
                <div key={idx} className={`flex gap-2 border-b border-white/5 pb-0.5 ${
                  log.type === 'error' ? 'text-red-400' : 
                  log.type === 'warn' ? 'text-yellow-400' : 
                  'text-cyan-100'
                }`}>
                  <span className="text-slate-500 select-none">[{log.timestamp}]</span>
                  <span className="break-all">{log.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default HtmlViewer;
