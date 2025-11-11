const express = require('express')
const path = require('path')
const crypto = require('crypto')
const mysql = require('mysql2')
const app = express()
const port = 3000

// Middleware untuk parsing body
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Koneksi ke MySQL Workbench
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Itam4869',
  database: 'tugasdb',
  port: 3307   // ganti sesuai port MySQL kamu
});


// Cek koneksi
db.connect((err) => {
  if (err) {
    console.error('❌ Gagal konek ke database:', err)
  } else {
    console.log('✅ Terhubung ke database tugasdb')
  }
})

// Layani file HTML dari folder public
app.use(express.static(path.join(__dirname, 'public')))

// Route utama → tampilkan index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Route POST → simpan API key ke tabel haechan
app.post('/generate-api', (req, res) => {
  const { namaApi } = req.body

  if (!namaApi) {
    return res.status(400).json({ error: 'Nama API wajib diisi' })
  }

  // Generate API key acak pakai crypto
  const randomPart = crypto.randomBytes(6).toString('hex').toUpperCase()
  const apiKey = `API-${randomPart}`

  // Simpan ke tabel haechan
  const sql = 'INSERT INTO haechan (api) VALUES (?)'
  db.query(sql, [apiKey], (err, result) => {
    if (err) {
      console.error('❌ Gagal menyimpan ke database:', err)
      return res.status(500).json({ error: 'Gagal menyimpan ke database' })
    }
    res.json({
      message: `API key berhasil dibuat untuk ${namaApi}`,
      apiKey: apiKey
    })
  })
})

// Jalankan server
app.listen(port, () => {
  console.log(`🚀 Server berjalan di http://localhost:${port}`)
})
