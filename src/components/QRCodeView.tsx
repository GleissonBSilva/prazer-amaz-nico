import { AppView } from '../types';
import { Info, Printer, Share2, Globe, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { QRCodeCanvas } from 'qrcode.react';

interface QRCodeViewProps {
  onNavigate: (view: AppView) => void;
}

export default function QRCodeView({ onNavigate }: QRCodeViewProps) {
  // Using the shared app URL or current origin
  const digitalMenuUrl = `${window.location.origin}`;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Cardápio Digital - Amanhecer Amazônico',
          text: 'Confira nosso cardápio digital!',
          url: digitalMenuUrl,
        });
      } catch (error) {
        console.error('Error sharing', error);
      }
    } else {
      navigator.clipboard.writeText(digitalMenuUrl);
      alert('Link copiado para a área de transferência!');
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-10 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-180px)] pb-32 relative z-10">
      <div className="text-center mb-10 w-full max-w-md">
        <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">Cardápio Digital</h2>
        <p className="text-slate-400 font-medium">QR Code central para acesso dos clientes em suas mesas.</p>
      </div>

      {/* Glassmorphism QR Card */}
      <div className="bg-white/5 backdrop-blur-3xl shadow-2xl rounded-[40px] p-10 w-full max-w-md flex flex-col items-center relative overflow-hidden border border-white/10 group hover:border-white/20 transition-all">
        {/* Glow behind QR */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none" />

        {/* Info Header */}
        <div className="w-full mb-10 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            <Globe size={12} /> Link do Estabelecimento
          </div>
          <p className="text-sm font-bold text-white truncate max-w-xs mx-auto opacity-60">
            {digitalMenuUrl}
          </p>
        </div>

        {/* QR Code Display */}
        <div className="bg-white p-6 rounded-[32px] shadow-2xl relative z-10 border border-white/20 mb-8 transform hover:scale-105 transition-transform duration-500 print:shadow-none">
          <QRCodeCanvas 
            value={digitalMenuUrl}
            size={180}
            level="H"
            includeMargin={false}
          />
          <div className="absolute inset-0 border-4 border-indigo-500/10 rounded-[32px] pointer-events-none m-2" />
        </div>

        <p className="text-[10px] font-black text-center text-emerald-400 mb-10 px-6 relative z-10 bg-emerald-500/10 py-3 rounded-2xl border border-emerald-500/20 uppercase tracking-widest flex items-center justify-center gap-2">
          <Info size={14} className="shrink-0" />
          Acesso Geral Habilitado
        </p>

        {/* Actions */}
        <div className="w-full flex flex-col gap-4 relative z-10">
          <button 
            onClick={() => onNavigate(AppView.DIGITAL_MENU)}
            className="w-full bg-indigo-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-900/40 active:scale-95 duration-200"
          >
            Visualizar Como Cliente <ArrowRight size={18} />
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={handlePrint}
              className="w-full bg-white/5 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 border border-white/10 hover:bg-white/10 transition-all active:scale-95 duration-200"
            >
              <Printer size={18} />
              <span className="text-[10px] uppercase">Imprimir</span>
            </button>
            <button 
              onClick={handleShare}
              className="w-full bg-white/5 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 border border-white/10 hover:bg-white/10 transition-all active:scale-95 duration-200"
            >
              <Share2 size={18} className="text-emerald-400" />
              <span className="text-[10px] uppercase">Compartilhar</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center max-w-xs">
        <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest leading-relaxed">
          Dica: Imprima este QR Code em adesivos para cada mesa. Assim os clientes podem fazer pedidos sem chamar o garçom.
        </p>
      </div>
    </main>
  );
}
