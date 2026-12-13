import { Metadata } from 'next';
import EligibilityContent from './EligibilityContent';

export const metadata: Metadata = {
    title: "Éligibilité fibre IAM au Maroc : vérifier votre adresse",
    description: "Fibre Maroc Telecom : découvrez comment faire vérifier votre adresse auprès d’IAM. Comparez aussi les offres et demandez un accompagnement, sans test instantané.",
    alternates: { canonical: "/eligibilite" },
};

export default function EligibilityPage() {
    return <EligibilityContent />;
}
