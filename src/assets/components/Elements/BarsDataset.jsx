import { BarChart } from "@mui/x-charts/BarChart";
import * as React from "react";
import { ThemeContext } from "../../../context/themeContext.jsx";

const chartSetting = {
  height: 300,
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 50,
    },
  ],
  grid: {
    horizontal: true,
  },
  sx: {
    ["& .MuiChartsAxis-left .MuiChartsAxis-tickLabel"]: {
      fill: "#9F9F9F",
    },
    ["& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel"]: {
      fill: "#9F9F9F",
    },
  },
};

export default function BarsDataset({ dataset }) {
  const { data, dataKey, series } = dataset;
  const { theme } = React.useContext(ThemeContext);

  const expensesSeries = series.map((item) =>
    item.dataKey === "amountLastWeek" ? { ...item, color: theme.color } : item,
  );

  return (
    <BarChart
      dataset={data}
      xAxis={[{ dataKey, categoryGapRatio: 0.5 }]}
      series={expensesSeries}
      {...chartSetting}
    />
  );
}

