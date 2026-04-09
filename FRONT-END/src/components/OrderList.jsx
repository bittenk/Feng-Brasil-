import React, { useEffect, useState } from "react";
import axios from "axios";

// --- ÍCONE SVG DE LIXEIRA (ADICIONADO) ---
const IconeLixeira = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="w-3.5 h-3.5"
  >
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const OrderList = () => {
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [itensCardapio, setItensCardapio] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estados de Filtro
  const [busca, setBusca] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");

  // Modais
  const [mostrarFormPedido, setMostrarFormPedido] = useState(false);
  const [mostrarFormCliente, setMostrarFormCliente] = useState(false);
  const [pedidoDetalhado, setPedidoDetalhado] = useState(null);

  // Estados dos Formulários
  const [nomeCliente, setNomeCliente] = useState("");
  const [emailCliente, setEmailCliente] = useState("");
  const [telefoneCliente, setTelefoneCliente] = useState("");
  const [clienteSelecionado, setClienteSelecionado] = useState("");
  const [itensSelecionados, setItensSelecionados] = useState([]);

  const carregarDados = () => {
    setLoading(true);
    Promise.all([
      axios.get("https://feng-brasil.onrender.com/api/orders"),
      axios.get("https://feng-brasil.onrender.com/api/items"),
      axios.get("https://feng-brasil.onrender.com/api/clients"),
    ])
      .then(([resOrders, resItems, resClients]) => {
        setPedidos(resOrders.data);
        setItensCardapio(resItems.data);
        setClientes(resClients.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar:", err);
        setLoading(false);
      });
  };

  useEffect(() => { carregarDados(); }, []);

  // --- FUNÇÃO DE REMOVER CORRIGIDA (ADICIONADA) ---
  const removerPedido = async (id) => {
    // Alerta de confirmação nativo do navegador
    if (window.confirm("Deseja realmente excluir este pedido? Esta ação é irreversível.")) {
      try {
        await await axios.delete(`https://feng-brasil.onrender.com/api/orders/${id}`);
        carregarDados(); // Recarrega a tabela após excluir
      } catch (err) {
        console.error("Erro ao remover:", err);
        alert("Erro ao remover o pedido. Verifique a conexão.");
      }
    }
  };

  const pedidosFiltrados = pedidos.filter((p) => {
    const dataPedidoRaw = new Date(p.createdAt);
    const dataPedidoFormatada = dataPedidoRaw.toISOString().split('T')[0];
    const matchesBusca = p.client?.name?.toLowerCase().includes(busca.toLowerCase());
    const matchesDataInicio = dataInicio ? dataPedidoFormatada >= dataInicio : true;
    const matchesDataFim = dataFim ? dataPedidoFormatada <= dataFim : true;
    return matchesBusca && matchesDataInicio && matchesDataFim;
  });

  // Funções de salvamento (mantidas do seu código funcional)
  const salvarCliente = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://feng-brasil.onrender.com/api/clients", {
        name: nomeCliente, email: emailCliente, phone: telefoneCliente,
      });
      alert("Cliente cadastrado!");
      setMostrarFormCliente(false);
      setNomeCliente(""); setEmailCliente(""); setTelefoneCliente("");
      carregarDados();
    } catch (err) { alert("Erro ao salvar cliente."); }
  };

  const salvarPedido = async (e) => {
    e.preventDefault();
    try {
      const total = itensSelecionados.reduce((acc, id) => {
        const item = itensCardapio.find((i) => i.id === Number(id));
        return acc + (item?.price || 0);
      }, 0);
      await axios.post("https://feng-brasil.onrender.com/api/orders", {
        clientId: Number(clienteSelecionado),
        items: itensSelecionados.map((id) => Number(id)),
        totalValue: total,
      });
      setMostrarFormPedido(false);
      setItensSelecionados([]);
      setClienteSelecionado("");
      carregarDados();
    } catch (err) { alert("Erro ao salvar pedido."); }
  };

  if (loading) return <div className="p-10 text-yellow-500 bg-black min-h-screen font-black uppercase italic text-center">Carregando...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-black min-h-screen text-white">
      
      <div className="bg-[#0a0a0c] border border-gray-800 p-8 rounded-2xl shadow-2xl">
        
        {/* CABEÇALHO */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-gray-800 pb-8 gap-4">
          <h1 className="text-4xl font-black text-yellow-500 uppercase italic tracking-tighter">
            Painel de Vendas
          </h1>
          <div className="flex gap-4">
            <button onClick={() => setMostrarFormCliente(true)} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-black text-xs uppercase hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-900/20">
              + Cadastrar Cliente
            </button>
            <button onClick={() => setMostrarFormPedido(true)} className="bg-red-600 text-white px-6 py-3 rounded-lg font-black text-xs uppercase hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-900/20">
              + Novo Pedido
            </button>
          </div>
        </div>

        {/* ÁREA DE FILTROS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#111114] p-6 rounded-xl border border-gray-800 mb-10 shadow-inner">
          <div>
            <label className="text-[11px] uppercase font-black text-gray-500 mb-3 block">Buscar Cliente</label>
            <input type="text" placeholder="Ex: Erick..." className="w-full bg-black border border-gray-800 p-3 rounded-lg text-sm outline-none focus:border-yellow-500" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
          <div>
            <label className="text-[11px] uppercase font-black text-gray-500 mb-3 block">Data Início</label>
            <input type="date" className="w-full bg-black border border-gray-800 p-3 rounded-lg text-sm text-gray-400 outline-none focus:border-yellow-500" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} />
          </div>
          <div>
            <label className="text-[11px] uppercase font-black text-gray-500 mb-3 block">Data Fim</label>
            <input type="date" className="w-full bg-black border border-gray-800 p-3 rounded-lg text-sm text-gray-400 outline-none focus:border-yellow-500" value={dataFim} onChange={(e) => setDataFim(e.target.value)} />
          </div>
        </div>

        {/* TABELA DE PEDIDOS */}
        <div className="bg-black/30 rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#111114] text-yellow-500 uppercase font-black italic">
              <tr>
                <th className="p-6">Data / Hora</th>
                <th className="p-6">Cliente</th>
                <th className="p-6">Total</th>
                <th className="p-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {pedidosFiltrados.length > 0 ? (
                pedidosFiltrados.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-6 text-gray-500">
                      {new Date(p.createdAt).toLocaleString("pt-BR")}
                    </td>
                    <td className="p-6 font-black uppercase text-gray-200">
                      {p.client?.name}
                    </td>
                    <td className="p-6 text-yellow-500 font-black text-sm italic">
                      R$ {p.totalValue?.toFixed(2)}
                    </td>
                    <td className="p-6 text-right flex justify-end gap-2.5 items-center">
                      <button 
                        onClick={() => setPedidoDetalhado(p)} 
                        className="bg-blue-600/10 text-blue-500 border border-blue-600/20 px-4 py-2 rounded font-bold uppercase text-[10px] hover:bg-blue-600 hover:text-white transition-all shadow-lg"
                      >
                        Detalhes
                      </button>
                      
                      {/* --- BOTÃO DE REMOVER COM LIXEIRA (ADICIONADO) --- */}
                      <button 
                        onClick={() => removerPedido(p.id)} 
                        className="bg-gray-800/60 text-gray-500 border border-gray-700/50 p-2.5 rounded hover:bg-red-700/20 hover:text-red-500 hover:border-red-700/30 transition-all active:scale-95 group"
                        title="Remover Pedido"
                      >
                        <IconeLixeira />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-20 text-center text-gray-700 italic font-black uppercase tracking-widest">
                    Nenhum registro para este filtro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAIS (MANTIDOS) */}
      {mostrarFormCliente && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={salvarCliente} className="bg-[#0a0a0c] border border-blue-500/30 p-10 rounded-2xl max-w-sm w-full">
            <h2 className="text-2xl font-black text-blue-400 mb-8 uppercase text-center italic">Novo Cliente</h2>
            <div className="space-y-4 mb-8">
              <input type="text" placeholder="Nome" required className="w-full bg-black p-4 rounded-lg border border-gray-800 text-white outline-none focus:border-blue-500" value={nomeCliente} onChange={(e) => setNomeCliente(e.target.value)} />
              <input type="email" placeholder="E-mail" required className="w-full bg-black p-4 rounded-lg border border-gray-800 text-white outline-none focus:border-blue-500" value={emailCliente} onChange={(e) => setEmailCliente(e.target.value)} />
              <input type="text" placeholder="Telefone" className="w-full bg-black p-4 rounded-lg border border-gray-800 text-white outline-none focus:border-blue-500" value={telefoneCliente} onChange={(e) => setTelefoneCliente(e.target.value)} />
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setMostrarFormCliente(false)} className="flex-1 border border-gray-700 text-gray-500 py-3 rounded-lg font-black uppercase text-xs">Cancelar</button>
              <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-black uppercase text-xs">Salvar</button>
            </div>
          </form>
        </div>
      )}

      {mostrarFormPedido && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={salvarPedido} className="bg-[#0a0a0c] border border-red-500/30 p-10 rounded-2xl max-w-sm w-full shadow-2xl">
            <h2 className="text-2xl font-black text-red-500 mb-8 uppercase text-center italic">Novo Pedido</h2>
            <select required className="w-full bg-black p-4 mb-6 rounded-lg border border-gray-800 text-white outline-none focus:border-red-500" value={clienteSelecionado} onChange={(e) => setClienteSelecionado(e.target.value)}>
              <option value="">-- Selecione o Cliente --</option>
              {clientes.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
            </select>
            <div className="max-h-52 overflow-y-auto space-y-3 mb-8">
              {itensCardapio.map((item) => (
                <label key={item.id} className="flex items-center gap-3 bg-black p-3 rounded-lg border border-gray-800 cursor-pointer hover:border-red-500 transition-all">
                  <input type="checkbox" className="accent-red-500" value={item.id} checked={itensSelecionados.includes(item.id)} onChange={(e) => {
                    const val = Number(e.target.value);
                    setItensSelecionados((prev) => prev.includes(val) ? prev.filter((id) => id !== val) : [...prev, val]);
                  }} />
                  <span className="text-xs font-bold text-gray-300">{item.name} - <span className="text-yellow-500">R$ {item.price.toFixed(2)}</span></span>
                </label>
              ))}
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setMostrarFormPedido(false)} className="flex-1 border border-gray-700 text-gray-500 py-3 rounded-lg font-black uppercase text-xs">Sair</button>
              <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded-lg font-black uppercase text-xs">Finalizar</button>
            </div>
          </form>
        </div>
      )}

      {pedidoDetalhado && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0a0a0c] border border-blue-500/20 p-8 rounded-2xl max-w-sm w-full shadow-2xl">
            <h2 className="text-2xl font-black text-blue-400 mb-6 uppercase italic tracking-tighter">Resumo da Venda</h2>
            <div className="space-y-4 mb-10 border-t border-gray-800 pt-6">
              {pedidoDetalhado.items?.map((v, i) => (
                <div key={i} className="flex justify-between items-center text-[11px]">
                  <span className="text-gray-400 font-bold tracking-tight uppercase">{v.item?.name}</span>
                  <span className="text-yellow-500 font-black italic">R$ {v.item?.price?.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="bg-black p-5 rounded-xl flex justify-between items-center mb-8 border border-gray-800">
              <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Valor Total</span>
              <span className="text-3xl font-black text-yellow-500 italic tracking-tighter">R$ {pedidoDetalhado.totalValue?.toFixed(2)}</span>
            </div>
            <button onClick={() => setPedidoDetalhado(null)} className="w-full bg-gray-900 py-4 rounded-xl font-black text-[11px] uppercase text-gray-400 hover:text-white transition-all">Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderList;