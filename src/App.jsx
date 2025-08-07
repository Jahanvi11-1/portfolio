import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Welcome from './components/Welcome';
import Stats from './components/Stats'; // Assuming you have a Stats component
import Skills from './components/Skills'; // Assuming you have a Skills component
import Portfolio from './components/Portfolio'; // Assuming you have a Portfolio component
import Review from './components/Review'; // Assuming you have a Review component
import './index.css'; // Ensure global styles are applied


const App = () => {
  return (
    <div>
      <Header />
      <Footer/>
      <Welcome />
      <Stats /> 
      <Skills/>
      <Portfolio/>
      <Review/>{/* Add your Stats component here */}
      {/* Add other components here later */}
    </div>
  );
};

export default App;
