import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import RinnovoPatente from './pages/RinnovoPatente';
import Contatto from './pages/Contatto';
import Orari from './pages/Orari';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="rinnovo-patente" element={<RinnovoPatente />} />
        <Route path="contatto" element={<Contatto />} />
        <Route path="orari" element={<Orari />} />
      </Route>
    </Routes>
  );
}
