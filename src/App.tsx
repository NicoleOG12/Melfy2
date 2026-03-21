import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Doces from './pages/Doces';

function App() {
  return (
    <Router>
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/doces" element={<Doces />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
