import React from "react";

const FiltrePlante = ({ value, onChange }) => {

  const changeDifficulte =(e)=>{
    console.log(e.target.value)
    onChange(e.target.value)
  }

  return (
    <select value={value} onChange={changeDifficulte}>
      <option value="toutes">Toutes les difficultés</option>
      <option value="facile">Facile</option>
      <option value="intermediaire">Intermédiaire</option>
      <option value="expert">Expert</option>
    </select>
  );
};

export default FiltrePlante;
