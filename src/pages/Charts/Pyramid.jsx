import React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, AccumulationLegend, AccumulationDataLabel, AccumulationTooltip, PyramidSeries, AccumulationSelection } from '@syncfusion/ej2-react-charts';

import { PyramidData } from '../../data/dummy';
import { useChartTheme } from '../../components/Charts/chartTheme';
import { ChartsHeader } from '../../components';

// Dark slices outlined in white, so labels (some sit outside the shape) stay white.
const DARK_LAYERS = ['#525252', '#404040', '#333333', '#262626', '#1a1a1a', '#111111'];

const Pyramid = () => {
  const { isDark, key, chart } = useChartTheme();

  return (
    <div className="m-4 md:m-10 mt-24  p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
      <ChartsHeader category="Pyramid" title="Food Comparison Chart" />
      <div className="w-full">
        <AccumulationChartComponent
          key={key}
          id="pyramid-chart"
          {...chart} // eslint-disable-line react/jsx-props-no-spreading
          tooltip={{ enable: true }}
        >
          <Inject services={[AccumulationDataLabel, AccumulationTooltip, PyramidSeries, AccumulationLegend, AccumulationSelection]} />
          <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective
              name="Food"
              dataSource={PyramidData}
              xName="x"
              yName="y"
              type="Pyramid"
              width="45%"
              height="80%"
              neckWidth="15%"
              gapRatio={0.03}
              explode
              {...(isDark ? { palettes: DARK_LAYERS, border: { width: 1.5, color: '#ffffff' } } : {})} // eslint-disable-line react/jsx-props-no-spreading
              emptyPointSettings={{ mode: 'Drop', fill: 'red' }}
              dataLabel={{
                visible: true,
                position: 'Inside',
                name: 'text',
                ...(isDark ? { font: { color: '#ffffff' } } : {}),
              }}
            />
          </AccumulationSeriesCollectionDirective>
        </AccumulationChartComponent>
      </div>
    </div>
  );
};

export default Pyramid;
