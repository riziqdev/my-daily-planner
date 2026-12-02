function ActivityStats({ total, selesai, belumSelesai }) {
  return (
    <>
      <div className="activity-stats">
        <h3 className="stats-title">Ringkasan Aktivitas</h3>

        <div className="stats-container">
          {/* Kartu Total */}
          <div className="stat-card total-card">
            <p className="stat-number">{total}</p>
            <p className="stat-label">Total Aktivitas</p>
          </div>

          {/* Kartu Selesai */}
          <div className="stat-card selesai-card">
            <p className="stat-number">{selesai}</p>
            <p className="stat-label">Selesai</p>
          </div>

          {/* Kartu belum selesai */}
          <div className="stat-card belum-card">
            <p className="stat-number">{belumSelesai}</p>
            <p className="stat-label">Belum Selesai</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ActivityStats;
