import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FiSettings } from 'react-icons/fi';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import { Navbar, Footer, Sidebar, ThemeSettings } from './components';
import './App.css';

import { useStateContext } from './contexts/ContextProvider';

// Each page pulls in a different, heavy Syncfusion module (grid, scheduler,
// kanban, rich text editor, charts). Loading them per route keeps the first
// load from parsing ~1.5 MB of JavaScript that the current page never uses.
const Ecommerce = lazy(() => import('./pages/Ecommerce'));
const Orders = lazy(() => import('./pages/Orders'));
const Employees = lazy(() => import('./pages/Employees'));
const Customers = lazy(() => import('./pages/Customers'));
const Kanban = lazy(() => import('./pages/Kanban'));
const Editor = lazy(() => import('./pages/Editor'));
const Calendar = lazy(() => import('./pages/Calendar'));
const ColorPicker = lazy(() => import('./pages/ColorPicker'));
const Line = lazy(() => import('./pages/Charts/Line'));
const Area = lazy(() => import('./pages/Charts/Area'));
const Bar = lazy(() => import('./pages/Charts/Bar'));
const Pie = lazy(() => import('./pages/Charts/Pie'));
const Financial = lazy(() => import('./pages/Charts/Financial'));
const ColorMapping = lazy(() => import('./pages/Charts/ColorMapping'));
const Pyramid = lazy(() => import('./pages/Charts/Pyramid'));
const Stacked = lazy(() => import('./pages/Charts/Stacked'));

const PageFallback = () => <div className="mt-24 min-h-screen" aria-busy="true" />;

const App = () => {
  const { activeMenu, currentColor, accentText, themeSettings, setThemeSettings } = useStateContext();

  return (
    <div>
      <BrowserRouter>
        <div className="flex relative dark:bg-main-dark-bg">
          <div className="fixed right-4 bottom-4" style={{ zIndex: '1000' }}>
            <TooltipComponent
              content="Settings"
              position="Top"
            >
              <button
                type="button"
                onClick={() => setThemeSettings(true)}
                style={{ background: currentColor, color: accentText, borderRadius: '50%' }}
                className="text-3xl p-3 hover:drop-shadow-xl hover:bg-light-gray"
              >
                <FiSettings />
              </button>

            </TooltipComponent>
          </div>
          {activeMenu ? (
            <div className="w-72 fixed sidebar active dark:bg-secondary-dark-bg bg-white ">
              <Sidebar />
            </div>
          ) : (
            <div className="w-0 dark:bg-secondary-dark-bg">
              <Sidebar />
            </div>
          )}
          <div
            className={
              activeMenu
                ? 'dark:bg-main-dark-bg  bg-main-bg min-h-screen md:ml-72 flex-1 min-w-0'
                : 'bg-main-bg dark:bg-main-dark-bg  w-full min-w-0 min-h-screen flex-2 '
            }
          >
            <div className="fixed md:static bg-main-bg dark:bg-main-dark-bg navbar w-full ">
              <Navbar />
            </div>
            <div>
              {themeSettings && (<ThemeSettings />)}

              <Suspense fallback={<PageFallback />}>
                <Routes>
                  {/* dashboard  */}
                  <Route path="/" element={(<Ecommerce />)} />
                  <Route path="/ecommerce" element={(<Ecommerce />)} />

                  {/* pages  */}
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/employees" element={<Employees />} />
                  <Route path="/customers" element={<Customers />} />

                  {/* apps  */}
                  <Route path="/kanban" element={<Kanban />} />
                  <Route path="/editor" element={<Editor />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/color-picker" element={<ColorPicker />} />

                  {/* charts  */}
                  <Route path="/line" element={<Line />} />
                  <Route path="/area" element={<Area />} />
                  <Route path="/bar" element={<Bar />} />
                  <Route path="/pie" element={<Pie />} />
                  <Route path="/financial" element={<Financial />} />
                  <Route path="/color-mapping" element={<ColorMapping />} />
                  <Route path="/pyramid" element={<Pyramid />} />
                  <Route path="/stacked" element={<Stacked />} />

                </Routes>
              </Suspense>
            </div>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
