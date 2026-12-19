import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

const articles = [
    { prix: 20, quantite: 2 },
    { prix: 15, quantite: 1 }
]

describe('calculerFacture', () => {

    it('calcule une facture sans option', () => {
        expect(calculerFacture(articles)).toEqual({
            sousTotal: 55, apresRemise: 55, frais: 0, total: 55
        })
    })

    it('applique le code promo MOINS5', () => {
        expect(calculerFacture(articles, { code: 'MOINS5' })).toEqual({
            sousTotal: 55, apresRemise: 50, frais: 0, total: 50
        })
    })

    it('applique le code promo BIENVENUE10', () => {
        expect(calculerFacture(articles, { code: 'BIENVENUE10' })).toEqual({
            sousTotal: 55, apresRemise: 49.5, frais: 4.9, total: 54.4
        })
    })

    it('calcule les frais de livraison express', () => {
        expect(calculerFacture(articles, { express: true })).toEqual({
            sousTotal: 55, apresRemise: 55, frais: 9.9, total: 64.9
        })
    })

    it('renvoie une facture à zéro pour un panier vide', () => {
        expect(calculerFacture([])).toEqual({
            sousTotal: 0, apresRemise: 0, frais: 0, total: 0
        })
    })
})
