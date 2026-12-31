
<?php
session_start();

if (isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - BAKERY CLOUD</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="login-body">

    <div class="login-container">
        <div class="login-logo">🥐</div>

        <h1>BAKERY CLOUD</h1>
        <p class="login-subtitle">Bakery Management System</p>

        <form id="loginForm">
            <div class="login-group">
                <label>Username</label>
                <input type="text" id="username"
                       placeholder="Masukkan username" required>
            </div>

            <div class="login-group">
                <label>Password</label>
                <input type="password" id="password"
                       placeholder="Masukkan password" required>
            </div>

            <button type="submit" class="btn-primary login-button">
                Login
            </button>
        </form>

        <p id="loginMessage" class="login-message"></p>

        <small>© 2026 BAKERY CLOUD</small>
    </div>

    <script src="script.js"></script>
</body>
</html>
