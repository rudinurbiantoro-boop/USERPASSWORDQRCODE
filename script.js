// Deklarasi variabel global untuk objek QRious
let qr; 
const BASE_URL = window.location.origin; // Otomatis ambil alamat Netlify Anda

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi <canvas> yang dibutuhkan oleh qrious
    const qrcodeDiv = document.getElementById('qrcode');
    const canvas = document.createElement('canvas');
    canvas.id = 'qr-canvas';
    qrcodeDiv.appendChild(canvas);

    // Inisialisasi Objek QRious HANYA SEKALI
    qr = new QRious({ 
        element: document.getElementById('qr-canvas'),
        value: "Masukkan data dan generate QR Code", 
        size: 120,
        level: 'H' 
    });

    document.getElementById('output-area').style.display = 'none';
});


document.getElementById('qrForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // 🔑 Membuat URL dengan Parameter u (username) dan p (password)
    const qrDataUrl = `${BASE_URL}/data.html?u=${encodeURIComponent(username)}&p=${encodeURIComponent(password)}`;
    
    // Perbarui QR Code dengan URL yang baru dibuat
    if (qr) {
        qr.value = qrDataUrl; 
    } else {
        return;
    }

    document.getElementById('output-area').style.display = 'block';
    document.getElementById('printBtn').disabled = false;
});


document.getElementById('printBtn').addEventListener('click', function() {
    window.print();
});