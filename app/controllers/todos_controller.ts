// import type { HttpContext } from '@adonisjs/core/http'

import { TodoService } from '#services/todo_service'
import { HttpContext } from '@adonisjs/core/http'
import { create_todoDto } from '#controllers/dto/create_todo.dto'
import { inject } from '@adonisjs/core'


@inject()
export default class TodosController {
  constructor(
    private readonly todoService : TodoService
  ) {
  }

  async createTodo({ request, auth }: HttpContext) {
    const user = await auth.authenticate()
    const data = request.all()
    const payload = await create_todoDto.validate(data)
    return await this.todoService.createTodo(payload, user.$original)
  }
}
