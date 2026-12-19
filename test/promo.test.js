import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {

    it('retire 10 % avec le code BIENVENUE10', () => {
        expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
    })

    it('retire 5 € avec le code MOINS5', () => {
        expect(appliquerCodePromo(20, 'MOINS5')).toBe(15)
    })

    it('ne descend jamais sous 0 € avec MOINS5', () => {
        expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
    })

    it('renvoie une erreur pour un code invalide', () => {
        expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
    })

    it('renvoie une erreur pour un montant négatif', () => {
        expect(() => appliquerCodePromo(-10, 'MOINS5')).toThrow('Montant invalide')
    })

    it('renvoie une erreur pour un montant non numérique', () => {
        expect(() => appliquerCodePromo('cinquante', 'MOINS5')).toThrow('Montant invalide')
    })
})
