import vine from '@vinejs/vine'
import { RealiseType } from '#models/todo'

export const create_todoDto = vine.compile(
  vine.object({
    title: vine.string().minLength(1),
    description: vine.string().minLength(1),
    realise: vine.enum(RealiseType),
  })
)
