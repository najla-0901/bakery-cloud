
<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "bakery_cloud";

$conn = mysqli_connect(
    $host,
    $username,
    $password,
<?php
require_once "config/koneksi.php";

$username = "admin";
$password = password_hash("admin123", PASSWORD_DEFAULT);
$nama = "Administrator";

$query = "INSERT INTO users (username, password, nama_lengkap)
          VALUES (?, ?, ?)";

$stmt = mysqli_prepare($conn, $query);

mysqli_stmt_bind_param(
    $stmt,
    "sss",
    $username,
    $password,
    $nama
);

if (mysqli_stmt_execute($stmt)) {
    echo "Akun administrator berhasil dibuat!";
    echo "<br>Username: admin";
    echo "<br>Password: admin123";
} else {
    echo "Gagal membuat akun. Mungkin username sudah digunakan.";
}

mysqli_stmt_close($stmt);
?>

    $database
);

if (!$conn) {
    die("Koneksi database gagal: " . mysqli_connect_error());
}

?>
