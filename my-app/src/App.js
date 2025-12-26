import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header/Header';
import Container from './Container/Container';
import ItemPage from './CartItems/ItemPage'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />   
        <Routes>
          <Route path="/item/:id" element={<ItemPage/>}/>
          <Route path="/" element={<Container />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
