import logo from './logo.svg';
import './App.css';
import Navbar from './componant/Navbar';
import { Menubar } from './componant/Menubar';
import Slider from './componant/Slider';
import Imgpart from './componant/Imgpart';
import Marqee from './componant/Marqee';
import MySlider from './componant/MySlider';
import InfoPart from './componant/InfoPart';
import Picpart from './componant/Picpart';
import Footer from './componant/Footer';
import Shopnow from './componant/Shopnow';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Learnmore from './componant/Learnmore';
import Contact from './componant/Contact';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* Navbar aur Menubar hamesha har page par dikhenge, isliye inhe Routes ke bahar rakha hai */}
        <hr></hr>
        <Navbar></Navbar>
        <hr style={{ color: '#e3e4e4' }}></hr>
        <Menubar></Menubar>

        {/* Asli Page Redirect yahan se hoga */}
        <Routes>
          
          {/* 1. HOME PAGE ROUTE: Jab URL '/' hoga, tabhi ye saare components dikhenge */}
          <Route 
            path="/" 
            element={
              <>
                <Slider></Slider>
                <Imgpart></Imgpart>
                <Marqee></Marqee>
                <MySlider />
                <InfoPart></InfoPart>
                <Picpart></Picpart>
              </>
            } 
          />

          {/* 2. LEARN MORE ROUTE: Jab URL '/learn' hoga, tab sirf Learnmore page dikhega */}
          <Route path="/learn" element={<Learnmore />} />
          <Route path="/shop" element={<Shopnow />} />
          <Route path="/contact" element={<Contact />} />
        </Routes> 

        {/* Footer bhi hamesha har page par dikhega */}
        <Footer></Footer> 
      </div>
    </BrowserRouter>
  );
}

export default App;