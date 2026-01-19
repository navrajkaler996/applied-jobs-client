import { useState } from "react";
import { getMatchColor, getPriorityDot } from "../helpers/constants";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("applied");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("list");

  const [savedJobs] = useState([
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "Tech Corp",
      location: "New York, NY",
      jobType: "Remote",
      savedAt: "2024-01-10T10:30:00Z",
      url: "https://linkedin.com/jobs/view/123",
      status: "applied",
      salary: "$120K - $150K",
      postedDate: "2 days ago",
      match: 92,
      priority: "high",
    },
    {
      id: 2,
      title: "React Developer",
      company: "Startup Inc",
      location: "San Francisco, CA",
      jobType: "Hybrid",
      savedAt: "2024-01-12T14:20:00Z",
      url: "https://linkedin.com/jobs/view/124",
      status: "applied",
      salary: "$100K - $130K",
      postedDate: "1 week ago",
      match: 85,
      priority: "medium",
    },
    {
      id: 3,
      title: "Full Stack Engineer",
      company: "Big Company LLC",
      location: "Austin, TX",
      jobType: "On-site",
      savedAt: "2024-01-15T09:15:00Z",
      url: "https://linkedin.com/jobs/view/125",
      status: "interviewing",
      salary: "$110K - $140K",
      postedDate: "3 days ago",
      match: 78,
      priority: "high",
    },
    {
      id: 4,
      title: "UI/UX Developer",
      company: "Design Studios",
      location: "Remote",
      jobType: "Contract",
      savedAt: "2024-01-16T16:45:00Z",
      url: "https://linkedin.com/jobs/view/126",
      status: "applied",
      salary: "$90K - $120K",
      postedDate: "5 days ago",
      match: 88,
      priority: "low",
    },
    {
      id: 5,
      title: "Software Engineer",
      company: "Innovation Labs",
      location: "Seattle, WA",
      jobType: "Remote",
      savedAt: "2024-01-17T11:30:00Z",
      url: "https://linkedin.com/jobs/view/127",
      status: "offer",
      salary: "$130K - $160K",
      postedDate: "1 day ago",
      match: 95,
      priority: "high",
    },
    {
      id: 6,
      title: "Backend Developer",
      company: "Cloud Systems",
      location: "Boston, MA",
      jobType: "Full-time",
      savedAt: "2024-01-18T10:00:00Z",
      url: "https://linkedin.com/jobs/view/128",
      status: "applied",
      salary: "$115K - $145K",
      postedDate: "4 days ago",
      match: 91,
      priority: "high",
    },
  ]);

  const columns = {
    applied: {
      title: "Applied",
      color: "bg-blue-500",
      borderColor: "border-blue-400",
    },
    interviewing: {
      title: "Interviewing",
      color: "bg-purple-500 ",
      borderColor: "border-purple-400",
    },
    offer: {
      title: "Offer",
      color: "bg-orange-500",
      borderColor: "border-orange-400",
    },
  };

  const filteredJobs = savedJobs.filter(
    (job) =>
      job.status === activeTab &&
      (job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getJobsByStatus = (status) => {
    return savedJobs.filter((job) => job.status === status);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* sidebar */}
      <div className="fixed left-0 top-0 h-full w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-8">
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold">AJ</span>
        </div>

        <div className="flex-1 flex flex-col items-center space-y-6">
          <button className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors font-medium">
            A
          </button>
        </div>

        {/* <div className="w-10 h-10  bg-purple-400  rounded-full flex items-center justify-center text-white font-semibold text-sm">

        </div> */}
      </div>

      {/* dashboard */}
      <div className="ml-20 p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                AppliedJobs
              </h1>
              <p className="text-gray-500">
                Manage your opportunities like a pro
              </p>
            </div>
            <div className="flex items-center gap-4">
              {/* toggle button to switch between list and grid */}
              <div className="flex bg-gray-200 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                    viewMode === "list"
                      ? "bg-white shadow-sm text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}>
                  LIST
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                    viewMode === "grid"
                      ? "bg-white shadow-sm text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}>
                  GRID
                </button>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Quick search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-3 w-80 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {Object.entries(columns).map(([status, column]) => (
              <button
                key={status}
                onClick={() => setActiveTab(status)}
                className={`bg-white rounded-2xl p-6 border-2 transition-all text-left ${
                  activeTab === status
                    ? `${column.borderColor} shadow-lg`
                    : "border-gray-200 hover:border-gray-300"
                }`}>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`px-3 py-1 bg-gradient-to-br ${column.color} rounded-lg flex items-center justify-center text-white text-xs font-bold`}>
                    STATUS
                  </div>
                  <span className="text-3xl font-bold text-gray-900">
                    {getJobsByStatus(status).length}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {column.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {getJobsByStatus(status).length === 1 ? "job" : "jobs"} in
                  this category
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`px-4 py-2 bg-gradient-to-br ${columns[activeTab].color} rounded-lg flex items-center justify-center text-white font-bold`}>
                {columns[activeTab].title.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {columns[activeTab].title}
                </h2>
                <p className="text-sm text-gray-500">
                  {filteredJobs.length}{" "}
                  {filteredJobs.length === 1 ? "job" : "jobs"} found
                </p>
              </div>
            </div>
          </div>

          {/* list or grid container */}
          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border-2 border-dashed border-gray-200 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No jobs found
              </h3>
              <p className="text-gray-500">
                {searchQuery
                  ? "Try adjusting your search"
                  : `No jobs in ${columns[activeTab].title} yet`}
              </p>
            </div>
          ) : (
            <div
              className={`grid gap-4 ${
                viewMode === "grid"
                  ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
              }`}>
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className={`bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer group flex ${
                    viewMode === "grid"
                      ? "flex-col"
                      : "flex-col md:flex-row md:items-center justify-between gap-4"
                  }`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-2 h-2 rounded-full ${getPriorityDot(
                          job.priority
                        )}`}></div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-md ${getMatchColor(
                          job.match
                        )}`}>
                        {job.match}% Match
                      </span>
                    </div>

                    <h4 className="font-semibold text-gray-900 text-lg">
                      {job.title}
                    </h4>
                    <p className="text-sm text-emerald-600 font-medium">
                      {job.company}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-4 text-xs text-gray-500 ${
                      viewMode === "grid" ? "mt-4 mb-4" : ""
                    }`}>
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">
                        {job.location}
                      </span>
                      <span>Location</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-900 self-start">
                        {job.jobType}
                      </span>
                      <span>Type</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-900">{job.postedDate}</span>
                      <span>Posted</span>
                    </div>
                    {job.salary && (
                      <div
                        className={`flex flex-col border-gray-100 ${
                          viewMode === "grid"
                            ? "border-t pt-2 w-full"
                            : "border-l pl-4"
                        }`}>
                        <span className="text-base font-bold text-gray-900">
                          {job.salary}
                        </span>
                        <span>Salary Range</span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex items-center gap-3 ${
                      viewMode === "grid" ? "w-full" : ""
                    }`}>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-medium rounded-lg hover:shadow-md transition-all">
                      Open Job
                    </a>
                    <button className="p-2 hover:bg-gray-100 rounded-full">
                      <span className="text-gray-400 font-bold">...</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
