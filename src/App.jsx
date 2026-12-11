
import './App.css'
import Input from './components/Input';
import Button from './components/Button';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Welcome to React Shop App</h1>
      <Button />
      <Input />
    </div>
  );
}

export default App;
