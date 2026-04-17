import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Pizza, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-card p-8 rounded-3xl border border-border shadow-xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary p-4 rounded-2xl mb-4">
            <Pizza size={40} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Gestión IMS</h1>
          <p className="text-muted-foreground">Ingresá a tu sucursal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Correo electrónico</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input 
                type="email" 
                required
                className="w-full pl-10 p-3 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary outline-none"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input 
                type="password" 
                required
                className="w-full pl-10 p-3 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all group"
          >
            Iniciar Sesión
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          ¿No tenés una cuenta? <span className="text-primary font-semibold cursor-pointer">Contactar soporte</span>
        </p>
      </motion.div>
    </div>
  );
}