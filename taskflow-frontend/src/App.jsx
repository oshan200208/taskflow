import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  
  // 👤 User Profile States
  const [currentUser, setCurrentUser] = useState('Oshan');
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [userInput, setUserInput] = useState('Oshan');

  // 💼 User Role States
  const [currentRole, setCurrentRole] = useState('Active Engineer');
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [roleInput, setRoleInput] = useState('Active Engineer');

  // 🕒 Live Clock State
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = dateTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const formattedTime = dateTime.toLocaleTimeString('en-US');

  // 1. Backend එකෙන් Tasks ලෝඩ් කරගැනීම
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. අලුත් Task එකක් Create කිරීම
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    try {
      await axios.post(API_URL, { title: taskTitle });
      setTaskTitle('');
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // 3. Task එකක Status එක Update කිරීම
  const handleMoveTask = async (id, currentStatus) => {
    let nextStatus = 'To Do';
    if (currentStatus === 'To Do') nextStatus = 'In Progress';
    else if (currentStatus === 'In Progress') nextStatus = 'Done';
    else return;

    try {
      await axios.put(`${API_URL}/${id}`, { status: nextStatus });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // 🗑️ 4. Task එකක් මකා දැමීම (Delete Option)
  const handleDeleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchTasks(); // බෝඩ් එක රිෆ්‍රෙෂ් කරන්න
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    }
  };

  // Profile සේව් කරන ඒවා
  const handleSaveUser = (e) => {
    e.preventDefault();
    if (userInput.trim()) {
      setCurrentUser(userInput);
      setIsEditingUser(false);
    }
  };

  const handleSaveRole = (e) => {
    e.preventDefault();
    if (roleInput.trim()) {
      setCurrentRole(roleInput);
      setIsEditingRole(false);
    }
  };

  const todoTasks = tasks.filter(t => t.status === 'To Do');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
  const doneTasks = tasks.filter(t => t.status === 'Done');

  return (
    <div style={styles.container}>
      {/* 📊 Sidebar Layout */}
      <aside style={styles.sidebar}>
        <div>
          <h1 style={styles.logo}>TaskFlow<span style={{color: '#2563eb'}}>.</span></h1>
          <p style={{fontSize: '11px', color: '#64748b', margin: '4px 0 24px 0', textTransform: 'uppercase', letterSpacing: '1px'}}>QA Pipeline Active</p>
          
          <nav style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <div style={{...styles.navItem, color: '#64748b'}}><span style={{marginRight: '10px'}}>📊</span> Dashboard</div>
            <div style={{...styles.navItem, backgroundColor: '#1e293b', color: '#fff'}}><span style={{marginRight: '10px'}}>📋</span> Dev Board</div>
            <div style={{...styles.navItem, color: '#64748b'}}><span style={{marginRight: '10px'}}>⚙️</span> Settings</div>
          </nav>

          {/* 🕒 Live Clock Widget */}
          <div style={styles.clockWidget}>
            <p style={{margin: 0, fontSize: '11px', color: '#38bdf8', fontWeight: 'bold', textTransform: 'uppercase'}}>System Clock</p>
            <h3 style={{margin: '4px 0 2px 0', fontSize: '16px', color: '#fff', fontFamily: 'monospace'}}>{formattedTime}</h3>
            <p style={{margin: 0, fontSize: '11px', color: '#94a3b8'}}>{formattedDate}</p>
          </div>
        </div>

        {/* 👤 User Profile Area */}
        <div style={styles.profileArea}>
          <div style={styles.avatar}>{currentUser[0] ? currentUser[0].toUpperCase() : 'U'}</div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '2px'}}>
            {isEditingUser ? (
              <form onSubmit={handleSaveUser}>
                <input 
                  type="text" 
                  value={userInput} 
                  onChange={(e) => setUserInput(e.target.value)}
                  style={styles.inlineInput}
                  autoFocus
                  onBlur={() => setIsEditingUser(false)}
                />
              </form>
            ) : (
              <div onClick={() => { setIsEditingUser(true); setUserInput(currentUser); }} style={{cursor: 'pointer'}}>
                <h4 style={{margin: 0, fontSize: '14px', color: '#f8f9fa', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  {currentUser} <span style={{fontSize: '10px', color: '#64748b'}}>✏️</span>
                </h4>
              </div>
            )}

            {isEditingRole ? (
              <form onSubmit={handleSaveRole}>
                <input 
                  type="text" 
                  value={roleInput} 
                  onChange={(e) => setRoleInput(e.target.value)}
                  style={{...styles.inlineInput, fontSize: '11px', color: '#94a3b8'}}
                  autoFocus
                  onBlur={() => setIsEditingRole(false)}
                />
              </form>
            ) : (
              <div onClick={() => { setIsEditingRole(true); setRoleInput(currentRole); }} style={{cursor: 'pointer'}}>
                <p style={{margin: 0, fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  {currentRole} <span style={{fontSize: '9px', color: '#475569'}}>✏️</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main style={styles.mainContent}>
        <header style={styles.header}>
          <h2>Development Board</h2>
          
          <form onSubmit={handleAddTask} style={styles.form}>
            <input 
              type="text" 
              placeholder="Create new task..." 
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              style={styles.input}
              data-testid="task-input-field"
            />
            <button type="submit" style={styles.btn} data-testid="task-add-btn">
              Add Task
            </button>
          </form>
        </header>

        {/* 3-Column Kanban Board */}
        <section style={styles.board}>
          {/* COLUMN: TO DO */}
          <div style={styles.column} data-testid="column-todo">
            <h3 style={styles.columnTitle}>To Do ({todoTasks.length})</h3>
            <div style={styles.taskList}>
              {todoTasks.map(task => (
                <div key={task.id} style={styles.card} data-testid="task-item">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
                    <p style={{margin: 0}} data-testid="task-title-text">{task.title}</p>
                    <button onClick={() => handleDeleteTask(task.id)} style={styles.deleteBtn} title="Delete Task">🗑️</button>
                  </div>
                  <button onClick={() => handleMoveTask(task.id, task.status)} style={styles.moveBtn} data-testid="move-task-btn">
                    Move Next →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN: IN PROGRESS */}
          <div style={styles.column} data-testid="column-inprogress">
            <h3 style={styles.columnTitle}>In Progress ({inProgressTasks.length})</h3>
            <div style={styles.taskList}>
              {inProgressTasks.map(task => (
                <div key={task.id} style={styles.card} data-testid="task-item">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
                    <p style={{margin: 0}} data-testid="task-title-text">{task.title}</p>
                    <button onClick={() => handleDeleteTask(task.id)} style={styles.deleteBtn} title="Delete Task">🗑️</button>
                  </div>
                  <button onClick={() => handleMoveTask(task.id, task.status)} style={styles.moveBtn} data-testid="move-task-btn">
                    Move Next →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN: DONE */}
          <div style={styles.column} data-testid="column-done">
            <h3 style={styles.columnTitle}>Done ({doneTasks.length})</h3>
            <div style={styles.taskList}>
              {doneTasks.map(task => (
                <div key={task.id} style={styles.cardDone} data-testid="task-item">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
                    <p style={{ textDecoration: 'line-through', margin: 0 }} data-testid="task-title-text">{task.title}</p>
                    <button onClick={() => handleDeleteTask(task.id)} style={styles.deleteBtn} title="Delete Task">🗑️</button>
                  </div>
                  <span style={styles.doneLabel}>✓ Completed</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// Styles
const styles = {
  container: { display: 'flex', height: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f8f9fa', margin: 0 },
  sidebar: { width: '240px', backgroundColor: '#0f172a', color: '#fff', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'between' },
  logo: { fontSize: '22px', fontWeight: 'bold', margin: 0 },
  navItem: { display: 'flex', alignItems: 'center', padding: '10px 14px', borderRadius: '6px', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
  clockWidget: { marginTop: '24px', padding: '12px', backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #334155' },
  profileArea: { marginTop: 'auto', borderTop: '1px solid #1e293b', paddingTop: '16px', display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' },
  inlineInput: { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '4px', color: '#fff', padding: '2px 6px', fontSize: '13px', width: '90%', outline: 'none' },
  mainContent: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  header: { backgroundColor: '#fff', borderBottom: '1px solid #e2e8f0', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  form: { display: 'flex', gap: '8px' },
  input: { border: '1px solid #cbd5e1', borderRadius: '4px', padding: '8px 12px', width: '260px', outline: 'none' },
  btn: { backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', padding: '8px 16px', fontWeight: 'bold', cursor: 'pointer' },
  board: { flex: 1, padding: '24px', display: 'flex', gap: '24px', overflowX: 'auto', backgroundColor: '#f1f5f9' },
  column: { width: '300px', backgroundColor: '#e2e8f0', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column' },
  columnTitle: { fontSize: '14px', fontWeight: 'bold', color: '#475569', textTransform: 'uppercase', marginBottom: '12px', marginTop: 0 },
  taskList: { display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', flex: 1 },
  card: { backgroundColor: '#fff', padding: '16px', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' },
  cardDone: { backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '6px', border: '1px solid #bbf7d0' },
  moveBtn: { marginTop: '8px', backgroundColor: 'transparent', color: '#2563eb', border: 'none', fontWeight: 'bold', cursor: 'pointer', padding: 0 },
  deleteBtn: { backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', padding: '0 0 0 8px', opacity: 0.6, transition: 'opacity 0.2s' },
  doneLabel: { fontSize: '12px', color: '#16a34a', fontWeight: 'bold', display: 'block', marginTop: '8px' }
};

export default App;