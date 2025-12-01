import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout: React.FC = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-black">
      {/* 左侧菜单栏 */}
      <Sidebar />
      
      {/* 右侧内容区域 */}
      <div className="flex-1 relative overflow-hidden">
        {/* 背景装饰网格 */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px'
             }}>
        </div>
        
        {/* 页面内容 */}
        <div className="relative h-full w-full overflow-auto custom-scrollbar">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;

