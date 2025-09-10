let productCount = 0; // Untuk menghitung jumlah produk

function addToTable() {
  // Ambil nilai dari form
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const category = document.getElementById("productCategory").value;
  const stock = document.getElementById("productStock").value;

  // Validasi data input
  if (!name || !price || !stock) {
    alert("Semua bidang harus diisi!");
    return;
  }

  // Tambahkan baris baru ke tabel
  const tableBody = document
    .getElementById("productTable")
    .getElementsByTagName("tbody")[0];
  const newRow = tableBody.insertRow();

  newRow.innerHTML = `
        <td>${++productCount}</td>
        <td>${name}</td>
        <td>${price}</td>
        <td>${category}</td>
        <td>${stock}</td>
    `;

  // Bersihkan form setelah data ditambahkan
  document.getElementById("productForm").reset();
}
// Fungsi untuk mengedit produk
function editProduct(index) {
  const product = products[index];

  // Isi form dengan data produk
  document.getElementById("kode").value = product.kode;
  document.getElementById("nama").value = product.nama;
  document.getElementById("harga").value = product.harga;
  document.getElementById("satuan").value = product.satuan;
  document.getElementById("kategori").value = product.kategori;
  document.getElementById("stock").value = product.stock;
  document.getElementById("url").value = product.url;

  // Hapus produk lama (edit berarti hapus dan tambah lagi)
  deleteProduct(index);
}

// Fungsi untuk reset form setelah simpan
function resetForm() {
  document.getElementById("productForm").reset();
  document.getElementById("kode").value = generateKode();
}

// Fungsi untuk meng-generate kode otomatis

// Render tabel pertama kali
renderTable();