const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { 
        client: true,
        items: { 
          include: { item: true } 
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    console.error("Erro interno no banco:", error);
    res.status(500).json({ error: "Erro ao buscar dados no banco" });
  }
});

// ROTA DE CRIAÇÃO - CORRIGIDA
router.post('/', async (req, res) => {
  // 1. O totalValue deve vir do front-end agora
  const { clientId, items, totalValue } = req.body; 
  
  try {
    const newOrder = await prisma.order.create({
      data: {
        clientId: parseInt(clientId),
        // 2. Adicionado o campo obrigatório totalValue
        totalValue: parseFloat(totalValue), 
        items: {
          create: items.map(itemId => ({
            item: { connect: { id: parseInt(itemId) } }
          }))
        }
      },
      include: { 
        items: { 
          include: { item: true } 
        },
        client: true 
      }
    });
    res.status(201).json(newOrder);
  } catch (error) {
    // Esse log no terminal vai mostrar se o erro mudou
    console.error("ERRO NO PRISMA:", error);
    res.status(500).json({ error: "Erro ao criar pedido no banco" });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.orderItem.deleteMany({
      where: { orderId: parseInt(id) }
    });

    await prisma.order.delete({
      where: { id: parseInt(id) }
    });

    res.status(204).send();
  } catch (error) {
    console.error("Erro ao excluir pedido:", error);
    res.status(500).json({ error: "Erro ao excluir pedido" });
  }
});

module.exports = router;