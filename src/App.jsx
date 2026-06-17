import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/demo" element={<Dashboard />} />
      <Route path="/marcar" element={<Booking />} />
    </Routes>
  );
}

export default App;
