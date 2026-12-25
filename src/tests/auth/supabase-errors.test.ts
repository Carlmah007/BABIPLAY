import { describe, expect, it } from 'vitest'
import { friendlyError } from '../../services/supabaseAuthService'

describe('erreurs Supabase — messages réseau en français', () => {
  it('traduit « Failed to fetch » avec une piste de résolution', () => {
    const message = friendlyError('Failed to fetch')
    expect(message).toContain('Impossible de joindre le serveur de connexion')
    expect(message).toContain('dashboard Supabase')
  })

  it('traduit les variantes navigateur (Safari, Node, WebKit)', () => {
    for (const raw of ['Load failed', 'NetworkError when attempting to fetch resource']) {
      expect(friendlyError(raw)).toContain('Impossible de joindre le serveur de connexion')
    }
  })

  it('conserve les messages déjà traduits', () => {
    expect(friendlyError('Invalid login credentials')).toBe('E-mail ou mot de passe incorrect.')
  })
})
