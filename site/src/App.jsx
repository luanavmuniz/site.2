import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [tema, setTema] = useState('claro');

  const toggleTema = () => {
    const novoTema = tema === 'claro' ? 'escuro' : 'claro';
    setTema(novoTema);
    document.body.className = novoTema;
  };

  return <button onClick={toggleTema}>Tema: {tema}</button>;
}
export default App;