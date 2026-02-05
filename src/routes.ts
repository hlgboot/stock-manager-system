import { Router } from 'express';
import ProductController from './controllers/ProductController';

const router = Router();

// Rota para criar produto
router.post('/products', ProductController.create);

// Rota para obter produto (todos ou especifico)
router.get('/products', ProductController.readAll);
router.get('/products/:id', ProductController.readOne);

// Rota para atualizar produto
router.put('/products/:id', ProductController.update);

//Rota para deletar produto
router.delete('/products/:id', ProductController.delete);

export default router;