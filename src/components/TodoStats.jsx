function TodoStats(props) {
  return (
    <>
      <p>Total Tugas: {props.total}</p>
      <p>Jumlah Selesai: {props.selesai}</p>
      <p>Jumlah Belum Selesai: {props.belum}</p>
    </>
  );
}

export default TodoStats;
