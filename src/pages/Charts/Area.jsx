import React from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, DateTime, SplineAreaSeries, Legend } from '@syncfusion/ej2-react-charts';

import { ChartsHeader } from '../../components';
import { areaCustomSeries, areaPrimaryXAxis, areaPrimaryYAxis } from '../../data/dummy';
import { useChartTheme } from '../../components/Charts/chartTheme';

const darkSeries = areaCustomSeries.map((item, i) => ({
  ...item,
  fill: ['#e5e5e5', '#737373', '#404040'][i],
  border: { width: 1.5, color: '#ffffff' },
}));

const Area = () => {
  const { isDark, key, axis, chart } = useChartTheme();
  const series = isDark ? darkSeries : areaCustomSeries;

  return (
    <div className="m-4 md:m-10 mt-24 p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
      <ChartsHeader category="Area" title="Inflation Rate in percentage" />
      <div className="w-full">
        <ChartComponent
          key={key}
          id="charts"
          primaryXAxis={axis(areaPrimaryXAxis)}
          primaryYAxis={axis(areaPrimaryYAxis)}
          chartArea={{ border: { width: 0 } }}
          {...chart} // eslint-disable-line react/jsx-props-no-spreading
        >
          <Inject services={[SplineAreaSeries, DateTime, Legend]} />
          <SeriesCollectionDirective>
            {/* eslint-disable-next-line react/jsx-props-no-spreading */}
            {series.map((item, index) => <SeriesDirective key={index} {...item} />)}
          </SeriesCollectionDirective>
        </ChartComponent>
      </div>
    </div>
  );
};

export default Area;
