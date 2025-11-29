<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Spotify Mini</title>
  <style>
    /* ====== Gaya Umum ====== */
    body {
      margin: 0;
      font-family: "Poppins", sans-serif;
      background-color: #121212;
      color: #fff;
      display: flex;
      flex-direction: column;
      height: 100vh;
    }

    /* ====== Navbar ====== */
    nav {
      background-color: #000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 30px;
      position: sticky;
      top: 0;
    }

    nav h1 {
      font-size: 1.5em;
      color: #1db954;
      margin: 0;
    }

    nav ul {
      list-style: none;
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
    }

    nav ul li {
      cursor: pointer;
      transition: color 0.3s;
    }

    nav ul li:hover {
      color: #1db954;
    }

    /* ====== Konten Utama ====== */
    main {
      flex: 1;
      padding: 30px;
      overflow-y: auto;
    }

    .judul-section {
      font-size: 1.3em;
      margin-bottom: 15px;
    }

    .playlist {
      display: flex;
      flex-wrap: wrap;
      gap: 25px;
    }

    .lagu {
      background-color: #181818;
      border-radius: 10px;
      width: 180px;
      padding: 15px;
      text-align: center;
      transition: background 0.3s, transform 0.3s;
    }

    .lagu:hover {
      background-color: #282828;
      transform: scale(1.05);
    }

    .lagu img {
      width: 100%;
      border-radius: 10px;
    }

    .judul-lagu {
      font-weight: bold;
      margin-top: 10px;
    }

    .artis {
      font-size: 0.9em;
      opacity: 0.8;
    }

    button {
      margin-top: 10px;
      padding: 7px 20px;
      border: none;
      border-radius: 30px;
      background-color: #1db954;
      color: white;
      font-weight: bold;
      cursor: pointer;
      transition: background 0.3s;
    }

    button:hover {
      background-color: #17a84b;
    }

    /* ====== Player Bawah ====== */
    footer {
      background-color: #000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 15px;
      font-size: 0.9em;
      border-top: 1px solid #333;
    }
  </style>
</head>
<body>
  <nav>
    <h1>Spotify</h1>
    <ul>
      <li>Beranda</li>
      <li>Penelusuran</li>
      <li>Perpustakaan</li>
    </ul>
  </nav>

  <main>
    <div class="judul-section">🎵 Lagu Populer Hari Ini</div>
    <div class="playlist">
      <!-- Lagu 1 -->
      <div class="lagu">
        <img src="https://i.imgur.com/9v9Kc1R.jpg" alt="Cover Lagu 1">
        <div class="judul-lagu">Langit Senja</div>
        <div class="artis">Sunset Band</div>
        <audio id="song1" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"></audio>
        <button onclick="playMusic('song1', this)">▶ Mainkan</button>
      </div>

      <!-- Lagu 2 -->
      <div class="lagu">
        <img src="https://i.imgur.com/tT8zQyK.jpg" alt="Cover Lagu 2">
        <div class="judul-lagu">Hujan di Pagi Hari</div>
        <div class="artis">Aurora Sky</div>
        <audio id="song2" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"></audio>
        <button onclick="playMusic('song2', this)">▶ Mainkan</button>
      </div>

      <!-- Lagu 3 -->
      <div class="lagu">
        <img src="https://i.imgur.com/NxqC2CR.jpg" alt="Cover Lagu 3">
        <div class="judul-lagu">Bintang Malam</div>
        <div class="artis">Rna.na</div>
        <audio id="song3" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"></audio>
        <button onclick="playMusic('song3', this)">▶ Mainkan</button>
      </div>
    </div>
  </main>

  <footer>
    &copy; 2025 Spotify Mini by Rna.na 🎧
  </footer>

  <script>
    let currentSong = null;
    let currentButton = null;

    function playMusic(id, button) {
      const audio = document.getElementById(id);

      // Hentikan lagu lain
      if (currentSong && currentSong !== audio) {
        currentSong.pause();
        currentSong.currentTime = 0;
        if (currentButton) currentButton.textContent = "▶ Mainkan";
      }

      // Ganti tombol dan status
      if (audio.paused) {
        audio.play();
        button.textContent = "⏸ Jeda";
        currentSong = audio;
        currentButton = button;
      } else {
        audio.pause();
        button.textContent = "▶ Mainkan";
        currentSong = null;
      }
    }
  </script>
</body>
</html>