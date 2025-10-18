import logo from './logo.svg';
import './App.css';
import { useContext, useEffect } from 'react';
import { ThemeContext } from '.';

function App() {
  const { theme, themeToggle } = useContext(ThemeContext);

  useEffect(() => {
    console.log("Theme changed to:", theme);
  }, [theme]);

  return (
    <div className="App">
      <button onClick={themeToggle} className="btn btn-primary">
        Change Theme
      </button>

      <header className={theme == 'dark' ? 'App-header-dark' : 'App-header-light'}>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
