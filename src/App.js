import React, { useState } from "react";
import "./App.css";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const monthsOfYear = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function App() {
  // Daily
  const [dailyTasks, setDailyTasks] = useState([]);
  const [dailyInput, setDailyInput] = useState("");

  // Weekly
  const [weeklyTasks, setWeeklyTasks] = useState(
    daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {})
  );
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [weeklyInput, setWeeklyInput] = useState("");

  // Monthly
  const [monthlyTasks, setMonthlyTasks] = useState(
    monthsOfYear.reduce((acc, month) => ({ ...acc, [month]: [] }), {})
  );
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [monthlyInput, setMonthlyInput] = useState("");

  // Handlers
  const addDailyTask = () => {
    if (dailyInput.trim() === "") return;
    setDailyTasks([...dailyTasks, { text: dailyInput, completed: false }]);
    setDailyInput("");
  };

  const addWeeklyTask = () => {
    if (weeklyInput.trim() === "") return;
    setWeeklyTasks({
      ...weeklyTasks,
      [selectedDay]: [...weeklyTasks[selectedDay], { text: weeklyInput, completed: false }],
    });
    setWeeklyInput("");
  };

  const addMonthlyTask = () => {
    if (monthlyInput.trim() === "") return;
    setMonthlyTasks({
      ...monthlyTasks,
      [selectedMonth]: [...monthlyTasks[selectedMonth], { text: monthlyInput, completed: false }],
    });
    setMonthlyInput("");
  };

  return (
    <div className="app-multi">
      {/* Daily Planner */}
      <div className="todo-box">
        <h2>🗓 Daily Planner</h2>
        <ul>
          {dailyTasks.map((task, i) => (
            <li key={i}>{task.text}</li>
          ))}
        </ul>
        <input
          type="text"
          placeholder="Add daily task"
          value={dailyInput}
          onChange={(e) => setDailyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addDailyTask()}
        />
        <button onClick={addDailyTask}>+</button>
      </div>

      {/* Weekly Planner */}
      <div className="todo-box">
        <h2>📆 Weekly Planner</h2>
        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
        >
          {daysOfWeek.map((day) => (
            <option key={day}>{day}</option>
          ))}
        </select>
        <ul>
          {weeklyTasks[selectedDay].map((task, i) => (
            <li key={i}>{task.text}</li>
          ))}
        </ul>
        <input
          type="text"
          placeholder={`Add task for ${selectedDay}`}
          value={weeklyInput}
          onChange={(e) => setWeeklyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addWeeklyTask()}
        />
        <button onClick={addWeeklyTask}>+</button>
      </div>

      {/* Monthly Planner */}
      <div className="todo-box">
        <h2>📅 Monthly Planner</h2>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {monthsOfYear.map((month) => (
            <option key={month}>{month}</option>
          ))}
        </select>
        <ul>
          {monthlyTasks[selectedMonth].map((task, i) => (
            <li key={i}>{task.text}</li>
          ))}
        </ul>
        <input
          type="text"
          placeholder={`Add task for ${selectedMonth}`}
          value={monthlyInput}
          onChange={(e) => setMonthlyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addMonthlyTask()}
        />
        <button onClick={addMonthlyTask}>+</button>
      </div>
    </div>
  );
}

export default App;

