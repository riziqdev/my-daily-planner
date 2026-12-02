function TodoForm(props) {
  return (
    <>
      <h2>Tambah Tugas Baru</h2>
      <input type="text" value={props.tugas} onChange={props.baca} />
      <button onClick={props.tambah}>Tambah Tugas</button>
    </>
  );
}

export default TodoForm;
