import vine from '@vinejs/vine'

export const LoginDto_Schema = vine.compile(
  vine.object({
    email: vine.string().email().normalizeEmail(),
    password: vine.string().minLength(2),
  })
)
