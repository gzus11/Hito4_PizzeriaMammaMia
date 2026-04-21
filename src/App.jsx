import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Pizza from "./components/Pizza"; // nuevo componente
// import Home from "./components/Home"; 
// import LoginPage from "./components/Login";
// import RegisterPage from "./components/Register";
// import Cart from "./components/Cart"; // 

const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />
      <main className="flex-grow-1">
         {/* 3. Se deja visible solo <Pizza /> */}
         
         {/* <Home /> */} 
         
         {/* <RegisterPage /> */} 
         {/* <LoginPage /> */} 
         
         <Pizza /> {/* componente para consumo http://localhost:5000/api/pizzas/p001 */}

         {/* <Cart /> */}
      </main>
      <Footer />
    </div>
  );
};

export default App;