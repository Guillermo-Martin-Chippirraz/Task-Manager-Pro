import { lazy, Suspense } from "react";
import './App.css'
import { PrivateRoute } from "./components/PrivateRoute";
import { Route, Routes } from "react-router-dom";

const LandingScreen = lazy(() => import("./pages/LandingScreen"));
const LoginScreen = lazy(() => import("./pages/LoginScreen"));
const SignupScreen = lazy(() => import("./pages/SignupScreen"));
const MainLayout = lazy(() => import("./pages/MainLayout"));
const TaskListScreen = lazy(() => import("./pages/TaskListScreen"));
const TaskFormPage = lazy(() => import("./pages/TaskFormPage"));


function App() {
  return (
    <Suspense fallback={<div style={{ color: "white" }}>Cargando...</div>}>
        <Routes>
          <Route path="/" element={<LandingScreen />}>
            <Route index element={<LoginScreen />} />
            <Route path="signup" element={<SignupScreen />} />

            <Route element={<PrivateRoute />}>
              <Route path="app" element={<MainLayout />}>
                <Route index element={<TaskListScreen />} />
                <Route path="new" element={<TaskFormPage />} />
                <Route path="edit/:id" element={<TaskFormPage />} />
              </Route>
            </Route>
          </Route>
        </Routes>
    </Suspense>
  );
}

export default App;