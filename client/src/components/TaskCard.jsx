import { motion } from 'framer-motion';
import { Calendar, Clock, Trash2, Edit, CheckCircle, Circle } from 'lucide-react';
import { format } from 'date-fns';

const TaskCard = ({ task, onDelete, onUpdate, onToggle }) => {
  const priorityColors = {
    High: 'border-red-500/50 bg-red-500/5',
    Medium: 'border-yellow-500/50 bg-yellow-500/5',
    Low: 'border-green-500/50 bg-green-500/5',
  };

  const statusColors = {
    'Todo': 'text-slate-400',
    'In Progress': 'text-blue-400',
    'Completed': 'text-green-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      className={`glass-card p-5 rounded-xl border-l-4 ${priorityColors[task.priority]} card-hover`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id, !task.completed)}
            className="mt-1 transition-transform hover:scale-110"
          >
            {task.completed ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <Circle className="w-5 h-5 text-slate-500 hover:text-slate-300" />
            )}
          </button>

          {/* Task Content */}
          <div className="flex-1">
            <h3 className={`text-lg font-semibold mb-1 ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-slate-400 text-sm mb-3">{task.description}</p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className={`px-2 py-1 rounded-full ${statusColors[task.status]} bg-slate-800/50`}>
                {task.status}
              </span>
              <span className={`px-2 py-1 rounded-full font-medium ${
                task.priority === 'High' ? 'text-red-400 bg-red-500/10' :
                task.priority === 'Medium' ? 'text-yellow-400 bg-yellow-500/10' :
                'text-green-400 bg-green-500/10'
              }`}>
                {task.priority}
              </span>
              {task.dueDate && (
                <span className="flex items-center gap-1 text-slate-400">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                </span>
              )}
              <span className="flex items-center gap-1 text-slate-500">
                <Clock className="w-3 h-3" />
                {format(new Date(task.createdAt), 'MMM dd')}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onUpdate(task)}
            className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors group"
          >
            <Edit className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 hover:bg-red-500/10 rounded-lg transition-colors group"
          >
            <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-400" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;