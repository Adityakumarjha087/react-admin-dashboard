import React, { createContext, useContext, useEffect, useState } from 'react';

const StateContext = createContext();

// The pre-paint script in public/index.html has already applied the saved or OS theme.
const getInitialMode = () => (document.documentElement.classList.contains('dark') ? 'Dark' : 'Light');

const initialState = {
  chat: false,
  cart: false,
  userProfile: false,
  notification: false,
};

export const ContextProvider = ({ children }) => {
  const [screenSize, setScreenSize] = useState(undefined);
  const [currentColor, setCurrentColor] = useState(localStorage.getItem('colorMode') || '#16A34A');
  const [currentMode, setCurrentMode] = useState(getInitialMode);
  const [themeSettings, setThemeSettings] = useState(false);
  const [activeMenu, setActiveMenu] = useState(true);
  const [isClicked, setIsClicked] = useState(initialState);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', currentMode === 'Dark');
    root.style.colorScheme = currentMode === 'Dark' ? 'dark' : 'light';
  }, [currentMode]);

  const applyMode = (mode) => {
    setCurrentMode(mode);
    localStorage.setItem('themeMode', mode);
  };

  const setMode = (e) => applyMode(e.target.value);

  const toggleMode = () => applyMode(currentMode === 'Dark' ? 'Light' : 'Dark');

  const setColor = (color) => {
    setCurrentColor(color);
    localStorage.setItem('colorMode', color);
  };

  const handleClick = (clicked) => setIsClicked({ ...initialState, [clicked]: true });

  return (
    // eslint-disable-next-line react/jsx-no-constructed-context-values
    <StateContext.Provider value={{ currentColor, currentMode, activeMenu, screenSize, setScreenSize, handleClick, isClicked, initialState, setIsClicked, setActiveMenu, setCurrentColor, setCurrentMode, setMode, toggleMode, setColor, themeSettings, setThemeSettings }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
