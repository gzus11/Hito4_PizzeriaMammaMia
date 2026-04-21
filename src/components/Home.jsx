import { useEffect, useState } from "react"; // 1. Se Importa hooks 
import Header from "./Header";
import CardPizza from "./CardPizza";

const Home = () => {
  // 2. Se Crea el estado para las pizzas (inicia como array vacío) 
  const [pizzas, setPizzas] = useState([]);

  // 3. Función para consumir la API del backend 
  const getPizzas = async () => {
    const response = await fetch("http://localhost:5000/api/pizzas");
    const data = await response.json();
    setPizzas(data); // Se Guarda el resultado en el estado 
  };

  // 4. useEffect para ejecutar la consulta al montar el componente 
  useEffect(() => {
    getPizzas();
  }, []);

  return (
    <>
      <Header />
      <div className="container my-5">
        <div className="row">
          {/* 5. Renderización dinámica usando el estado 'pizzas */}
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-4 mb-4" key={pizza.id}>
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
                desc={pizza.desc} 
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;