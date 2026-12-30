
import { Entete } from "./components/Entete";
import { useState } from "react";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import type {LignePanier} from "./types"
import type { Produit } from "./types";
import { Panier } from "./components/panier";
import { retirerDuPanier } from "./panier";
import { BarreFiltres } from "./components/Barrefiltre";

import { ajouterAuPanier, nombreArticles } from "./panier";
function App() {
    const [panier, setPanier] = useState<LignePanier[]>([]);
    const [recherche, setRecherche] = useState("");
const [categorie, setCategorie] = useState("toutes");
const toutes = catalogue;

const vetements = toutes.filter(
    (produit) => produit.categorie === "vetements"
);

const chaussures = toutes.filter(
    (produit) => produit.categorie === "chaussures"
);

const produitsAffiches = toutes.filter((produit) => {
    const correspondCategorie =
        categorie === "toutes" || produit.categorie === categorie;

    const correspondRecherche =
        produit.nom.toLowerCase().includes(recherche.trim().toLowerCase());

    return correspondCategorie && correspondRecherche;
});

  function ajouter(produit: Produit): void {
        setPanier(ajouterAuPanier(panier, produit));
    }

    function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
}
return (
   <>
<Entete nombreArticles={nombreArticles(panier)} />
<main className="page">
<section>
    <div className="filtres">
    <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
    />

    <select
        value={categorie}
        onChange={(e) => setCategorie(e.target.value)}
    >
        <option value="toutes">Toutes les catégories</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
    </select>
</div>
<Catalogue produits={produitsAffiches} onAjouter={ajouter} />


</section>
<aside className="panier">
<Panier lignes={panier} onRetirer={retirer} />
</aside>
</main>
</>
);

}
export default App;
