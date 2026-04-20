function ProjectCard({ title, desc, tech }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <p style={{ fontSize: "13px", color: "#94a3b8" }}>
        {tech}
      </p>
    </div>
  );
}

export default ProjectCard;