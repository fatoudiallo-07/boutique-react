import type { Produit } from "../types";
import { formatPrix } from "../outils";
type CarteProduitProps = {
    produit: Produit;
     onAjouter: (produit: Produit) => void;
};

export function CarteProduit({ produit, onAjouter }: CarteProduitProps) {
    return (
        <article className="carte">

            <h3>{produit.nom}</h3>

            <p className="prix">{formatPrix(produit.prix)}</p>

           <button
    type="button"
    disabled={produit.stock === 0}
    onClick={() => onAjouter(produit)}
>
    {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
</button>

        </article>
    );
}