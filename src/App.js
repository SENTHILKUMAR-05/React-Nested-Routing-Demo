import './App.css';
import { Route, Routes, Link } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import List from './components/List';
import Search from './components/Search';

function App() {
  return (
    <div className="App">
      <nav>
        <Link style={{padding: '8px'}} to='/'>Home</Link>
        <Link style={{padding: '8px'}} to='/courses'>Courses</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        {/* below is parent route */}
        <Route path='/courses' element={<Courses/>}>
          {/* these two below are child routes of courses */}
          <Route path='search' element={<Search/>}/>
          <Route path='list' element={<List/>}/>
        </Route>
        <Route path='*' element={<div>No Page Found</div>} />
      </Routes>
    </div>
  );
}

export default App;
