import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css'

function App() {

  const [apiUsers, setApiUsers] = useState([]);
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  
  useEffect(() => {

  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => setApiUsers(data));

}, []);
  
  

   const isLogin = true;

function showMessage() {
    alert("Button Clicked");
  }

  return (
    <div>

      <Header name="Ashwini" />

      <h1>Hello React 🚀</h1>

     
      <h3>{5 + 8}</h3>

      
      <h3>I am {name}</h3>

      
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      
      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      
      <br /><br />
      <button onClick={showMessage}>
        Click Me
      </button>

      
      <h2>
        {isLogin ? "Welcome User" : "Please Login"}
      </h2>

      <h2>API Users</h2>

<ul>
  {apiUsers.map((user) => (
    <li key={user.id}>{user.name}</li>
  ))}
</ul>

      <Footer />

    </div>
  );
}

export default App;