const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// BUSCAR PEDIDOS
const getOrders = async (req, res) => {
  const { start, end, clientName } = req.query;

  try {
    const orders = await prisma.order.findMany({
      where: {
        createdAt: {
          gte: start ? new Date(start) : undefined,
          lte: end ? new Date(end) : undefined,
        },
        client: {
          name: { contains: clientName || '', mode: 'insensitive' }
        }
      },
      include: {
        client: true,
        items: { 
          include: {
            item: true 
          } 
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(orders);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);
    res.status(500).json({ error: "Erro ao buscar pedidos" });
  }
};

// CRIAR NOVO PEDIDO - AJUSTADO PARA EVITAR ERROS DE TIPO
const createOrder = async (req, res) => {
  const { clientId, items, totalValue } = req.body; 

  try {
    const newOrder = await prisma.order.create({
      data: {
        // Garante que o valor seja um número Decimal/Float para o Prisma
        totalValue: parseFloat(totalValue), 
        client: {
          connect: { id: parseInt(clientId) }
        },
        items: {
          create: items.map(itemId => ({
            item: {
              // Note que aqui alterei para 'itemId' se o array for de IDs simples
              // ou mantenha 'itemId.id' se for um array de objetos
              connect: { id: parseInt(itemId.id || itemId) }
            }
          }))
        }
      },
      // Inclua isso para retornar o pedido completo para o front-end
      include: {
        client: true,
        items: { include: { item: true } }
      }
    });

    res.status(201).json(newOrder);
  } catch (error) {
    // Se o erro persistir, verifique se o clientId existe no banco
    console.error("ERRO NO BANCO:", error); 
    res.status(500).json({ error: "Erro ao criar pedido no banco. Verifique os IDs." });
  }
};

module.exports = { getOrders, createOrder };