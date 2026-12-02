import ActivityItem from "./ActivityItem";
import EmptyState from "./EmptyState";
function ActivityList({
  kegiatan,
  ubahStatus,
  hapusAktivitas,
  ubahNamaAktivitas,
}) {
  return (
    <>
      <h3>Daftar Aktivitas</h3>
      {kegiatan.length === 0 ? (
        <EmptyState />
      ) : (
        kegiatan.map((item) => {
          return (
            <ActivityItem
              key={item.id}
              item={item}
              ubahStatus={ubahStatus}
              hapusAktivitas={hapusAktivitas}
              ubahNamaAktivitas={ubahNamaAktivitas}
            />
          );
        })
      )}
    </>
  );
}

export default ActivityList;
