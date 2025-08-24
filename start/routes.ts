/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const TodosController = () => import('#controllers/todos_controller')
const UsersController = () => import('#controllers/users_controller')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.get('users', [UsersController, 'index'])
router.post('users/login', [UsersController, 'login'])
router.post('users/register_user', [UsersController, 'register_user'])
router.get('users/getUserInfo', [UsersController, 'getUserInfo'])
router.get('users/logout', [UsersController, 'logout'])

router.post('todos', [TodosController, 'createTodo'])
