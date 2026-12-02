import TodoItem from "./TodoItem";
function TodoList(props) {
  return (
    <>
      <button onClick={() => props.ubahFilter("semua")}>Semua</button>
      <button onClick={() => props.ubahFilter("belum")}>Belum</button>
      <button onClick={() => props.ubahFilter("selesai")}>Selesai</button>
      {props.daftarTugas.map((item) => {
        return (
          <div key={item.id}>
            <TodoItem todo={item} hapus={props.hapus} tandai={props.tandai} />
          </div>
        );
      })}
      <button onClick={props.hapusSemua}>Hapus Semua Selesai</button>
    </>
  );
}

export default TodoList;
