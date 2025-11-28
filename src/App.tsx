import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, MathUtils, Euler, AdditiveBlending, BackSide } from 'three';
import { Sphere } from '@react-three/drei';
import { FilesetResolver, HandLandmarker, HandLandmarkerResult } from '@mediapipe/tasks-vision';
import { Scan, Activity, Globe, Cpu, Wifi, Battery, LocateFixed } from 'lucide-react';

// --- Constants & Config ---
const MP_MODEL_ASSET_PATH = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const MP_WASM_PATH = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm';
const EARTH_TEXTURE_URL = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg';

const CONTINENTS = [
  { name: '北美洲 (North America)', range: [-2.5, -1.5] },
  { name: '亚洲 (Asia)', range: [0.5, 2.5] },
  { name: '欧洲 (Europe)', range: [-0.5, 0.5] },
  { name: '非洲 (Africa)', range: [-1.0, 0.0] },
  { name: '南美洲 (South America)', range: [-2.0, -1.0] },
  { name: '太平洋 (Pacific Ocean)', range: [2.5, 3.5] }, // Simplified logic
];

// --- Types ---
// type HandMode = 'IDLE' | 'ROTATING' | 'SCALING' | 'DRAGGING';

// --- Helper Functions ---
const getDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};

// --- Components ---

const Earth3D = ({ 
  handDataRef, 
  onContinentChange 
}: { 
  handDataRef: React.MutableRefObject<HandLandmarkerResult | null>,
  onContinentChange: (name: string) => void
}) => {
  const earthRef = useRef<any>(null);
  const cloudsRef = useRef<any>(null);
  const [texture] = useLoader(TextureLoader, [EARTH_TEXTURE_URL]);
  
  // Local state for smooth interpolation
  const targetRotation = useRef(new Euler(0, 0, 0));
  const targetScale = useRef(1.5);
  const lastHandPos = useRef<{x: number, y: number} | null>(null);

  useFrame((state) => {
    if (!earthRef.current) return;

    // 1. Auto Rotation (Idle)
    earthRef.current.rotation.y += 0.001;
    cloudsRef.current.rotation.y += 0.0015;

    const results = handDataRef.current;
    
    if (results && results.landmarks.length > 0) {
      // 修正逻辑：不依赖 handedness 标签，而是根据屏幕位置判断
      // 屏幕左侧对应地球 (用户左手 -> 摄像头画面右侧 x > 0.5)
      // 注意：因为画面镜像了，原始数据的 x > 0.5 会出现在屏幕左侧
      
      let controllingHandIdx = -1;
      
      results.landmarks.forEach((landmarks, idx) => {
        const wrist = landmarks[0];
        // 如果手腕在原始画面右侧 (x > 0.5)，镜像后在屏幕左侧 -> 控制地球
        if (wrist.x > 0.5) {
          controllingHandIdx = idx;
        }
      });

      if (controllingHandIdx !== -1) {
        const landmarks = results.landmarks[controllingHandIdx];
        
        // --- Rotation Logic (Palm Position) ---
        // Wrist is index 0
        const wrist = landmarks[0];
        
        if (lastHandPos.current) {
          // x 需要反向，因为镜像了
          const dx = lastHandPos.current.x - wrist.x; 
          const dy = wrist.y - lastHandPos.current.y; // y 轴通常不需要反向，除非习惯飞机摇杆
          
          // Apply rotation based on movement
          targetRotation.current.y += dx * 8; // 增加灵敏度
          targetRotation.current.x += dy * 8;
        }
        lastHandPos.current = { x: wrist.x, y: wrist.y };

        // --- Scaling Logic (Thumb + Index Pinch) ---
        const thumbTip = landmarks[4];
        const indexTip = landmarks[8];
        const dist = getDistance(thumbTip, indexTip);
        
        // Threshold for "open" vs "pinch" isn't strict here, we map distance directly to scale change
        // But to be stable, let's look for relative change
        if (dist > 0.1) { // If fingers are somewhat apart, use for scaling
           // Map 0.05 - 0.3 to Scale 1.0 - 3.0
           const targetS = MathUtils.clamp((dist - 0.05) * 8 + 1, 1, 3.5);
           targetScale.current = MathUtils.lerp(targetScale.current, targetS, 0.1);
        }
      } else {
        lastHandPos.current = null;
      }
    } else {
      lastHandPos.current = null;
    }

    // Apply Smooth Interpolation
    earthRef.current.rotation.y = MathUtils.lerp(earthRef.current.rotation.y, targetRotation.current.y + state.clock.getElapsedTime() * 0.05, 0.05);
    earthRef.current.rotation.x = MathUtils.lerp(earthRef.current.rotation.x, targetRotation.current.x, 0.05);
    earthRef.current.scale.setScalar(MathUtils.lerp(earthRef.current.scale.x, targetScale.current, 0.1));
    
    // Match cloud rotation/scale
    cloudsRef.current.rotation.copy(earthRef.current.rotation);
    cloudsRef.current.scale.copy(earthRef.current.scale).multiplyScalar(1.02);

    // Determine facing continent
    const rotY = earthRef.current.rotation.y % (Math.PI * 2);
    const normalizedRot = rotY > 0 ? rotY : (Math.PI * 2 + rotY);
    // Map rotation to approx longitude (simplified)
    // Very rough approximation for demo visual feedback
    // In a real app, we'd raycast to the surface coordinates.
    // Just cycling through array for effect based on rotation speed/position
    const index = Math.floor(((normalizedRot / (Math.PI * 2)) * CONTINENTS.length)) % CONTINENTS.length;
    if (CONTINENTS[index]) {
        onContinentChange(CONTINENTS[index].name);
    }
  });

  return (
    <group position={[-2, 0, 0]}> 
       {/* Core Earth */}
      <Sphere ref={earthRef} args={[1, 64, 64]}>
        <meshStandardMaterial 
          map={texture} 
          color="#00ffff"
          emissive="#004444"
          emissiveIntensity={0.2}
          roughness={0.4}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
        {/* Wireframe Overlay */}
        <Sphere args={[1.001, 32, 32]}>
          <meshBasicMaterial color="#00ffff" wireframe transparent opacity={0.15} />
        </Sphere>
      </Sphere>

      {/* Atmosphere Glow */}
      <Sphere ref={cloudsRef} args={[1.02, 64, 64]}>
         <meshBasicMaterial color="#00ffff" transparent opacity={0.1} side={BackSide} blending={AdditiveBlending} />
      </Sphere>
      
      {/* Rings */}
      <group rotation={[Math.PI / 3, 0, 0]}>
         <mesh>
            <torusGeometry args={[1.6, 0.02, 16, 100]} />
            <meshBasicMaterial color="#00ffff" transparent opacity={0.3} />
         </mesh>
         <mesh>
            <torusGeometry args={[1.8, 0.01, 16, 100]} />
            <meshBasicMaterial color="#00aaaa" transparent opacity={0.2} />
         </mesh>
      </group>
    </group>
  );
};

const HandCanvas = ({ handDataRef, width, height }: { handDataRef: React.MutableRefObject<HandLandmarkerResult | null>, width: number, height: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
        ctx.clearRect(0, 0, width, height);
        const results = handDataRef.current;

        if (results && results.landmarks) {
            for (const landmarks of results.landmarks) {
                // Draw connections
                // Requires mapping connections. For brevity, we draw points and simple lines
                // MediaPipe defines connections, but we can just draw points for the cyberpunk look
                
                ctx.fillStyle = '#00ffff';
                ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
                ctx.lineWidth = 2;

                // Draw points
                landmarks.forEach(point => {
                    // 关键修正：由于 Video 镜像了 (scale-x-[-1])，Canvas 绘制坐标也不需要改
                    // 但是 Canvas 容器本身需要镜像，或者在这里计算 (1-x)
                    // 最简单的方案是给 Canvas CSS 加 scale-x-[-1]，这里保持原样绘制即可
                    const x = point.x * width;
                    const y = point.y * height;
                    ctx.beginPath();
                    ctx.arc(x, y, 3, 0, 2 * Math.PI);
                    ctx.fill();
                    
                    // Glow effect
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = '#00ffff';
                });
                
                ctx.shadowBlur = 0; // Reset
                
                // Draw Simple Skeleton (Simplified for demo without importing full connection map)
                // Wrist to Thumb
                ctx.beginPath();
                ctx.moveTo(landmarks[0].x * width, landmarks[0].y * height);
                [1, 2, 3, 4].forEach(i => ctx.lineTo(landmarks[i].x * width, landmarks[i].y * height));
                ctx.stroke();
                
                // Wrist to Index
                ctx.beginPath();
                ctx.moveTo(landmarks[0].x * width, landmarks[0].y * height);
                [5, 6, 7, 8].forEach(i => ctx.lineTo(landmarks[i].x * width, landmarks[i].y * height));
                ctx.stroke();
                 // Wrist to Pinky etc... (Visual fluff)
            }
        }
        animationFrameId = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [width, height]);

  // 关键修正：添加 scale-x-[-1] 以匹配视频镜像
  return <canvas ref={canvasRef} width={width} height={height} className="absolute top-0 left-0 pointer-events-none z-20 transform scale-x-[-1]" />;
};

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const handDataRef = useRef<HandLandmarkerResult | null>(null);
  const panelRef = useRef<HTMLDivElement>(null); // 新增：直接引用面板 DOM
  const [loading, setLoading] = useState(true);
  const [currentContinent, setCurrentContinent] = useState('扫描中...');
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  
  // 移除 panelPos state，改用 ref 内部变量
  // const [panelPos, setPanelPos] = useState({ x: window.innerWidth - 350, y: 200 }); 
  const panelOffset = useRef({ x: 0, y: 0 }); // 记录拖拽时的相对偏移
  const currentPanelPos = useRef({ x: window.innerWidth - 380, y: 200 }); // 记录面板当前位置
  const isDragging = useRef(false);

  // --- Initialization ---
  useEffect(() => {
    let handLandmarker: HandLandmarker | null = null;
    let animationFrameId: number;

    const initMediaPipe = async () => {
      const vision = await FilesetResolver.forVisionTasks(MP_WASM_PATH);
      handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: MP_MODEL_ASSET_PATH,
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 2
      });
      setLoading(false);
      startWebcam();
    };

    const startWebcam = () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.addEventListener("loadeddata", predictWebcam);
          }
        });
      }
    };

    const predictWebcam = () => {
        if (!handLandmarker || !videoRef.current) return;
        
        const startTimeMs = performance.now();
        if (videoRef.current.videoWidth > 0) {
             const results = handLandmarker.detectForVideo(videoRef.current, startTimeMs);
             handDataRef.current = results;
             
             // --- 右手拖拽逻辑优化 ---
             // 1. 寻找屏幕右侧的手 (原始画面 x < 0.5)
            let panelHandIdx = -1;
            if (results.landmarks) {
                results.landmarks.forEach((landmarks, idx) => {
                    // 原始 x < 0.5 对应镜像后的屏幕右侧区域
                    if (landmarks[0].x < 0.5) panelHandIdx = idx;
                });
            }

            if (panelHandIdx !== -1 && panelRef.current) {
                const landmarks = results.landmarks[panelHandIdx];
                const thumb = landmarks[4];
                const indexFinger = landmarks[8];
                const dist = getDistance(thumb, indexFinger);
                
                // 映射手部坐标到屏幕坐标 (镜像)
                // 使用食指根部 (index 5) 或手腕作为“光标”中心更稳定，指尖(index 9)抖动大
                const cursorX = (1 - landmarks[5].x) * window.innerWidth; 
                const cursorY = landmarks[5].y * window.innerHeight;

                // 判定捏合 (阈值 0.08)
                const isPinching = dist < 0.08;

                if (isPinching) {
                    if (!isDragging.current) {
                        // 刚开始捏合：检查是否在面板范围内（可选，或者全屏吸附）
                        // 这里实现“全屏吸附模式”：只要捏合，面板就飞过来或者开始跟随
                        // 为了体验更好，我们检测光标是否在面板附近，或者简单点：捏合即拖拽
                        // 计算当前光标和面板中心的偏移，保持相对位置
                        isDragging.current = true;
                        panelRef.current.style.borderColor = '#ff00ff'; // 视觉反馈：激活状态
                        panelRef.current.style.cursor = 'grabbing';
                        
                        // 记录偏移量，防止面板跳变
                        panelOffset.current = {
                            x: currentPanelPos.current.x - cursorX,
                            y: currentPanelPos.current.y - cursorY
                        };
                    } else {
                        // 正在拖拽中
                        const newX = cursorX + panelOffset.current.x;
                        const newY = cursorY + panelOffset.current.y;
                        
                        // 平滑插值 (Lerp)
                        currentPanelPos.current.x += (newX - currentPanelPos.current.x) * 0.2;
                        currentPanelPos.current.y += (newY - currentPanelPos.current.y) * 0.2;

                        // 直接更新 DOM
                        panelRef.current.style.transform = `translate(${currentPanelPos.current.x}px, ${currentPanelPos.current.y}px)`;
                    }
                } else {
                    // 松开
                    isDragging.current = false;
                    panelRef.current.style.borderColor = 'rgba(0, 255, 255, 0.5)'; // 恢复颜色
                    panelRef.current.style.cursor = 'grab';
                }
            }
        }
        animationFrameId = requestAnimationFrame(predictWebcam);
    };

    initMediaPipe();
    
    // Clock Interval
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);

    return () => {
      if (handLandmarker) handLandmarker.close();
      cancelAnimationFrame(animationFrameId);
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden text-cyan-400 font-mono select-none">
      {/* 0. Background Video */}
      <video 
        ref={videoRef} 
        className="absolute top-0 left-0 w-full h-full object-cover opacity-50 grayscale contrast-125 brightness-75 transform scale-x-[-1]" 
        autoPlay 
        playsInline 
        muted 
      />
      
      {/* 1. Scanline Overlay */}
      <div className="scanlines" />
      
      {/* 2. Canvas Layers */}
      <div className="absolute inset-0 z-10">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
           <ambientLight intensity={0.5} />
           <pointLight position={[10, 10, 10]} intensity={1} />
           {!loading && <Earth3D handDataRef={handDataRef} onContinentChange={setCurrentContinent} />}
        </Canvas>
      </div>
      
      {/* 2D Skeleton Overlay */}
      <HandCanvas handDataRef={handDataRef} width={window.innerWidth} height={window.innerHeight} />

      {/* 3. UI Layer (HUD) */}
      
      {/* Top Left: System Status */}
      <div className="absolute top-8 left-8 z-30 flex flex-col gap-2">
        <div className="flex items-center gap-2 border-l-4 border-cyan-400 pl-4 bg-black/40 p-2 backdrop-blur-sm">
            <Activity className="w-6 h-6 animate-pulse" />
            <span className="text-xl font-bold tracking-widest hologram-text">SYS.ONLINE</span>
        </div>
        <div className="text-xs opacity-70 font-mono h-20 overflow-hidden">
            {Array.from({length: 8}).map((_, i) => (
                <div key={i} className="whitespace-nowrap">
                    0x{Math.random().toString(16).substr(2, 8).toUpperCase()} :: PROC_ID_{Math.floor(Math.random()*9000)+1000}
                </div>
            ))}
        </div>
      </div>

      {/* Top Right: Header */}
      <div className="absolute top-8 right-8 z-30 text-right">
        <h1 className="text-6xl font-black tracking-tighter hologram-text opacity-90">J.A.R.V.I.S</h1>
        <div className="flex items-center justify-end gap-4 mt-2">
            <span className="text-sm border border-cyan-500/50 px-2 py-1 rounded bg-cyan-900/20">MK-85 PROTOCOL</span>
            <span className="text-2xl font-light">{currentTime}</span>
        </div>
        <div className="h-1 w-64 bg-cyan-900/50 mt-2 ml-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-cyan-400 animate-scan"></div>
        </div>
      </div>

      {/* Bottom Left: Hand Status */}
      <div className="absolute bottom-8 left-8 z-30">
        <div className="flex items-center gap-4 mb-2">
            <div className="p-2 border border-cyan-500/30 rounded bg-black/50">
                <Scan className="w-8 h-8 text-cyan-400 animate-spin-slow" />
            </div>
            <div>
                <div className="text-sm text-cyan-200">HAND TRACKING</div>
                <div className="text-xs text-cyan-600">ACTIVE // LATENCY: 12ms</div>
            </div>
        </div>
      </div>

      {/* Floating Panel (Draggable) */}
      <div 
        ref={panelRef} // 绑定 Ref
        className="absolute z-40 w-80 bg-black/60 border border-cyan-500/50 backdrop-blur-md p-4 rounded-lg transition-colors duration-200 ease-out shadow-[0_0_20px_rgba(0,255,255,0.1)]"
        style={{ 
            // 初始位置
            transform: `translate(${currentPanelPos.current.x}px, ${currentPanelPos.current.y}px)`,
            cursor: 'grab'
        }}
      >
        <div className="flex items-center justify-between mb-4 border-b border-cyan-500/30 pb-2">
            <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span className="font-bold">GEO_ANALYSIS</span>
            </div>
            <LocateFixed className="w-4 h-4 animate-pulse" />
        </div>
        
        <div className="space-y-4">
            <div>
                <label className="text-xs text-cyan-600 block mb-1">TARGET REGION</label>
                <div className="text-xl font-bold text-white hologram-text">{currentContinent}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
                <div className="bg-cyan-900/20 p-2 rounded border border-cyan-500/20">
                    <Cpu className="w-4 h-4 mb-1 opacity-70" />
                    <div className="text-xs">CPU</div>
                    <div className="text-lg font-bold">42%</div>
                </div>
                <div className="bg-cyan-900/20 p-2 rounded border border-cyan-500/20">
                    <Wifi className="w-4 h-4 mb-1 opacity-70" />
                    <div className="text-xs">NET</div>
                    <div className="text-lg font-bold">5.2TB</div>
                </div>
                <div className="bg-cyan-900/20 p-2 rounded border border-cyan-500/20">
                    <Battery className="w-4 h-4 mb-1 opacity-70" />
                    <div className="text-xs">PWR</div>
                    <div className="text-lg font-bold">98%</div>
                </div>
                <div className="bg-cyan-900/20 p-2 rounded border border-cyan-500/20">
                    <Activity className="w-4 h-4 mb-1 opacity-70" />
                    <div className="text-xs">FPS</div>
                    <div className="text-lg font-bold">60</div>
                </div>
            </div>

            <div className="h-32 bg-cyan-900/10 border border-cyan-500/20 relative overflow-hidden p-2">
               <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" 
                    style={{backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent)', backgroundSize: '30px 30px'}}>
               </div>
               <div className="text-[10px] leading-3 font-mono text-cyan-600 overflow-hidden">
                   {Array.from({length: 10}).map((_, i) => (
                       <div key={i}>Analyzing terrain sector {i*45}... match {(Math.random()*100).toFixed(1)}%</div>
                   ))}
               </div>
            </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-black z-50 flex items-center justify-center flex-col">
            <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <div className="text-cyan-400 tracking-widest animate-pulse">INITIALIZING J.A.R.V.I.S SYSTEM...</div>
            <div className="text-xs text-cyan-700 mt-2">LOADING NEURAL NETWORKS</div>
        </div>
      )}
    </div>
  );
}

export default App;

