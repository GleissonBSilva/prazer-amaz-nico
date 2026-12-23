import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Copy, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Loader2
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { generatePixPayload } from '../lib/pixUtils';
import { PixConfig, PaymentMethod } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  total: number;
  pixConfig: PixConfig;
  onComplete: (paymentMethod: PaymentMethod) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  orderId,
  total,
  pixConfig,
  onComplete
}: CheckoutModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [pixStatus, setPixStatus] = useState<'AGUARDANDO' | 'CONFIRMADO'>('AGUARDANDO');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const pixPayload = useMemo(() => {
    return generatePixPayload(
      pixConfig.key,
      total,
      pixConfig.merchantName,
      pixConfig.merchantCity,
      orderId.replace('#', '')
    );
  }, [pixConfig, total, orderId]);

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
    if (method !== 'pix') {
      setPixStatus('CONFIRMADO'); // Cards are confirmed via terminal immediately in this mock
    } else {
      setPixStatus('AGUARDANDO');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pixPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleManualConfirm = () => {
    setPixStatus('CONFIRMADO');
  };

  const handleFinalize = async () => {
    if (!selectedMethod) return;
    
    setIsProcessing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Success animation time
    setTimeout(() => {
      onComplete(selectedMethod);
      onClose();
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={!isProcessing && !isSuccess ? onClose : undefined}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-md glass-card border-white/20 bg-white/5 rounded-[40px] overflow-hidden shadow-2xl"
        >
          {/* Success Overlay */}
          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-50 bg-emerald-500 flex flex-col items-center justify-center gap-6"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                >
                  <CheckCircle2 size={120} className="text-white" />
                </motion.div>
                <div className="text-center">
                  <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Venda Concluída</h2>
                  <p className="text-emerald-100 font-medium text-sm mt-2 opacity-80 italic">Mesa {orderId} encerrada com sucesso.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">Checkout Amanhecer</h3>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Pedido {orderId}</p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                disabled={isProcessing}
              >
                <X size={20} />
              </button>
            </div>

            {!selectedMethod ? (
              <div className="space-y-6">
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl text-center">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total a Receber</p>
                  <p className="text-4xl font-black text-white tracking-tighter">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <PaymentMethodButton 
                    icon={<CreditCard size={20} />}
                    label="Cartão de Crédito"
                    onClick={() => handleMethodSelect('credit')}
                  />
                  <PaymentMethodButton 
                    icon={<CreditCard size={20} />}
                    label="Cartão de Débito"
                    onClick={() => handleMethodSelect('debit')}
                  />
                  <PaymentMethodButton 
                    icon={<QrCode size={20} />}
                    label="Pagamento Pix"
                    onClick={() => handleMethodSelect('pix')}
                    highlight
                  />
                </div>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {selectedMethod === 'pix' ? (
                  <div className="flex flex-col items-center gap-6">
                    <div className="text-center">
                      <p className="text-4xl font-black text-white tracking-tighter mb-2">
                        R$ {total.toFixed(2).replace('.', ',')}
                      </p>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${
                        pixStatus === 'CONFIRMADO' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-400'
                      }`}>
                        {pixStatus === 'CONFIRMADO' ? <CheckCircle2 size={12} /> : <Loader2 size={12} className="animate-spin" />}
                        Status: {pixStatus}
                      </div>
                    </div>

                    <div className="relative p-6 bg-white rounded-[32px] shadow-2xl">
                      <QRCodeCanvas value={pixPayload} size={160} level="M" />
                      {pixStatus === 'CONFIRMADO' && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 bg-emerald-500/90 backdrop-blur-sm flex flex-col items-center justify-center gap-2 rounded-[32px]"
                        >
                          <CheckCircle2 size={48} className="text-white" />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Confirmado</span>
                        </motion.div>
                      )}
                    </div>

                    <button 
                      onClick={handleCopy}
                      className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-[10px] uppercase tracking-widest transition-all active:scale-95"
                    >
                      {copied ? <CheckCircle2 size={14} className="text-emerald-400" /> : <Copy size={14} className="text-slate-400" />}
                      {copied ? 'Código Copiado' : 'Copia e Cola'}
                    </button>

                    <div className="w-full">
                      {pixStatus === 'AGUARDANDO' ? (
                        <button 
                          onClick={handleManualConfirm}
                          className="w-full h-14 bg-white/10 border border-white/20 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2"
                        >
                          <ShieldCheck size={18} className="text-emerald-500" />
                          Confirmar Recebimento (Financeiro)
                        </button>
                      ) : (
                        <button 
                          disabled={isProcessing}
                          onClick={handleFinalize}
                          className="w-full h-16 bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                        >
                          {isProcessing ? <Loader2 className="animate-spin" /> : 'Fechar Mesa'}
                          {!isProcessing && <ArrowRight size={20} />}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-3xl text-center">
                      <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Smartphone size={32} className="text-indigo-400 animate-pulse" />
                      </div>
                      <h4 className="text-white font-bold text-lg mb-1">Transação Pendente</h4>
                      <p className="text-slate-400 text-xs px-4 leading-relaxed">
                        Aguardando processamento na maquininha externa de {selectedMethod === 'credit' ? 'crédito' : 'débito'}.
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total da Venda</span>
                      <span className="text-xl font-black text-white italic">R$ {total.toFixed(2).replace('.', ',')}</span>
                    </div>

                    <button 
                      disabled={isProcessing}
                      onClick={handleFinalize}
                      className="w-full h-16 bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                    >
                      {isProcessing ? <Loader2 className="animate-spin" /> : 'Fechar Mesa'}
                      {!isProcessing && <ArrowRight size={20} />}
                    </button>
                  </div>
                )}

                <button 
                  onClick={() => setSelectedMethod(null)}
                  className="w-full py-3 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:text-white transition-colors"
                  disabled={isProcessing}
                >
                  Voltar para seleção
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface MethodButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  highlight?: boolean;
}

function PaymentMethodButton({ icon, label, onClick, highlight }: MethodButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border flex items-center gap-4 transition-all hover:scale-[1.02] active:scale-95 ${
        highlight 
          ? 'bg-emerald-500/10 border-emerald-500/30 text-white' 
          : 'bg-white/5 border-white/10 text-slate-300'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
        highlight ? 'bg-emerald-500/20 border-emerald-500/20 text-emerald-400' : 'bg-white/5 border-white/10 text-slate-500'
      }`}>
        {icon}
      </div>
      <span className="font-bold text-sm">{label}</span>
      <ArrowRight size={16} className="ml-auto opacity-30 px-0.5" />
    </button>
  );
}
