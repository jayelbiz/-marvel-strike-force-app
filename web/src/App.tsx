import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Roster from './pages/Roster';
import Teams from './pages/Teams';
import Meta from './pages/Meta';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <NavLink to="/" className="text-xl font-bold text-white">StrikeOps</NavLink>
            </div>
            <nav className="flex space-x-4">
              <NavLink 
                to="/" 
                className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                Home
              </NavLink>
              <NavLink 
                to="/roster" 
                className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                Roster
              </NavLink>
              <NavLink 
                to="/teams" 
                className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                Teams
              </NavLink>
              <NavLink 
                to="/meta" 
                className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                Meta
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roster" element={<Roster />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/meta" element={<Meta />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
