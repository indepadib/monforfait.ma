export const fibreCostCheckedOn = '2026-12-13'
export const fibreCostReviewBy = '2026-12-27T23:59:59Z'
const iam = 'https://www.iam.ma/documents/66341/0/catalogue-internet-residentiels-mars2026.pdf/a7527e70-b68b-56a2-20f0-20852bc0596d#page=2'
const orangeTerms = 'https://www.orange.ma/WiFi-a-la-Maison/Fibre-d-Orange/Offres-Fibre-d-Orange'
const inwi = 'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/fibre-optique'

type Evidence = {
    operator: string
    speed: 100 | 200
    monthly: number
    installation: number | null
    equipment: number | null
    deposit: 'not-separately-stated' | 'refundable-amount-unconfirmed'
    commitment: number | null
    source: string
    terms?: string
    equipmentSource?: string
}

export const reviewedFibreCosts: readonly Evidence[] = [
    {operator:'Orange',speed:100,monthly:349,installation:null,equipment:null,deposit:'not-separately-stated',commitment:12,source:'https://boutique.orange.ma/produit/100-mbps',terms:orangeTerms},
    {operator:'inwi',speed:100,monthly:349,installation:0,equipment:null,deposit:'refundable-amount-unconfirmed',commitment:null,source:inwi},
    {operator:'Maroc Telecom',speed:100,monthly:400,installation:200,equipment:200,deposit:'not-separately-stated',commitment:12,source:'https://www.iam.ma/fibre-optique',terms:iam},
    {operator:'Orange',speed:200,monthly:449,installation:null,equipment:0,deposit:'not-separately-stated',commitment:12,source:'https://boutique.orange.ma/produit/200-mbps',terms:orangeTerms,equipmentSource:'https://www.orange.ma/Livebox7'},
    {operator:'inwi',speed:200,monthly:449,installation:0,equipment:null,deposit:'refundable-amount-unconfirmed',commitment:null,source:inwi},
    {operator:'Maroc Telecom',speed:200,monthly:500,installation:200,equipment:200,deposit:'not-separately-stated',commitment:12,source:'https://www.iam.ma/fibre-optique',terms:iam},
]

export function costForTwelveMonths(offer: Evidence) {
    const subscription = offer.monthly * 12
    const standard = offer.installation === null || offer.equipment === null ||
            offer.deposit === 'refundable-amount-unconfirmed'
        ? null
        : subscription + offer.installation + offer.equipment
    return { subscription, standard }
}
