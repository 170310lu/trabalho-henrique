import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Leaf, LogOut, Plus, Sparkles } from 'lucide-react';
import { api } from '../api.js';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';

const emptyDraft = { title: '', description: '', status: 'pending' };

export default function Dashboard({ session, onLogout, onSessionExpired, onMessage }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const userName = session.user?.name || 'Pessoa';
  const firstName = userName.split(' ')[0];

  const handleError = useCallback((error) => {
    if (error.status === 401) {
      onSessionExpired();
      return;
    }
    onMessage({ type: 'error', text: error.message || 'Ocorreu um erro inesperado.' });
  }, [onMessage, onSessionExpired]);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const result = await api.listTasks(session.token);
      setTasks(result.data || []);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  }, [session.token, handleError]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter((task) => task.status === 'completed').length,
    active: tasks.filter((task) => task.status !== 'completed').length,
  }), [tasks]);

  async function handleSubmit(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      onMessage({ type: 'error', text: 'Informe um título para a tarefa.' });
      return;
    }
    setSaving(true);
    onMessage(null);
    const data = { title, description: draft.description.trim() || null, status: draft.status };
    try {
      if (editingId) {
        await api.updateTask(session.token, editingId, data);
        onMessage({ type: 'success', text: 'Tarefa atualizada com sucesso.' });
      } else {
        await api.createTask(session.token, data);
        onMessage({ type: 'success', text: 'Tarefa adicionada à sua lista.' });
      }
      setDraft(emptyDraft);
      setEditingId(null);
      await loadTasks();
    } catch (error) {
      handleError(error);
    } finally {
      setSaving(false);
    }
  }

  function startEditing(task) {
    setEditingId(task.id);
    setDraft({ title: task.title, description: task.description || '', status: task.status });
    onMessage({ type: 'info', text: `Editando “${task.title}”.` });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEditing() {
    setEditingId(null);
    setDraft(emptyDraft);
    onMessage(null);
  }

  async function handleDelete(task) {
    if (!window.confirm(`Excluir “${task.title}”? Esta ação não pode ser desfeita.`)) return;
    setDeletingId(task.id);
    onMessage(null);
    try {
      await api.deleteTask(session.token, task.id);
      setTasks((current) => current.filter((item) => item.id !== task.id));
      if (editingId === task.id) cancelEditing();
      onMessage({ type: 'success', text: 'Tarefa excluída.' });
    } catch (error) {
      handleError(error);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#inicio" aria-label="TaskFlow início"><span className="brand__mark"><Leaf size={20} strokeWidth={2.5} /></span><span>taskflow<span className="brand__dot">.</span></span></a>
        <div className="sidebar__label">ESPAÇO DE TRABALHO</div>
        <div className="workspace-switch"><span className="workspace-switch__icon">{firstName.charAt(0).toUpperCase()}</span><span><b>Meu espaço</b><small>Workspace pessoal</small></span><ChevronDown size={16} /></div>
        <div className="sidebar__rule" />
        <div className="sidebar__section-title">MENU</div>
        <a href="#tarefas" className="sidebar-link sidebar-link--active"><Check size={18} /><span>Minhas tarefas</span><span className="sidebar-link__count">{stats.total}</span></a>
        <div className="sidebar__bottom">
          <div className="sidebar-tip"><span><Sparkles size={16} /></span><b>Um pouco de cada vez</b><p>Consistência vale mais do que pressa. Continue no seu ritmo.</p><div className="tip-progress"><i style={{ width: `${stats.total ? Math.round(stats.done / stats.total * 100) : 0}%` }} /></div><small>{stats.done} de {stats.total} concluídas</small></div>
          <button className="profile-button" type="button" onClick={onLogout}>
            <span className="profile-avatar">{firstName.charAt(0).toUpperCase()}</span><span className="profile-copy"><b>{userName}</b><small>{session.user?.email}</small></span><LogOut size={17} />
          </button>
        </div>
      </aside>

      <main className="main-content" id="inicio">
        <header className="topbar">
          <div className="breadcrumb"><span>Meu espaço</span><span>/</span><b>Visão geral</b></div>
          <div className="topbar__right"><span className="live-dot" /> Tudo salvo <button type="button" className="topbar-logout" onClick={onLogout}><LogOut size={16} /><span>Sair</span></button></div>
        </header>
        <div className="dashboard-content" id="tarefas">
          <section className="welcome-row">
            <div><span className="eyebrow">SEU DIA, DO SEU JEITO</span><h1>Olá, {firstName}<span className="wave">✳</span></h1><p>Organize suas prioridades e faça acontecer.</p></div>
            <div className="date-chip"><span className="date-chip__icon"><Sparkles size={18} /></span><span><small>HOJE É</small><b>{new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</b></span></div>
          </section>

          <section className="stats-grid" aria-label="Resumo das tarefas">
            <article className="stat-card stat-card--accent"><span className="stat-card__icon"><Check size={18} /></span><span className="stat-card__label">Tarefas concluídas</span><strong>{stats.done}<small>/{stats.total}</small></strong><span className="stat-card__foot">Cada passo conta <ArrowUpRight size={14} /></span></article>
            <article className="stat-card"><span className="stat-card__icon stat-card__icon--lavender"><Sparkles size={18} /></span><span className="stat-card__label">Em andamento</span><strong>{stats.active}</strong><span className="stat-card__foot">Prontas para avançar</span></article>
            <article className="stat-card stat-card--quote"><span className="quote-mark">“</span><p>Feito é melhor do que perfeito.</p><span className="quote-credit">— Lembrete do dia</span><span className="quote-decoration" /></article>
          </section>

          <section className="work-grid">
            <div className="form-column">
              <TaskForm value={draft} onChange={setDraft} onSubmit={handleSubmit} saving={saving} editing={Boolean(editingId)} onCancel={cancelEditing} />
            </div>
            <div className="list-column">
              <TaskList tasks={tasks} loading={loading} onEdit={startEditing} onDelete={handleDelete} deletingId={deletingId} />
            </div>
          </section>
          <footer className="dashboard-footer"><span>Um dia de cada vez.</span><span>Feito com cuidado <span className="footer-heart">♥</span></span></footer>
        </div>
      </main>
      <button className="mobile-new-task" type="button" onClick={() => document.querySelector('.task-form')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Ir para nova tarefa"><Plus size={21} /></button>
    </div>
  );
}
