document.addEventListener('DOMContentLoaded', () => {
    const findBtn = document.getElementById('findBtn');
    
    findBtn.addEventListener('click', () => {
        // Mengambil input
        const nama = document.getElementById('userName').value.trim();
        const hobi = document.getElementById('userHobby').value.trim();
        const angka = parseInt(document.getElementById('luckyNumber').value);

        // Validasi Sederhana
        if (!nama || !hobi || isNaN(angka)) {
            alert("Harap isi semua kolom ya, Sidiq!");
            return;
        }

        // Daftar Persona Digital
        const personas = [
            "The Algorithmic Architect",
            "The Hardware Sorcerer",
            "The Database Guardian",
            "The Network Pathfinder",
            "The Creative Debugger",
            "The Visionary Developer"
        ];

        // Logika Penentuan Persona (Berdasarkan kombinasi input)
        // Menggunakan panjang string dan angka keberuntungan untuk menentukan index
        const totalScore = nama.length + hobi.length + angka;
        const index = totalScore % personas.length;
        const resultPersona = personas[index];

        // Menampilkan Output
        const resultArea = document.getElementById('resultArea');
        const resultIntro = document.getElementById('resultIntro');
        const personaName = document.getElementById('personaName');

        resultIntro.textContent = `Berdasarkan profilmu, ${nama}, kamu adalah:`;
        personaName.textContent = resultPersona;
        
        // Hapus class hidden agar area hasil muncul
        resultArea.classList.remove('hidden');
    });
});