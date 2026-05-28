import { useEffect, useState } from "react";

import MainLayout from "../components/MainLayout";

import { getTasks } from "../services/taskService";

import ProgressBar from "../components/ProgressBar";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {

    try {

      const data = await getTasks();

      setTasks(data);

    } catch(error){

      console.log(error);

    }

  };

  // COUNTS

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task)=>task.status==="PENDING"
  ).length;

  const progressTasks = tasks.filter(
    (task)=>task.status==="IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    (task)=>task.status==="COMPLETED"
  ).length;

  // COMPLETION %

  const completionPercentage =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  // RECENT TASKS

  const recentTasks = tasks.slice(0,5);

  const today = new Date().toLocaleDateString();

  return (

    <MainLayout>

      <div style={styles.container}>

        {/* HERO */}

        <div style={styles.hero}>

          <div>

            <p style={styles.tag}>
              Smart Workflow Dashboard
            </p>

            <h1 style={styles.heading}>
              Manage Your Workflow
              <br />
              Efficiently 🚀
            </h1>

            <p style={styles.subtitle}>
              Monitor tasks, track progress,
              and manage your organization
              seamlessly.
            </p>

          </div>

          <div style={styles.dateBox}>
            {today}
          </div>

        </div>

        {/* STATS */}

        <div style={styles.cards}>

          <div style={styles.card}>
            <h1 style={styles.number}>
              {totalTasks}
            </h1>

            <p style={styles.cardText}>
              Total Tasks
            </p>
          </div>

          <div style={styles.card}>
            <h1 style={styles.number}>
              {pendingTasks}
            </h1>

            <p style={styles.cardText}>
              Pending
            </p>
          </div>

          <div style={styles.card}>
            <h1 style={styles.number}>
              {progressTasks}
            </h1>

            <p style={styles.cardText}>
              In Progress
            </p>
          </div>

          <div style={styles.card}>
            <h1 style={styles.number}>
              {completedTasks}
            </h1>

            <p style={styles.cardText}>
              Completed
            </p>
          </div>

        </div>

        {/* PROGRESS */}

        <div style={styles.glassCard}>

          <h2 style={styles.sectionTitle}>
            Workflow Completion
          </h2>

          <ProgressBar percentage={completionPercentage} />

          <p style={styles.progressText}>
            {completionPercentage}% Completed
          </p>

        </div>

        {/* RECENT TASKS */}

        <div style={styles.glassCard}>

          <h2 style={styles.sectionTitle}>
            Recent Tasks
          </h2>

          <table style={styles.table}>

            <thead>

              <tr>

                <th style={tableHead}>
                  Task
                </th>

                <th style={tableHead}>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {

                recentTasks.map((task,index)=>(

                  <tr key={index}>

                    <td style={tableData}>
                      {task.title}
                    </td>

                    <td style={tableData}>

                      <span
                        style={{
                          color:
                            task.status === "COMPLETED"
                            ? "#22c55e"
                            : task.status === "IN_PROGRESS"
                            ? "#06b6d4"
                            : "#facc15"
                        }}
                      >

                        {task.status}

                      </span>

                    </td>

                  </tr>

                ))

              }

            </tbody>

          </table>

        </div>

        {/* ACTIVITY */}

        <div style={styles.glassCard}>

          <h2 style={styles.sectionTitle}>
            Recent Activity
          </h2>

          <ul style={styles.activity}>

            <li>✅ New task added</li>

            <li>🚀 Task moved to progress</li>

            <li>🎯 Task completed</li>

            <li>📊 Analytics updated</li>

          </ul>

        </div>

      </div>

    </MainLayout>

  );

}

// STYLES

const styles = {

  container:{
    minHeight:"100vh",
    background:
      "linear-gradient(to bottom right,#020617,#0f172a,#111827)",
    padding:"30px",
    color:"#fff"
  },

  hero:{
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:"40px"
  },

  tag:{
    color:"#22d3ee",
    marginBottom:"15px",
    fontWeight:"600"
  },

  heading:{
    fontSize:"56px",
    fontWeight:"800",
    lineHeight:"1.1",
    marginBottom:"20px"
  },

  subtitle:{
    color:"#9ca3af",
    fontSize:"18px",
    maxWidth:"600px"
  },

  dateBox:{
    background:"rgba(255,255,255,0.08)",
    padding:"15px 25px",
    borderRadius:"20px",
    backdropFilter:"blur(10px)",
    border:"1px solid rgba(255,255,255,0.1)"
  },

  cards:{
    display:"grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap:"25px",
    marginBottom:"35px"
  },

  card:{
    background:
      "rgba(255,255,255,0.05)",
    borderRadius:"25px",
    padding:"35px",
    backdropFilter:"blur(12px)",
    border:"1px solid rgba(255,255,255,0.08)",
    boxShadow:"0 0 25px rgba(0,255,255,0.08)"
  },

  number:{
    fontSize:"50px",
    color:"#22d3ee",
    marginBottom:"10px"
  },

  cardText:{
    color:"#d1d5db"
  },

  glassCard:{
    background:
      "rgba(255,255,255,0.05)",
    borderRadius:"25px",
    padding:"30px",
    marginBottom:"30px",
    backdropFilter:"blur(12px)",
    border:"1px solid rgba(255,255,255,0.08)"
  },

  sectionTitle:{
    marginBottom:"20px",
    fontSize:"24px"
  },

  progressText:{
    marginTop:"15px",
    color:"#9ca3af"
  },

  table:{
    width:"100%",
    borderCollapse:"collapse"
  },

  activity:{
    color:"#d1d5db",
    lineHeight:"2.2",
    fontSize:"16px"
  }

};

const tableHead = {
  textAlign:"left",
  padding:"15px",
  borderBottom:"1px solid #374151",
  color:"#22d3ee"
};

const tableData = {
  padding:"15px",
  borderBottom:"1px solid #1f2937",
  color:"#d1d5db"
};

export default Dashboard;