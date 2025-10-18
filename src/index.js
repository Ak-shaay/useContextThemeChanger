import React, { createContext,useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

export const ThemeContext = createContext();

export const ThemeProvider = ({children})=>{

  const [theme,setTheme] = useState('dark');
  const themeToggle = ()=>{    
    setTheme(prev=>prev=='dark'?'light':'dark')
  }

  return(
    <ThemeContext.Provider value={{theme,themeToggle}}>
      {children}
    </ThemeContext.Provider>
  )
}

root.render(
  <React.StrictMode>
    <ThemeProvider>
    <App />
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
