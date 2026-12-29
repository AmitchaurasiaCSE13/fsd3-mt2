import { Router } from 'express'
import { create,list,show,update,remove } from '../controllers/item.controller.js'
const router=Router()
router.route('/').get(list).post(create)
router.route('/:id').get(show).put(update).delete(remove)
export default router
