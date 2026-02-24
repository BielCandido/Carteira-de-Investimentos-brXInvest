import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            {/* O Navbar fica fora das Routes para aparecer em todas as telas */}
            <Navbar />

            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/cadastrar" element={<Register />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;