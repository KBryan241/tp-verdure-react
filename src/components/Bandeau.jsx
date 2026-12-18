import { useState } from "react";

function Bandeau({ message }) {
    const [afficheBandeau, setAfficheBandeau] = useState(true);

    const CacherBandeau = () => {
        setAfficheBandeau(!afficheBandeau);
    }

    return (
        <>
            {afficheBandeau && (
                <div className="bandeau" >
                    <p>{message}</p>
                    <button onClick={CacherBandeau}>Fermer</button>
                </div>
            )}
        </>
    )
}

export default Bandeau;