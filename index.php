
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BAKERY CLOUD - Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="app">

    <aside class="sidebar">
        <h2>🥐 BAKERY CLOUD</h2>
        <p class="sidebar-subtitle">Management System</p>

        <nav>
            <button class="nav-btn active" data-page="dashboard">🏠 Dashboard</button>
            <button class="nav-btn" data-page="produk">🍞 Manajemen Produk</button>
            <button class="nav-btn" data-page="stok">📦 Manajemen Stok</button>
            <button class="nav-btn" data-page="transaksi">💰 Transaksi</button>
            <button class="nav-btn" data-page="pengaturan">⚙️ Pengaturan</button>
        </nav>

      <button onclick="window.location.href='backend/logout.php'"
        class="logout-button">
    🚪 Logout
</button>

    <main class="main-content">

        <header class="topbar">
            <div>
                <h2 id="pageTitle">Dashboard</h2>
                <p>Selamat datang di BAKERY CLOUD!</p>
            </div>
            <div class="admin-info">
    👤 <?= htmlspecialchars($_SESSION["nama"] ?? "Administrator") ?>
</div>
        </header>

        <!-- DASHBOARD -->
        <section id="dashboard" class="page active">

            <h3>Ringkasan Toko</h3>

            <div class="summary-grid">
                <div class="summary-card">
                    <p>Total Produk</p>
                    <h2 id="totalProduk">0</h2>
                </div>

                <div class="summary-card">
                    <p>Total Stok</p>
                    <h2 id="totalStok">0</h2>
                </div>

                <div class="summary-card">
                    <p>Total Transaksi</p>
                    <h2 id="totalTransaksi">0</h2>
                </div>

                <div class="summary-card">
                    <p>Total Pendapatan</p>
                    <h2 id="totalPendapatan">Rp0</h2>
                </div>
            </div>

            <div class="content-card">
                <h3>Peringatan Stok Menipis</h3>
                <div id="dashboardWarnings"></div>
            </div>

            <div class="content-card">
                <h3>Transaksi Terbaru</h3>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Produk</th>
                                <th>Jumlah</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody id="dashboardTransactions"></tbody>
                    </table>
                </div>
            </div>

        </section>

        <!-- MANAJEMEN PRODUK -->
        <section id="produk" class="page">

            <div class="content-card">
                <h3>Tambah / Edit Produk</h3>

                <form id="productForm" class="form-grid">
                    <input type="hidden" id="productId">

                    <div>
                        <label>Nama Produk</label>
                        <input type="text" id="productName" required placeholder="Contoh: Roti Cokelat">
                    </div>

                    <div>
                        <label>Kategori</label>
                        <select id="productCategory" required>
                            <option value="">Pilih kategori</option>
                            <option>Roti</option>
                            <option>Kue</option>
                            <option>Pastry</option>
                            <option>Minuman</option>
                            <option>Lainnya</option>
                        </select>
                    </div>

                    <div>
                        <label>Harga (Rp)</label>
                        <input type="number" id="productPrice" min="0" required>
                    </div>

                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Simpan Produk</button>
                        <button type="reset" class="btn-secondary" id="resetProduct">Reset</button>
                    </div>
                </form>
            </div>

            <div class="content-card">
                <h3>Daftar Produk</h3>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Nama Produk</th>
                                <th>Kategori</th>
                                <th>Harga</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="productTable"></tbody>
                    </table>
                </div>
            </div>

        </section>

        <!-- MANAJEMEN STOK -->
        <section id="stok" class="page">

            <div class="content-card">
                <h3>Tambah Stok Cabang</h3>

                <form id="stockForm" class="form-grid">
                    <div>
                        <label>Pilih Produk</label>
                        <select id="stockProduct" required></select>
                    </div>

                    <div>
                        <label>Pilih Cabang</label>
                        <select id="stockBranch">
                            <option value="cabang1">Cabang 1</option>
                            <option value="cabang2">Cabang 2</option>
                        </select>
                    </div>

                    <div>
                        <label>Jumlah Stok Tambahan</label>
                        <input type="number" id="stockAmount" min="1" required>
                    </div>

                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Tambah Stok</button>
                    </div>
                </form>
            </div>

            <div class="content-card">
                <h3>Data Stok Setiap Cabang</h3>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Produk</th>
                                <th>Cabang 1</th>
                                <th>Cabang 2</th>
                                <th>Total Stok</th>
                            </tr>
                        </thead>
                        <tbody id="stockTable"></tbody>
                    </table>
                </div>
            </div>

            <div class="content-card">
                <h3>⚠️ Peringatan Stok Menipis</h3>
                <div id="stockWarnings"></div>
            </div>

        </section>

        <!-- TRANSAKSI -->
        <section id="transaksi" class="page">

            <div class="content-card">
                <h3>Tambah Transaksi</h3>

                <form id="transactionForm" class="form-grid">
                    <div>
                        <label>Produk</label>
                        <select id="transactionProduct" required></select>
                    </div>

                    <div>
                        <label>Cabang</label>
                        <select id="transactionBranch">
                            <option value="cabang1">Cabang 1</option>
                            <option value="cabang2">Cabang 2</option>
                        </select>
                    </div>

                    <div>
                        <label>Jumlah Pembelian</label>
                        <input type="number" id="transactionQuantity" min="1" required>
                    </div>

                    <div>
                        <label>Status Pembayaran</label>
                        <select id="transactionStatus">
                            <option>Lunas</option>
                            <option>Belum Lunas</option>
                        </select>
                    </div>

                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Simpan Transaksi</button>
                    </div>
                </form>
            </div>

            <div class="content-card">
                <h3>Riwayat Transaksi</h3>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Tanggal</th>
                                <th>Produk</th>
                                <th>Cabang</th>
                                <th>Jumlah</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="transactionTable"></tbody>
                    </table>
                </div>
            </div>

        </section>

        <!-- PENGATURAN -->
        <section id="pengaturan" class="page">

            <div class="content-card">
                <h3>Pengaturan Toko</h3>

                <form id="settingsForm">
                    <label>Nama Toko</label>
                    <input type="text" id="storeName">

                    <label>Alamat Toko</label>
                    <textarea id="storeAddress"></textarea>

                    <label>Batas Minimum Stok</label>
                    <input type="number" id="minimumStock" min="0">

                    <button type="submit" class="btn-primary">Simpan Pengaturan</button>
                </form>
            </div>

        </section>

    </main>
</div>

<script src="script.js"></script>
</body>
</html>
