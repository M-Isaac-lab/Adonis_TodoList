import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

enum RealiseType {
  EnCours = 'en_cours',
  Fini = 'fini',
  Renvoyer = 'renvoyer',
}

export default class Todo extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare description: string

  @column()
  declare realise: RealiseType

  @column()
  declare userId: number

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // Méthodes utilitaires
  isCompleted() {
    return this.realise === RealiseType.Fini
  }

  markAsCompleted() {
    this.realise = RealiseType.Fini
  }

  markAsPostponed() {
    this.realise = RealiseType.Renvoyer
  }
}

// Exportons aussi l'enum pour l'utiliser ailleurs
export { RealiseType }
