import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section>
      <h2>Projects</h2>

      <ProjectCard
        title="Customer Churn Prediction System"
        desc="Machine learning system to identify at-risk customers and improve retention strategy."
        tech="Python · Scikit-learn · XGBoost · Streamlit"
      />

      <ProjectCard
        title="DNA Music – Real-time Collaboration Platform"
        desc="Web application for synchronized music streaming using WebSockets."
        tech="React · Node.js · MongoDB · Socket.IO"
      />

      <ProjectCard
        title="RawIT – Analytics & Sales Forecasting Platform"
        desc="E-commerce analytics system with predictive sales forecasting."
        tech="Python · Flask · Power BI · MySQL"
      />

      <ProjectCard
        title="Banking Management System"
        desc="Database-driven banking system for managing accounts, transactions, and balance operations with secure SQL queries."
        tech="Java · MySQL · HTML · CSS"
      />
    </section>
  );
}

export default Projects;