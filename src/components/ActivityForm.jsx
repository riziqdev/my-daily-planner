function ActivityForm({ input, setInput, tambahAktivitas, resetAktivitas }) {
  return (
    <div className="bungkus-form">
      <h3>Tambah Aktivitas</h3>
      <div>
        <input
          className="activity-input"
          type="text"
          value={input}
          placeholder="Tulis aktivitas baru..."
          onChange={(event) => setInput(event.target.value)}
        />
        <div className="bks-btn">
          <button onClick={tambahAktivitas} className="btn-tambah">
            Tambah Aktivitas
          </button>
          <button className="btn-reset" onClick={resetAktivitas}>
            Reset
          </button>
        </div>
        {/* <p>kamu mengetik: {input}</p> */}
      </div>
    </div>
  );
}
export default ActivityForm;
