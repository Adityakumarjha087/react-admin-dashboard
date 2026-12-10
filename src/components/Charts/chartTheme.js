import { useMemo } from 'react';

import { useStateContext } from '../../contexts/ContextProvider';

// Dark mode charts are black and white: series are told apart by shades of
// white / grey (plus dash patterns on line charts), never by hue.
export const MONO_SERIES = ['#ffffff', '#a3a3a3', '#525252'];
export const MONO_DASH = ['', '8,4', '2,3'];
// For pies and pyramids: light greys only so black labels stay readable,
// slices are separated by black borders.
export const MONO_SLICES = ['#ffffff', '#a3a3a3', '#d4d4d4', '#737373', '#e5e5e5', '#8a8a8a', '#bdbdbd'];

const keepTransparent = (style, color) => (style && style.color === 'transparent' ? style : { ...style, color });

const darkAxis = (axis = {}) => ({
  ...axis,
  labelStyle: keepTransparent(axis.labelStyle, '#a3a3a3'),
  titleStyle: { ...axis.titleStyle, color: '#ffffff' },
  lineStyle: { ...axis.lineStyle, color: '#737373' },
  majorGridLines: { ...axis.majorGridLines, color: '#333333' },
  minorGridLines: { ...axis.minorGridLines, color: '#262626' },
  majorTickLines: { ...axis.majorTickLines, color: '#737373' },
  minorTickLines: { ...axis.minorTickLines, color: '#737373' },
});

const identity = (axis) => axis;

/**
 * Props shared by every chart. In light mode it returns exactly what the
 * charts used before, so the day theme is unchanged.
 * Spread `chart` onto the chart component and give it `key={key}` so it is
 * rebuilt when the theme flips (Syncfusion does not reset removed props).
 */
export const useChartTheme = () => {
  const { currentMode } = useStateContext();
  const isDark = currentMode === 'Dark';

  return useMemo(() => ({
    isDark,
    key: currentMode,
    axis: isDark ? darkAxis : identity,
    chart: isDark
      ? {
        theme: 'MaterialDark',
        background: 'transparent',
        legendSettings: { background: 'transparent', textStyle: { color: '#ffffff' } },
      }
      : {
        background: 'transparent',
        legendSettings: { background: 'white' },
      },
  }), [isDark, currentMode]);
};
