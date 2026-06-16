import ThemeSwitcher from "./components/ThemeSwitcher";
import SurfaceCard from "./components/SurfaceCard";
import MemoizedPanel from "./components/MemoizedPanel";

function App() {
  return (
    <div className="container">
      <span className="badge">
        ASSIGNMENT 7
      </span>

      <h1>Chroma theme lab</h1>

      <p className="subtitle">
        Context API • persistence • system sync •
        no flash
      </p>

      <ThemeSwitcher />

      <div className="cards">
        <SurfaceCard />
        <MemoizedPanel />
      </div>
    </div>
  );
}

export default App;