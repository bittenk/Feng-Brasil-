import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { 
  XMarkIcon, 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
} from '@heroicons/react/24/outline';


const OrderModal = ({ order, isOpen, onClose }) => {
  if (!order || !isOpen) return null;

  const totalItems = order.orderItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-8 py-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                Pedido #{order.id.slice(-8).toUpperCase()}
              </h2>
              <p className="text-gray-600 mt-1">
                {format(new Date(order.date), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors group"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500 group-hover:text-gray-700" />
            </button>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Dados do Cliente */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <UserIcon className="h-8 w-8 text-red-600 mr-3" />
              Dados do Cliente
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center mr-4">
                    <UserIcon className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-gray-900">{order.customer.name}</h4>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                {order.customer.email && (
                  <div className="flex items-center text-gray-600">
                    <EnvelopeIcon className="h-5 w-5 mr-3 text-gray-400" />
                    <span>{order.customer.email}</span>
                  </div>
                )}
                {order.customer.phone && (
                  <div className="flex items-center text-gray-600">
                    <PhoneIcon className="h-5 w-5 mr-3 text-gray-400" />
                    <span>{order.customer.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Itens do Pedido */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              🛒 Itens ({totalItems})
            </h3>
            <div className="space-y-4">
              {order.orderItems.map((item) => (
                <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xl text-gray-900">{item.item.name}</h4>
                      <p className="text-gray-500 text-sm">{item.quantity}x R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-900">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="bg-red-600 rounded-2xl p-8 text-white shadow-xl shadow-red-900/20">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Total do Pedido</h3>
                <p className="opacity-80 capitalize">Status: {order.status.toLowerCase()}</p>
              </div>
              <div className="text-4xl font-black">
                {order.total.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;