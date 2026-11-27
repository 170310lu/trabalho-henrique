import { ArrowDown, Check, Plus, Save, X } from 'lucide-react';

export default function TaskForm({ value, onChange, onSubmit, saving, editing, onCancel }) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <div className="task-form__top">
        <div>
          <span className="eyebrow">{editing ? 'FAÇA UMA ATUALIZAÇÃO' : 'TIRE DA CABEÇA, COLOQUE NA LISTA'}</span>
          <h2>{editing ? 'Editar tarefa' : 'Nova tarefa'}</h2>
        </div>
        <span className="form-illustration"><Check size={21} /></span>
      </div>
      <label className="field">
        <span>O que você precisa fazer? <b>*</b></span>
        <input className="text-input" value={value.title} onChange={(event) => onChange({ ...value, title: event.target.value })} maxLength={150} placeholder="Ex.: Finalizar apresentação" required />
      </label>
      <label className="field">
        <span>Detalhes <small>opcional</small></span>
        <textarea className="text-input text-area" value={value.description} onChange={(event) => onChange({ ...value, description: event.target.value })} maxLength={2000} rows={3} placeholder="Adicione uma nota para lembrar do contexto..." />
      </label>
      <div className="task-form__bottom">
        <label className="field field--status">
          <span>Status</span>
          <span className="select-wrap">
            <select className="text-input" value={value.status} onChange={(event) => onChange({ ...value, status: event.target.value })}>
              <option value="pending">A fazer</option>
              <option value="in_progress">Em andamento</option>
              <option value="completed">Concluída</option>
            </select>
            <ArrowDown size={15} />
          </span>
        </label>
        <div className="task-form__actions">
          {editing && <button className="button button--quiet" type="button" onClick={onCancel}><X size={16} /> Cancelar</button>}
          <button className="button button--primary" type="submit" disabled={saving}>
            {saving ? <span className="spinner spinner--light" /> : editing ? <><Save size={16} /> Salvar</> : <><Plus size={17} /> Adicionar</>}
          </button>
        </div>
      </div>
    </form>
  );
}
