import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container ">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>;
    </header>
  );
}

function Menu() {
  const pizzaLength = pizzaData.length;
  return (
    <main className="menu">
      <h2>Our Menu</h2>

      {pizzaLength > 0 ? (
        <ul className="pizzas">
          {pizzaData.map((pizza) => (
            <Pizza
              name={pizza.name}
              recipie={pizza.ingredients}
              imageName={pizza.photoName}
              price={pizza.price}
              soldOut={pizza.soldOut}
              key={pizza.name}
            />
          ))}
        </ul>
      ) : (
        <p> We are Currently working on our menu</p>
      )}

      {/* <Pizza
        name="Pizza Spinaci"
        recipie="Tomato, mozarella, spinach, and ricotta cheese"
        imageName="/pizzas/spinaci.jpg"
        price="10"
      />
      <Pizza
        name="Pizza Funghi"
        recipie="Tomato, mozarella"
        imageName="/pizzas/funghi.jpg"
        price="12"
      /> */}
    </main>
  );
}
function Pizza({ name, recipie, imageName, price, soldOut }) {
  return (
    <li className={`pizza ${soldOut ? "sold-out" : ""}`}>
      <img src={imageName} alt="Pizza Spinaci"></img>
      <div>
        <h3>{name}</h3>
        <p>{recipie}</p>
        <span>{soldOut ? "SOLD OUT" : +price + 10}</span>
      </div>
    </li>
  );
}
function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  let isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);
  isOpen = true;
  return (
    <footer className="footer">
      <div className="order">
        {isOpen && (
          <p>We are open until {closeHour}:00 come visit us or order online</p>
        )}
        <button className="btn"> Order</button>
      </div>
    </footer>
  );
  //   return React.createElement("footer", null, "We are currently open");
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
