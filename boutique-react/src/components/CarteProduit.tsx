import type { Produit } from "../types";
import { formatPrix } from "../outils";
type CarteProduitProps = {
    produit: Produit;
};

export function CarteProduit({ produit }: CarteProduitProps) {
    return (
        <article className="carte">

            <h3>{produit.nom}</h3>

            <p className="prix">{formatPrix(produit.prix)}</p>

            <button type="button" disabled={produit.stock === 0}>
                {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
            </button>

        </article>
    );
}