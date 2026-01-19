export const getMatchColor = (match) => {
  if (match >= 90) return "text-emerald-600 bg-emerald-50";
  if (match >= 80) return "text-blue-600 bg-blue-50";
  if (match >= 70) return "text-orange-600 bg-orange-50";
  return "text-gray-600 bg-gray-50";
};

export const getPriorityDot = (priority) => {
  const colors = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500",
  };
  return colors[priority];
};
