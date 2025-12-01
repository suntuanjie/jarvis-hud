import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import JarvisHUD from './pages/JarvisHUD';
import System from './pages/System';
import Settings from './pages/Settings';
import HtmlViewer from './pages/HtmlViewer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="jarvis" element={<JarvisHUD />} />
          <Route path="show" element={<HtmlViewer />} />
          <Route path="system" element={<System />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

