import React from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, DateTime, Legend, Tooltip } from '@syncfusion/ej2-react-charts';

import { lineCustomSeries, LinePrimaryXAxis, LinePrimaryYAxis } from '../../data/dummy';
import { useChartTheme, MONO_SERIES, MONO_DASH } from './chartTheme';

const darkSeries = lineCustomSeries.map((item, i) => ({
  ...item,
  fill: MONO_SERIES[i],
  dashArray: MONO_DASH[i],
  marker: { ...item.marker, fill: '#000000', border: { width: 2, color: MONO_SERIES[i] } },
}));

const LineChart = () => {
  const { isDark, key, axis, chart } = useChartTheme();
  const series = isDark ? darkSeries : lineCustomSeries;

  return (
    <ChartComponent
      key={key}
      id="line-chart"
      height="420px"
      primaryXAxis={axis(LinePrimaryXAxis)}
      primaryYAxis={axis(LinePrimaryYAxis)}
      chartArea={{ border: { width: 0 } }}
      tooltip={{ enable: true }}
      {...chart} // eslint-disable-line react/jsx-props-no-spreading
    >
      <Inject services={[LineSeries, DateTime, Legend, Tooltip]} />
      <SeriesCollectionDirective>
        {/* eslint-disable-next-line react/jsx-props-no-spreading */}
        {series.map((item, index) => <SeriesDirective key={index} {...item} />)}
      </SeriesCollectionDirective>
    </ChartComponent>
  );
};

export default LineChart;
