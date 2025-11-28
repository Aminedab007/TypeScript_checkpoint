import { useEffect } from "react";
import { Car } from "./Car";

function App() {
  // On crée la voiture UNE SEULE FOIS et on teste start()
  useEffect(() => {
    const myCar = new Car("Toyota", "Corolla", 2020);

    console.log(myCar);   // Affiche l'objet dans la console
    myCar.start();        // ➜ "Car engine started" dans la console
  }, []);

  // Affichage simple dans la page
  const demoCar = new Car("Toyota", "Corolla", 2020);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Checkpoint TypeScript - Vehicle & Car</h1>
      <p>Marque : {demoCar.make}</p>
      <p>Modèle : {demoCar.model}</p>
      <p>Année : {demoCar.year}</p>
      <p>Ouvre la console (F12 → onglet Console) pour voir le message :</p>
      <code>"Car engine started"</code>
    </div>
  );
}

export default App;
