import { Route, Routes } from 'react-router-dom'
import './App.css'
import { LandingScreen } from './pages/LandingScreen'
import { LoginScreen } from './pages/LoginScreen'
import { SignupScreen } from './pages/SignupScreen'
import { MainLayout } from './pages/MainLayout'
import { TaskListScreen } from './pages/TaskListScreen'
import TaskFormPage from './pages/TaskFormPage'

function App() {
  return (
    <Routes>
      <Route path='/' element={<LandingScreen />} >
        <Route index element={<LoginScreen />} />
        <Route path='signup' element={<SignupScreen />} />
        <Route path='tmp' element={<MainLayout />} >
          <Route index element= {<TaskListScreen />} />
          <Route path='new-task' element= {<TaskFormPage />} />
          <Route path='task/:id' element={<TaskFormPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
