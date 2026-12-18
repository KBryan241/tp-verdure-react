// Presque tout le site est écrit dans ce seul composant.
// Hero et Footer sont déjà extraits : servez-vous-en comme modèles.
// Partie 1 du TP : extraire CartePlante et Header.

import { useState } from "react";
import { plantes } from "./data/plantes.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import CartePlante from "./components/CartePlante.jsx";
import Header from "./components/Header.jsx";
import Conseil from "./components/Conseil.jsx";
import Bandeau from "./components/Bandeau.jsx";
import FiltrePlante from "./components/FiltrePlante.jsx";
import BarreRecherche from "./components/BarreRecherche.jsx";
import NombrePlante from "./components/NombrePlante.jsx";

function App() {
  const [sombre, setSombre] = useState(false);
  const [filtreDifficulte, setFiltreDifficulte] = useState("toutes");

  const [recherche, setRecherche] = useState("");
  const [liste, setListe] = useState(plantes);
  const texte = recherche.toLowerCase();

  function basculerTheme() {
    setSombre(!sombre);
  }

  const planteFiltrees = plantes.filter((plante) => {
    console.log(plante.difficulte, filtreDifficulte);
    return (
      filtreDifficulte === "toutes" || plante.difficulte === filtreDifficulte
    );
  });

  const planteRecherche =
    filtreDifficulte === "toutes"
      ? liste.filter((l) =>
          `${l.nom} ${l.nomLatin}`.toLowerCase().includes(texte),
        )
      : planteFiltrees.filter((l) =>
          `${l.nom} ${l.nomLatin}`.toLowerCase().includes(texte),
        );

  const ListeConseil = [
    {
      id: 1,
      titre: "Arroser moins",
      texte:
        "la plupart des plantes meurent d’un excès d’eau, touchez la terre avant d’arroser. ",
    },
    {
      id: 2,
      titre: "Tourner le pot",
      texte: "un quart de tour chaque semaine pour une pousse bien droite.",
    },
    {
      id: 3,
      titre: "Dépoussiérer",
      texte:
        "un chiffon humide sur les feuilles, elles captent mieux la lumière.",
    },
  ];

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <Header sombre={sombre} onBasculerTheme={basculerTheme} />

      <Bandeau message={"Livraison offerte dès 40 € d’achat"} />

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>

            <NombrePlante OnRecherche={planteRecherche} />
          </div>

          <div className="outils">
            <BarreRecherche valeur={recherche} onChange={setRecherche} />
            <FiltrePlante
              value={filtreDifficulte}
              onChange={setFiltreDifficulte}
            />
          </div>

          <div className="produits">
            {planteRecherche.map((plante) => (
              <CartePlante key={plante.id} plante={plante} />
            ))}
          </div>
        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier (0)</h2>
          <p className="panier-vide">Votre panier est vide.</p>
          <p className="panier-total">Total : 0,00 €</p>
          <button type="button" className="bouton">
            Vider le panier
          </button>
        </aside>
      </div>

      <section className="conseils">
        {ListeConseil.map((conseil) => (
          <Conseil
            key={conseil.id}
            titre={conseil.titre}
            texte={conseil.texte}
          />
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default App;
