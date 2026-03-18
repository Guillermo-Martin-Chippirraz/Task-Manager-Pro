import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import UsersLayout from './pages/UsersLayout';
import UsersListPage from './pages/UsersListPage';
import UserDetailPage from './pages/UserDeailPage';
import MainLayout from './pages/MainLayout';
import LoginPage from './pages/LoginPage';
function App() {
  return (
    <Routes>
      <Route path='/' element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path='/users' element={<UsersLayout />}>
          <Route index element={<UsersListPage />} />
          <Route path=':id' element={<UserDetailPage />} />
        </Route>
        <Route path='/login' element={<LoginPage />} />
        </Route>
    </Routes>
  );
}

export default App
