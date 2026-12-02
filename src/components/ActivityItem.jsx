import { useState } from "react";
function ActivityItem({ item, ubahStatus, hapusAktivitas, ubahNamaAktivitas }) {
  const [sedangEdit, setSedangEdit] = useState(false);
  const [namaEdit, setNamaEdit] = useState(item.nama);
  function simpanEdit() {
    const namaBaru = namaEdit.trim();

    if (namaBaru === "") {
      return;
    }

    ubahNamaAktivitas(item.id, namaBaru);
    setSedangEdit(false);
  }

  function batalkanEdit() {
    setNamaEdit(item.nama);
    setSedangEdit(false);
  }

  return (
    <div className="activity-item">
      <label className="activity-checkbox">
        <input
          type="checkbox"
          checked={item.selesai}
          onChange={() => ubahStatus(item.id)}
        />
        {/* <span>{item.selesai ? "Sudah Selesai" : "Belum Selesai"}</span> */}
      </label>

      {sedangEdit ? (
        <input
          className="activity-edit-input"
          type="text"
          value={namaEdit}
          onChange={(event) => setNamaEdit(event.target.value)}
        />
      ) : (
        <p className={`activity-name ${item.selesai ? "completed" : ""}`}>
          {item.nama}
        </p>
      )}

      <div className="activity-actions">
        {sedangEdit ? (
          <>
            <button className="btn-save" onClick={simpanEdit}>
              Simpan
            </button>
            <button className="btn-cancel" onClick={batalkanEdit}>
              Batal
            </button>
          </>
        ) : (
          <button className="btn-edit" onClick={() => setSedangEdit(true)}>
            Edit
          </button>
        )}

        <button className="btn-delete" onClick={() => hapusAktivitas(item.id)}>
          Hapus
        </button>
      </div>
    </div>
  );
}

export default ActivityItem;
