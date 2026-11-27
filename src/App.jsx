import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Banner from './components/Banner';
import Card from './components/Card';
import { Footer } from './components/Footer';
function App() {
  const [searchQuery, setSearchQuery] = useState('Books');

  const handleSearch = (term) => {
    setSearchQuery(term);
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className='min-h-screen bg-gray-900 flex flex-col'>
      <Navbar handleSearch={handleSearch} />
      <main className='flex-1'>
        <Banner />
        <Card searchQuery={searchQuery} />
      </main>
      <Footer onExplore={handleSearch} />
    </div>
  )
}

export default App
