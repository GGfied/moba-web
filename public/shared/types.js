/**
 * Canonical shapes (JSDoc). Implementations must stay compatible.
 *
 * @typedef {0|1} Team
 *
 * @typedef {object} Entity
 * @property {string} id
 * @property {Team} team
 * @property {string} heroId
 * @property {number} hp
 * @property {number} maxHp
 * @property {number} x
 * @property {number} z
 * @property {number} rotY
 * @property {boolean} alive
 * @property {number} moveSpeed
 * @property {number} basicCd
 * @property {Record<string, number>} abilityCds
 * @property {{ mx: number, mz: number } | null} [intent]
 *
 * @typedef {object} BasicAttackDef
 * @property {number} damage
 * @property {number} range
 * @property {number} cooldownMs
 * @property {number} windupMs
 *
 * @typedef {object} AbilityDef
 * @property {string} id
 * @property {string} name
 * @property {number} cooldownMs
 * @property {number} range
 * @property {'dash'|'damage'|'shield'|'slow'} kind
 * @property {number} power
 * @property {number} [durationMs]
 *
 * @typedef {object} HeroDef
 * @property {string} id
 * @property {string} name
 * @property {number} maxHp
 * @property {number} moveSpeed
 * @property {number} color
 * @property {BasicAttackDef} basic
 * @property {AbilityDef[]} abilities
 *
 * @typedef {object} GameState
 * @property {Entity[]} entities
 * @property {number} time
 * @property {Team | null} winnerTeam
 */

export {};
