const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("--- Sincronizando Banco Feng Brasil ---");

  // 1. Criar Itens (Produtos)
  console.log("Cadastrando produtos...");
  const item1 = await prisma.item.upsert({
    where: { id: 1 }, // Usando ID fixo para o seed não duplicar
    update: {},
    create: {
      name: 'Whey Protein Isolado',
      description: 'Suplemento proteico de alta absorção',
      price: 189.90,
    },
  });

  const item2 = await prisma.item.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: 'Creatina Monohidratada',
      description: 'Aumento de força e performance',
      price: 95.00,
    },
  });

  // 2. Criar ou Atualizar Cliente
  const cliente = await prisma.client.upsert({
    where: { email: 'patricia.matos@email.com' },
    update: {},
    create: {
      name: 'Patrícia Matos',
      email: 'patricia.matos@email.com',
      phone: '(21) 9999-9999',
    },
  });

  // 3. Criar Pedido com Item vinculado (Necessário para não dar erro de totalValue)
  const novoPedido = await prisma.order.create({
    data: {
      clientId: cliente.id,
      totalValue: item1.price,
      items: {
        create: [
          { itemId: item1.id }
        ]
      }
    },
  });

  console.log(`✅ Sucesso! Produtos cadastrados e Pedido #${novoPedido.id} criado.`);
}

main()
  .catch((e) => {
    console.error("❌ Erro no Seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });