import React from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, Legend, Category, StackingColumnSeries, Tooltip } from '@syncfusion/ej2-react-charts';

import { stackedCustomSeries, stackedPrimaryXAxis, stackedPrimaryYAxis } from '../../data/dummy';
import { useChartTheme } from './chartTheme';

const darkSeries = stackedCustomSeries.map((item, i) => ({ ...item, fill: ['#ffffff', '#525252'][i] }));

const Stacked = ({ width, height }) => {
  const { isDark, key, axis, chart } = useChartTheme();
  const series = isDark ? darkSeries : stackedCustomSeries;

  return (
    <ChartComponent
      key={key}
      id="charts"
      primaryXAxis={axis(stackedPrimaryXAxis)}
      primaryYAxis={axis(stackedPrimaryYAxis)}
      width={width}
      height={height}
      chartArea={{ border: { width: 0 } }}
      tooltip={{ enable: true }}
      {...chart} // eslint-disable-line react/jsx-props-no-spreading
    >
      <Inject services={[StackingColumnSeries, Category, Legend, Tooltip]} />
      <SeriesCollectionDirective>
        {/* eslint-disable-next-line react/jsx-props-no-spreading */}
        {series.map((item, index) => <SeriesDirective key={index} {...item} />)}
      </SeriesCollectionDirective>
    </ChartComponent>
  );
};

export default Stacked;
