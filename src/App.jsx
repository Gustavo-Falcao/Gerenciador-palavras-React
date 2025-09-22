import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Welcome from './components/Welcome'
import Greeting from './components/Greeting'
import UserCard from './components/UserCard'
import ProfilePage from './components/ProfilePage'
//import ButtonClick from './components/ButtonClick'
import Alert from './components/Alert'
import ButtonClick from './components/ButtonClick'

function App() {
  // const [count, setCount] = useState(0)

  // return (
  //   <>
  //     <div>
  //       <a href="https://vite.dev" target="_blank">
  //         <img src={viteLogo} className="logo" alt="Vite logo" />
  //       </a>
  //       <a href="https://react.dev" target="_blank">
  //         <img src={reactLogo} className="logo react" alt="React logo" />
  //       </a>
  //     </div>
  //     <h1>Vite + React</h1>
  //     <div className="card">
  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //       <p>
  //         Edit <code>src/App.jsx</code> and save to test HMR
  //       </p>
  //     </div>
  //     <p className="read-the-docs">
  //       Click on the Vite and React logos to learn more
  //     </p>
  //   </>
  // )

 //const [name, setName] = useState("Gustavo");

//  {id: 1, desc: "Arrumar o quarto"},
//   {id: 2, desc: "Lavar louça"},
//   {id: 3, desc: "Cortar grama"},
//   {id: 4, desc: "Estudar"}

//  const tarefasComLi = tarefas.map(tarefa => (
//   <li key={tarefa.id}>
//     <div className='box-list'>
//       <p>{tarefa.desc}</p>
//       <ButtonClick onClick={() => alert('Deseja remover esse item ?')} text="Remover" />
//     </div>
//   </li>
//  ))


//  function removeTarefa(idToRemove) {
//   setTarefas(tarefasAntigas => 
//     tarefasAntigas.filter(tarefa => tarefa.id !== idToRemove)
//   );
//  }

 const [tarefas, setTarefas] = useState([]);
 const [valueBox, setValueBox] = useState('');
 const [quantProd, setContProd] = useState(1);

 function addItem() {
  if(valueBox.trim === "") return;

  let newItem = {id: Date.now(), nome: valueBox};

  setTarefas(tarefa => [... tarefa, newItem]);
  console.log(`Id: ${newItem.id}`)
  setValueBox("");
}

 function removeItem(idToRemove) {
  setTarefas(tarefa => tarefa.filter(tarefa => tarefa.id !== idToRemove))
 }

 let itensComLi = tarefas.map(tarefa => (
  <li key={tarefa.id}>
      <div className='box-list'>
        <p>{tarefa.nome}</p>
        <ButtonClick onClick={() => removeItem(tarefa.id)} text="Delete"/>
        <p>Quantidade: {quantProd}</p>
        <ButtonClick onClick={() => setContProd(cont => cont + 1)} text="+" />
        <ButtonClick onClick={() => setContProd(cont => cont - 1)} text="-"/>
      </div>
  </li>
 )) 

 return (

  <div>
    <Header />
    <Greeting name="Gustavo" />
    <div>
      <p>Digite um item aqui</p>
      <input type="text" name="user_name" id="user_name" placeholder='Item aqui...' value={valueBox}
      onChange={e => setValueBox(e.target.value)}//Acessa o valor do input, podendo capturar e inserir valores
      />
    </div>
    <div>
      <p> <ButtonClick onClick={addItem} text="Add" /></p>
    </div>
    <div>
      <h2>Itens</h2>
        <ul>
          {itensComLi}
        </ul>
    </div>
    <Footer />
  </div>

 );

}

export default App
