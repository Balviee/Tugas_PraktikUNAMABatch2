function MentorCard({ nama, bidang, deskripsi, style, className = "" }) {
  return (
    <article className={`mentor-card ${className}`} style={style}>
      <div className="mentor-avatar">{nama.charAt(0)}</div>

      <div>
        <h3>{nama}</h3>
        <span className="mentor-bidang">{bidang}</span>
        <p>{deskripsi}</p>
      </div>
    </article>
  );
}

export default MentorCard;
