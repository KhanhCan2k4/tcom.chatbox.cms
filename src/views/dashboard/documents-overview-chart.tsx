import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Colors } from "../../constants/color";
import type { TQuantityLatestDocument } from "../../api/document-api";
import dayjs from "dayjs";
import { CardCustom } from "../../components/common";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

type DocumentsOverviewChartProps = {
  data: TQuantityLatestDocument[];
};

const DocumentsOverviewChart: React.FC<DocumentsOverviewChartProps> = ({
  data,
}) => {
  const chartData = {
    labels: data.map((item) => dayjs().month(item.month).format("MMM")),
    datasets: [
      {
        label: "Pending",
        data: data.map((item) => item.pending),
        borderColor: Colors.gray[300],
        backgroundColor: Colors.gray[300],
        tension: 0.3,
        fill: false,
      },
      {
        label: "Progressing",
        data: data.map((item) => item.progressing),
        borderColor: Colors.yellow[300],
        backgroundColor: Colors.yellow[300],
        tension: 0.3,
        fill: false,
      },
      {
        label: "Done",
        data: data.map((item) => item.done),
        borderColor: Colors.green[300],
        backgroundColor: Colors.green[300],
        tension: 0.3,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        font: {
          size: 18,
          weight: "bold" as const,
        },
        text: "Documents Overview",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax:
          (Math.max(
            ...data.map((d) => d.pending),
            ...data.map((d) => d.progressing),
            ...data.map((d) => d.done),
          ) *
            5) /
          4,
      },
    },
  };

  return (
    <CardCustom className="w-full h-full p-4 bg-white rounded-xl shadow-md text-center">
      <Line
        data={chartData}
        options={options}
        style={{ display: "inline-block" }}
      />
    </CardCustom>
  );
};

export default DocumentsOverviewChart;
