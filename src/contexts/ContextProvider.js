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
  const [themeColor, setCurrentColor] = useState(localStorage.getItem('colorMode') || '#16A34A');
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

  // Dark mode is strictly black and white: the accent becomes white and
  // anything drawn on top of it becomes black. The chosen theme colour is
  // kept (themeColor) and used again as soon as the light theme is back.
  const isDark = currentMode === 'Dark';
  const currentColor = isDark ? '#ffffff' : themeColor;
  const accentText = isDark ? '#000000' : '#ffffff';

  const handleClick = (clicked) => setIsClicked({ ...initialState, [clicked]: true });

  return (
    // eslint-disable-next-line react/jsx-no-constructed-context-values
    <StateContext.Provider value={{ currentColor, themeColor, accentText, isDark, currentMode, activeMenu, screenSize, setScreenSize, handleClick, isClicked, initialState, setIsClicked, setActiveMenu, setCurrentColor, setCurrentMode, setMode, toggleMode, setColor, themeSettings, setThemeSettings }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
