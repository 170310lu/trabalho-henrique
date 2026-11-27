import { Check, Circle, Clock3, Pencil, Trash2 } from 'lucide-react';

const statusLabels = { pending: 'A fazer', in_progress: 'Em andamento', completed: 'Concluída' };
const statusIcons = { pending: Circle, in_progress: Clock3, completed: Check };

export default function TaskItem({ task, onEdit, onDelete, deleting }) {
  const StatusIcon = statusIcons[task.status] || Circle;
  return (
    <article className={`task-item ${task.status === 'completed' ? 'task-item--done' : ''}`}>
      <span className={`task-item__status task-item__status--${task.status}`} aria-label={statusLabels[task.status]}>
        <StatusIcon size={17} />
      </span>
      <div className="task-item__content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-item__meta">
          <span className={`status-pill status-pill--${task.status}`}>{statusLabels[task.status]}</span>
          <span>{new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(task.updatedAt || task.createdAt))}</span>
        </div>
      </div>
      <div className="task-item__actions">
        <button className="icon-button" type="button" onClick={() => onEdit(task)} aria-label={`Editar ${task.title}`} title="Editar tarefa"><Pencil size={17} /></button>
        <button className="icon-button icon-button--danger" type="button" onClick={() => onDelete(task)} disabled={deleting} aria-label={`Excluir ${task.title}`} title="Excluir tarefa">
          {deleting ? <span className="spinner" /> : <Trash2 size={17} />}
        </button>
      </div>
    </article>
  );
}
