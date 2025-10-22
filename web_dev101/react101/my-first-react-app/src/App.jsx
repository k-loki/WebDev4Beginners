import './App.css'
import Navbar from './navbar/Navbar.jsx'
import Header from './header/Header.jsx'
import Footer from './footer/Footer.jsx';
import Card from './card/Card.jsx'

function App() {

  return (
    <>
      <Navbar/>
      <Header/>
      {/* <Content/> */}
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Footer/>
    </>
  )
}

export default App
