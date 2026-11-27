import { ClipboardList, ListTodo } from 'lucide-react';
import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, loading, onEdit, onDelete, deletingId }) {
  if (loading) {
    return <div className="list-state"><span className="spinner spinner--large" /><p>Carregando suas tarefas...</p></div>;
  }
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon"><ClipboardList size={28} /></span>
        <h3>Sua lista está livre!</h3>
        <p>Adicione uma tarefa ao lado e comece a colocar seus planos em movimento.</p>
      </div>
    );
  }
  return (
    <div className="task-list">
      <div className="task-list__heading"><div><span className="eyebrow">SEU PROGRESSO</span><h2>Minhas tarefas <span>{tasks.length}</span></h2></div><ListTodo size={19} aria-hidden="true" /></div>
      <div className="task-list__items">
        {tasks.map((task) => <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} deleting={deletingId === task.id} />)}
      </div>
    </div>
  );
}
