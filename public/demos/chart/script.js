import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

const chartData = [
  {
    category: "Academic reasoning",
    benchmark: "Humanity's Last Exam",
    scores: {
      "Gemini 3 Pro": 45.8,
      "Gemini 2.5 Pro": 21.6,
      "Claude Sonnet 4.5": 13.7,
      "GPT-5.1": 26.5
    }
  },
  {
    category: "Visual reasoning puzzles",
    benchmark: "ARC-AGI-2",
    scores: {
      "Gemini 3 Pro": 31.1,
      "Gemini 2.5 Pro": 4.9,
      "Claude Sonnet 4.5": 13.6,
      "GPT-5.1": 17.6
    }
  },
  {
    category: "Scientific knowledge",
    benchmark: "GPQA Diamond",
    scores: {
      "Gemini 3 Pro": 91.9,
      "Gemini 2.5 Pro": 86.4,
      "Claude Sonnet 4.5": 83.4,
      "GPT-5.1": 88.1
    }
  },
  {
    category: "Mathematics",
    benchmark: "AIME 2025",
    scores: {
      "Gemini 3 Pro": 100,
      "Gemini 2.5 Pro": 88.0,
      "Claude Sonnet 4.5": 87.0,
      "GPT-5.1": 94.0
    }
  },
  {
    category: "Challenging Math",
    benchmark: "MathArena Apex",
    scores: {
      "Gemini 3 Pro": 23.4,
      "Gemini 2.5 Pro": 0.5,
      "Claude Sonnet 4.5": 1.6,
      "GPT-5.1": 1.0
    }
  },
  {
    category: "Multimodal reasoning",
    benchmark: "MMMU-Pro",
    scores: {
      "Gemini 3 Pro": 81.0,
      "Gemini 2.5 Pro": 68.0,
      "Claude Sonnet 4.5": 68.0,
      "GPT-5.1": 76.0
    }
  },
  {
    category: "Screen understanding",
    benchmark: "ScreenSpot-Pro",
    scores: {
      "Gemini 3 Pro": 72.7,
      "Gemini 2.5 Pro": 11.4,
      "Claude Sonnet 4.5": 36.2,
      "GPT-5.1": 3.5
    }
  },
  {
    category: "Information synthesis",
    benchmark: "CharXiv Reasoning",
    scores: {
      "Gemini 3 Pro": 81.4,
      "Gemini 2.5 Pro": 69.6,
      "Claude Sonnet 4.5": 68.5,
      "GPT-5.1": 69.5
    }
  },
  {
    category: "OCR",
    benchmark: "OmniDocBench 1.5",
    scores: {
      "Gemini 3 Pro": 0.115,
      "Gemini 2.5 Pro": 0.145,
      "Claude Sonnet 4.5": 0.145,
      "GPT-5.1": 0.147
    }
  },
   {
    category: "Video knowledge",
    benchmark: "Video-MMMU",
    scores: {
      "Gemini 3 Pro": 87.6,
      "Gemini 2.5 Pro": 83.6,
      "Claude Sonnet 4.5": 77.8,
      "GPT-5.1": 80.4
    }
  },
  {
    category: "Competitive coding",
    benchmark: "LiveCodeBench Pro",
    scores: {
      "Gemini 3 Pro": 24.39,
      "Gemini 2.5 Pro": 17.75,
      "Claude Sonnet 4.5": 14.18,
      "GPT-5.1": 22.43
    }
  }
];

// Configuration
const CONFIG = {
    barSize: 4,
    barGap: 2,
    groupGap: 8,
    colors: {
        "Gemini 3 Pro": "#4285F4",
        "Gemini 2.5 Pro": "#8AB4F8",
        "Claude Sonnet 4.5": "#D97757",
        "GPT-5.1": "#10A37F"
    },
    defaultColor: "#ffffff"
};

// State
let state = {
    currentMode: 'bar', // 'bar' or 'bubble'
    selectedBenchmarks: chartData.map(d => d.benchmark),
    hoveredObject: null
};

// Three.js globals
let scene, camera, renderer, controls, raycaster, pointer;
let objects = []; // Stores references to all chart objects for interaction
let textMeshes = [];
const clock = new THREE.Clock();

// Initialize
init();
animate();
initUI();

function init() {
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    scene.fog = new THREE.FogExp2(0x0f172a, 0.002);

    // Camera
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(40, 60, 80);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    document.getElementById('container').appendChild(renderer.domElement);

    // Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(50, 100, 50);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x3b82f6, 0.5);
    pointLight.position.set(0, 20, 0);
    scene.add(pointLight);

    // Ground grid
    const gridHelper = new THREE.GridHelper(200, 50, 0x1e293b, 0x1e293b);
    scene.add(gridHelper);

    // Raycaster
    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    // Initial Render
    renderChart();

    // Events
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('pointermove', onPointerMove);
}

function clearScene() {
    objects.forEach(obj => {
        scene.remove(obj);
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
            else obj.material.dispose();
        }
    });
    textMeshes.forEach(mesh => {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
    });
    objects = [];
    textMeshes = [];
}

function renderChart() {
    clearScene();

    const filteredData = chartData.filter(d => state.selectedBenchmarks.includes(d.benchmark));
    const models = Object.keys(CONFIG.colors);
    
    if (state.currentMode === 'bar') {
        createBarChart(filteredData, models);
    } else {
        createBubbleChart(filteredData, models);
    }
}

function createBarChart(data, models) {
    const loader = new FontLoader();
    loader.load('https://unpkg.com/three@0.160.0/examples/fonts/helvetiker_regular.typeface.json', function (font) {
        
        let xOffset = -((data.length * (models.length * CONFIG.barSize + CONFIG.barGap) + (data.length - 1) * CONFIG.groupGap)) / 2;

        data.forEach((item, index) => {
            // Benchmark Label
            const textGeo = new TextGeometry(item.benchmark, {
                font: font,
                size: 1.5,
                height: 0.2,
            });
            const textMat = new THREE.MeshBasicMaterial({ color: 0xcccccc });
            const textMesh = new THREE.Mesh(textGeo, textMat);
            textMesh.position.set(xOffset, 0, 10);
            textMesh.rotation.x = -Math.PI / 2;
            textMesh.rotation.z = -Math.PI / 4; // Angled for better reading
            scene.add(textMesh);
            textMeshes.push(textMesh);

            models.forEach((model, mIndex) => {
                const score = item.scores[model];
                // Special handling for low-value metrics like OCR (0.x) or high-value like Elo
                let displayScore = score;
                if (item.benchmark.includes("OmniDocBench")) displayScore = score * 500; // Scale up for visibility

                const height = displayScore / 2; // Scale height
                
                // Bar Geometry
                const geometry = new THREE.BoxGeometry(CONFIG.barSize - 0.5, height, CONFIG.barSize - 0.5);
                geometry.translate(0, height / 2, 0); // Pivot at bottom

                const material = new THREE.MeshStandardMaterial({ 
                    color: CONFIG.colors[model],
                    roughness: 0.3,
                    metalness: 0.6
                });
                
                const bar = new THREE.Mesh(geometry, material);
                bar.position.set(xOffset + mIndex * CONFIG.barSize, 0, 0);
                bar.scale.y = 0.01; // Start small for animation
                bar.castShadow = true;
                bar.receiveShadow = true;
                
                // Metadata for interaction
                bar.userData = {
                    type: 'bar',
                    benchmark: item.benchmark,
                    model: model,
                    score: score,
                    originalColor: CONFIG.colors[model]
                };

                scene.add(bar);
                objects.push(bar);
            });

            xOffset += (models.length * CONFIG.barSize + CONFIG.groupGap);
        });
    });
}

function createBubbleChart(data, models) {
    const loader = new FontLoader();
    loader.load('https://unpkg.com/three@0.160.0/examples/fonts/helvetiker_regular.typeface.json', function (font) {
        
        // Arrange in a semi-circle or grid? Let's do a 3D scatter/grid
        let xOffset = -((data.length * 10) / 2);
        
        data.forEach((item, index) => {
            // Benchmark Label
            const textGeo = new TextGeometry(item.benchmark, {
                font: font,
                size: 1.5,
                height: 0.2,
            });
            const textMat = new THREE.MeshBasicMaterial({ color: 0xcccccc });
            const textMesh = new THREE.Mesh(textGeo, textMat);
            textMesh.position.set(xOffset + index * 12, 0, 10);
            textMesh.rotation.x = -Math.PI / 2;
            scene.add(textMesh);
            textMeshes.push(textMesh);

            models.forEach((model, mIndex) => {
                const score = item.scores[model];
                let displayScore = score;
                if (item.benchmark.includes("OmniDocBench")) displayScore = score * 500;

                const radius = (displayScore / 100) * 3 + 1; // Scale radius
                
                const geometry = new THREE.SphereGeometry(radius, 32, 32);
                const material = new THREE.MeshPhysicalMaterial({ 
                    color: CONFIG.colors[model],
                    transparent: true,
                    opacity: 0.8,
                    transmission: 0.2,
                    roughness: 0.1,
                    metalness: 0.1
                });
                
                const bubble = new THREE.Mesh(geometry, material);
                // Position bubbles in a vertical stack per benchmark, or spread out?
                // Let's spread them out on Z axis for each model
                bubble.position.set(xOffset + index * 12, displayScore / 2, (mIndex - 1.5) * 10);
                bubble.scale.setScalar(0.01); // Start small
                bubble.castShadow = true;
                
                // Floating animation parameter
                bubble.userData = {
                    type: 'bubble',
                    benchmark: item.benchmark,
                    model: model,
                    score: score,
                    originalColor: CONFIG.colors[model],
                    floatSpeed: Math.random() * 0.02 + 0.01,
                    floatOffset: Math.random() * Math.PI * 2,
                    baseY: displayScore / 2
                };

                scene.add(bubble);
                objects.push(bubble);
            });
        });
    });
}

function initUI() {
    // Mode switching
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.currentMode = e.target.dataset.mode;
            renderChart();
        });
    });

    // Sidebar toggle
    const sidebar = document.getElementById('sidebar');
    document.getElementById('toggleSidebar').addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Benchmark list
    const benchList = document.getElementById('benchmark-list');
    chartData.forEach(d => {
        const div = document.createElement('div');
        div.className = 'checkbox-item';
        div.innerHTML = `
            <input type="checkbox" id="cb-${d.benchmark}" checked>
            <label for="cb-${d.benchmark}">${d.benchmark}</label>
        `;
        div.querySelector('input').addEventListener('change', (e) => {
            if (e.target.checked) {
                state.selectedBenchmarks.push(d.benchmark);
            } else {
                state.selectedBenchmarks = state.selectedBenchmarks.filter(b => b !== d.benchmark);
            }
            renderChart();
        });
        benchList.appendChild(div);
    });

    // Color controls
    const colorControls = document.getElementById('color-controls');
    Object.keys(CONFIG.colors).forEach(model => {
        const div = document.createElement('div');
        div.className = 'color-item';
        div.innerHTML = `
            <span>${model}</span>
            <input type="color" class="color-picker" value="${CONFIG.colors[model]}">
        `;
        div.querySelector('input').addEventListener('input', (e) => {
            CONFIG.colors[model] = e.target.value;
            renderChart();
        });
        colorControls.appendChild(div);
    });
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onPointerMove(event) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    // Update tooltip position
    const tooltip = document.getElementById('tooltip');
    if (!tooltip.classList.contains('hidden')) {
        tooltip.style.left = event.clientX + 15 + 'px';
        tooltip.style.top = event.clientY + 15 + 'px';
    }
}

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    controls.update();

    // Raycasting for interaction
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(objects);

    if (intersects.length > 0) {
        const object = intersects[0].object;
        if (state.hoveredObject !== object) {
            // Reset previous
            if (state.hoveredObject) {
                state.hoveredObject.material.emissive.setHex(0x000000);
            }
            // Set new
            state.hoveredObject = object;
            object.material.emissive.setHex(0x333333);
            
            // Show Tooltip
            const tooltip = document.getElementById('tooltip');
            const data = object.userData;
            tooltip.innerHTML = `
                <strong>${data.benchmark}</strong><br>
                Model: ${data.model}<br>
                Score: <span style="color: ${CONFIG.colors[data.model]}">${data.score}</span>
            `;
            tooltip.classList.remove('hidden');
        }
    } else {
        if (state.hoveredObject) {
            state.hoveredObject.material.emissive.setHex(0x000000);
            state.hoveredObject = null;
            document.getElementById('tooltip').classList.add('hidden');
        }
    }

    // Bubble animation
    objects.forEach(obj => {
        if (obj.userData.type === 'bar') {
            // Grow bar
            obj.scale.y = THREE.MathUtils.lerp(obj.scale.y, 1, 0.1);
        } else if (obj.userData.type === 'bubble') {
            // Scale in bubble
            const currentScale = obj.scale.x;
            if (currentScale < 0.99) {
                const newScale = THREE.MathUtils.lerp(currentScale, 1, 0.1);
                obj.scale.setScalar(newScale);
            }
            
            // Float animation
            obj.position.y = obj.userData.baseY + Math.sin(time * 2 + obj.userData.floatOffset) * 0.5;
        }
    });

    renderer.render(scene, camera);
}

