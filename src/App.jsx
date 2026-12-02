// Prop Objec
// import Biodata from "./components/Biodataa";
// function App() {
//   const Person1 = {
//     Nama: "Putri",
//     Umur: 23,
//     hobi: "Mengedit",
//     Cita_Cita: "Umrah",
//     Graduated: false,
//   };
//   const Person2 = {
//     Nama: "yuli",
//     Umur: 22,
//     hobi: "Memasak",
//     Cita_Cita: "Membahagiakan Keluarga",
//     Graduated: true,
//   };
//   return (
//     <>
//       <h1>Data Para Siswa SD Sapen:</h1>
//       <Biodata Person={Person1} />
//       <Biodata Person={Person2} />
//     </>
//   );
// }
// export default App;

// Conditional Rendering ternary
// import StatusProduk from "./components/Biodataa";

// function App() {
//   return (
//     <>
//       <StatusProduk produk={10} />
//       <StatusProduk produk={0} />
//     </>
//   );
// }
// export default App;

// Conditional Rendering &&
// import Dashboard from "./components/Biodataa";
// function App() {
//   return (
//     <>
//       <Dashboard isLogin={true} isAdmin={true} />
//       <Dashboard isLogin={true} isAdmin={false} />
//       <Dashboard isLogin={false} isAdmin={true} />
//     </>
//   );
// }
// export default App;

// List Rendering LV1
// function App() {
//   const DaftarKota = [
//     "Bandung",
//     "Jakarta",
//     "Surabaya",
//     "Yogyakarta",
//     "Semarang",
//   ];
//   return (
//     <>
//       <h1>Daftar Kota di Indonesia</h1>
//       <ul>
//         {DaftarKota.map((namaKota) => (
//           <li key={namaKota}>{namaKota}</li>
//         ))}
//       </ul>
//     </>
//   );
// }
// export default App;

// List Rendering Lv
// function App() {
//   const products = [
//     { id: 1, nama: "Laptop", kategori: "Elektronik", harga: 7500000 },
//     { id: 2, nama: "Mouse", kategori: "Aksesoris", harga: 150000 },
//     { id: 3, nama: "Keyboard", kategori: "Aksesoris", harga: 350000 },
//     { id: 4, nama: "Monitor", kategori: "Elektronik", harga: 2000000 },
//     { id: 5, nama: "Headset", kategori: "Aksesoris", harga: 500000 },
//   ];

//   return (
//     <div>
//       <h1>Daftar Aksesoris Murah</h1>
//       <ol>
//         {products
//           .filter(
//             (namaProduk) =>
//               namaProduk.kategori === "Aksesoris" && namaProduk.harga < 400000,
//           )
//           .map((item) => (
//             <li key={item.id}>
//               {item.nama} Kategori:{item.kategori} Rp {item.harga}
//             </li>
//           ))}
//       </ol>
//     </div>
//   );
// }

// export default App;

// function App() {
//   const produk = [
//     { id: 1, nama: "Laptop", harga: 7500000, stok: 5 },
//     { id: 2, nama: "Mouse", harga: 150000, stok: 12 },
//     { id: 3, nama: "Keyboard", harga: 350000, stok: 0 },
//     { id: 4, nama: "Monitor", harga: 1800000, stok: 3 },
//   ];

//   return (
//     <>
//       {produk.map((nilaiProduk) => (
//         <li>{nilaiProduk.nama}</li>
//       ))}
//     </>
//   );
// }
// export default App;

// function App() {
//   const siswa = [
//     { id: 1, nama: "Kamal", umur: 25 },
//     { id: 2, nama: "Putri", umur: 23 },
//     { id: 3, nama: "Yuli", umur: 22 },
//   ];
//   return (
//     <>
//       {siswa.map((nilai) => (
//         <li key={nilai.id}>
//           {nilai.nama} - {nilai.umur} Tahun
//         </li>
//       ))}
//     </>
//   );
// }
// export default App;

// Props
{
  /* function Hobi(props) {
  return (
    <>
      <p>Nama: {props.Nama}</p>
      <p>Hobi: {props.hobi}</p>
    </>
  );
}

function App() {
  return (
    <>
      <Hobi Nama="Kamal" hobi="Belajar Coding" />
    </>
  );
}

export default App; */
}

// UseState
// import { useState } from "react";

// function App() {
//   const Books = [
//     { id: 1, judul: "Laskar Pelangi", genre: "Novel" },
//     { id: 2, judul: "Atomic Habits", genre: "Motivasi" },
//     { id: 3, judul: "Bumi", genre: "Novel" },
//     { id: 4, judul: "Filosofi Teras", genre: "Motivasi" },
//     { id: 5, judul: "Pulang", genre: "Novel" },
//   ];

//   const [genre, setGenre] = useState("Semua");

//   function pilihSemua() {
//     setGenre("Semua");
//   }
//   function pilihNovel() {
//     setGenre("Novel");
//   }
//   function pilihMotivasi() {
//     setGenre("Motivasi");
//   }
//   function pilihKomik() {
//     setGenre("Komik");
//   }

//   const filteredBooks = Books.filter(
//     (item) => genre === "Semua" || item.genre === genre,
//   );

//   return (
//     <div>
//       <h1>Daftar Buku</h1>
//       <p>Genre yang dipilih: {genre}</p>
//       <button onClick={pilihSemua}>Semua</button>
//       <button onClick={pilihNovel}>Novel</button>
//       <button onClick={pilihMotivasi}>Motivasi</button>
//       <button onClick={pilihKomik}>Komik</button>

//       <h2>Koleksi Buku</h2>

//       <p>Menampilkan: {filteredBooks.length}</p>
//       {filteredBooks.length === 0 ? (
//         "Buku tidak di temukan"
//       ) : (
//         <ul>
//           {filteredBooks.map((item) => (
//             <li key={item.id}>
//               {item.judul}: {item.genre}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
// export default App;

// Event Handler di Child Component
// import KontrolAkun from "./components/New";
// function App() {
//   function HandleLogin() {
//     alert("Login Berhasil");
//   }
//   function HandleLogout() {
//     alert("Logout Berhasil");
//   }

//   return (
//     <div>
//       <h1>Kontrol Akun</h1>
//       <KontrolAkun onMasuk={HandleLogin} onKeluar={HandleLogout} />
//       {/* <KontrolAkun onKeluar={HandleLogout} /> */}
//     </div>
//   );
// }

// export default App;

// onChange
// function App() {
//   function bacaEmail(event) {
//     console.log(event.target.value);
//   }

//   return (
//     <div>
//       <h1>Input Email</h1>
//       <input type="email" placeholder="Masukan Email" onChange={bacaEmail} />
//     </div>
//   );
// }

// export default App;
// import { useState } from "react";
// function App() {
//   const [email, setEmail] = useState("");
//   const [nama, setNama] = useState("");
//   const [error, setError] = useState("");
//   const [hasil, setHasil] = useState(null);

//   function bacaEmail(event) {
//     setEmail(event.target.value);
//   }

//   function bacaNama(event) {
//     setNama(event.target.value);
//   }

//   function resetEmail() {
//     setEmail("");
//     setHasil((sebelumnya) => {
//       return sebelumnya ? { ...sebelumnya, email: "" } : null;
//     });
//   }
//   function resetNama() {
//     setNama("");
//     setHasil((sebelumnya) => {
//       return sebelumnya ? { ...sebelumnya, nama: "" } : null;
//     });
//   }
//   function resetSemua() {
//     setEmail("");
//     setNama("");
//     setError("");
//     setHasil(null);
//   }
//   function kirimForm(event) {
//     event.preventDefault();

//     if (nama.trim().length < 3) {
//       setError("Nama yang kamu tulis kurang");
//       return;
//     }

//     if (!email.trim().includes("@")) {
//       setError("Email harus mengandung @");
//       return;
//     }
//     setError("");
//     setHasil({ email, nama });
//   }

//   return (
//     <div>
//       <h1>Latihan onChange</h1>

//       <p>Email kamu: {email}</p>
//       <p>Nama kamu: {nama}</p>
//       <button onClick={resetEmail}>Reset Email</button>
//       <button onClick={resetNama}>Reset Nama</button>
//       <button onClick={resetSemua}>Reset Semua</button>

//       <form onSubmit={kirimForm}>
//         <input
//           type="email"
//           placeholder="Masukkan Email"
//           value={email}
//           onChange={bacaEmail}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Masukkan Nama"
//           value={nama}
//           onChange={bacaNama}
//           required
//         />
//         {/* <input type="text" /> */}
//         <button type="submit">Kirim</button>
//       </form>
//       {error && <p>{error}</p>}
//       {hasil && <p>{hasil.email}</p>}
//       {hasil && <p>{hasil.nama}</p>}
//     </div>
//   );
// }

// export default App;

// Proyek Kecil

// import { useState } from "react";
// function App() {
//   const [nama, setNama] = useState("");
//   const [kursus, setKursus] = useState("");
//   const [eror, setEror] = useState([]);
//   const [hasil, setHasil] = useState(null);

//   function bacaNama(event) {
//     setNama(event.target.value);
//   }

//   function bacaKursus(event) {
//     setKursus(event.target.value);
//   }

//   function resetNama() {
//     setNama("");
//     setHasil((sebelumnya) => {
//       return sebelumnya ? { ...sebelumnya, nama: "" } : null;
//     });
//   }

//   function resetKurusu() {
//     setKursus("");
//     setHasil((sebelumnya) => {
//       return sebelumnya ? { ...sebelumnya, kursus: "" } : null;
//     });
//   }
//   function resetSemua() {
//     setNama("");
//     setKursus("");
//     setEror("");
//     setHasil(null);
//   }

//   function kirimForm(event) {
//     event.preventDefault();

//     const daftarEror = [];
//     if (nama.trim().length < 3) {
//       daftarEror.push("Nama minimal 3 Karakter");
//     }

//     if (kursus.trim().length < 4) {
//       daftarEror.push("Nama Kursus minimal 4 karakter");
//     }

//     if (daftarEror.length > 0) {
//       setEror(daftarEror);
//       return;
//     }
//     setEror([]);
//     setHasil({ nama, kursus });
//   }

//   return (
//     <div>
//       <h1>Pendafatran Khusus</h1>
//       <p>Nama: {nama}</p>
//       <p>kurusu Pilihan: {kursus}</p>

//       <button onClick={resetNama}>Reset Nama</button>
//       <button onClick={resetKurusu}>Reset Kurusus</button>
//       <button onClick={resetSemua}>Reset Semua</button>

//       <form onSubmit={kirimForm}>
//         <input
//           type="text"
//           onChange={bacaNama}
//           value={nama}
//           placeholder="Masukan Nama"
//           required
//         />
//         <input
//           type="text"
//           onChange={bacaKursus}
//           value={kursus}
//           placeholder="Masukan Nama Kursus"
//           required
//         />

//         <button type="submit">Daftar Kursus</button>
//       </form>
//       {eror.map((pesan, index) => (
//         <p key={index}>{pesan}</p>
//       ))}
//       {hasil && <h2>Pendaftaran Berhasil</h2>}
//       {hasil && <p>{hasil.nama}</p>}
//       {hasil && <p>{hasil.kursus}</p>}
//     </div>
//   );
// }
// export default App;

// todo List Proyek bareng latihan chatGBT
// import { useState } from "react";

// function App() {
//   const [todos, setTodos] = useState([
//     { id: 1, teks: "Belajar JSX", selesai: false },
//     { id: 2, teks: "Belajar useState", selesai: false },
//     { id: 3, teks: "Membuat Todo List", selesai: false },
//   ]);
//   const [tugas, setTugas] = useState("");
//   const [filter, setFilter] = useState("semua");

//   function bacaTugas(event) {
//     setTugas(event.target.value);
//   }

//   function tambahTugas() {
//     if (tugas.trim().length === 0) {
//       return;
//     }
//     setTodos((sebelumnya) => {
//       const daftarId = sebelumnya.map((item) => {
//         return item.id;
//       });
//       const idTerbesar = Math.max(...daftarId);
//       const idBaru = sebelumnya.length === 0 ? 0 : idTerbesar + 1;
//       return [
//         ...sebelumnya,
//         {
//           id: idBaru,
//           teks: tugas,
//           selesai: false,
//         },
//       ];
//     });
//     setTugas("");
//   }

//   function hapusTugas(id) {
//     setTodos((sebelumnya) => {
//       return sebelumnya.filter((item) => {
//         return item.id !== id;
//       });
//     });
//   }

//   function tandaiSelesai(id) {
//     setTodos((sebelumnya) => {
//       return sebelumnya.map((item) => {
//         if (item.id === id) {
//           return {
//             ...item,
//             selesai: !item.selesai,
//           };
//         }
//         return item;
//       });
//     });
//   }

//   const tugasTampil = todos.filter((item) => {
//     if (filter === "semua") {
//       return true;
//     }
//     if (filter === "belum") {
//       return !item.selesai;
//     }
//     if (filter === "selesai") {
//       return item.selesai;
//     }
//   });

//   const totalTugas = todos.length;
//   const jumlahSelesai = todos.filter((item) => {
//     return item.selesai;
//   }).length;
//   const belumSelesai = todos.filter((item) => {
//     return !item.selesai;
//   }).length;

//   function hapusSemuaSelesai() {
//     setTodos((sebelumnya) => {
//       return sebelumnya.filter((item) => {
//         return !item.selesai;
//       });
//     });
//   }

//   return (
//     <div>
//       <h1>My Todo List</h1>
//       <p>Total Tugas: {totalTugas}</p>
//       <p>Jumlah Belum Selesai: {belumSelesai}</p>
//       <p>Jumlah Selesai: {jumlahSelesai}</p>

//       <button onClick={() => setFilter("semua")}>Semua</button>
//       <button onClick={() => setFilter("belum")}>Belum</button>
//       <button onClick={() => setFilter("selesai")}>Selesai</button>
//       <button onClick={hapusSemuaSelesai}>Hapus Semua Tugas Selesai</button>
//       {tugasTampil.map((todo) => (
//         <div key={todo.id}>
//           <p
//             style={{
//               textDecoration: todo.selesai ? "line-through" : "none",
//             }}
//           >
//             {todo.teks}
//           </p>

//           <button onClick={() => hapusTugas(todo.id)}>Hapus</button>
//           <input
//             type="checkbox"
//             checked={todo.selesai}
//             onChange={() => tandaiSelesai(todo.id)}
//           />
//         </div>
//       ))}
//       <h2>Tambahkan Tugas Baru</h2>
//       <input
//         type="text"
//         value={tugas}
//         onChange={bacaTugas}
//         placeholder="Masukan Tugas Baru"
//       />
//       <button onClick={tambahTugas}>Tambah Tugas</button>

//       <p>Tugas yang di Ketik: {tugas}</p>
//     </div>
//   );
// }
// export default App;

// Import, Export, local storage, dan useEfect
// import { useState, useEffect } from "react";
// import TodoList from "./components/TodoList";
// import TodoForm from "./components/TodoForm";
// import TodoStats from "./components/TodoStats";
// function App() {
//   const [todos, setTodos] = useState(() => {
//     const dataTersimpan = localStorage.getItem("todos");
//     if (dataTersimpan !== null) {
//       return JSON.parse(dataTersimpan);
//     }
//     return [
//       { id: 1, teks: "Belajar JSX", selesai: false },
//       { id: 2, teks: "Belajar useState", selesai: false },
//       { id: 3, teks: "Membuat Todo List", selesai: false },
//     ];
//   });

//   const [tugas, setTugas] = useState("");
//   const [filter, setFilter] = useState("semua");

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   function hapusTugas(id) {
//     setTodos((sebelumnya) => {
//       return sebelumnya.filter((item) => {
//         return item.id !== id;
//       });
//     });
//   }

//   function bacaTugas(event) {
//     setTugas(event.target.value);
//   }

//   function tambahTugas() {
//     if (tugas.trim().length === 0) {
//       return;
//     }
//     setTodos((sebelumnya) => {
//       const daftarId = sebelumnya.map((item) => {
//         return item.id;
//       });
//       const idTerbesar = Math.max(...daftarId);
//       const idBaru = sebelumnya.length === 0 ? 0 : idTerbesar + 1;
//       return [
//         ...sebelumnya,
//         {
//           id: idBaru,
//           teks: tugas,
//           selesai: false,
//         },
//       ];
//     });
//     setTugas("");
//   }

//   function tandaiSelesai(id) {
//     setTodos((sebelumnya) => {
//       return sebelumnya.map((item) => {
//         if (item.id === id) {
//           return {
//             ...item,
//             selesai: !item.selesai,
//           };
//         }
//         return item;
//       });
//     });
//   }

//   const tugasTampil = todos.filter((item) => {
//     if (filter === "semua") {
//       return true;
//     }
//     if (filter === "belum") {
//       return !item.selesai;
//     }
//     if (filter === "selesai") {
//       return item.selesai;
//     }
//   });

//   const totalTugas = todos.length;
//   const jumlahSelesai = todos.filter((item) => {
//     return item.selesai;
//   }).length;
//   const jumlahBelumSelesai = todos.filter((item) => {
//     return !item.selesai;
//   }).length;

//   function hapusSemuaSelesai() {
//     setTodos((sebelumnya) => {
//       return sebelumnya.filter((item) => {
//         return !item.selesai;
//       });
//     });
//   }

//   return (
//     <>
//       <TodoList
//         daftarTugas={tugasTampil}
//         hapus={hapusTugas}
//         tandai={tandaiSelesai}
//         hapusSemua={hapusSemuaSelesai}
//         ubahFilter={setFilter}
//       />
//       <TodoForm tugas={tugas} baca={bacaTugas} tambah={tambahTugas} />

//       <TodoStats
//         total={totalTugas}
//         belum={jumlahBelumSelesai}
//         selesai={jumlahSelesai}
//       />
//     </>
//   );
// }
// export default App;

// Latihan Local Storage, dan useEfect
// import { useState, useEffect } from "react";
// function App() {
//   const [todos, setTodos] = useState(() => {
//     const dataTersimpan = localStorage.getItem("todos-latihan");
//     if (dataTersimpan !== null) {
//       return JSON.parse(dataTersimpan);
//     }
//     return [
//       { id: 1, teks: "Belajar React", selesai: false },
//       { id: 2, teks: "Belajar useEffect", selesai: false },
//       { id: 3, teks: "Belajar Local Storage", selesai: false },
//     ];
//   });

//   const [tugasBaru, setTugasBaru] = useState("");

//   useEffect(() => {
//     localStorage.setItem("todos-latihan", JSON.stringify(todos));
//   }, [todos]);

//   function bacaTugasBaru(event) {
//     setTugasBaru(event.target.value);
//   }

//   function tambahTugas() {
//     if (tugasBaru.trim().length === 0) {
//       return;
//     }

//     setTodos((sebelumnya) => {
//       const daftarId = sebelumnya.map((item) => {
//         return item.id;
//       });
//       const idBesar = Math.max(...daftarId);

//       const idBaru = sebelumnya.length === 0 ? 0 : idBesar + 1;
//       return [...sebelumnya, { id: idBaru, teks: tugasBaru, selesai: false }];
//     });
//     setTugasBaru("");
//   }

//   function hapusTugas(){

//   }

//   return (
//     <>
//       <h1>My Todo List</h1>
//       <input type="text" value={tugasBaru} onChange={bacaTugasBaru} />
//       <p>Kamu Mengetik: {tugasBaru}</p>
//       {todos.map((item) => (
//         <p key={item.id}>{item.teks}</p>
//       ))}
//       <button onClick={tambahTugas}>Tambah Tugas</button>
//     </>
//   );
// }

// export default App;

// import { useState } from "react";
// function App() {
//   const [deskripsi, setDeskripsi] = useState("");
//   const [setuju, setSetuju] = useState(false);
//   const [gender, setGender] = useState("");
//   const [nama, setNama] = useState("");
//   const [email, setEmail] = useState("");
//   function bacaNama(event) {
//     setNama(event.target.value);
//   }
//   function bacaEmail(event) {
//     setEmail(event.target.value);
//   }

//   function kirimData(event) {
//     event.preventDefault();
//     if (nama.trim() === "") {
//       return;
//     }
//     console.log("Nama:", nama);
//     console.log("Email:", email);
//   }

//   function hapusSemua() {
//     setNama("");
//     setEmail("");
//     setDeskripsi("");
//     setSetuju(false);
//     setGender("");
//   }

//   function bacaDeskripsi(event) {
//     setDeskripsi(event.target.value);
//   }
//   function bacaCheckbox(event) {
//     setSetuju(event.target.checked);
//   }

//   function pilihGender(event) {
//     setGender(event.target.value);
//   }
//   return (
//     <>
//       <form onSubmit={kirimData}>
//         <input type="text" value={nama} onChange={bacaNama} required />
//         <input type="email" value={email} onChange={bacaEmail} required />

//         <textarea value={deskripsi} onChange={bacaDeskripsi}></textarea>

//         <button type="submit">kirim</button>
//       </form>

//       <label>
//         <input type="checkbox" checked={setuju} onChange={bacaCheckbox} />
//         Saya Menyetujui Syarat dan Ketentuan
//       </label>
//       <p>{setuju ? "Kamu Sudah Menyetujui" : "Kamu Belum Menyetujui"}</p>

//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Laki-Laki"
//           onChange={pilihGender}
//           checked={gender === "Laki-Laki"}
//         />
//         Laki-Laki
//       </label>
//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Perempuan"
//           onChange={pilihGender}
//           checked={gender === "Perempuan"}
//         />
//         Perempuan
//       </label>

//       <p>Pilihan Kamu: {gender}</p>

//       <button onClick={hapusSemua}>Hapus Semua</button>
//       <p>Nama: {nama}</p>
//       <p>Email: {email}</p>
//     </>
//   );
// }

// export default App;

// Radio Button
// import { useState } from "react";
// function App() {
//   const [gender, setGender] = useState("");
//   const [status, setStatus] = useState("");

//   function hapusSemua() {
//     setGender("");
//     setStatus("");
//   }

//   return (
//     <>
//       <h2>1. Jenis Kelamin</h2>
//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Laki-Laki"
//           checked={gender === "Laki-Laki"}
//           onChange={(event) => setGender(event.target.value)}
//         />
//         Laki-Laki
//       </label>
//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Perempuan"
//           checked={gender === "Perempuan"}
//           onChange={(event) => setGender(event.target.value)}
//         />
//         Perempuan
//       </label>

//       <h2>2. Pendidikan Terakhir</h2>
//       <label>
//         <input
//           type="radio"
//           name="status"
//           value="SMA"
//           checked={status === "SMA"}
//           onChange={(event) => setStatus(event.target.value)}
//         />
//         SMA
//       </label>
//       <label>
//         <input
//           type="radio"
//           name="status"
//           value="Diploma"
//           checked={status === "Diploma"}
//           onChange={(event) => setStatus(event.target.value)}
//         />
//         Diploma
//       </label>

//       <label>
//         <input
//           type="radio"
//           name="status"
//           value="Sarjana"
//           checked={status === "Sarjana"}
//           onChange={(event) => setStatus(event.target.value)}
//         />
//         Sarjana
//       </label>
//       <label>
//         <input
//           type="radio"
//           name="status"
//           value="Magister"
//           checked={status === "Magister"}
//           onChange={(event) => setStatus(event.target.value)}
//         />
//         Magister
//       </label>

//       <button type="button" onClick={hapusSemua}>
//         Hapus
//       </button>

//       <p>Jenis Kelamin: {gender}</p>
//       <p>Pendidikan: {status}</p>
//     </>
//   );
// }

// export default App;

// Select
// import { useState } from "react";
// function App() {
//   const [kota, setKota] = useState("");

//   return (
//     <>
//       <h2>Pilih kota</h2>
//       <select value={kota} onChange={(event) => setKota(event.target.value)}>
//         <option value="" disabled>
//           Pilihan Kota
//         </option>
//         <option value="Jakarta">Jakarta</option>
//         <option value="Bandung">Bandung</option>
//         <option value="Yogyakarta">Yogyakarta</option>
//         <option value="Surabaya">Surabaya</option>
//       </select>

//       <button type="button" onClick={() => setKota("")}>
//         Hapus
//       </button>

//       <p>Kota Pilihan Kamu: {kota}</p>
//     </>
//   );
// }

// export default App;

// Number
// import { useState } from "react";
// function App() {
//   const [angka1, setAngka1] = useState("");
//   const [angka2, setAngka2] = useState("");
//   return (
//     <>
//       <h2>Kalkulator sederhana</h2>
//       <p>Angka Pertama</p>
//       <input
//         type="number"
//         value={angka1}
//         onChange={(event) => setAngka1(event.target.value)}
//       />
//       <p>Angka Kedua</p>
//       <input
//         type="number"
//         value={angka2}
//         onChange={(event) => setAngka2(event.target.value)}
//       />
//       <p>
//         Hasil:
//         {angka1 !== "" && angka2 !== ""
//           ? Number(angka1) + Number(angka2)
//           : "Belum dihitung"}
//       </p>
//     </>
//   );
// }

// export default App;

// Password
// import { useState } from "react";
// function App() {
//   const [password, setPassword] = useState("");

//   const [lihatPassword, setLihatPassword] = useState(false);
//   function bacaPassword(event) {
//     setPassword(event.target.value);
//   }

//   return (
//     <>
//       <input
//         type={lihatPassword ? "text" : "password"}
//         value={password}
//         onChange={bacaPassword}
//       />

//       <label>
//         <input
//           type="checkbox"
//           checked={lihatPassword}
//           onChange={(event) => setLihatPassword(event.target.checked)}
//         />
//         Tampilkan Password
//       </label>
//       <p>jumlah Karakter: {password.length}</p>
//     </>
//   );
// }
// export default App;

// Latihan Input dan Form React
// import { useState } from "react";
// function App() {
//   const [nama, setNama] = useState("");
//   const [email, setEmail] = useState("");
//   const [umur, setUmur] = useState("");
//   const [gender, setGender] = useState("");
//   const [pendidikan, setPendidikan] = useState("");
//   const [deskripsi, setDeskripsi] = useState("");
//   const [password, setPassword] = useState("");
//   const [lihatPassword, setLihatPassword] = useState(false);
//   const [persetujuan, setPersetujuan] = useState(false);

//   function kirimData(event) {
//     event.preventDefault();
//     if (password.trim().length < 3) {
//       alert("Password kurang Panjang");
//       return;
//     }
//     alert("Password Berhasil di isi");
//   }

//   return (
//     <>
//       <form onSubmit={kirimData}>
//         <h1>FORMULIR PENDAFTARAN</h1>
//         <h2>A. Biodata </h2>
//         <p>Nama Lengkap:</p>
//         <input
//           type="text"
//           value={nama}
//           required
//           placeholder="Masukan Nama Lengkap"
//           onChange={(event) => setNama(event.target.value)}
//         />
//         <p>Email:</p>
//         <input
//           type="email"
//           value={email}
//           required
//           placeholder="Masukan email"
//           onChange={(event) => setEmail(event.target.value)}
//         />
//         <p>Umur:</p>
//         <input
//           type="number"
//           value={umur}
//           min={1}
//           placeholder="Masukan Umur"
//           onChange={(event) => setUmur(event.target.value)}
//         />
//         <p>Nama: {nama}</p>
//         <p>email: {email}</p>
//         <p>Umur: {umur}</p>
//         <br />
//         <h2>B. Informasi Tambahan</h2>
//         <p>Jenis Kelamin</p>
//         <label>
//           <input
//             type="radio"
//             name="kelamin"
//             value="Laki-Laki"
//             checked={gender === "Laki-Laki"}
//             onChange={(event) => setGender(event.target.value)}
//           />
//           Laki-Laki
//         </label>
//         <label>
//           <input
//             type="radio"
//             name="kelamin"
//             value="Perempuan"
//             checked={gender === "Perempuan"}
//             onChange={(event) => setGender(event.target.value)}
//           />
//           Perempuan
//         </label>
//         <p>Pendidikan Terakhir</p>
//         <select
//           value={pendidikan}
//           onChange={(event) => setPendidikan(event.target.value)}
//         >
//           <option value="" disabled>
//             Pilih Pendidikan
//           </option>
//           <option value="SMA">SMA</option>
//           <option value="Diploma">Diploma</option>
//           <option value="Sarjana">Sarjana</option>
//           <option value="Sarjana S2">Sarjana S2</option>
//         </select>
//         <p>Deskripsi:</p>
//         <textarea
//           value={deskripsi}
//           onChange={(event) => setDeskripsi(event.target.value)}
//           placeholder="Ceritakan sedikit tentangmu"
//         ></textarea>
//         <p>Tentang saya: {deskripsi}</p>
//         <h2>Keamanan Akun</h2>
//         <p>Password</p>
//         <input
//           type={lihatPassword ? "text" : "password"}
//           value={password}
//           onChange={(event) => setPassword(event.target.value)}
//         />
//         <input
//           type="checkbox"
//           checked={lihatPassword}
//           onChange={(event) => setLihatPassword(event.target.checked)}
//         />
//         <h2>D. Persetujuan</h2>
//         <input
//           type="checkbox"
//           checked={persetujuan}
//           onChange={(event) => setPersetujuan(event.target.checked)}
//         />
//         Saya Menyetujui Syarat dan Ketentuan
//         <button type="submit">DAFTAR</button>
//         <button
//           type="button"
//           onClick={() => {
//             setNama("");
//             setEmail("");
//             setUmur("");
//             setGender("");
//             setPendidikan("");
//             setDeskripsi("");
//             setPersetujuan(false);
//             setPassword("");
//             setLihatPassword(false);
//           }}
//         >
//           RESET
//         </button>
//       </form>
//       <br />
//       <br />
//       <br />

//     </>
//   );
// }
// export default App;

// import ActivityItem from "./components/ActivityItem";
// import { useState, useEffect } from "react";
// function App() {
//   const [kegiatan, setKegiatan] = useState(() => {
//     const data = localStorage.getItem("daftar-kegiatan");
//     if (data !== null) {
//       return JSON.parse(data);
//     }
//     return [
//       { id: 1, nama: "Membeli Kebutuhan rumah", selesai: false },
//       { id: 2, nama: "Membayar listrik", selesai: true },
//       { id: 3, nama: "Membersihkan Kamar", selesai: false },
//       { id: 4, nama: "Olahraga Pagi", selesai: true },
//     ];
//   });

//   const [input, setInput] = useState("");
//   useEffect(() => {
//     localStorage.setItem("daftar-kegiatan", JSON.stringify(kegiatan));
//   }, [kegiatan]);

//   function ubahStatus(id) {
//     setKegiatan((sebelumnya) => {
//       return sebelumnya.map((item) => {
//         if (item.id === id) {
//           return {
//             ...item,
//             selesai: !item.selesai,
//           };
//         }
//         return item;
//       });
//     });
//   }

//   function hapusKegiatan(id) {
//     setKegiatan((sebelumnya) => {
//       return sebelumnya.filter((item) => {
//         return item.id !== id;
//       });
//     });
//   }

//   function tambahKegiatan() {
//     const namaKegiatan = input.trim();
//     if (namaKegiatan === "") {
//       return;
//     }
//     setKegiatan((sebelumnya) => {
//       return [
//         ...sebelumnya,
//         {
//           id: Date.now(),
//           nama: namaKegiatan,
//           selesai: false,
//         },
//       ];
//     });
//     setInput("");
//   }

//   function resetKegiatan() {
//     setKegiatan([]);
//     setInput("");
//   }

//   return (
//     <>
//       <h3>Daftar Aktivitas</h3>
//       <input
//         type="text"
//         onChange={(event) => setInput(event.target.value)}
//         value={input}
//       />
//       <p>ketik: {input}</p>
//       <button onClick={tambahKegiatan}>Tambah</button>
//       <button onClick={resetKegiatan}>Reset</button>

//       {kegiatan.map((item) => {
//         return (
//           <div key={item.id}>
//             <p>{item.nama}</p>

//             <label>
//               <input
//                 type="checkbox"
//                 checked={item.selesai}
//                 onChange={() => ubahStatus(item.id)}
//               />
//             </label>
//             {item.selesai ? "Sudah Selesai" : "Belum Selesai"}

//             <button onClick={() => hapusKegiatan(item.id)}>Hapus</button>
//           </div>
//         );
//       })}
//     </>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import ActivityForm from "./components/ActivityForm";
import Header from "./components/Header";
import ActivityList from "./components/ActivityList";
import ActivityStats from "./components/ActivityStats";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [kegiatan, setKegiatan] = useState(() => {
    const data = localStorage.getItem("daftar-kegiatan");
    if (data !== null) {
      return JSON.parse(data);
    }
    return [
      { id: 1, nama: "Belajar React", selesai: false },
      { id: 2, nama: "Olahraga", selesai: true },
      { id: 3, nama: "Membaca Buku", selesai: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem("daftar-kegiatan", JSON.stringify(kegiatan));
  }, [kegiatan]);

  function tambahAktivitas() {
    const namaKegiatan = input.trim();
    if (namaKegiatan === "") {
      return;
    }
    setKegiatan((sebelumnya) => {
      return [
        ...sebelumnya,
        {
          id: Date.now(),
          nama: namaKegiatan,
          selesai: false,
        },
      ];
    });
    setInput("");
  }

  function ubahStatus(id) {
    setKegiatan((sebelumnya) => {
      return sebelumnya.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            selesai: !item.selesai,
          };
        }
        return item;
      });
    });
  }

  function hapusAktivitas(id) {
    setKegiatan((sebelumnya) => {
      return sebelumnya.filter((item) => {
        return item.id !== id;
      });
    });
  }

  function resetAktivitas() {
    setKegiatan([]);
  }

  const total = kegiatan.length;

  const selesai = kegiatan.filter((item) => {
    return item.selesai === true;
  }).length;
  const belumSelesai = kegiatan.filter((item) => {
    return item.selesai === false;
  }).length;

  function ubahNamaAktivitas(id, namaBaru) {
    setKegiatan((sebelumnya) => {
      return sebelumnya.map((item) => {
        if (item.id === id) {
          return { ...item, nama: namaBaru };
        }
        return item;
      });
    });
  }

  return (
    <div className="app-container">
      <Header judul="My Daily Planner" />
      <ActivityForm
        input={input}
        setInput={setInput}
        tambahAktivitas={tambahAktivitas}
        resetAktivitas={resetAktivitas}
      />
      <ActivityList
        kegiatan={kegiatan}
        ubahStatus={ubahStatus}
        hapusAktivitas={hapusAktivitas}
        ubahNamaAktivitas={ubahNamaAktivitas}
      />

      <ActivityStats
        total={total}
        selesai={selesai}
        belumSelesai={belumSelesai}
      />
    </div>
  );
}
export default App;
