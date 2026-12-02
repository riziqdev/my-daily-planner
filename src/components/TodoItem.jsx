function TodoItem(props) {
  return (
    <>
      <p
        style={{ textDecoration: props.todo.selesai ? "line-through" : "none" }}
      >
        {props.todo.teks}
      </p>
      <button onClick={() => props.hapus(props.todo.id)}>Hapus</button>
      <input
        type="checkbox"
        checked={props.todo.selesai}
        onChange={() => props.tandai(props.todo.id)}
      />
    </>
  );
}
export default TodoItem;
