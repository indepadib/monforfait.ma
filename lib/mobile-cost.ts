export function mobileCost(monthlyDh: number, activationDh?: number | null) {
    const months = 12
    const yearlySubscription = Math.round(months * monthlyDh * 100) / 100
    const knownActivation = typeof activationDh === 'number' && Number.isFinite(activationDh) && activationDh >= 0
    return {
        yearlySubscription,
        yearlyWithActivation: knownActivation ? Math.round((yearlySubscription + activationDh) * 100) / 100 : null,
    }
}
