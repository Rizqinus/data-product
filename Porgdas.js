// Variabel DOM untuk mempermudah pengelolaan elemen HTML
const form = document.getElementById("productForm");
const kodeProduk = document.getElementById("kodeProduk");
const nameProduk = document.getElementById("nameProduk");
const hargaProduk = document.getElementById("hargaProduk");
const satuan = document.getElementById("satuan");
const kategori = document.getElementById("kategori");
const urlGambar = document.getElementById("urlGambar");
const quantity = document.getElementById("quantity");
const tableBody = document
  .getElementById("productTable")
  .getElementsByTagName("tbody")[0];

// Array untuk menyimpan data produk
let products = [];
let currentIndex = 1; // Untuk Auto Increment Nomor Produk

// Fungsi untuk menambahkan produk baru
function saveProduct() {
  if (
    !nameProduk.value ||
    !hargaProduk.value ||
    !quantity.value ||
    !urlGambar.value
  ) {
    alert("Semua data harus diisi!");
    return;
  }
  
  
  const product = {
    kode: kodeProduk.value || generateKode(),
    nama: nameProduk.value,
    harga: hargaProduk.value,
    satuan: satuan.value,
    kategori: kategori.value,
    stock: quantity.value,
    url: urlGambar.value,
  };

  products.push(product); // Tambahkan produk ke array
  renderTable(); // Render ulang tabel
  resetForm(); // Reset form
}

// Fungsi untuk merender tabel
function renderTable() {
  tableBody.innerHTML = ""; // Bersihkan tabel sebelumnya
  
  products.forEach((product, index) => {
    const row = tableBody.insertRow();
    const isStockLow = product.stock < 5;

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${product.kode}</td>
      <td>${product.nama}</td>
      <td>${product.harga}</td>
      <td>${product.satuan}</td>
      <td>${product.kategori}</td>
      <td class="${isStockLow ? "red-background" : ""}">${product.stock}</td>
      <td><img src="${product.url}" alt="Product Image" width="50"></td>
      <td>
        <button onclick="editProduct(${index})">Edit</button>
        <button onclick="deleteProduct(${index})">Delete</button>
      </td>
    `;
  });
}

// Fungsi untuk menghapus produk
function deleteProduct(index) {
  products.splice(index, 1); // Hapus produk berdasarkan index
  renderTable(); // Update tabel
}

// Fungsi untuk mengedit produk
function editProduct(index) {
  const product = products[index];

  // Isi form dengan data produk
  kodeProduk.value = product.kode;
  nameProduk.value = product.nama;
  hargaProduk.value = product.harga;
  satuan.value = product.satuan;
  kategori.value = product.kategori;
  quantity.value = product.stock;
  urlGambar.value = product.url;

  // Hapus produk lama (edit berarti hapus dan tambah lagi)
  deleteProduct(index);
}

// Fungsi untuk reset form setelah simpan
function resetForm() {
  form.reset();
  kodeProduk.value = generateKode();
}

// Fungsi untuk generate kode otomatis
function generateKode() {
  return `MD-${String(currentIndex++).padStart(3, "0")}`;
}

// Render tabel pertama kali
renderTable();
