import Greeting from './components/Greeting';
import Counter from './components/Counter';
import TodoApp from './TodoApp'; 

function App() {
  return (
    <>
    <h1>Hello World</h1>
    <TodoApp />
    <Counter />
    <Greeting name="Abhinav"/>
    <Greeting name="John Doe" />
    </>
  );
}

export default App
