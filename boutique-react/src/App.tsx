
import { Entete } from "./components/Entete";
import { useState } from "react";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import type {LignePanier} from "./types"
import type { Produit } from "./types";
import { Panier } from "./components/panier";
import { retirerDuPanier } from "./panier";

import { ajouterAuPanier, nombreArticles } from "./panier";
function App() {
    const [panier, setPanier] = useState<LignePanier[]>([]);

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
<Catalogue produits={catalogue} onAjouter={ajouter} />
</section>
<aside className="panier">
<Panier lignes={panier} onRetirer={retirer} />
</aside>
</main>
</>
);

}
export default App;
