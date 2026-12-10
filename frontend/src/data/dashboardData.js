
const dashboardData = {
  user: {
    name: "Jasna",
    date: "Wed, Nov 25, 2026",
  },

  stats: [
    {
      icon: "▣",
      title: "Total Projects",
      value: "24",
      color: "purple",
    },
    {
      icon: "☷",
      title: "Total Tasks",
      value: "1,248",
      color: "blue",
    },
    {
      icon: "♡",
      title: "Active Members",
      value: "18",
      color: "green",
    },
    {
      icon: "◷",
      title: "Pending Tasks",
      value: "96",
      color: "orange",
    },
  ],

  tasks: [
    {
      name: "Review AI annotations",
      project: "Image Labeling",
      assignee: "RK",
      status: "Completed",
    },
    {
      name: "Validate dataset",
      project: "Speech to Text",
      assignee: "VK",
      status: "In Progress",
    },
    {
      name: "Update evaluation script",
      project: "Model QA",
      assignee: "AK",
      status: "Pending",
    },
    {
      name: "Prepare QBR report",
      project: "DC Reporting",
      assignee: "MK",
      status: "In Progress",
    },
    {
      name: "Sync log DB to datalake",
      project: "Data Pipeline",
      assignee: "NK",
      status: "Pending",
    },
  ],

  projects: [
    {
      name: "Image Labeling",
      members: 6,
      icon: "▦",
      color: "purple",
      status: "Active",
    },
    {
      name: "Speech to Text",
      members: 4,
      icon: "♩",
      color: "blue",
      status: "Active",
    },
    {
      name: "Model QA",
      members: 5,
      icon: "▣",
      color: "pink",
      status: "On Hold",
    },
    {
      name: "DC Reporting",
      members: 3,
      icon: "▤",
      color: "green",
      status: "Active",
    },
    {
      name: "Data Pipeline",
      members: 4,
      icon: "♡",
      color: "cyan",
      status: "Active",
    },
  ],

  menu: [
    { icon: "⌂", name: "Dashboard" },
    { icon: "▦", name: "Projects" },
    { icon: "☑", name: "Tasks" },
    { icon: "♡", name: "Team" },
    { icon: "▤", name: "Reports" },
    { icon: "⚙", name: "Settings" },
  ],
};

export default dashboardData;

