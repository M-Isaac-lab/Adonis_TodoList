import { inject } from '@adonisjs/core'
import Todo, { RealiseType } from '#models/todo'
import { ModelObject } from '@adonisjs/lucid/types/model'
import { UserService } from '#services/user_service'

@inject()
export class TodoService {

  constructor(
    private userService : UserService
  ) {
  }

  async createTodo(payload: {
      description: string
      realise: RealiseType
      title: string
    },
    user: ModelObject
  ) {
    const userVerification = await this.userService.FindByEmail(user.email)
    if (!userVerification) throw new Error('User Not Found')
    return await Todo.create({
      title: payload.title,
      description: payload.description,
      realise: payload.realise,
      userId: userVerification.id,
    })
  }
}
