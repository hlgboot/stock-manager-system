import { Router } from 'express';
import ProductController from './product.controller';

const router = Router();

// Rota para criar produto
router.post('/', ProductController.create);

// Rota para obter produto (todos ou especifico)
router.get('/', ProductController.readAll);
router.get('/:id', ProductController.readOne);

// Rota para atualizar produto
router.put('/:id', ProductController.update);

//Rota para deletar produto
router.delete('/:id', ProductController.delete);

export default router;