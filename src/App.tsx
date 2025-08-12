import Counter from "./Component/Counter-App/Counter";
import "./App.css";
import TodoApp from "./Component/To-Do-App/ToDo";
import Theme from "./Component/Theme/Theme"
import Quote from "./Component/Quote-Generator/Quote";
function App() {
  return (
    <>
      <div>
        <Theme/>
      </div>
      <div className="flex">
        <Counter />
        <TodoApp />
      </div>
      <div>
        <Quote />
      </div>
      <h1 className="bg-slate-400 text-amber-200">Tailwind Css Working</h1>
    </>
  );
}

export default App;
