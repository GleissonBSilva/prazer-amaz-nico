import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  QrCode, 
  Copy, 
  CheckCircle2, 
  Loader2, 
  X, 
  ArrowRight,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { generatePixPayload } from '../lib/pixUtils';
import { PixConfig } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  customerName: string;
  onSuccess: () => void;
  pixConfig?: PixConfig;
}

export default function PaymentModal({ 
  isOpen, 
  onClose, 
  amount, 
  customerName, 
  onSuccess,
  pixConfig = { key: 'gleisson1984@gmail.com', merchantName: 'Spartan3DPrint', merchantCity: 'Manaus' }
}: PaymentModalProps) {
  const [step, setStep] = useState<'loading' | 'qrcode' | 'confirming' | 'success'>('loading');
  const [paymentStatus, setPaymentStatus] = useState<'AGUARDANDO' | 'CONFIRMADO'>('AGUARDANDO');
  const [copied, setCopied] = useState(false);

  const pixPayload = useMemo(() => {
    return generatePixPayload(
      pixConfig.key,
      amount,
      pixConfig.merchantName,
      pixConfig.merchantCity
    );
  }, [pixConfig, amount]);

  // Simulate QR Code generation
  useEffect(() => {
    if (isOpen && step === 'loading') {
      const timer = setTimeout(() => setStep('qrcode'), 800);
      return () => clearTimeout(timer);
    }
  }, [isOpen, step]);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleManualConfirm = () => {
    setPaymentStatus('CONFIRMADO');
  };

  const handleFinalize = () => {
    setStep('confirming');
    // Simulate final bank record creation
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step !== 'confirming' && step !== 'success' ? onClose : undefined}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm glass-card border-white/20 bg-white/5 rounded-[40px] overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            {step !== 'confirming' && step !== 'success' && (
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            )}

            <div className="p-8 pt-10">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">
                  <Smartphone size={12} /> Checkout Seguro Pix
                </div>
                <h3 className="text-white font-bold text-xl tracking-tight">
                  {step === 'success' ? 'Venda Liquidada' : `Receber de: ${customerName}`}
                </h3>
              </div>

              {/* Dynamic Content */}
              <div className="flex flex-col items-center gap-6">
                <AnimatePresence mode="wait">
                  {/* Loading Step */}
                  {step === 'loading' && (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-64 flex flex-col items-center justify-center gap-4"
                    >
                      <Loader2 size={48} className="text-indigo-500 animate-spin" />
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        Processando BR Code...
                      </span>
                    </motion.div>
                  )}

                  {/* QR Code Step */}
                  {(step === 'qrcode' || step === 'confirming') && (
                    <motion.div 
                      key="qrcode"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex flex-col items-center gap-6 w-full"
                    >
                      {/* Price focus */}
                      <div className="text-center">
                        <p className="text-5xl font-black text-white tracking-tighter">
                          R$ {amount.toFixed(2).replace('.', ',')}
                        </p>
                        <div className={`mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${
                          paymentStatus === 'CONFIRMADO' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-400'
                        }`}>
                          {paymentStatus === 'CONFIRMADO' ? <CheckCircle2 size={12} /> : <Loader2 size={12} className="animate-spin" />}
                          Status: {paymentStatus}
                        </div>
                      </div>

                      {/* QR Display */}
                      <div className="relative p-6 bg-white rounded-[32px] shadow-2xl">
                        <QRCodeCanvas 
                          value={pixPayload}
                          size={180}
                          level="M"
                          includeMargin={false}
                        />
                        {paymentStatus === 'CONFIRMADO' && (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-emerald-500/90 backdrop-blur-sm flex flex-col items-center justify-center gap-2 rounded-[32px]"
                          >
                            <CheckCircle2 size={64} className="text-white" />
                            <span className="text-xs font-black text-white uppercase tracking-widest">Confirmado</span>
                          </motion.div>
                        )}
                        {step === 'confirming' && (
                          <div className="absolute inset-0 bg-indigo-600/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2 rounded-[32px]">
                            <Loader2 size={32} className="text-white animate-spin" />
                          </div>
                        )}
                      </div>

                      {/* Pix Key Copy */}
                      <button 
                        onClick={handleCopy}
                        className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-[10px] uppercase tracking-widest transition-all active:scale-95 group"
                      >
                        {copied ? (
                          <CheckCircle2 size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={14} className="text-slate-400 group-hover:text-indigo-400 transition-colors" />
                        )}
                        {copied ? 'Código Copiado' : 'Copia e Cola'}
                      </button>

                      <div className="w-full flex flex-col gap-3">
                        {paymentStatus === 'AGUARDANDO' ? (
                          <button 
                            onClick={handleManualConfirm}
                            className="w-full h-14 bg-white/10 border border-white/20 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2"
                          >
                            <ShieldCheck size={18} className="text-emerald-500" />
                            Confirmar com o Caixa
                          </button>
                        ) : (
                          <button 
                            disabled={step === 'confirming'}
                            onClick={handleFinalize}
                            className="w-full h-16 bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-900/40 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                          >
                            Finalizar Venda
                            <ArrowRight size={20} />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Success Step */}
                  {step === 'success' && (
                    <motion.div 
                      key="success"
                      className="h-64 flex flex-col items-center justify-center gap-6"
                    >
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", damping: 10, stiffness: 100 }}
                        className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-900/60"
                      >
                        <CheckCircle2 size={64} className="text-white" />
                      </motion.div>
                      <div className="flex flex-col items-center text-center">
                        <p className="text-emerald-400 font-black text-xs uppercase tracking-widest mb-1">Recebimento Aprovado</p>
                        <p className="text-slate-500 text-[10px] font-medium italic">Venda registrada e comanda encerrada.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Audit Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">
                  Audit: Registrado por {paymentStatus === 'CONFIRMADO' ? 'Lucas Mendes (Garçom)' : 'Aguardando Validação'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
