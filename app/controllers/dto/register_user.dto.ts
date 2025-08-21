import vine from '@vinejs/vine'

export const Register_userDto_Schema = vine.compile(
  vine.object({
    fullName: vine.string().minLength(1),
    email: vine.string().email().normalizeEmail(),
    password: vine.string().minLength(2),
  })
)
