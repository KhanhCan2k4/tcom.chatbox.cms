import { useState, useEffect, useRef, useMemo } from "react";
import AnalistCard from "../components/common/analytics-card";
import ButtonCustom from "../components/common/button-custom";
import UploadItem from "../components/common/recent-upload-item";
import TagPageCustom from "../components/common/tag-page";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  colors,
  compactCards,
  recentConversations,
  recentUploads,
  simpleCards,
  trafficData,
} from "../constants/example_data";

const LOADING_DATA = 3;
const LOADING_RECENT_CONVERSATION = 12;

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [filteredFile, setFilteredFile] = useState(recentConversations);
  const [visibleCountConvo, setVisibleCountConvo] = useState(
    LOADING_RECENT_CONVERSATION,
  );
  const loaderFileRef = useRef<HTMLDivElement | null>(null);
  const [sortType, setSortType] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(LOADING_DATA);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const sortedUploads = useMemo(() => {
    return recentUploads.filter((u) => {
      if (sortType === "indexed") return u.status === "Indexed";
      if (sortType === "uploading") return u.status === "Uploading";
      return true;
    });
  }, [sortType]);
  useEffect(() => {
    setVisibleCount(LOADING_DATA);
  }, [sortType]);
  useEffect(() => {
    const target = loaderRef.current;
    if (!target) return;
    const container = target.parentElement;
    if (!container) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + LOADING_DATA, sortedUploads.length),
          );
        }
      },
      {
        root: container,
        rootMargin: "0px 0px 100px 0px",
        threshold: 0.1,
      },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [sortedUploads]);
  useEffect(() => {
    const target = loaderFileRef.current;
    if (!target) return;

    const rootEl = document.querySelector(
      ".convo-scroll",
    ) as HTMLElement | null;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCountConvo((prev) =>
            Math.min(prev + LOADING_RECENT_CONVERSATION, filteredFile.length),
          );
        }
      },
      {
        root: rootEl || null,
        rootMargin: "0px 0px 100px 0px",
        threshold: 0.1,
      },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [filteredFile]);
  const handleFileFilter = (filter: string) => {
    let data = [...recentConversations];
    switch (filter) {
      case "Largest":
        data.sort((a, b) => parseFloat(b.storage) - parseFloat(a.storage));
        break;
      case "Smallest":
        data.sort((a, b) => parseFloat(a.storage) - parseFloat(b.storage));
        break;
      case "Most":
        data.sort((a, b) => b.messages - a.messages);
        break;
      case "Least":
        data.sort((a, b) => a.messages - b.messages);
        break;
      case "User-User":
        data = data.filter((d) => d.type === "User - User");
        break;
      case "User-Bot":
        data = data.filter((d) => d.type === "User - Bot");
        break;
      case "All":
      default:
        data = [...recentConversations];
    }
    setFilteredFile(data);
    setActiveFilter(filter);
    setVisibleCountConvo(Math.min(LOADING_RECENT_CONVERSATION, data.length));
  };
  return (
    <div className="flex flex-col h-screen gap-4">
      <div className="  gap-4">
        <TagPageCustom
          title="Admin Home"
          subtitle={["Overview"]}
          actions={[{ label: "Last 7 days" }, { label: "Last 30 days" }]}
        />
      </div>
      <div className="flex  gap-4 items-center">
        {simpleCards.map((card, index) => (
          <AnalistCard
            key={index}
            variant="simple"
            title={card.title}
            value={card.value}
            badge={card.badge}
          />
        ))}
      </div>
      <div className="flex  gap-4 items-center">
        {compactCards.map((card, index) => (
          <AnalistCard
            key={index}
            variant="compact"
            title={card.title}
            value={card.value}
            badge={card.badge}
            badgeType={card.badgeType}
          />
        ))}
      </div>
      <div className="  flex flex-1 gap-4">
        <div className="  w-2/3  h-full shadow-sm  rounded-xl border-gray-200 border-1 bg-white dark:bg-gray-900">
          <div className="w-full">
            <div
              className={` w-full bg-white text-gray-900  dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700 rounded-xl p-4`}
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">Recent Conversations</h2>
                <div className="flex flex-wrap gap-2">
                  {[
                    "All",
                    "Largest",
                    "Smallest",
                    "Most",
                    "Least",
                    "User-User",
                    "User-Bot",
                  ].map((label) => (
                    <ButtonCustom
                      key={label}
                      color="blue"
                      label={label}
                      size="sm"
                      variant={activeFilter === label ? "outline" : "filter"}
                      onClick={() => handleFileFilter(label)}
                    />
                  ))}
                </div>
              </div>
              <div className="h-[550px] overflow-y-auto convo-scroll">
                <table className="w-full text-sm border-collapse border-1 border-gray-200 dark:border-gray-700">
                  <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0 z-10">
                    <tr className="text-left">
                      <th className="p-3 font-semibold">Type</th>
                      <th className="p-3 font-semibold">Participants</th>
                      <th className="p-3 font-semibold">Storage</th>
                      <th className="p-3 font-semibold">Messages</th>
                      <th className="p-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredFile.slice(0, visibleCountConvo).map((f, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <td className="p-3">
                          <span className="px-3 py-1 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900">
                            {f.type}
                          </span>
                        </td>
                        <td className="p-3">
                          {f.user1} - {f.user2}
                        </td>
                        <td className="p-3">{f.storage}</td>
                        <td className="p-3">{f.messages}</td>
                        <td className="p-3">
                          {new Date(f.date * 1000).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div ref={loaderFileRef} className="h-6"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="  flex-1  h-full flex flex-col gap-4">
          <div className=" border-gray-200 border-1  rounded-xl h-[50%] items-center shadow-sm">
            <div className="w-full h-full bg-white  dark:bg-gray-900 rounded-xl p-4">
              <h2 className="mb-2 font-semibold"> Traffic by Channel (7d)</h2>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={trafficData}
                  margin={{ top: 10, right: 20, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <XAxis type="number" />
                  <YAxis dataKey="channel" type="category" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#333",
                      border: "none",
                      borderRadius: "8px",
                    }}
                    itemStyle={{
                      color: "#fff",
                      fontWeight: 600,
                    }}
                    labelStyle={{
                      color: "#facc15",
                      fontWeight: 600,
                    }}
                  />
                  <Bar dataKey="value" barSize={20}>
                    {trafficData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={colors[index]}
                        stroke={colors[index]}
                        strokeDasharray="4 2"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 border-gray-200 border-1  rounded-xl h-[50%] p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold leading-none">Recent Uploads</h2>
              <div className="flex gap-1">
                <ButtonCustom
                  variant={sortType === "all" ? "outline" : "filter"}
                  label="All"
                  color="blue"
                  size="sm"
                  onClick={() => setSortType("all")}
                />
                <ButtonCustom
                  variant={sortType === "uploading" ? "outline" : "filter"}
                  label="Uploading"
                  color="red"
                  size="sm"
                  onClick={() => setSortType("uploading")}
                />
                <ButtonCustom
                  variant={sortType === "indexed" ? "outline" : "filter"}
                  label="Indexed"
                  color="green"
                  size="sm"
                  onClick={() => setSortType("indexed")}
                />
              </div>
            </div>
            <div className="h-80 overflow-y-auto pr-1 space-y-1">
              {sortedUploads.slice(0, visibleCount).map((file, idx) => (
                <UploadItem
                  key={idx}
                  name={file.name}
                  time={file.time}
                  size={file.size}
                  status={file.status as "Indexed" | "Uploading"}
                />
              ))}
              <div ref={loaderRef} className="h-6"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
