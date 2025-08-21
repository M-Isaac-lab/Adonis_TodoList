import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
import { UserService } from '#services/user_service'
import { LoginDto_Schema } from '#controllers/dto/login.dto'
import { Register_userDto_Schema } from '#controllers/dto/register_user.dto'

@inject()
export default class UsersController {
  constructor(private userService: UserService) {}

  index() {
    return this.userService.all()
  }

  async login({ request }: HttpContext) {
    const data = request.all()
    const payload = await LoginDto_Schema.validate(data)
    return this.userService.login(payload)
  }

  async register_user({ request }: HttpContext) {
    const data = request.all()
    const payload = await Register_userDto_Schema.validate(data)
    return this.userService.register_user(payload)
  }

  async getUserInfo() {
    return this.userService.getUserInfo()
  }
  async logout({ auth }: HttpContext) {
    const user = await auth.authenticate()
    console.log(user.$original)
    return user.$original
  }
}
