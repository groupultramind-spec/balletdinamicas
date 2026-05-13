import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Layers, 
  FileText, 
  Users, 
  Smartphone, 
  Check, 
  X, 
  ChevronDown, 
  MessageCircle,
  ShieldCheck,
  Star,
  Lock,
  Play,
  Pause,
  Clock,
  Copy,
  QrCode,
  Send,
  User,
  ShoppingBag,
  Heart,
  Sparkles,
  Music,
  Wind,
  Trophy,
  Shield,
  Fingerprint
} from "lucide-react";
import { Security } from "./utils/security";
import { CONTENT } from "./constants";

const validateCPF = (cpf: string) => {
  const cleanCPF = cpf.replace(/\D/g, "");
  if (cleanCPF.length !== 11) return false;
  if (/^(\d)\1+$/.test(cleanCPF)) return false;

  let sum = 0;
  for (let i = 1; i <= 9; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
  }
  let rev = (sum * 10) % 11;
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(cleanCPF.substring(9, 10))) return false;

  sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
  }
  rev = (sum * 10) % 11;
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(cleanCPF.substring(10, 11))) return false;

  return true;
};

const maskCPF = (value: string) => {
  return value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1");
};

const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <img src="/logo.png" alt="Dinâmicas de Ballet" className={`${className} object-contain`} />
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-brand-primary/10 px-6 py-4">
    <div className="max-w-6xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Logo className="w-10 h-10" />
        <span className="font-black text-brand-dark uppercase tracking-tighter text-xl">
          Dinâmicas de <span className="text-brand-primary">Ballet</span>
        </span>
      </div>
      <a 
        href="#pricing" 
        className="hidden md:block px-6 py-2 bg-brand-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
      >
        Começar Agora
      </a>
    </div>
  </nav>
);

const IconMap: Record<string, any> = {
  Layers,
  FileText,
  Users,
  Smartphone,
};

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block px-4 py-1 rounded-full bg-brand-primary text-white text-xs font-bold tracking-wider mb-4">
    {children}
  </span>
);

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-16 px-6 md:py-24 ${className}`}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const AccordionItem = ({ question, answer }: { question: string; answer: string; key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-brand-primary transition-colors"
      >
        <span className="text-lg font-semibold">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FloatingShapes = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <motion.div
      animate={{ 
        y: [0, -20, 0],
        rotate: [0, 5, 0]
      }}
      transition={{ duration: 5, repeat: Infinity }}
      className="absolute top-[10%] left-[5%] w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl"
    />
    <motion.div
      animate={{ 
        y: [0, 20, 0],
        rotate: [0, -5, 0]
      }}
      transition={{ duration: 7, repeat: Infinity, delay: 1 }}
      className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl"
    />
    <div className="absolute top-1/4 right-10 opacity-10">
      <Sparkles className="w-12 h-12 text-brand-primary" />
    </div>
    <div className="absolute bottom-1/4 left-10 opacity-10">
      <Music className="w-12 h-12 text-brand-primary" />
    </div>
  </div>
);

const PurchaseNotification = () => {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % (CONTENT as any).purchaseNotifications.length);
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const notification = (CONTENT as any).purchaseNotifications[current];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-32 left-8 z-[60] bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-4 max-w-[280px]"
        >
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">
              {notification.name} de {notification.city}
            </p>
            <p className="text-[10px] text-gray-500">
              Acabou de comprar o Pack! <span className="text-brand-primary font-bold">Há {notification.time}</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PaymentModal = ({ isOpen, onClose, planName, price, utms }: { isOpen: boolean; onClose: () => void; planName: string; price: string; utms: Record<string, string> }) => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [copied, setCopied] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [pixCode, setPixCode] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"form" | "pix">("form");
  const [clientData, setClientData] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "11999999999" // Default to avoid extra input
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    if (name === "cpf") value = maskCPF(value);
    setClientData(prev => ({ ...prev, [name]: value }));
  };

  const getAuthToken = async () => {
    const clientId = import.meta.env.VITE_SYNCPAY_CLIENT_ID;
    const clientSecret = import.meta.env.VITE_SYNCPAY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error("Configurações da Sync Pay (Client ID/Secret) ausentes no .env");
    }

    const res = await fetch("/.netlify/functions/syncpay/partner/v1/auth-token", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret
      })
    });

    console.log(`[Auth] Status: ${res.status}`);

    const contentType = res.headers.get("content-type");
    let responseBody = "";
    try {
      responseBody = await res.text();
    } catch (e) {
      responseBody = "Não foi possível ler o corpo da resposta";
    }

    if (!res.ok) {
      console.error("Erro na API Sync Pay:", res.status, responseBody);
      throw new Error(`Erro na autenticação: ${res.status} - ${responseBody.substring(0, 200)}`);
    }

    if (!contentType || !contentType.includes("application/json")) {
      throw new Error(`Resposta inválida (não JSON): ${res.status}`);
    }

    const data = JSON.parse(responseBody);
    return data.access_token;
  };

  const generatePayment = async () => {
    if (!clientData.name || !clientData.cpf || !clientData.email) {
      setError("Por favor, preencha todos os campos.");
      return;
    }
    
    if (!validateCPF(clientData.cpf)) {
      setError("CPF inválido. Por favor, verifique os números.");
      return;
    }
    
    setIsLoading(true);
    setError("");
    
    // Internal Secure Protocol
    console.log("%c[SYSTEM] Initiating Secure Protocol...", "color: #10b981; font-weight: bold;");
    const secureToken = Security.encrypt(clientData);
    console.log("%c[SYSTEM] Handshake Generated", "color: #10b981;");
    
    try {
      const token = await getAuthToken();
      
      const chargeRes = await fetch("/.netlify/functions/syncpay/partner/v1/cash-in", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: JSON.stringify({
          amount: parseFloat(price),
          description: `Pack Dinâmicas Ballet - ${planName}`,
          client: {
            name: clientData.name,
            cpf: clientData.cpf.replace(/\D/g, ""),
            email: clientData.email,
            phone: clientData.phone
          },
          metadata: utms
        }),
      });

      const contentType = chargeRes.headers.get("content-type");
      let chargeBody = "";
      try {
        chargeBody = await chargeRes.text();
      } catch (e) {
        chargeBody = "Não foi possível ler o corpo da resposta";
      }

      if (!chargeRes.ok) {
        console.error("Erro ao gerar Pix:", chargeRes.status, chargeBody);
        throw new Error(`Erro ao gerar Pix: ${chargeRes.status} - ${chargeBody.substring(0, 50)}`);
      }

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Resposta inválida (não JSON) ao gerar Pix: ${chargeRes.status}`);
      }

      const chargeData = JSON.parse(chargeBody);
      
      const code = chargeData.pix_code || "";
      const id = chargeData.identifier || "";
      
      if (!code) throw new Error("Código Pix não retornado pela API.");
      
      setPixCode(code);
      setPaymentId(id);
      setStep("pix");
    } catch (err: any) {
      console.error("Payment Error:", err);
      setError(err.message || "Erro inesperado ao gerar pagamento.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setIsVerifying(false);
      setIsSuccess(false);
      setPixCode("");
      setPaymentId("");
      setError("");
      setStep("form");
      setTimeLeft(300);
      setClientData({ name: "", cpf: "", email: "", phone: "11999999999" });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const sendTelegramNotification = async () => {
    try {
      // Chamada para a nossa Netlify Function (Servidor)
      // Isso é muito mais seguro e confiável
      await fetch(`/.netlify/functions/telegram-notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientData.name,
          plan: planName,
          price: price,
          utm_source: utms.utm_source,
          utm_campaign: utms.utm_campaign
        })
      });
    } catch (error) {
      console.error("Erro ao avisar o servidor sobre a venda:", error);
    }
  };

  const checkStatus = async () => {
    if (!paymentId || isSuccess || !isOpen || step !== "pix") return;

    try {
      const token = await getAuthToken();
      
      const res = await fetch(`/.netlify/functions/syncpay/partner/v1/transaction/${paymentId}`, {
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      const data = await res.json();
      
      if (data.data?.status === "completed" || data.status === "completed" || data.data?.status === "paid" || data.status === "paid") {
        setIsSuccess(true);
        sendTelegramNotification();
      }
    } catch (err) {
      console.error("Status check error:", err);
    }
  };

  useEffect(() => {
    if (step === "pix" && !isSuccess && isOpen) {
      const interval = setInterval(checkStatus, 5000);
      return () => clearInterval(interval);
    }
  }, [step, isSuccess, isOpen, paymentId]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCopy = () => {
    if (!pixCode) return;
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    
    // Manual status check trigger
    checkStatus();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        <div className="bg-brand-primary p-6 text-white text-center">
          <h3 className="text-xl font-black uppercase tracking-widest">
            {isSuccess ? "Pagamento Confirmado!" : "Finalizar Pagamento"}
          </h3>
          <p className="text-sm opacity-80 font-bold">{planName} - R$ {price}</p>
        </div>
        
        <div className="p-8 text-center">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8 py-4"
              >
                <div className="relative w-32 h-32 mx-auto">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 360],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-brand-primary/10 rounded-full blur-xl"
                  />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="relative w-full h-full bg-white rounded-full shadow-xl border-4 border-brand-primary/20 flex items-center justify-center overflow-hidden"
                  >
                    <Check className="w-16 h-16 text-brand-primary" />
                    <motion.div
                      animate={{ 
                        opacity: [0, 1, 0],
                        y: [-20, -40],
                        x: [0, 20]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-4 right-4"
                    >
                      <Sparkles className="w-6 h-6 text-yellow-400" />
                    </motion.div>
                    <motion.div
                      animate={{ 
                        opacity: [0, 1, 0],
                        y: [20, 40],
                        x: [0, -20]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="absolute bottom-4 left-4"
                    >
                      <Heart className="w-6 h-6 text-brand-primary fill-current" />
                    </motion.div>
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-3xl font-black text-brand-dark uppercase tracking-tighter">
                    Espetáculo <span className="text-brand-primary">Confirmado!</span>
                  </h4>
                  <p className="text-gray-500 font-bold text-sm uppercase tracking-widest">
                    Seu material está pronto para brilhar.
                  </p>
                </div>

                <div className="bg-brand-bg p-6 rounded-[2rem] border border-brand-primary/10">
                  <p className="text-gray-600 text-sm font-medium mb-6 leading-relaxed">
                    Parabéns! O seu acesso ao **Pack +150 Dinâmicas de Ballet** foi liberado. O arquivo PDF está disponível no link abaixo:
                  </p>
                  
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={(CONTENT as any).downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-5 bg-brand-primary text-white rounded-2xl font-black text-lg shadow-[0_10px_30px_rgba(166,93,109,0.3)] hover:bg-brand-primary/90 transition-all"
                  >
                    <FileText className="w-6 h-6" />
                    BAIXAR PDF AGORA
                  </motion.a>
                </div>

                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  Acesso vitalício garantido via Google Drive
                </p>
              </motion.div>
            ) : step === "form" ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >

            <div className="space-y-4">
                  <div className="text-left">
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-4 mb-2 block">Nome Completo</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Ex: Maria Alice Silva"
                      value={clientData.name}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark"
                    />
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-4 mb-2 block">CPF</label>
                    <input 
                      type="text" 
                      name="cpf"
                      placeholder="000.000.000-00"
                      value={clientData.cpf}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark"
                    />
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-4 mb-2 block">E-mail</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="seuemail@exemplo.com"
                      value={clientData.email}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all text-brand-dark"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-red-600 text-xs font-bold">
                    {error}
                  </div>
                )}

                <button 
                  onClick={generatePayment}
                  disabled={isLoading}
                  className="w-full py-5 bg-brand-primary text-white rounded-3xl font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>GERAR PIX <ShoppingBag className="w-5 h-5" /></>
                  )}
                </button>
                <div className="flex items-center justify-center gap-3 bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3">
                  <Lock className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-[10px] font-bold text-green-600">SSL Seguro</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="payment"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="flex items-center justify-center gap-2 text-orange-500 font-black mb-6">
                  <Clock className="w-5 h-5" />
                  <span>Expira em: {formatTime(timeLeft)}</span>
                </div>

                <div className="bg-gray-50 p-6 rounded-3xl border-2 border-dashed border-gray-200 mb-6">
                  <div className="w-64 h-64 mx-auto bg-white p-6 rounded-2xl shadow-inner flex items-center justify-center mb-4">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(pixCode)}`}
                      alt="QR Code Pix Sync Pay"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Escaneie o QR Code</p>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-3 text-left">Pix Copia e Cola:</p>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 relative group overflow-hidden">
                    <p className="text-[10px] text-gray-500 font-mono break-all line-clamp-3 text-left pr-10">
                      {pixCode}
                    </p>
                    <button 
                      onClick={handleCopy}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleCopy}
                  className="w-full py-4 bg-brand-dark text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-black transition-colors"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  {copied ? "COPIADO!" : "COPIAR CÓDIGO PIX"}
                </button>
                
                <p className="mt-6 text-[10px] text-gray-400 font-medium">Após o pagamento, o seu acesso à pasta do Google Drive será liberado automaticamente.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 bg-gray-100 text-gray-500 font-bold text-sm hover:bg-gray-200 transition-colors"
        >
          {isSuccess ? "FECHAR" : "CANCELAR"}
        </button>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: "", price: "" });
  const [isPlaying, setIsPlaying] = useState(false);
  const [utms, setUtms] = useState<Record<string, string>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Capture UTMs from URL
    const params = new URLSearchParams(window.location.search);
    const capturedUtms: Record<string, string> = {};
    ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'].forEach(key => {
      const val = params.get(key);
      if (val) capturedUtms[key] = val;
    });

    if (Object.keys(capturedUtms).length > 0) {
      setUtms(capturedUtms);
      localStorage.setItem('captured_utms', JSON.stringify(capturedUtms));
    } else {
      const stored = localStorage.getItem('captured_utms');
      if (stored) {
        try {
          setUtms(JSON.parse(stored));
        } catch (e) {
          console.error("Erro ao carregar UTMs salvas");
        }
      }
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const openPayment = (name: string, price: string) => {
    setSelectedPlan({ name, price });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen font-sans">
      <FloatingShapes />
      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        planName={selectedPlan.name} 
        price={selectedPlan.price} 
        utms={utms}
      />

      <PurchaseNotification />
      <Navbar />

      {/* Hero Section */}
      <Section className="text-center pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.hero.badge}
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-brand-dark mb-6 leading-[1.1] tracking-tight">
            <span className="text-brand-primary">+150</span> Dinâmicas de Ballet
          </h1>
          <p className="text-xl md:text-3xl text-brand-primary italic mb-8 font-semibold">
            {CONTENT.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 mb-12 leading-relaxed font-medium">
            {CONTENT.hero.description}
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-brand-primary/10 shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold text-brand-dark">Metodologia Exclusiva</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-brand-primary/10 shadow-sm">
              <Heart className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold text-brand-dark">Foco no Ballet Infantil</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-brand-primary/10 shadow-sm">
              <Trophy className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold text-brand-dark">+1000 Professoras</span>
            </div>
          </div>
          
          {/* Video Player Mockup */}
          <div className="relative max-w-[340px] mx-auto mt-8 group cursor-pointer" onClick={togglePlay}>
            {/* Decoration */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary/20 to-brand-secondary/20 rounded-[4rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative bg-white rounded-[3.5rem] p-3 shadow-2xl border-4 border-white overflow-hidden">
              <div className="rounded-[2.8rem] overflow-hidden aspect-[9/16] relative bg-gray-100">
                <video 
                  ref={videoRef}
                  src={(CONTENT.hero as any).videoUrl}
                  className="w-full h-full object-cover"
                  playsInline
                  onEnded={() => setIsPlaying(false)}
                />
                
                {/* Play Overlay */}
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center z-20"
                    >
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30">
                        <Play className="w-10 h-10 text-white fill-current ml-1" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-blue-600 to-transparent z-30">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                      {isPlaying ? <Pause className="w-4 h-4 text-white fill-current" /> : <Play className="w-4 h-4 text-white fill-current ml-0.5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px] text-white font-bold mb-1">
                        <span>{videoRef.current ? Math.floor(videoRef.current.currentTime) : "0:00"}</span>
                        <div className="flex gap-1 items-center">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                        </div>
                      </div>
                      <div className="bg-white/30 rounded-full h-1.5 w-full">
                        <div 
                          className="bg-white h-full rounded-full transition-all duration-300" 
                          style={{ width: videoRef.current ? `${(videoRef.current.currentTime / videoRef.current.duration) * 100}%` : "0%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Pains Section */}
      <Section className="bg-brand-dark text-white py-24">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">{CONTENT.pains.title}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {CONTENT.pains.cards.map((card, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <Wind className="w-20 h-20 text-white" />
              </div>
              <div className="w-16 h-16 bg-brand-primary/20 rounded-2xl flex items-center justify-center mb-8">
                {index === 0 ? <Sparkles className="w-8 h-8 text-brand-secondary" /> : 
                 index === 1 ? <Clock className="w-8 h-8 text-brand-secondary" /> : 
                 <Users className="w-8 h-8 text-brand-secondary" />}
              </div>
              <p className="text-xl italic text-gray-100 leading-relaxed font-medium">"{card.text}"</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-20">
          <p className="text-3xl font-black tracking-tight">
            Isso acaba <span className="text-brand-secondary">agora.</span>
          </p>
        </div>
      </Section>

      {/* Emotional Trigger Section */}
      <Section className="bg-white py-24 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/5 rounded-full blur-3xl"></div>
            <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src={(CONTENT as any).emotional.image} 
                alt="Emoção no Ballet" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 text-white">
                  <Heart className="w-6 h-6 fill-brand-primary text-brand-primary" />
                  <span className="font-black text-sm uppercase tracking-widest">Sua Paixão, Seu Legado</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge>{(CONTENT as any).emotional.badge}</Badge>
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark mb-6 leading-tight">
              {(CONTENT as any).emotional.title}
            </h2>
            <p className="text-2xl text-brand-primary italic mb-8 font-semibold">
              {(CONTENT as any).emotional.subtitle}
            </p>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-medium">
              <p>{(CONTENT as any).emotional.text}</p>
            </div>
            <div className="mt-12 p-8 bg-brand-bg rounded-3xl border border-brand-primary/10 italic text-brand-dark font-bold">
              "Ser professora é tocar o futuro. Não deixe que a rotina apague o brilho do seu ensino."
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Included Section */}
      <Section className="py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.included.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Tudo que Você Vai <span className="text-brand-primary">Receber</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">{CONTENT.included.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CONTENT.included.features.map((feature, index) => {
            const Icon = IconMap[feature.icon];
            return (
              <div key={index} className="p-10 rounded-[2.5rem] border-2 border-brand-primary/10 bg-white hover:shadow-[0_20px_50px_rgba(166,93,109,0.1)] transition-all group">
                <div className="w-16 h-16 bg-brand-primary/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-primary transition-colors">
                  <Icon className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-black mb-4 leading-tight">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* For Who Section */}
      <Section className="bg-brand-bg py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.forWho.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Este Material é <span className="text-brand-primary">Para Você Se...</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <div className="space-y-4">
            <h3 className="flex items-center gap-3 text-2xl font-black text-brand-dark mb-8">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              É para você se:
            </h3>
            {CONTENT.forWho.yes.map((item, index) => (
              <div key={index} className="flex gap-4 p-5 bg-white rounded-2xl shadow-sm border border-brand-primary/5">
                <div className="mt-1 w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <p className="text-gray-700 font-semibold text-sm">{item}</p>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h3 className="flex items-center gap-3 text-2xl font-black text-brand-dark mb-8">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <X className="w-5 h-5 text-white" />
              </div>
              Não é para você se:
            </h3>
            {CONTENT.forWho.no.map((item, index) => (
              <div key={index} className="flex gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 opacity-60">
                <div className="mt-1 w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center shrink-0">
                  <X className="w-3.5 h-3.5 text-white" />
                </div>
                <p className="text-gray-500 font-medium text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-20">
          <p className="text-xl font-black text-brand-dark">
            Se você se identificou, <span className="text-brand-primary">este é o seu material!</span>
          </p>
        </div>
      </Section>

      {/* Reviews Section */}
      <Section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <div className="absolute top-10 right-10 rotate-12"><Music className="w-32 h-32" /></div>
          <div className="absolute bottom-10 left-10 -rotate-12"><Wind className="w-32 h-32" /></div>
        </div>
        
        <div className="text-center mb-20 relative z-10">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {(CONTENT as any).reviews.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            {(CONTENT as any).reviews.title}
          </h2>
          <p className="text-gray-500 font-medium">Histórias reais de quem transformou suas aulas</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10 relative z-10">
          {(CONTENT as any).reviews.items.map((review: any, index: number) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-bg p-12 rounded-[4rem] border border-brand-primary/5 shadow-xl hover:shadow-2xl transition-all relative group"
            >
              <div className="absolute -top-6 left-12 w-16 h-16 rounded-3xl overflow-hidden border-4 border-white shadow-lg">
                <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
              </div>
              <div className="pt-6">
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />
                  ))}
                </div>
                <p className="text-brand-dark text-lg italic leading-relaxed font-medium mb-8">"{review.text}"</p>
                <div>
                  <h4 className="font-black text-brand-dark">{review.name}</h4>
                  <p className="text-[10px] text-brand-primary font-bold uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section className="py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.testimonials.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            O que as <span className="text-brand-primary">Professoras Dizem</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {CONTENT.testimonials.images.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border-8 border-white"
            >
              <img src={img} alt={`Depoimento ${index + 1}`} className="w-full" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Bonus Section */}
      <Section className="bg-white py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.bonus.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Receba 3 Bônus Incríveis <span className="text-brand-secondary">GRÁTIS!</span>
          </h2>
          <p className="text-xl font-bold text-gray-800">
            Valor total dos bônus: <span className="line-through text-gray-400">R$ 151,00</span> <span className="text-brand-primary">(Hoje sai de graça)</span>
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {CONTENT.bonus.items.map((bonus) => (
            <div key={bonus.id} className="bg-brand-bg rounded-[3rem] overflow-hidden border border-brand-primary/10 shadow-sm hover:shadow-xl transition-all group">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img src={bonus.image} alt={bonus.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-widest uppercase">
                    BÔNUS {bonus.id}
                  </span>
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-black mb-4 leading-tight">{bonus.title}</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed font-medium">{bonus.description}</p>
                <div className="flex flex-col gap-4">
                  <span className="text-xs text-gray-400 font-bold">Valor separado: {bonus.value}</span>
                  <div className="w-full py-4 rounded-2xl bg-brand-primary text-white text-center font-black text-sm tracking-widest uppercase shadow-lg">
                    HOJE GRÁTIS
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="pricing" className="bg-brand-bg py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.pricing.badge}
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Investimento <span className="text-brand-primary">Acessível</span>
          </h2>
          <p className="text-gray-500 text-lg font-medium">Bônus no valor de <span className="font-black text-brand-primary">R$ 151</span> inclusos em todos os planos</p>
        </div>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {CONTENT.pricing.plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white p-12 rounded-[3.5rem] border-2 transition-all ${
                plan.popular ? "border-brand-primary shadow-[0_40px_80px_-15px_rgba(166,93,109,0.2)] scale-105 z-10" : "border-gray-100 shadow-2xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-black px-8 py-2.5 rounded-full shadow-lg tracking-widest uppercase">
                  MAIS POPULAR
                </div>
              )}
              <h3 className="text-3xl font-black text-center mb-4">{plan.name}</h3>
              <div className="text-center mb-10">
                <span className="text-gray-400 line-through text-sm font-bold block mb-2">De R$ {plan.originalPrice}</span>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-4xl font-black text-brand-primary">R$</span>
                  <span className="text-8xl font-black text-brand-primary tracking-tighter">{plan.price}</span>
                </div>
                <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">pagamento único</span>
              </div>
              <ul className="space-y-5 mb-12">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex gap-4 text-sm font-semibold text-gray-700">
                    {fIndex < 6 ? (
                      <div className="w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-brand-primary" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                        <Star className="w-3.5 h-3.5 text-orange-500 fill-current" />
                      </div>
                    )}
                    <span className={fIndex >= 6 ? "text-brand-dark font-black" : ""}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => openPayment(plan.name, plan.price)}
                className={`block w-full py-6 rounded-3xl text-center font-black text-xl transition-all shadow-xl hover:shadow-2xl active:scale-95 uppercase tracking-widest ${
                  plan.popular ? "bg-brand-primary text-white hover:bg-brand-primary/90" : "bg-brand-secondary text-white hover:bg-brand-secondary/90"
                }`}
              >
                {plan.buttonText}
              </button>
              {/* Security Badges */}
              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-center gap-2 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                  <span className="text-[10px] font-bold text-green-600">Site Seguro</span>
                </div>
                {/* SSL Badge */}
                <div className="flex items-center justify-center gap-3 opacity-50">
                  <Lock className="w-4 h-4 text-gray-400" />
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Pagamento 100% Seguro • SSL</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Warranty Section */}
      <Section className="bg-white py-24">
        <div className="max-w-3xl mx-auto text-center bg-brand-bg p-16 rounded-[4rem] border border-brand-primary/10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand-primary"></div>
          <div className="flex flex-col items-center gap-3 mb-10">
            <div className="flex items-center gap-4 bg-white rounded-3xl px-8 py-5 shadow-lg border border-gray-100">
              <ShieldCheck className="w-12 h-12 text-green-600" />
              <div className="flex flex-col">
                <span className="text-xl font-black text-brand-dark">Compra Garantida</span>
                <span className="text-sm font-bold text-gray-500 tracking-wide mt-0.5">Site Seguro</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black mb-8 tracking-tight">{CONTENT.warranty.title}</h2>
          <p className="text-xl text-gray-600 mb-6 font-medium">Teste o material sem risco por <span className="font-black text-brand-dark">7 dias</span>.</p>
          <p className="text-lg text-gray-700 leading-relaxed font-medium">
            Se não fizer sentido para você, devolveremos <span className="font-black text-brand-primary">100% do seu dinheiro</span>, sem perguntas.
          </p>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="py-24">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <span className="px-6 py-2 rounded-full bg-brand-primary text-white text-[10px] font-black tracking-[0.2em] uppercase">
              {CONTENT.faq.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Perguntas <span className="text-brand-primary">Frequentes</span>
          </h2>
        </div>
        <div className="max-w-4xl mx-auto bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl border border-gray-50">
          {CONTENT.faq.items.map((item, index) => (
            <AccordionItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-16 px-6 text-center text-gray-400 text-xs border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
            <Logo className="w-12 h-12" />
          </div>
          <p className="font-bold uppercase tracking-widest mb-6">© {new Date().getFullYear()} Dinâmicas de Ballet. Todos os direitos reservados.</p>
          {/* Security badges in footer */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Site Protegido</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Site Verificado</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
              <Lock className="w-4 h-4 text-blue-500" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">SSL Criptografado</span>
            </div>
          </div>
          <div className="flex justify-center gap-8">
            <a href="#" className="hover:text-brand-primary transition-colors font-bold uppercase tracking-widest">Termos de Uso</a>
            <a href="#" className="hover:text-brand-primary transition-colors font-bold uppercase tracking-widest">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
