import { useState } from "react";
import Button from "./components/ButtonComponent";
import Image from "./components/ImageComponent";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>React Intro</h1>
      </header>
      <main>
        <div>
          <Button content="Click Me" />
          <Image url="https://images.pexels.com/photos/36430583/pexels-photo-36430583.jpeg" />
        </div>
      </main>
      <footer></footer>
    </div>
  );
}

export default App;
