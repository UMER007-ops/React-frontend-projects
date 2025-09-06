import React from "react";

const Calendar = () => {
  const today = new Date();
  const currentMonth = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();

  const firstDayOfMonth = new Date(currentYear, today.getMonth(), 1);
  const lastDayOfMonth = new Date(currentYear, today.getMonth() + 1, 0);

  const startDay = (firstDayOfMonth.getDay() + 6) % 7; // Adjusting so Monday = 0
  const daysInMonth = lastDayOfMonth.getDate();

  const calendarDays = [];

  // Fill empty slots before the first day
  for (let i = 0; i < startDay; i++) {
    calendarDays.push(null);
  }

  // Fill actual days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-lg">{currentMonth}</h4>
        <button className="flex items-center text-blue-500 text-sm font-bold">
          <img
            src="/src/images/reminder plus icon.png"
            alt="Add Reminder"
            className="w-4 h-4 mr-2"
          />
          Add Reminder
        </button>
      </div>

      <div className="grid grid-cols-7 text-center gap-2 text-gray-600">
        <span>Mon</span>
        <span>Tues</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>

        {calendarDays.map((day, index) => (
          <span
            key={index}
            className={`${
              day === today.getDate() ? "text-blue-500 font-bold" : ""
            }`}
          >
            {day || ""}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
