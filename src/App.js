import users from "./users.json"
import UsersList from "./components/UsersList";
import './App.css';

function App() {
  return (
    <div className="App">
      <UsersList users={users}/>
    </div>
  );
}

export default App;
