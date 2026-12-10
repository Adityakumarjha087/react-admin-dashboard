import React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, AccumulationLegend, PieSeries, AccumulationDataLabel, Inject, AccumulationTooltip } from '@syncfusion/ej2-react-charts';

import { useChartTheme, MONO_SLICES } from './chartTheme';

const Doughnut = ({ id, data, legendVisiblity, height }) => {
  const { isDark, key, chart } = useChartTheme();

  return (
    <AccumulationChartComponent
      key={key}
      id={id}
      {...chart} // eslint-disable-line react/jsx-props-no-spreading
      legendSettings={{ ...chart.legendSettings, visible: legendVisiblity }}
      height={height}
      tooltip={{ enable: true }}
    >
      <Inject services={[AccumulationLegend, PieSeries, AccumulationDataLabel, AccumulationTooltip]} />
      <AccumulationSeriesCollectionDirective>
        <AccumulationSeriesDirective
          name="Sale"
          dataSource={data}
          xName="x"
          yName="y"
          innerRadius="40%"
          startAngle={0}
          endAngle={360}
          radius="70%"
          explode
          explodeOffset="10%"
          explodeIndex={2}
          {...(isDark ? { palettes: MONO_SLICES, border: { width: 2, color: '#000000' } } : {})} // eslint-disable-line react/jsx-props-no-spreading
          dataLabel={{
            visible: true,
            name: 'text',
            position: 'Inside',
            font: {
              fontWeight: '600',
              color: isDark ? '#000' : '#fff',
            },
          }}
        />
      </AccumulationSeriesCollectionDirective>
    </AccumulationChartComponent>
  );
};

export default Doughnut;
