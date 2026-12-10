import React from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, Legend, Category, Tooltip, ColumnSeries, DataLabel } from '@syncfusion/ej2-react-charts';

import { barCustomSeries, barPrimaryXAxis, barPrimaryYAxis } from '../../data/dummy';
import { ChartsHeader } from '../../components';
import { useChartTheme, MONO_SERIES } from '../../components/Charts/chartTheme';

// White / grey bars; labels black on the light bars, white on the dark one.
const darkSeries = barCustomSeries.map((item, i) => ({
  ...item,
  fill: MONO_SERIES[i],
  marker: { ...item.marker, dataLabel: { ...item.marker.dataLabel, font: { ...item.marker.dataLabel.font, color: i < 2 ? '#000000' : '#ffffff' } } },
}));

const Bar = () => {
  const { isDark, key, axis, chart } = useChartTheme();
  const series = isDark ? darkSeries : barCustomSeries;

  return (
    <div className="m-4 md:m-10 mt-24 p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
      <ChartsHeader category="Bar" title="Olympic Medal Counts - RIO" />
      <div className=" w-full">
        <ChartComponent
          key={key}
          id="charts"
          primaryXAxis={axis(barPrimaryXAxis)}
          primaryYAxis={axis(barPrimaryYAxis)}
          chartArea={{ border: { width: 0 } }}
          tooltip={{ enable: true }}
          {...chart} // eslint-disable-line react/jsx-props-no-spreading
        >
          <Inject services={[ColumnSeries, Legend, Tooltip, Category, DataLabel]} />
          <SeriesCollectionDirective>
            {/* eslint-disable-next-line react/jsx-props-no-spreading */}
            {series.map((item, index) => <SeriesDirective key={index} {...item} />)}
          </SeriesCollectionDirective>
        </ChartComponent>
      </div>
    </div>
  );
};

export default Bar;
