import React from "react";

/**
 * @typedef {Object} Schedule
 * @property {number} round
 * @property {Date} start
 * @property {Date} end
 */

/**
 * @typedef {Object} ProjectDTO
 * @property {string} userName
 * @property {string} projectName
 * @property {Schedule[]} schedules
 */

// Define colors based on the project round
const roundColors = [
  "#2563eb", // 1st round
  "#facc15", // 2nd round
  "#ef4444", // 3rd round
  "#10b981", // 4th round
  "#6b7280", // 5th round
];

// User-defined data
const schedulesData = [
  {
    userName: "임성민",
    projectName: "프로젝트 A",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-03-10") },
      { round: 2, start: new Date("2025-04-10"), end: new Date("2025-09-12") },
    ],
  },
  {
    userName: "김성준",
    projectName: "프로젝트 B",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-01-15") },
      { round: 2, start: new Date("2025-02-01"), end: new Date("2025-06-25") },
    ],
  },
  {
    userName: "한승민",
    projectName: "프로젝트 C",
    schedules: [
      { round: 1, start: new Date("2024-09-05"), end: new Date("2025-05-25") },
    ],
  },
  {
    userName: "이하나",
    projectName: "프로젝트 A",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-10-30") },
    ],
  },
  {
    userName: "최민서",
    projectName: "프로젝트 D",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-01-10") },
      { round: 2, start: new Date("2025-01-10"), end: new Date("2025-08-20") },
    ],
  },
  {
    userName: "박지수",
    projectName: "프로젝트 C",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-11-05") },
      { round: 2, start: new Date("2024-11-05"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "윤서연",
    projectName: "프로젝트 E",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "정우진",
    projectName: "프로젝트 D",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-12-15") },
      { round: 2, start: new Date("2024-12-15"), end: new Date("2025-01-20") },
      { round: 3, start: new Date("2025-01-20"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "김민재",
    projectName: "프로젝트 F",
    schedules: [
      { round: 1, start: new Date("2024-09-15"), end: new Date("2025-04-20") },
      { round: 2, start: new Date("2025-05-01"), end: new Date("2025-09-10") },
    ],
  },
  {
    userName: "이지은",
    projectName: "프로젝트 G",
    schedules: [
      { round: 1, start: new Date("2024-10-01"), end: new Date("2025-02-28") },
    ],
  },
  {
    userName: "박준영",
    projectName: "프로젝트 H",
    schedules: [
      { round: 1, start: new Date("2024-11-01"), end: new Date("2025-05-15") },
      { round: 2, start: new Date("2025-06-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "최예림",
    projectName: "프로젝트 I",
    schedules: [
      { round: 1, start: new Date("2024-12-01"), end: new Date("2025-03-31") },
    ],
  },
  {
    userName: "정수빈",
    projectName: "프로젝트 F",
    schedules: [
      { round: 1, start: new Date("2024-09-15"), end: new Date("2025-01-20") },
      { round: 2, start: new Date("2025-02-01"), end: new Date("2025-07-25") },
    ],
  },
  {
    userName: "한지원",
    projectName: "프로젝트 G",
    schedules: [
      { round: 1, start: new Date("2024-10-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "윤아름",
    projectName: "프로젝트 I",
    schedules: [
      { round: 1, start: new Date("2024-12-01"), end: new Date("2025-02-15") },
      { round: 2, start: new Date("2025-02-15"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "김민지",
    projectName: "프로젝트 J",
    schedules: [
      { round: 1, start: new Date("2025-01-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "박서준",
    projectName: "프로젝트 K",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-03-20") },
      { round: 2, start: new Date("2025-04-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "정은지",
    projectName: "프로젝트 L",
    schedules: [
      { round: 1, start: new Date("2024-09-10"), end: new Date("2025-02-15") },
      { round: 2, start: new Date("2025-02-20"), end: new Date("2025-07-30") },
      { round: 3, start: new Date("2025-08-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "김태호",
    projectName: "프로젝트 M",
    schedules: [
      { round: 1, start: new Date("2024-09-15"), end: new Date("2025-01-30") },
    ],
  },
  {
    userName: "오민지",
    projectName: "프로젝트 K",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-01-10") },
      { round: 2, start: new Date("2025-01-10"), end: new Date("2025-05-20") },
    ],
  },
  {
    userName: "황준혁",
    projectName: "프로젝트 N",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "이은서",
    projectName: "프로젝트 O",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-11-15") },
      { round: 2, start: new Date("2024-11-15"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "송재호",
    projectName: "프로젝트 M",
    schedules: [
      { round: 1, start: new Date("2024-09-15"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "안서현",
    projectName: "프로젝트 P",
    schedules: [
      { round: 1, start: new Date("2025-01-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "강민석",
    projectName: "프로젝트 L",
    schedules: [
      { round: 1, start: new Date("2024-09-10"), end: new Date("2025-03-25") },
      { round: 2, start: new Date("2025-04-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "서영우",
    projectName: "프로젝트 Q",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-02-10") },
      { round: 2, start: new Date("2025-02-15"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "박진수",
    projectName: "프로젝트 O",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-12-15") },
      { round: 2, start: new Date("2024-12-15"), end: new Date("2025-01-20") },
      { round: 3, start: new Date("2025-01-20"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "김민정",
    projectName: "프로젝트 P",
    schedules: [
      { round: 1, start: new Date("2025-01-01"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "이재혁",
    projectName: "프로젝트 A",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2024-11-20") },
      { round: 2, start: new Date("2024-11-20"), end: new Date("2025-09-30") },
    ],
  },
  {
    userName: "최윤아",
    projectName: "프로젝트 E",
    schedules: [
      { round: 1, start: new Date("2024-09-01"), end: new Date("2025-09-30") },
    ],
  },
];

// Header titles and initial widths
const tableHeaders = [
  { id: "index", label: "순서", width: 60 },
  { id: "user", label: "사용자", width: 120 },
  { id: "project", label: "프로젝트", width: 220 },
];

/**
 * @param {ProjectDTO} props
 */
function ReactStackedChart({ userName, projectName, schedules }) {
  const [viewMode, setViewMode] = useState(null);
  const svgRef = useRef(null);
  const chartContainerRef = useRef(null);
  const tooltipRef = useRef(null);
  const tableRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(0);
  const [trHeight, setTrHeight] = useState(40);
  const [columnWidths, setColumnWidths] = useState(
    tableHeaders.map((h) => h.width)
  );

  const drawChart = () => {
    if (!chartContainerRef.current) return;

    d3.select(svgRef.current).selectAll("*").remove();

    const allSchedules = schedulesData.flatMap((d) => d.schedules);
    const minDate = d3.min(allSchedules, (s) => s.start);
    const maxDate = d3.max(allSchedules, (s) => s.end);

    const margin = { top: 40, right: 20, bottom: 0, left: 20 };
    const viewPortWidth = chartContainerRef.current.offsetWidth;

    let dynamicWidth;
    if (viewMode === "monthly") {
      dynamicWidth = Math.max(viewPortWidth, viewPortWidth * 5);
    } else if (viewMode === "weekly") {
      dynamicWidth = Math.max(viewPortWidth, viewPortWidth * 10);
    } else {
      // daily
      dynamicWidth = Math.max(viewPortWidth, viewPortWidth * 50);
    }

    setChartWidth(dynamicWidth);

    const barHeight = 25;
    const barPadding = 10;
    const height = (barHeight + barPadding) * schedulesData.length;

    setTrHeight(barHeight + barPadding);

    const svg = d3
      .select(svgRef.current)
      .attr("width", dynamicWidth + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const y = d3
      .scaleOrdinal()
      .domain(schedulesData.map((_, i) => i))
      .range(schedulesData.map((_, i) => i * (barHeight + barPadding)));

    const minDomainDate = d3.timeMonth.floor(new Date(minDate));
    const maxDomainDate = d3.timeMonth.ceil(new Date(maxDate));
    const x = d3
      .scaleTime()
      .domain([minDomainDate, maxDomainDate])
      .range([0, dynamicWidth]);

    const topAxisContainer = svg
      .append("g")
      .attr("class", "top-axis-container")
      .attr("transform", `translate(0, 0)`);

    topAxisContainer
      .append("rect")
      .attr("x", 0)
      .attr("y", -40)
      .attr("width", dynamicWidth)
      .attr("height", 40)
      .attr("fill", "#fff");

    const koreanWeekdays = ["일", "월", "화", "수", "목", "금", "토"];

    let xAxisTop, gridLines;
    if (viewMode === "monthly") {
      xAxisTop = d3
        .axisTop(x)
        .ticks(d3.timeMonth.every(1))
        .tickFormat(d3.timeFormat("%m월"));
      gridLines = d3.timeMonth
        .every(1)
        .range(
          d3.timeMonth(minDate),
          d3.timeMonth.offset(d3.timeMonth(maxDate), 1)
        );
    } else if (viewMode === "weekly") {
      xAxisTop = d3
        .axisTop(x)
        .ticks(d3.timeWeek.every(1))
        .tickFormat((d) => {
          const month = d.getMonth() + 1;
          const week = d3.timeWeek.count(d3.timeMonth(d), d) + 1;
          return `${month}월 ${week}주차`;
        });
      gridLines = d3.timeWeek
        .every(1)
        .range(
          d3.timeWeek(minDate),
          d3.timeWeek.offset(d3.timeWeek(maxDate), 1)
        );
    } else {
      // daily
      xAxisTop = d3
        .axisTop(x)
        .ticks(d3.timeDay.every(1))
        .tickFormat((d) => {
          const month = d.getMonth() + 1;
          const day = d.getDate();
          const weekday = koreanWeekdays[d.getDay()];
          return `${month}/${day} (${weekday})`;
        });
      gridLines = d3.timeDay
        .every(1)
        .range(d3.timeDay(minDate), d3.timeDay.offset(d3.timeDay(maxDate), 1));
    }

    topAxisContainer
      .append("g")
      .attr("class", "x-axis-top")
      .attr("transform", `translate(0, -10)`)
      .call(xAxisTop)
      .selectAll("text")
      .style("text-anchor", "middle")
      .attr("dy", "1em")
      .style("font-weight", "bold");

    if (viewMode === "daily") {
      topAxisContainer
        .select(".x-axis-top")
        .selectAll("text")
        .attr("class", (d) => {
          const dayOfWeek = d.getDay();
          if (dayOfWeek === 6) {
            // Saturday
            return "saturday-text";
          } else if (dayOfWeek === 0) {
            // Sunday
            return "sunday-text";
          }
          return null;
        });
    }

    const years = d3.timeYear
      .every(1)
      .range(d3.timeYear(minDate), d3.timeYear.offset(d3.timeYear(maxDate), 1));
    svg
      .selectAll(".year-group")
      .data(years)
      .enter()
      .append("text")
      .attr("class", "year-label")
      .attr("x", (d) => {
        let startMonth;
        let endMonth;
        if (d.getFullYear() === 2024) {
          startMonth = new Date("2024-09-01");
          endMonth = new Date("2024-12-31");
        } else if (d.getFullYear() === 2025) {
          startMonth = new Date("2025-01-01");
          endMonth = new Date("2025-09-30");
        } else {
          startMonth = d;
          endMonth = d3.timeYear.offset(d, 1);
        }
        const midMonth = new Date(
          startMonth.getTime() + (endMonth.getTime() - startMonth.getTime()) / 2
        );
        return x(midMonth);
      })
      .attr("y", -25)
      .style("text-anchor", "middle")
      .style("font-weight", "bold")
      .text(d3.timeFormat("%Y년"));

    svg
      .selectAll("line.grid-line")
      .data(gridLines)
      .enter()
      .append("line")
      .attr("class", "grid-line")
      .attr("x1", (d) => x(d))
      .attr("x2", (d) => x(d))
      .attr("y1", 0)
      .attr("y2", height);

    const yearBoundaries = years
      .slice(1)
      .map((d) => new Date(d.getFullYear(), 0, 1));
    svg
      .selectAll(".year-boundary-line")
      .data(yearBoundaries)
      .enter()
      .append("line")
      .attr("class", "year-boundary-line")
      .attr("x1", (d) => x(d))
      .attr("x2", (d) => x(d))
      .attr("y1", 0)
      .attr("y2", height);

    svg
      .append("line")
      .attr("class", "axis-separator-line")
      .attr("x1", 0)
      .attr("x2", dynamicWidth)
      .attr("y1", 0)
      .attr("y2", 0);

    const today = new Date();
    svg
      .append("line")
      .attr("class", "today-line")
      .attr("x1", x(today))
      .attr("x2", x(today))
      .attr("y1", 0)
      .attr("y2", height);

    svg
      .append("text")
      .attr("class", "today-label")
      .attr("x", x(today))
      .attr("y", -10)
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .style("font-weight", "bold")
      .style("background", "#fff")
      .style("z-index", 10)
      .text("오늘");

    schedulesData.forEach((d, i) => {
      svg
        .selectAll(`.timeline-rect-${d.userName.replace(/\s+/g, "-")}`)
        .data(d.schedules)
        .enter()
        .append("rect")
        .attr("class", "timeline-rect rounded-sm")
        .attr("x", (s) => x(s.start))
        .attr("y", y(i) + 5)
        .attr("width", (s) => x(s.end) - x(s.start))
        .attr("height", barHeight)
        .attr("fill", (s) => roundColors[s.round - 1] || "#0f172a")
        .on("mouseover", function (event, s) {
          const tooltip = d3.select(tooltipRef.current);
          const formatDate = d3.timeFormat("%Y-%m-%d");
          tooltip
            .html(
              `
              <div class="font-bold">${d.projectName} (${s.round}차 투입)</div>
              <div>${formatDate(s.start)} - ${formatDate(s.end)}</div>
            `
            )
            .style("opacity", 1)
            .style("left", event.pageX + 10 + "px")
            .style("top", event.pageY - 28 + "px");
        })
        .on("mousemove", function (event) {
          d3.select(tooltipRef.current)
            .style("left", event.pageX + 10 + "px")
            .style("top", event.pageY - 28 + "px");
        })
        .on("mouseout", function () {
          d3.select(tooltipRef.current).style("opacity", 0);
        });
    });
  };

  useEffect(() => {
    const observer = new ResizeObserver(drawChart);
    if (chartContainerRef.current) {
      observer.observe(chartContainerRef.current);
    }
    drawChart();

    return () => {
      if (chartContainerRef.current) {
        observer.unobserve(chartContainerRef.current);
      }
    };
  }, [viewMode]);

  const [resizingState, setResizingState] = useState({
    isResizing: false,
    initialX: 0,
    initialWidth: 0,
    index: null,
  });

  const handleMouseDown = (e, index) => {
    e.preventDefault();
    setResizingState({
      isResizing: true,
      initialX: e.clientX,
      initialWidth: tableRef.current.querySelector(
        `th:nth-of-type(${index + 1})`
      ).clientWidth,
      index,
    });
  };

  const handleMouseUp = () => {
    setResizingState({
      isResizing: false,
      initialX: 0,
      initialWidth: 0,
      index: null,
    });
  };

  const handleMouseMove = (e) => {
    if (!resizingState.isResizing) return;

    const { initialX, initialWidth, index } = resizingState;
    let newWidth = initialWidth + (e.clientX - initialX);

    // Use initialWidth as the minimum width to prevent shrinking below the starting size.
    newWidth = Math.max(initialWidth, newWidth);

    setColumnWidths((prevWidths) => {
      const updatedWidths = [...prevWidths];
      updatedWidths[index] = newWidth;
      return updatedWidths;
    });
  };

  useEffect(() => {
    if (resizingState.isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [resizingState]);

  // Legend Component
  // const Legend = () => (
  //   <div className="flex justify-center flex-wrap gap-4 mt-6 text-sm">
  //     {roundColors.map((color, index) => (
  //       <div key={index} className="flex items-center space-x-2">
  //         <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: color }}></div>
  //         <span>{index + 1}차 투입</span>
  //       </div>
  //     ))}
  //   </div>
  // );

  return (
    <>
      <div className="flex justify-center mb-4">
        <button
          onClick={() => setViewMode("monthly")}
          className={`view-mode-button ${
            viewMode === "monthly" ? "active" : "bg-gray-200 text-gray-700"
          }`}
          style={{
            backgroundColor:
              viewMode === "monthly" ? "#005094ff" : "transparent",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          월별
        </button>
        <button
          onClick={() => setViewMode("weekly")}
          className={`view-mode-button ml-2 ${
            viewMode === "weekly" ? "active" : "bg-gray-200 text-gray-700"
          }`}
          style={{
            backgroundColor:
              viewMode === "weekly" ? "#005094ff" : "transparent",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          주차별
        </button>
        <button
          onClick={() => setViewMode("daily")}
          className={`view-mode-button ml-2 ${
            viewMode === "daily" ? "active" : "bg-gray-200 text-gray-700"
          }`}
          style={{
            backgroundColor: viewMode === "daily" ? "#005094ff" : "transparent",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          일별
        </button>
      </div>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: "0.375rem" }}>
        <style>
          {`
            .axis path,
            .axis line {
              fill: none;
              stroke: #666;
              shape-rendering: crispEdges;
            }
            .axis text {
              font-size: 12px;
            }
            .x-axis-top path,
            .x-axis-top line {
              stroke: none;
            }
            .timeline-rect {
              fill-opacity: 0.8;
              transition: fill-opacity 0.2s ease;
            }
            .timeline-rect:hover {
              fill-opacity: 1.0;
            }
            .tooltip {
              position: absolute;
              padding: 8px;
              background: rgba(0, 0, 0, 0.7);
              color: #fff;
              border-radius: 4px;
              pointer-events: none;
              opacity: 0;
              transition: opacity 0.2s ease;
              font-size: 12px;
              line-height: 1.4;
            }
            .flex-container {
              display: flex;
              border: 2px solid #e5e7eb;
              border-radius: 0.375rem;
              margin-top: 1.5rem;
            }
            .table-container {
              width: 500px;
              overflow-x: auto;
              position: relative;
            }
            .chart-container {
              overflow-x: auto;
              width: 100%;
              position: relative; 
            }
            .user-table {
              table-layout: fixed;
              border-collapse: collapse;
              width: auto;
              min-width: 100%;
            }
            .user-table th, .user-table td {
                text-align: center;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .resizer {
              position: absolute;
              right: -5px;
              top: 0;
              height: 100%;
              width: 10px;
              cursor: col-resize;
              z-index: 1;
              background-color: transparent;
            }
            .resizer:hover {
              background-color: #d1d5db;
            }
            .year-label {
              font-size: 14px;
              fill: #000;
              font-weight: bold;
            }
            .grid-line {
              stroke: #d1d5db;
              stroke-width: 1;
              shape-rendering: crispEdges;
            }
            .saturday-text {
              fill: #3b82f6;
            }
            .sunday-text {
              fill: #ef4444;
            }
            .year-boundary-line {
              stroke: #6b7280;
              stroke-width: 1.5;
              z-index: 1000;
            }
            .axis-separator-line {
              stroke: #e5e7eb;
              stroke-width: 2;
              shape-rendering: crispEdges;
            }
            .today-line {
              stroke: #ef4444;
              stroke-width: 2.5;
              stroke-dasharray: 4, 4;
            }
            .today-label {
              fill: #ef4444;
            }
            .top-axis-container {
              position: sticky; 
              top: 0; 
              z-index: 1; 
              background-color: #fff; 
            }
            .view-mode-button {
                padding: 0.5rem 1rem;
                border-radius: 9999px;
                font-weight: 600;
                transition: background-color 0.2s, color 0.2s;
            }
            .view-mode-button.active {
                background-color: #3b82f6;
                color: white;
            }
          `}
        </style>
        <div
          style={{
            position: "relative",
            width: "100%",
            boxShadow:
              "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
            borderRadius: "0.75rem",
            backgroundColor: "white",
          }}
        >
          {/* <Legend /> */}
          <div className="flex-container" style={{ margin: 0 }}>
            {/* User & Project table with resizable columns */}
            <div
              className="table-container"
              style={{
                width: `${columnWidths.reduce((a, b) => a + b, 0)}px`,
                overflowX: "auto",
                position: "relative",
              }}
            >
              <table
                ref={tableRef}
                className="user-table"
                style={{
                  tableLayout: "fixed",
                  borderCollapse: "collapse",
                  width: "auto",
                  minWidth: "100%",
                }}
              >
                <thead style={{ height: "40px" }}>
                  <tr style={{ borderBottom: "2px solid #d1d5db" }}>
                    {tableHeaders.map((header, index) => (
                      <th
                        key={header.id}
                        style={{
                          width: `${columnWidths[index]}px`,
                          padding: "8px",
                          fontSize: "14px",
                          textAlign: "center",
                          fontWeight: "bold",
                          backgroundColor: "#f3f4f6",
                          position: "relative",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {header.label}
                        <div
                          className="resizer"
                          style={{
                            position: "absolute",
                            right: "-5px",
                            top: 0,
                            height: "100%",
                            width: "10px",
                            cursor: "col-resize",
                            zIndex: 1,
                            backgroundColor: "transparent",
                          }}
                          onMouseDown={(e) => handleMouseDown(e, index)}
                        />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {schedulesData.map((d, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid #e5e7eb",
                        height: `${trHeight}px`,
                      }}
                    >
                      <td
                        style={{
                          padding: "8px",
                          fontSize: "13px",
                          borderRight: "1px solid #e5e7eb",
                          textAlign: "center",
                          verticalAlign: "middle",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {i + 1}
                      </td>
                      <td
                        style={{
                          padding: "8px",
                          fontSize: "13px",
                          borderRight: "1px solid #e5e7eb",
                          textAlign: "center",
                          verticalAlign: "middle",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {d.userName}
                      </td>
                      <td
                        style={{
                          padding: "8px",
                          fontSize: "13px",
                          textAlign: "center",
                          verticalAlign: "middle",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {d.projectName}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* D3 Chart Container */}
            <div ref={chartContainerRef} className="chart-container">
              <div
                id="d3Chart"
                className="flex-1"
                style={{ width: chartWidth }}
              >
                <svg ref={svgRef}></svg>
              </div>
            </div>
          </div>
        </div>
        <div ref={tooltipRef} className="tooltip"></div>
      </div>
    </>
  );
}

// 예시 데이터로 컴포넌트 렌더링
export default function App() {
  return (
    <>
      {schedulesData.map((dto, idx) => (
        <ReactStackedChart
          key={idx}
          userName={dto.userName}
          projectName={dto.projectName}
          schedules={dto.schedules}
        />
      ))}
    </>
  );
}
