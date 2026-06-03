import { useState, useEffect, useRef } from 'react'
import { Plus, ListChecks, CalendarBlank, Target, Gear } from 'phosphor-react'
import { db } from './firebase'
import {
  collection,
  query,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  addDoc,
  serverTimestamp
} from 'firebase/firestore'
import { useAuth } from './contexts/AuthContext'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import AddTaskModal from './components/AddTaskModal'
import TaskList from './components/TaskList'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import PlaceholderView from './components/PlaceholderView'
import SettingsView from './components/SettingsView'
import CalendarView from './components/CalendarView'
import FocusView from './components/FocusView'
import './styles/App.css'

function App() {
  const { currentUser } = useAuth()
  const [isSigningUp, setIsSigningUp] = useState(false)

  const [tasks, setTasks] = useState([])

  useEffect(() => {
    if (!currentUser) return;

    const q = query(collection(db, `users/${currentUser.uid}/tasks`));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const tasksData = []
      querySnapshot.forEach((doc) => {
        tasksData.push({ ...doc.data(), id: doc.id })
      })
      tasksData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setTasks(tasksData)
    }, (error) => {
      console.error("Error fetching tasks:", error)
    })

    return () => unsubscribe()
  }, [currentUser])

  // 'all', 'completed', 'pending'
  const [filter, setFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [currentTab, setCurrentTab] = useState('tasks')

  // Settings State (Lifted for persistence)
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem('settings')
    if (savedSettings) {
      try {
        return JSON.parse(savedSettings)
      } catch (e) {
        return {
          notifications: true,
          darkMode: false,
          sounds: true,
        }
      }
    }
    return {
      notifications: true,
      darkMode: false,
      sounds: true,
    }
  })

  useEffect(() => {
    if (tasks.length > 0 && settings.notifications) {
      const today = new Date().toISOString().split('T')[0]
      const dueTasks = tasks.filter(t => !t.completed && t.dueDate === today)

      if (dueTasks.length > 0) {
        try {
          if (!("Notification" in window)) {
            console.log("This browser does not support desktop notification");
          } else if (Notification.permission === 'granted') {
            new Notification(`You have ${dueTasks.length} tasks due today!`, {
              body: `Don't forget to complete: ${dueTasks[0].title}${dueTasks.length > 1 ? ' and others' : ''}`
            })
          } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
              if (permission === 'granted') {
                try {
                  new Notification(`You have ${dueTasks.length} tasks due today!`)
                } catch (e) {
                  console.warn("Notification creation failed:", e)
                }
              }
            })
          }
        } catch (e) {
          console.warn("Notifications not supported in this environment:", e)
        }
      }
    }
  }, [tasks, settings.notifications])

  // Persist settings
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
    // Apply Dark Mode effect
    if (settings.darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [settings])

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSaveTask = async (taskData) => {
    if (!currentUser) return

    if (editingTask) {
      // Update existing
      try {
        await updateDoc(doc(db, `users/${currentUser.uid}/tasks`, editingTask.id), taskData)
      } catch (e) {
        console.error("Error updating task: ", e)
      }
    } else {
      // Create new
      try {
        await addDoc(collection(db, `users/${currentUser.uid}/tasks`), {
          ...taskData,
          completed: false,
          createdAt: new Date().toISOString()
        })
      } catch (e) {
        console.error("Error adding task: ", e)
      }
    }
    closeModal()
  }

  const openAddModal = () => {
    setEditingTask(null) // Clear editing state
    setIsModalOpen(true)
  }

  // Timer State (Lifted for persistence across tabs)
  const [timerTimeLeft, setTimerTimeLeft] = useState(25 * 60)
  const [timerIsActive, setTimerIsActive] = useState(false)
  const [timerMode, setTimerMode] = useState('focus')
  const timerRef = useRef(null)

  useEffect(() => {
    if (timerIsActive && timerTimeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimerTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timerTimeLeft === 0) {
      setTimerIsActive(false)
      clearInterval(timerRef.current)
    }
    return () => clearInterval(timerRef.current)
  }, [timerIsActive, timerTimeLeft])

  const toggleTimer = () => setTimerIsActive(!timerIsActive)

  const resetTimer = () => {
    setTimerIsActive(false)
    if (timerMode === 'focus') setTimerTimeLeft(25 * 60)
    if (timerMode === 'shortBreak') setTimerTimeLeft(5 * 60)
    if (timerMode === 'longBreak') setTimerTimeLeft(15 * 60)
  }

  const setTimerModeHandler = (newMode) => {
    setTimerMode(newMode)
    setTimerIsActive(false)
    if (newMode === 'focus') setTimerTimeLeft(25 * 60)
    if (newMode === 'shortBreak') setTimerTimeLeft(5 * 60)
    if (newMode === 'longBreak') setTimerTimeLeft(15 * 60)
  }

  const openEditModal = (task) => {
    if (task) {
      setEditingTask(task)
      setIsModalOpen(true)
    } else {
      openAddModal()
    }
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  const toggleTask = async (id) => {
    if (!currentUser) return
    const taskToToggle = tasks.find(t => t.id === id)
    if (taskToToggle) {
      try {
        await updateDoc(doc(db, `users/${currentUser.uid}/tasks`, id), {
          completed: !taskToToggle.completed
        })
      } catch (e) {
        console.error("Error toggling task:", e)
      }
    }
  }

  const deleteTask = async (id) => {
    if (!currentUser) return
    try {
      await deleteDoc(doc(db, `users/${currentUser.uid}/tasks`, id))
    } catch (e) {
      console.error("Error deleting task:", e)
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const counts = {
    all: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'tasks':
        return (
          <>
            <Header
              counts={counts}
              currentFilter={filter}
              onFilterChange={setFilter}
            />
            <main className="main-content-scroll">
              <TaskList
                tasks={filteredTasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={openEditModal}
              />
            </main>
            {/* Floating Action Button */}
            {tasks.length > 0 && (
              <button className="fab" onClick={openAddModal} aria-label="Add Task">
                <Plus size={24} weight="bold" />
              </button>
            )}
          </>
        )
      case 'calendar':
        return (
          <CalendarView
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={openEditModal}
          />
        )
      case 'focus':
        return (
          <FocusView
            timeLeft={timerTimeLeft}
            isActive={timerIsActive}
            mode={timerMode}
            onToggle={toggleTimer}
            onReset={resetTimer}
            onSetMode={setTimerModeHandler}
          />
        )
      case 'settings':
        return <SettingsView settings={settings} onToggle={toggleSetting} />
      default:
        return null
    }
  }

  // Handle Authentication Rendering
  if (!currentUser) {
    return isSigningUp
      ? <Signup onSwitchToLogin={() => setIsSigningUp(false)} />
      : <Login onSwitchToSignup={() => setIsSigningUp(true)} />
  }

  return (
    <div className="app-layout">
      {renderContent()}

      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAdd={handleSaveTask}
      />
    </div>
  )
}

export default App
