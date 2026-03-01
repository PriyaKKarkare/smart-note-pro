import { useSelector } from 'react-redux';
import './App.css';
import NotesPage from './features/notes/NotesPage';
import Login from './features/auth/Login';

function App() {
  const token = useSelector((state) => state.auth.token);
  console.log("token", token);


  return token ? <NotesPage /> : <Login />;
}

export default App;
