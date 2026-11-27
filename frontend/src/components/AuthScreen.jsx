import { useState } from 'react';
import { ArrowRight, Check, CircleCheck, Leaf, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { api } from '../api.js';

export default function AuthScreen({ onLogin, onMessage }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const isRegister = mode === 'register';

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    onMessage(null);
    try {
      if (isRegister) {
        await api.register({ name: name.trim(), email: email.trim(), password });
        setMode('login');
        setPassword('');
        onMessage({ type: 'success', text: 'Cadastro concluído. Entre com seu e-mail e senha.' });
      } else {
        const result = await api.login({ email: email.trim(), password });
        onLogin({ token: result.token, user: result.user });
        onMessage({ type: 'success', text: `Que bom ter você de volta, ${result.user.name.split(' ')[0]}!` });
      }
    } catch (error) {
      onMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="Sobre o TaskFlow">
        <a className="brand brand--light" href="#inicio" aria-label="TaskFlow início">
          <span className="brand__mark"><Leaf size={21} strokeWidth={2.5} /></span>
          <span>taskflow<span className="brand__dot">.</span></span>
        </a>
        <div className="story-copy">
          <span className="eyebrow eyebrow--light">MAIS CLAREZA, MENOS CORRERIA</span>
          <h1>Um passo de cada vez.<br /><em>Você chega lá.</em></h1>
          <p>Seu espaço simples para organizar o que importa e transformar planos em progresso.</p>
          <div className="story-points">
            <span><Check size={16} /> Foco no que vem agora</span>
            <span><Check size={16} /> Acompanhe seu progresso</span>
            <span><Check size={16} /> Tudo em um só lugar</span>
          </div>
        </div>
        <div className="story-note"><CircleCheck size={17} /> Pequenas tarefas. Grandes conquistas.</div>
        <div className="story-decoration story-decoration--one" />
        <div className="story-decoration story-decoration--two" />
      </section>

      <section className="auth-panel" id="inicio">
        <div className="auth-mobile-brand brand">
          <span className="brand__mark"><Leaf size={20} /></span><span>taskflow<span className="brand__dot">.</span></span>
        </div>
        <div className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">SEU ESPAÇO DE PRODUTIVIDADE</span>
            <h2>{isRegister ? 'Crie sua conta' : 'Boas-vindas de volta'}</h2>
            <p>{isRegister ? 'Comece a organizar suas tarefas hoje.' : 'Entre para continuar de onde parou.'}</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <label className="field">
                <span>Seu nome</span>
                <span className="input-wrap"><UserRound size={18} /><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={100} placeholder="Ex.: Ana Silva" required /></span>
              </label>
            )}
            <label className="field">
              <span>E-mail</span>
              <span className="input-wrap"><Mail size={18} /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" required /></span>
            </label>
            <label className="field">
              <span>Senha</span>
              <span className="input-wrap"><LockKeyhole size={18} /><input type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isRegister ? 8 : undefined} maxLength={128} placeholder={isRegister ? 'Mínimo de 8 caracteres' : 'Sua senha'} required /></span>
            </label>
            <button className="button button--primary auth-submit" type="submit" disabled={loading}>
              {loading ? <span className="spinner spinner--light" /> : <>{isRegister ? 'Criar conta' : 'Entrar'} <ArrowRight size={17} /></>}
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}{' '}
            <button type="button" onClick={() => { setMode(isRegister ? 'login' : 'register'); onMessage(null); }}>
              {isRegister ? 'Fazer login' : 'Cadastre-se'}
            </button>
          </p>
          <div className="auth-footnote"><LockKeyhole size={14} /> Seus dados são privados e protegidos.</div>
        </div>
        <span className="auth-copyright">© 2026 TaskFlow. Feito para seguir em frente.</span>
      </section>
    </main>
  );
}
