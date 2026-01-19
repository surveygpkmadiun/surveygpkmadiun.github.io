const fs = require('fs');
const path = require('path');

const csvFilePath = path.join(__dirname, 'Survei Kepuasan Kinerja Guru Pendamping Khusus (GPK) (Jawaban) - Form Responses 1.csv');

// --- CONSTANTS ---
const INDICATOR_START_INDEX = 7; // Index of 'Guru Pendamping Khusus memahami kebutuhan...'
const NUM_INDICATORS = 23;
const GPK_NAME_INDEX = 6;
const SCHOOL_INDEX = 4;
const ROLE_INDEX = 3;
const COMMENT_INDEX = 30; // 'Saran dan Masukan'

// Manually specific mapping for indicator keys to match existing data.js structure
const INDICATOR_KEYS = [];
for (let i = 1; i <= 23; i++) {
    INDICATOR_KEYS.push(`Indikator_${i}`);
}

const INDICATOR_LABELS = {
    Indikator_1: 'Memahami Kebutuhan', Indikator_2: 'Media Layak', Indikator_3: 'Media Membantu',
    Indikator_4: 'Strategi Sesuai', Indikator_5: 'Hak Belajar', Indikator_6: 'Konsistensi',
    Indikator_7: 'Sabar & Empatik', Indikator_8: 'Kemandirian', Indikator_9: 'Akademik',
    Indikator_10: 'Sosial Emosional', Indikator_11: 'Kerjasama Guru', Indikator_12: 'Masukan Strategi',
    Indikator_13: 'Paham Karakteristik', Indikator_14: 'Susun PPI', Indikator_15: 'Tanggung Jawab',
    Indikator_16: 'Disiplin', Indikator_17: 'Profesional', Indikator_18: 'Terbuka Evaluasi',
    Indikator_19: 'Kepuasan', Indikator_20: 'Bantu Inklusi', Indikator_21: 'Layanan Sesuai',
    Indikator_22: 'Iklim Sekolah', Indikator_23: 'Rekomendasi'
};

function parseCSV(csvText) {
    const lines = [];
    let currentLine = [];
    let currentField = '';
    let insideQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i];
        const nextChar = csvText[i + 1];

        if (char === '"') {
            if (insideQuotes && nextChar === '"') {
                currentField += '"';
                i++; // Skip escaped quote
            } else {
                insideQuotes = !insideQuotes;
            }
        } else if (char === ',' && !insideQuotes) {
            currentLine.push(currentField.trim());
            currentField = '';
        } else if ((char === '\r' || char === '\n') && !insideQuotes) {
            if (char === '\r' && nextChar === '\n') i++; // Handle CRLF
            currentLine.push(currentField.trim());
            lines.push(currentLine);
            currentLine = [];
            currentField = '';
        } else {
            currentField += char;
        }
    }
    if (currentField || currentLine.length > 0) {
        currentLine.push(currentField.trim());
        lines.push(currentLine);
    }
    return lines;
}

function processData() {
    try {
        const fileContent = fs.readFileSync(csvFilePath, 'utf8');
        const rows = parseCSV(fileContent);

        // Remove header
        const dataRows = rows.slice(1).filter(row => row.length > 5); // Basic filter for empty rows

        console.log(`Total rows found: ${dataRows.length}`);

        const gpkMap = {};

        dataRows.forEach(row => {
            const gpkName = row[GPK_NAME_INDEX];
            if (!gpkName) return;

            // Normalize Name
            const cleanName = gpkName.trim();

            if (!gpkMap[cleanName]) {
                gpkMap[cleanName] = {
                    name: cleanName,
                    respondents: 0,
                    schools: new Set(),
                    roles: new Set(),
                    scores_raw: {}, // Store all raw scores to calculate avg later
                    raw_low_counts: {},
                    comments: []
                };
                INDICATOR_KEYS.forEach(key => {
                    gpkMap[cleanName].scores_raw[key] = [];
                    gpkMap[cleanName].raw_low_counts[key] = 0;
                });
            }

            const gpk = gpkMap[cleanName];
            gpk.respondents++;
            if (row[SCHOOL_INDEX]) gpk.schools.add(row[SCHOOL_INDEX].trim());
            if (row[ROLE_INDEX]) gpk.roles.add(row[ROLE_INDEX].trim());

            // Process Scores
            for (let i = 0; i < NUM_INDICATORS; i++) {
                const scoreStr = row[INDICATOR_START_INDEX + i];
                const score = parseInt(scoreStr);
                const key = `Indikator_${i + 1}`;

                if (!isNaN(score)) {
                    gpk.scores_raw[key].push(score);
                    if (score <= 2) {
                        gpk.raw_low_counts[key]++;
                    }
                }
            }

            // Process Comments
            const comment = row[COMMENT_INDEX];
            if (comment && comment.length > 3 && comment !== '-') {
                gpk.comments.push(comment);
            }
        });

        // Format Output
        const outputData = Object.values(gpkMap).map(gpk => {
            const scores_ikt = {};
            const scores_low_pct = {};
            const low_details = [];

            INDICATOR_KEYS.forEach(key => {
                const scores = gpk.scores_raw[key];
                const sum = scores.reduce((a, b) => a + b, 0);
                const avg = scores.length > 0 ? (sum / scores.length) : 0;
                scores_ikt[key] = parseFloat(avg.toFixed(2));

                const lowCount = gpk.raw_low_counts[key];
                const pct = gpk.respondents > 0 ? (lowCount / gpk.respondents) * 100 : 0;
                scores_low_pct[key] = parseFloat(pct.toFixed(2));

                if (pct > 0) {
                    low_details.push({
                        indicator: key,
                        label: INDICATOR_LABELS[key],
                        score: 2
                    });
                }
            });

            // Categorize comments (Simple heuristic)
            const positive = [];
            const constructive = [];
            gpk.comments.forEach(c => {
                const lower = c.toLowerCase();
                if (lower.includes('lanjut') || lower.includes('baik') || lower.includes('semangat') || lower.includes('membantu') || lower.includes('puas')) {
                    positive.push(c);
                } else {
                    constructive.push(c);
                }
            });

            return {
                name: gpk.name,
                respondents: gpk.respondents,
                schools: Array.from(gpk.schools),
                roles: Array.from(gpk.roles),
                scores_ikt: scores_ikt,
                scores_low_pct: scores_low_pct,
                low_details: low_details,
                positive: positive,
                constructive: constructive
            };
        });

        // Sort by name
        outputData.sort((a, b) => a.name.localeCompare(b.name));

        console.log(`Unique GPKs found: ${outputData.length}`);

        // Generate JS File Content
        const jsContent = `// Constant Data
const INDICATOR_LABELS = {
    Indikator_1: 'Memahami Kebutuhan', Indikator_2: 'Media Layak', Indikator_3: 'Media Membantu',
    Indikator_4: 'Strategi Sesuai', Indikator_5: 'Hak Belajar', Indikator_6: 'Konsistensi',
    Indikator_7: 'Sabar & Empatik', Indikator_8: 'Kemandirian', Indikator_9: 'Akademik',
    Indikator_10: 'Sosial Emosional', Indikator_11: 'Kerjasama Guru', Indikator_12: 'Masukan Strategi',
    Indikator_13: 'Paham Karakteristik', Indikator_14: 'Susun PPI', Indikator_15: 'Tanggung Jawab',
    Indikator_16: 'Disiplin', Indikator_17: 'Profesional', Indikator_18: 'Terbuka Evaluasi',
    Indikator_19: 'Kepuasan', Indikator_20: 'Bantu Inklusi', Indikator_21: 'Layanan Sesuai',
    Indikator_22: 'Iklim Sekolah', Indikator_23: 'Rekomendasi'
};

const QUESTION_TEXT = {
    Indikator_1: "GPK memahami kebutuhan peserta didik penyandang disabilitas",
    Indikator_2: "GPK menerapkan Media Pembelajaran yang layak sesuai kebutuhan",
    Indikator_6: "Pendampingan diberikan secara konsisten dan berkelanjutan",
    Indikator_14: "Terlibat dalam penyusunan Program Pembelajaran Individual (PPI)",
    Indikator_16: "Disiplin dalam kehadiran dan pendampingan",
    Indikator_23: "Saya merekomendasikan GPK untuk terus menjalankan perannya"
};

const RECOMMENDED_ACTIONS = {
    Indikator_1: "Lakukan asesmen diagnostik ulang dan konsultasi intensif dengan guru kelas mengenai profil siswa.",
    Indikator_2: "Wajib membawa atau membuat media pembelajaran adaptif (konkret/visual) saat kunjungan.",
    Indikator_3: "Evaluasi kembali efektivitas media yang digunakan, pastikan sesuai hambatan siswa.",
    Indikator_4: "Sesuaikan strategi pendampingan dengan gaya belajar visual/auditori/kinestetik siswa.",
    Indikator_5: "Pastikan hak belajar siswa terpenuhi melalui modifikasi materi atau soal ujian.",
    Indikator_6: "Buat jadwal kunjungan permanen, tepati waktu, dan komunikasikan jika ada kendala hadir.",
    Indikator_7: "Tunjukkan sikap lebih sabar, mendengarkan, dan pendekatan personal yang lebih hangat.",
    Indikator_8: "Fokus pada program bina diri untuk meningkatkan kemandirian siswa (ADL).",
    Indikator_9: "Berikan target akademik yang realistis sesuai kemampuan siswa (omission/substitusi).",
    Indikator_10: "Bantu siswa bersosialisasi dengan teman sebaya saat jam istirahat atau kerja kelompok.",
    Indikator_11: "Tingkatkan komunikasi aktif dengan guru kelas, jangan hanya pasif menunggu.",
    Indikator_12: "Berikan contoh konkret strategi pembelajaran inklusif kepada guru kelas.",
    Indikator_13: "Jelaskan karakteristik siswa secara detail kepada guru pengajar agar tidak salah penanganan.",
    Indikator_14: "Agendakan pertemuan khusus penyusunan dokumen PPI bersama guru kelas",
    Indikator_15: "Tunjukkan komitmen tanggung jawab yang lebih tinggi terhadap tugas.",
    Indikator_16: "Tingkatkan kedisiplinan kehadiran sesuai jadwal yang disepakati.",
    Indikator_17: "Jaga etika profesional, penampilan, dan komunikasi yang santun.",
    Indikator_18: "Terima masukan sekolah dengan terbuka sebagai bahan evaluasi diri.",
    Indikator_19: "Tingkatkan kualitas layanan secara menyeluruh untuk membangun kepercayaan.",
    Indikator_20: "Bantu sekolah menciptakan budaya dan lingkungan yang inklusif.",
    Indikator_21: "Sesuaikan layanan dengan kebutuhan spesifik siswa, bukan 'satu ukuran untuk semua'.",
    Indikator_22: "Berkontribusi aktif pada iklim sekolah yang ramah anak.",
    Indikator_23: "Evaluasi total kinerja dan pendekatan personal untuk mendapatkan kepercayaan kembali."
};

// GPK Data - Automatically processed from full CSV
const GPK_DATA = ${JSON.stringify(outputData, null, 4)};
`;

        fs.writeFileSync(path.join(__dirname, 'data.js'), jsContent);
        console.log('Successfully updated data.js');

    } catch (e) {
        console.error('Error processing data:', e);
    }
}

processData();
