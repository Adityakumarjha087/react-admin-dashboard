import React, { useEffect } from 'react';
import { AiOutlineMenu } from 'react-icons/ai';
import { FiMoon, FiShoppingCart, FiSun } from 'react-icons/fi';
import { BsChatLeft } from 'react-icons/bs';
import { RiNotification3Line } from 'react-icons/ri';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import avatar from '../data/avatar.jpg';
import Cart from './Cart';
import Chat from './Chat';
import Notification from './Notification';
import UserProfile from './UserProfile';
import { useStateContext } from '../contexts/ContextProvider';

const NavButton = ({ title, customFunc, icon, color, dotColor, count }) => (
  <TooltipComponent content={title} position="BottomCenter">
    <button
      type="button"
      onClick={() => customFunc()}
      style={{ color }}
      className="relative text-xl rounded-full p-3 hover:bg-light-gray transition-all hover:scale-105 active:scale-95"
    >
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white dark:bg-white dark:text-black text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {count}
        </span>
      )}
      {dotColor && (
        <span
          style={{ background: dotColor }}
          className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
        />
      )}
      {icon}
    </button>
  </TooltipComponent>
);

const Navbar = () => {
  const { currentColor, isDark, currentMode, toggleMode, activeMenu, setActiveMenu, handleClick, isClicked, setScreenSize, screenSize } = useStateContext();
  const cartItemsCount = 3; // Example count

  useEffect(() => {
    // Only the 900px breakpoint matters to the layout. Updating context on
    // every resize event re-rendered the whole app (and every chart) per pixel.
    let frame = 0;
    const update = () => {
      frame = 0;
      const width = window.innerWidth;
      setScreenSize((prev) => (prev === undefined || (prev <= 900) !== (width <= 900) ? width : prev));
    };
    const handleResize = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener('resize', handleResize);
    update();
    return () => {
      window.removeEventListener('resize', handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (screenSize <= 900) {
      setActiveMenu(false);
    } else {
      setActiveMenu(true);
    }
  }, [screenSize, setActiveMenu]);

  const handleActiveMenu = () => setActiveMenu(!activeMenu);

  return (
    <div className={`flex justify-between p-2 md:ml-6 md:mr-6 relative sticky top-0 z-50 bg-white dark:bg-black app-navbar transition-all duration-300 ${window.scrollY > 10 ? 'shadow-sm' : ''}`}>
      <NavButton
        title="Menu"
        customFunc={handleActiveMenu}
        color={currentColor}
        icon={<AiOutlineMenu />}
      />

      <div className="flex items-center gap-1 md:gap-2">
        <button
          type="button"
          onClick={toggleMode}
          aria-label={currentMode === 'Dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={currentMode === 'Dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="theme-toggle text-xl rounded-full p-3"
        >
          {currentMode === 'Dark' ? <FiSun /> : <FiMoon />}
        </button>
        <NavButton
          title="Cart"
          customFunc={() => handleClick('cart')}
          color={currentColor}
          icon={<FiShoppingCart />}
          count={cartItemsCount}
        />
        <NavButton
          title="Chat"
          dotColor={isDark ? '#ffffff' : '#03C9D7'}
          customFunc={() => handleClick('chat')}
          color={currentColor}
          icon={<BsChatLeft />}
        />
        <NavButton
          title="Notification"
          dotColor={isDark ? '#a3a3a3' : 'rgb(254, 201, 15)'}
          customFunc={() => handleClick('notification')}
          color={currentColor}
          icon={<RiNotification3Line />}
        />

        <TooltipComponent content="Profile" position="BottomCenter">
          <div
            className="flex items-center gap-2 cursor-pointer p-1 hover:bg-light-gray rounded-lg transition-all hover:scale-102"
            onClick={() => handleClick('userProfile')}
          >
            <img
              className="rounded-full w-8 h-8 border-2 border-transparent hover:border-currentColor transition-transform hover:rotate-6"
              src={avatar}
              alt="user-profile"
              style={{ borderColor: currentColor }}
            />
            <div className="hidden md:block">
              <p className="text-gray-400 text-sm">
                <span>Hi,</span>
                <span className="font-bold ml-1">User</span>
              </p>
            </div>
            <MdKeyboardArrowDown className="text-gray-400 text-sm transition-transform" />
          </div>
        </TooltipComponent>

        {isClicked.cart && <Cart />}
        {isClicked.chat && <Chat />}
        {isClicked.notification && <Notification />}
        {isClicked.userProfile && <UserProfile />}
      </div>
    </div>
  );
};

export default Navbar;
