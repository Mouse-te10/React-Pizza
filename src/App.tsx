import React, { FC, useState, useEffect } from 'react';
import './App.css';
import AddPizzaForm from './components/AddPizzaForm'
import Pizza from './models/Pizza'
import DisplayPizzas from './components/DisplayPizzas';
import demoPizzas from './demoPizzas';

const App: FC = () => {
  const [pizzasList, setPizzasList] = useState<Pizza[]>(() => {
    const saved = localStorage.getItem('pizzasList');
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Если в localStorage пустой массив, возвращаем демо-данные
        return parsed.length > 0 ? parsed : demoPizzas;
      } catch {
        return demoPizzas;
      }
    }
    
    // Если в localStorage ничего нет (первый вход) — возвращаем демо-данные
    return demoPizzas;
  })

  useEffect(() => {
    localStorage.setItem('pizzasList', JSON.stringify(pizzasList));
  }, [pizzasList]);

  const addPizza = (newPizza: Pizza) => {
    setPizzasList([...pizzasList, newPizza])
  }
  const updatePizza = (newPizza: Pizza) => {
    setPizzasList(pizzasList.map((pizza) => (pizza.id === newPizza.id ? newPizza : pizza)))
  }

  const deletePizza = (id: number) => {
    const newPizzasList = pizzasList.filter(pizza => pizza.id !== id)
    setPizzasList(newPizzasList)
  }

  console.log('pizzasList: ', pizzasList)
  return (
    <div className="App">
      <div className="wrap">
        <span className='heading'>online shop of pizzas</span>
        <AddPizzaForm 
        addPizza={addPizza}/>
        <DisplayPizzas
        pizzasList={pizzasList}
        deletePizza={deletePizza}
        updatePizza={updatePizza}
        />
      </div>
    </div>
  );
}

export default App;
