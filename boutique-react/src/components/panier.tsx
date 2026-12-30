import type { LignePanier } from "../types";
import { formatPrix } from "../outils";

type PanierProps = {
    lignes: LignePanier[];
    onRetirer: (id: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
    return (
        <aside className="panier">

            <h2>Mon panier</h2>
            {lignes.length === 0 && (
    <p>Votre panier est vide.</p>
    
)}

<ul>
    {lignes.map((ligne) => (
        <li key={ligne.produit.id}>
            {ligne.quantite} x {ligne.produit.nom} :

            {formatPrix(ligne.produit.prix * ligne.quantite)}

            <button
                type="button"
                onClick={() => onRetirer(ligne.produit.id)}
            >
                Retirer
            </button>
        </li>
    ))}
</ul>

<p className="total">
    Total : <strong>
        {formatPrix(
            lignes.reduce(
                (total, ligne) =>
                    total + ligne.produit.prix * ligne.quantite,
                0
            )
        )}
    </strong>
</p>
        </aside>
    );
}