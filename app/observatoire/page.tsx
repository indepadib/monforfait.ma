import ObservatoireContent from './ObservatoireContent';

export const metadata = {
    alternates: { canonical: '/observatoire' },
    title: "Observatoire des Prix Télécom 2026 | MonForfait.ma",
    description: "Analyse indépendante en temps réel des tarifs Fibre et Mobile au Maroc (IAM, Orange, Inwi). Données à destination de la presse et des consommateurs.",
};

export default function ObservatoirePage() {
    return <ObservatoireContent />;
}
