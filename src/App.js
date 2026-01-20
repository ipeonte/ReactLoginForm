import './App.css';
import LoginForm from './LoginForm';

function App() {
  const handleSubmit = (username, password) => {
    console.log('Submitted without form tag:', { username, password });
  }

  return (
    <div className="App">
      <LoginForm onSubmit={handleSubmit} />
    </div>
  );
}

export default App;
