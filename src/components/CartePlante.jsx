import React from "react";
import { formaterPrix } from "../utils/format";

const CartePlante = ({ plante }) => {
  const LIBELLES = {
    facile: "Facile",
    intermediaire: "Intermédiaire",
    expert: "Expert",
  };

  return (
    <article className="produit">
      <div>
        <div
          className="produit-image"
          style={{ backgroundColor: plante.couleur }}
        ></div>
        <p className="etiquette">{LIBELLES[plante.difficulte]}</p>
        {plante.prix < 15 && <p className="etiquette">Petit prix</p>}
        <h3>{plante.nom}</h3>
        <p className="nom-latin">{plante.nomLatin}</p>
      </div>
      <div className="produit-bas">
        <p className="prix">{formaterPrix(plante.prix)}</p>
        <button type="button" className="bouton-ajouter">
          Ajouter
        </button>
      </div>
    </article>
  );
};

export default CartePlante;
