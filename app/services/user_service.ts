import { inject } from '@adonisjs/core'
import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

@inject()
export class UserService {
  constructor(private ctx: HttpContext) {}

  all() {
    console.log(this.ctx.auth.user)
    return this.ctx.auth.user || 'okey'
    // return users from db
  }

  async login({ email, password }: { email: string; password: string }) {
    const user = await User.verifyCredentials(email, password)
    const token = await User.accessTokens.create(user)
    return {
      user: user,
      token: token.value!.release(),
    }
  }

  async register_user({
    email,
    password,
    fullName,
  }: {
    email: string
    password: string
    fullName: string
  }) {
    try {
      await User.create({
        email: email,
        password: password,
        fullName: fullName,
      })
      return await this.login({ email: email, password: password })
    } catch (error) {
      throw new Error(error)
    }
  }
  public async FindByEmail(email: string) {
    return await User.query().where('email', email).first()
  }

  async getUserInfo() {}
}
