function BarreRecherche({ valeur, onChange }) {
    return (
        <input
            type="search"
            placeholder="Rechercher une plante…"
            value={valeur}
            onChange={(e) => {
                onChange(e.target.value)
                console.log(e.target.value)
            }}
        />
    )
}

export default BarreRecherche