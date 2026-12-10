import React from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, Category, Tooltip, Legend, RangeColorSettingsDirective, RangeColorSettingDirective } from '@syncfusion/ej2-react-charts';

import { colorMappingData, ColorMappingPrimaryXAxis, ColorMappingPrimaryYAxis, rangeColorMapping } from '../../data/dummy';
import { ChartsHeader } from '../../components';
import { useChartTheme } from '../../components/Charts/chartTheme';

// Cooler months darker grey, hotter months closer to white.
const darkRanges = rangeColorMapping.map((item, i) => ({ ...item, colors: [['#525252', '#a3a3a3', '#ffffff'][i]] }));

const ColorMapping = () => {
  const { isDark, key, axis, chart } = useChartTheme();
  const ranges = isDark ? darkRanges : rangeColorMapping;

  return (
    <div className="m-4 md:m-10 mt-24 p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
      <ChartsHeader category="Color Mappping" title="USA CLIMATE - WEATHER BY MONTH" />
      <div className="w-full">
        <ChartComponent
          key={key}
          id="charts"
          primaryXAxis={axis(ColorMappingPrimaryXAxis)}
          primaryYAxis={axis(ColorMappingPrimaryYAxis)}
          chartArea={{ border: { width: 0 } }}
          {...chart} // eslint-disable-line react/jsx-props-no-spreading
          legendSettings={{ ...chart.legendSettings, mode: 'Range' }}
          tooltip={{ enable: true }}
        >
          <Inject services={[ColumnSeries, Tooltip, Category, Legend]} />
          <SeriesCollectionDirective>
            <SeriesDirective
              dataSource={colorMappingData[0]}
              name="USA"
              xName="x"
              yName="y"
              type="Column"
              cornerRadius={{
                topLeft: 10,
                topRight: 10,
              }}
            />
          </SeriesCollectionDirective>
          <RangeColorSettingsDirective>
            {/* eslint-disable-next-line react/jsx-props-no-spreading */}
            {ranges.map((item, index) => <RangeColorSettingDirective key={index} {...item} />)}
          </RangeColorSettingsDirective>
        </ChartComponent>
      </div>
    </div>
  );
};

export default ColorMapping;
