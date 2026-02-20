import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import MyNavBar from './components/Navbar'
import ListStudents from './components/ListEvents'
import ListEvents from './components/ListEvents';

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

function App() {

  return (
    <div className="App">
      <h1>Eventonica</h1>
      <MyNavBar />
      <ListEvents />

    </div>
  )
}

export default App
