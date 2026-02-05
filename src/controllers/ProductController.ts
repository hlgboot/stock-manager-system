import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

class ProductController {

    async create(req: Request, res: Response) {
        try {
            const { name, sku, quantity, minQuantity, price, category, description } = req.body;

            const existing = await prisma.product.findUnique({ where: { sku } });
            if (existing) {
                return res.status(400).json({ error: "SKU já cadastrado." });
            }

            const product = await prisma.product.create({
                data: {
                name,
                sku,
                description,
                category,
                quantity: Number(quantity),
                minQuantity: Number(minQuantity),
                price: Number(price),
                }
            });

            return res.status(201).json(product);

        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar produto." });
        }
    }

    async readAll(req: Request, res: Response) {
        try {
            const products = await prisma.product.findMany({
                orderBy: { updatedAt: 'desc' }
            });
            return res.json(products);

        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar produtos." });
        }
    }

    async readOne(req: Request, res: Response) {
        try {
            const { id } = req.params as { id: string };
            const product = await prisma.product.findUnique({ where: { id } });
            
            if (!product) return res.status(404).json({ error: "Produto não encontrado." });
            
            return res.json(product);

        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar produto." });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params as { id: string };
            const data = req.body;

            const product = await prisma.product.update({
                where: { id },
                data
            });

            return res.json(product);

        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar produto." });
        }
        }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params as { id: string };

            await prisma.product.delete({ where: { id } });

            return res.status(204).send();

        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar produto." });
        }
    }
}

export default new ProductController;