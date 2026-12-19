import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function arrondir(montant) {
    return Math.round((montant + Number.EPSILON) * 100) / 100
}

export function calculerFacture(articles, options = {}) {
    const sousTotal = arrondir(calculerTotal(articles))
    let apresRemise = sousTotal
    
    if (options.code !== undefined) {
        apresRemise = appliquerCodePromo(sousTotal, options.code)
    }

    apresRemise = arrondir(apresRemise)
    let frais = 0

    if (sousTotal > 0) {
        frais = calculerFrais(apresRemise, options.express ?? false)
    }

    frais = arrondir(frais)
    const total = arrondir(apresRemise + frais)

    return {
        sousTotal, apresRemise, frais, total
    }
}