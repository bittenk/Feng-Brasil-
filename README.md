# 🏮 Feng Brasil - Dashboard de Gestão de Vendas

Desenvolvi este ecossistema de gestão de pedidos para a **Feng Brasil**, focando em agilidade operacional e uma experiência visual premium. A aplicação permite o controle total do ciclo de vendas, desde o cadastro de clientes até o detalhamento de itens e gestão de ordens em tempo real.

---

## 🚀 Minhas Decisões de Projeto & Arquitetura

Para garantir que a aplicação funcionasse 100%, tomei decisões estratégicas baseadas em três pilares principais:

### 1. Identidade Visual (UI/UX)
* **Estética Premium (Black & Gold):** Optei por uma interface *Dark Mode* com acentos em dourado e vermelho para refletir a autoridade da marca e reduzir a fadiga visual do operador.
* **Hierarquia de Informações:** Implementei um painel unificado onde o cabeçalho foca em ações globais e o corpo foca em filtragem e visualização de dados.

### 2. Fluxo de Dados & Sincronização
* **Integração Backend-First:** A aplicação consome uma API REST para garantir a persistência real dos dados. Configurei cada ação de criação ou exclusão para disparar uma revalidação automática, mantendo a interface sempre atualizada.
* **Integridade do Banco:** Implementei validações em ambas as pontas (frontend e backend) para evitar falhas como pedidos sem itens ou clientes órfãos.

### 3. Funcionalidades de Busca Inteligente
* **Filtros Combinados:** Desenvolvi uma lógica que permite filtrar por nome de cliente e intervalo de datas simultaneamente, facilitando a localização de pedidos específicos de eventos passados.

---

## 🛠️ Tecnologias Utilizadas

Para atingir a performance máxima e escalabilidade, utilizei:

* **React.js:** Para uma interface componentizada e reativa.
* **Tailwind CSS:** Para estilização responsiva e customizada sob medida.
* **Axios:** Para a comunicação assíncrona e estável com o servidor.
* **Lucide/SVG Custom Icons:** Implementação de ícones intuitivos, como o sistema de lixeira para remoção.
* **Prisma (PostgreSQL/MongoDB):** Para garantir um banco de dados robusto e um histórico de vendas confiável.

---

## 📋 Funcionalidades Implementadas

* **Dashboard de Vendas:** Listagem em tempo real com formatação de moeda brasileira (R$) e datas locais.
* **Gestão de Clientes:** Fluxo otimizado para cadastrar novos compradores sem sair da tela principal.
* **Sistema de Pedidos:** Seleção múltipla de itens com cálculo automático de total.
* **Detalhamento:** Modal de resumo que exibe cada item individual e o valor final da venda.
* **Exclusão Segura:** Botão de remoção com confirmação de segurança para evitar perda acidental de dados.

---

## 📂 Como rodar o projeto

1. Clone o repositório.
2. **Frontend:** Entre na pasta `FRONT-END`, rode `npm install` e `npm run dev`.
3. **Backend:** Entre na pasta `BACK-END`, configure o `.env`, rode as migrações do banco e inicie o servidor na porta 3000.