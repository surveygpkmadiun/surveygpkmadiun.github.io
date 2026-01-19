// Constant Data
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
const GPK_DATA = [
    {
        "name": "Adam Satriyo Putra M, S.Pd, M.Pd",
        "respondents": 5,
        "schools": [
            "SDN PUCANGREJO",
            "SDN CERMO 06",
            "SDN SUGIHWARAS 02",
            "SD Negeri Sangen 01",
            "SDN Sambirejo 01"
        ],
        "roles": [
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.4,
            "Indikator_2": 4.4,
            "Indikator_3": 4.4,
            "Indikator_4": 4.2,
            "Indikator_5": 4.4,
            "Indikator_6": 4.2,
            "Indikator_7": 4.2,
            "Indikator_8": 4.4,
            "Indikator_9": 4.4,
            "Indikator_10": 4.4,
            "Indikator_11": 4.4,
            "Indikator_12": 4.4,
            "Indikator_13": 4.4,
            "Indikator_14": 4.4,
            "Indikator_15": 4.4,
            "Indikator_16": 4.4,
            "Indikator_17": 4.4,
            "Indikator_18": 4.4,
            "Indikator_19": 4.4,
            "Indikator_20": 4.4,
            "Indikator_21": 4.4,
            "Indikator_22": 4.4,
            "Indikator_23": 4.6
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sudah baik, semoga semakin membaik dan lebih bermanfaat bagi pendidikan",
            "Pendampingan sudah dilaksanakan dengan baik"
        ],
        "constructive": [
            "Lebih tingkatkan lag",
            "Mohon untuk dapat mendampingi / mengecek secara berkala, apabila diperkenankan bisa di share di google drive macam-macam RPP, Media pembelajaran dan lain-lain untuk referensi kami sebagai guru ketika mengajar dikelas atau bisa juga dibuatkan grup whatsapp yang berisi pendamping dan guru-guru pendamping ABK di setiap sekolah untuk saling sharing terimakasih"
        ]
    },
    {
        "name": "Anna Tridiliyanto, S.Pd, M.Pd.",
        "respondents": 15,
        "schools": [
            "SDN DARMOREJO 01",
            "SD Ulil Albab Caruban",
            "SD ULIL ALBAB",
            "SDN Pandean 01",
            "SDN Sidodadi 02",
            "SDN Darmorejo 01",
            "SD Negeri Kebonagung 02",
            "SDN Kaligunting 01",
            "SDN WONOREJO 02",
            "SDN Mejayan 02",
            "SDN BANGUNSARI 01",
            "Plt sdn Mejayan 2",
            "SDN Wonorejo 02"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 3.6,
            "Indikator_2": 3.27,
            "Indikator_3": 3.33,
            "Indikator_4": 3.27,
            "Indikator_5": 3.33,
            "Indikator_6": 3.47,
            "Indikator_7": 3.8,
            "Indikator_8": 3.47,
            "Indikator_9": 3.4,
            "Indikator_10": 3.6,
            "Indikator_11": 3.6,
            "Indikator_12": 3.47,
            "Indikator_13": 3.53,
            "Indikator_14": 3,
            "Indikator_15": 3.53,
            "Indikator_16": 3.33,
            "Indikator_17": 3.47,
            "Indikator_18": 3.8,
            "Indikator_19": 3.27,
            "Indikator_20": 3.53,
            "Indikator_21": 3.4,
            "Indikator_22": 3.4,
            "Indikator_23": 3.27
        },
        "scores_low_pct": {
            "Indikator_1": 6.67,
            "Indikator_2": 6.67,
            "Indikator_3": 6.67,
            "Indikator_4": 6.67,
            "Indikator_5": 6.67,
            "Indikator_6": 13.33,
            "Indikator_7": 6.67,
            "Indikator_8": 6.67,
            "Indikator_9": 6.67,
            "Indikator_10": 6.67,
            "Indikator_11": 6.67,
            "Indikator_12": 6.67,
            "Indikator_13": 6.67,
            "Indikator_14": 13.33,
            "Indikator_15": 6.67,
            "Indikator_16": 6.67,
            "Indikator_17": 6.67,
            "Indikator_18": 6.67,
            "Indikator_19": 6.67,
            "Indikator_20": 6.67,
            "Indikator_21": 6.67,
            "Indikator_22": 6.67,
            "Indikator_23": 26.67
        },
        "low_details": [
            {
                "indicator": "Indikator_1",
                "label": "Memahami Kebutuhan",
                "score": 2
            },
            {
                "indicator": "Indikator_2",
                "label": "Media Layak",
                "score": 2
            },
            {
                "indicator": "Indikator_3",
                "label": "Media Membantu",
                "score": 2
            },
            {
                "indicator": "Indikator_4",
                "label": "Strategi Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_5",
                "label": "Hak Belajar",
                "score": 2
            },
            {
                "indicator": "Indikator_6",
                "label": "Konsistensi",
                "score": 2
            },
            {
                "indicator": "Indikator_7",
                "label": "Sabar & Empatik",
                "score": 2
            },
            {
                "indicator": "Indikator_8",
                "label": "Kemandirian",
                "score": 2
            },
            {
                "indicator": "Indikator_9",
                "label": "Akademik",
                "score": 2
            },
            {
                "indicator": "Indikator_10",
                "label": "Sosial Emosional",
                "score": 2
            },
            {
                "indicator": "Indikator_11",
                "label": "Kerjasama Guru",
                "score": 2
            },
            {
                "indicator": "Indikator_12",
                "label": "Masukan Strategi",
                "score": 2
            },
            {
                "indicator": "Indikator_13",
                "label": "Paham Karakteristik",
                "score": 2
            },
            {
                "indicator": "Indikator_14",
                "label": "Susun PPI",
                "score": 2
            },
            {
                "indicator": "Indikator_15",
                "label": "Tanggung Jawab",
                "score": 2
            },
            {
                "indicator": "Indikator_16",
                "label": "Disiplin",
                "score": 2
            },
            {
                "indicator": "Indikator_17",
                "label": "Profesional",
                "score": 2
            },
            {
                "indicator": "Indikator_18",
                "label": "Terbuka Evaluasi",
                "score": 2
            },
            {
                "indicator": "Indikator_19",
                "label": "Kepuasan",
                "score": 2
            },
            {
                "indicator": "Indikator_20",
                "label": "Bantu Inklusi",
                "score": 2
            },
            {
                "indicator": "Indikator_21",
                "label": "Layanan Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_22",
                "label": "Iklim Sekolah",
                "score": 2
            },
            {
                "indicator": "Indikator_23",
                "label": "Rekomendasi",
                "score": 2
            }
        ],
        "positive": [
            "Untuk kedepannya bisa memberikan pelayan yang terbaik",
            "Sebaiknya GPK terjun langsung mendampingi guru yang memiliki peserta didik inklusi karena selama ini  belum pernah  memberikan pengarahan terkait pendidikan inklusi di sekolah saya.",
            "Karena di SD Negeri Kebonagung 02 Mejayan memiliki 3 anak berkebutuhan khusus dan 1 diantaranya autis. Kami mengharap ada GPK tambahan (Bapak Fudak Winduko) yang benar benar dapat membantu kami dalam menangani masalah terkait anak berkebutuhan khusus tersebut. Karena kami selaku guru di sekolah merasa ilmu kami belum cukup untuk membantu sepenuhnya anak anak berkebutuhan khusus, kami tetap berusaha memberikan yang terbaik bagi anak anak kami.",
            "Sudah berjalan baik dan ditingkatkan lagi",
            "Semoga kedepannya GPK bisa melaksanakan perannya  sesuai dengan permasalahan yang di hadapi oleh siswa inklusi agar siswa tersebut bisa mengalami perubahan yang lebih baik serta positif.",
            "Sudah baik dipertahan kan dan di tingkatkan"
        ],
        "constructive": [
            "Adanya kelas khusus bagi anak-anak yang masuk inklusi",
            "Diberikan waktu khusus dan lebih terjadwal lagi, saat pendampingan supaya lebih maksimal dalam memahami murid khusus.",
            "Perlu dilakukan asesmen awal secara menyeluruh untuk mengidentifikasi siswa yang berpotensi memiliki kebutuhan khusus agar layanan pembelajaran dapat diberikan secara tepat.",
            "Empati yang diberikan sudah bagus, namun pendampingan harap ditingkatkan",
            "Ada buku atau materi khusus untuk siswa Inklusi.",
            "Lebih ditingkatkan lagi",
            "Mohon ditingkatkan",
            "GPK hendaknya konsisten , terjadwal dan teratur dalam pendampingan ke lembaga"
        ]
    },
    {
        "name": "Dian Agestiningsih, S.Pd,  M.Pd",
        "respondents": 7,
        "schools": [
            "SDN BULU 03",
            "Sd n kedungrejo 02",
            "SD NEGERI BULU 03",
            "SD Negeri Pulerejo 03",
            "SDN KEDUNGBANTENG 02",
            "Pilangkenceng",
            "SD N Pilangkenceng 01"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.14,
            "Indikator_2": 3.86,
            "Indikator_3": 3.86,
            "Indikator_4": 3.86,
            "Indikator_5": 3.86,
            "Indikator_6": 3.71,
            "Indikator_7": 4.29,
            "Indikator_8": 4,
            "Indikator_9": 3.71,
            "Indikator_10": 3.86,
            "Indikator_11": 4.14,
            "Indikator_12": 4.14,
            "Indikator_13": 4.14,
            "Indikator_14": 3.71,
            "Indikator_15": 4.14,
            "Indikator_16": 4,
            "Indikator_17": 4.14,
            "Indikator_18": 4,
            "Indikator_19": 4.29,
            "Indikator_20": 4.14,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4.29
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sudah baik mohon lanjutkan sesuai program",
            "Sebaiknya kunjungan GPK ke sekolah dapat rutin paling tidak 2 minggu sekali. Sehingga pembelajaran inklusi dapat konsisten dan berkelanjutan sesuai kebutuhan dan perkembangan peserta didik.",
            "Semoga ke depannya tersedia waktu khusus bagi guru kelas dan GPK untuk duduk bersama menyusun modul serta media pembelajaran yang sesuai kebutuhan siswa. Selain itu, diharapkan adanya jadwal pendampingan di kelas yang terjadwal rutin dan berkelanjutan agar dapat memberikan pendampingan yg optimal bagi siswa inklusi."
        ],
        "constructive": [
            "Untuk periode berikutnya, perlu ditambahkan observasi langsung oleh ahli (psikolog/ortopedagog) sebagai pelengkap survei kuesioner agar hasil penilaian lebih objektif dan mendalam secara menyelurh",
            "Diharapkan ada jadwal khusus dengan hari yang telah ditentukan untuk pelaksanaan pendampingan",
            "GPK harus lebih konsisten dalam pendampingan dan lebih intensif bekerja sama dengan guru kelas.",
            "Agar lebih aktif mengisi di komunitas belajar tentang pendidikan inklusi"
        ]
    },
    {
        "name": "Edy Okto Herwanto, S. Pd. SD",
        "respondents": 3,
        "schools": [
            "SDN Munggut 01",
            "SDN Tempursar 02",
            "Sdn Tempursari 02"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 4,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 4,
            "Indikator_6": 4,
            "Indikator_7": 4,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4,
            "Indikator_12": 4,
            "Indikator_13": 4,
            "Indikator_14": 4,
            "Indikator_15": 4,
            "Indikator_16": 4,
            "Indikator_17": 4.33,
            "Indikator_18": 4.33,
            "Indikator_19": 4,
            "Indikator_20": 4,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [],
        "constructive": [
            "Mohon pendampingan lebih intens",
            "Semoga waktu pendampingan lebih bs ditingkatkan",
            "Anak yg berkebutuhan khusus perlu guru pendamping yg khusus juga."
        ]
    },
    {
        "name": "Emilia Julaika,S.Pd, M.Pd",
        "respondents": 4,
        "schools": [
            "SDN DOLOPO 03",
            "SDN Bader 03.",
            "SDN BADER 03",
            "SDN BADER 02"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.25,
            "Indikator_2": 4.25,
            "Indikator_3": 4.25,
            "Indikator_4": 4.25,
            "Indikator_5": 4.25,
            "Indikator_6": 4.25,
            "Indikator_7": 4.25,
            "Indikator_8": 4.25,
            "Indikator_9": 4.25,
            "Indikator_10": 4.25,
            "Indikator_11": 4.5,
            "Indikator_12": 4.25,
            "Indikator_13": 4.25,
            "Indikator_14": 4.25,
            "Indikator_15": 4.25,
            "Indikator_16": 4.25,
            "Indikator_17": 4.25,
            "Indikator_18": 4.25,
            "Indikator_19": 4.25,
            "Indikator_20": 4.25,
            "Indikator_21": 4.25,
            "Indikator_22": 4.25,
            "Indikator_23": 4.25
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Pelayanan GPK sudah baik dan terus dilanjutkan berkesinambungan ."
        ],
        "constructive": [
            "Lebih ditingkatkan",
            "GPK diperbanyak sehingga tdk dobel beberapa sekolah",
            "Sudah sesuai dengan peran beliau selaku GPK."
        ]
    },
    {
        "name": "Febri Tri Marthadiputri,S.Pd.SD",
        "respondents": 9,
        "schools": [
            "SDN DOLOPO 02",
            "SDN Suluk 02",
            "DINDIK",
            "SDN KEBONSARI 02",
            "SDN Dolopo 01",
            "SD NEGERI CANDIMULYO 01",
            "SDN CANDIMULYO 01"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.56,
            "Indikator_2": 4.78,
            "Indikator_3": 4.56,
            "Indikator_4": 4.56,
            "Indikator_5": 4.44,
            "Indikator_6": 4.44,
            "Indikator_7": 4.67,
            "Indikator_8": 4.67,
            "Indikator_9": 4.56,
            "Indikator_10": 4.56,
            "Indikator_11": 4.67,
            "Indikator_12": 4.56,
            "Indikator_13": 4.56,
            "Indikator_14": 4.44,
            "Indikator_15": 4.56,
            "Indikator_16": 4.56,
            "Indikator_17": 4.56,
            "Indikator_18": 4.56,
            "Indikator_19": 4.56,
            "Indikator_20": 4.67,
            "Indikator_21": 4.56,
            "Indikator_22": 4.56,
            "Indikator_23": 4.56
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sangat bermanfaat dan membantu.",
            "Sudah cukup bagus dan bisa dilanjutkan",
            "Dampaknya sangat baik dan perlu dilanjutkan",
            "Lanjutkan program GPK karena sangat membantu sekolah dalam membimbing ABK",
            "semoga program ini terus berjalan dan berkelanjutan"
        ],
        "constructive": [
            "1.Mohon pertemuan ditambah 3× dalam seminggu.\n2.mohon durasinya pembelajaranya ditambah.\n3. Kami mohon GPK jangan di ganti  tetep bu FEBRI  MARTADINATA PUTRI",
            "1.Mohon jam pertemuanya ditambah 3× perminggu\n2.durasinya ditambah\n3. Mohon GPK jangan diganti tetep bu FEBRI TRI MARTHADIPUTRI \nuntuk kec KEBONSARI\nMATUR NUWUN",
            "Mohon untuk menambah jam kunjungannya",
            "Lebih ditambahkan durasi pembelajaran kedepanya sehingga murid yang berkebutuhan khusus bisa mendapatkan pendampingan lebih maksimal"
        ]
    },
    {
        "name": "Fudak Winduko, S.H, M.Pd.",
        "respondents": 15,
        "schools": [
            "SDN KLUMUTAN 01",
            "SDN PURWOSARI 01",
            "SDN BABADAN 01",
            "SDN Plumpungrejo 02",
            "SD NEGERI KEBONAGUNG 02",
            "SDN Ngadirejo 02",
            "-",
            "SDN BANGUNSARI 01",
            "SDN SIDOMULYO 01",
            "SDN WONOASRI 02",
            "SDN PLUMPUNGREJO 02",
            "SDN PURWOSARI 02",
            "SDn Krajan 02",
            "SDN KRAJAN 02"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.73,
            "Indikator_2": 4.73,
            "Indikator_3": 4.67,
            "Indikator_4": 4.33,
            "Indikator_5": 4.67,
            "Indikator_6": 4.4,
            "Indikator_7": 4.8,
            "Indikator_8": 4.53,
            "Indikator_9": 4.53,
            "Indikator_10": 4.6,
            "Indikator_11": 4.8,
            "Indikator_12": 4.73,
            "Indikator_13": 4.6,
            "Indikator_14": 4.27,
            "Indikator_15": 4.67,
            "Indikator_16": 4.6,
            "Indikator_17": 4.6,
            "Indikator_18": 4.67,
            "Indikator_19": 4.6,
            "Indikator_20": 4.53,
            "Indikator_21": 4.53,
            "Indikator_22": 4.6,
            "Indikator_23": 4.6
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sudah bagus dan bertanggung jawab akan tugasnya, semoga kedepan lebih baik lagi dalam mendampingi anak-anak yang berkebutuhan kusus, dan kususnya di sekolah saya. Agar mereka dapat berkembang dan kami sebagai pendidik di sekolah bisa memahami langkah apa yang harus diambil ketika anak berkebutuhan kusus di sekolah kami membutuhkan bantuan atau ketika mereka tantrum.",
            "Sudah baik dan lanjutkan sebagai guru GPK",
            "Sebaiknya ada tindak lanjut yang lebih teratur, jadwal bimbingan dipersering lagi",
            "GPK sudah melaksanakan pendampingan dengan sangat baik dan memberikan pelayanan sesuai dengan kebutuhan siswa. semoga bisa trus menjalankan peranya dan menambah waktu pendampingan.",
            "Melibatkan orang tua wali murid untuk mendiskusikan tujuan, kemajuan, dan tantangan yang dihadapi siswa baik di sekolah maupun di rumah"
        ],
        "constructive": [
            "Bapak Fudak sangat berkompeten dalam bidang pengembangan media pembelajaran untuk peserta didik berkebutuhan khusus",
            "GPK sangat efektif untuk menangani ABK di sekolah, sehingga setiap anak mendapatkan hak sesuai kemampuannya.",
            "Frekuensi jadwal pendampingan terhadap siswa perlu ditambah lagi",
            "Mohon untuk durasi pendampingan ditambah",
            "Mohon untuk waktu pelaksanaan pendampingan ditambah jamnya.",
            "Mohon jadwal bisa rutin, supaya pihak sekolah bisa menyiapkan anak\" yang jarang masuk. Sehingga anak\" bisa bertatap muka dengan GPK Semua. Sedianya jadwal lebih sering, Karena ABK di SDN PURWOSARI 02 ada 4 anak. Terimakasih atas perhatiannya.",
            "Sangat terbantu atas kunjungan & bimbingan dari GPK terkait pembelajaran inklusi di sekolah saya, jadi mohon untuk jadwalnya lebih rutin & terstruktur lagi, agar siswa ABK saya lebih bisa mendapat bimbingan secara konsisten dari GPK.",
            "Saya dapat belajar dan mendapatkan ilmu yang bermanfaat dari beliau sehingga pengetahuan saya terkait ABK bertambah"
        ]
    },
    {
        "name": "Gevi Suci Fitria Wulandari, A.M.P",
        "respondents": 5,
        "schools": [
            "SDN Bongsopotro01",
            "SDN KLUMUTAN 01",
            "SDN SUKOREJO 01",
            "SDN SUMBERBENDO 04",
            "SDN BENER 02"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4.4,
            "Indikator_2": 4.2,
            "Indikator_3": 4.2,
            "Indikator_4": 4.4,
            "Indikator_5": 4.2,
            "Indikator_6": 4.4,
            "Indikator_7": 4.4,
            "Indikator_8": 4.4,
            "Indikator_9": 4.4,
            "Indikator_10": 4.4,
            "Indikator_11": 4.4,
            "Indikator_12": 4.4,
            "Indikator_13": 4.4,
            "Indikator_14": 4,
            "Indikator_15": 4.2,
            "Indikator_16": 4,
            "Indikator_17": 4.4,
            "Indikator_18": 4.4,
            "Indikator_19": 4.4,
            "Indikator_20": 4.2,
            "Indikator_21": 4.2,
            "Indikator_22": 4.4,
            "Indikator_23": 4.6
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sudah baik dan profesional dalam pendampingan anak meskipun baru satu kali datang",
            "BAIK DAN TERBUKA DALAM MENYAMPAIKAN PENDAPAT",
            "Sangat baik"
        ],
        "constructive": [
            "Bu Gevi sangat sabar dan empatik",
            "mohon untuk ditambah sesi pertemuannya agar anak didik kami bisa lebih merasakan manfaatnya"
        ]
    },
    {
        "name": "Heny Sulistyo Rini, S.Pd, M.Pd",
        "respondents": 2,
        "schools": [
            "SMP N 2 Dolopo",
            "SMPN Satu Atap Gemarang"
        ],
        "roles": [
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 3.5,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 3.5,
            "Indikator_6": 3.5,
            "Indikator_7": 4,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4,
            "Indikator_12": 3.5,
            "Indikator_13": 3.5,
            "Indikator_14": 3.5,
            "Indikator_15": 4,
            "Indikator_16": 3.5,
            "Indikator_17": 3.5,
            "Indikator_18": 3.5,
            "Indikator_19": 3.5,
            "Indikator_20": 3.5,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Trus dilanjutkan",
            "GPK sangat di harapkan untuk membantu anak berkebutuhan khusus"
        ],
        "constructive": []
    },
    {
        "name": "Hesti Agustin Rahayu",
        "respondents": 4,
        "schools": [
            "SMPN 1 DAGANGAN",
            "SMPN 1 Dagangan",
            "SMPN 2 Kebonsari Kabupaten Madiun Jawa Timur",
            "Smpn 2 kebonsari"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.25,
            "Indikator_2": 4.25,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 4.25,
            "Indikator_6": 4,
            "Indikator_7": 4.25,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4.25,
            "Indikator_12": 4,
            "Indikator_13": 4,
            "Indikator_14": 4,
            "Indikator_15": 4,
            "Indikator_16": 4,
            "Indikator_17": 4,
            "Indikator_18": 4.25,
            "Indikator_19": 4,
            "Indikator_20": 4,
            "Indikator_21": 4.25,
            "Indikator_22": 4.25,
            "Indikator_23": 4
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [],
        "constructive": [
            "Lebih ditingkatkan lagi dan ada program yg berkesinambungan",
            "Selalu Koordinasi dengan Kepala Sekolah,Wakasek Kurikulum,Wali kelas dan lebih utamanya Guru BK",
            "Selalu koordinasi dengan KS , kurikulum guru kelas dan guru Bk"
        ]
    },
    {
        "name": "Intan Permatasari, S.PdI,M.Pd",
        "respondents": 6,
        "schools": [
            "Jl.Raya Putat No.30 Desa Putat",
            "SDN KERTOSARI 01",
            "SMPN 2 Sawahan",
            "SMPN 2 SAWAHAN",
            "SMP PSM 3 BAKUR",
            "SMP Negeri 1 Jiwan"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 4.17,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 3.83,
            "Indikator_6": 4,
            "Indikator_7": 4.17,
            "Indikator_8": 4.17,
            "Indikator_9": 4,
            "Indikator_10": 4.17,
            "Indikator_11": 4,
            "Indikator_12": 3.83,
            "Indikator_13": 4,
            "Indikator_14": 3.83,
            "Indikator_15": 3.83,
            "Indikator_16": 4,
            "Indikator_17": 3.67,
            "Indikator_18": 4,
            "Indikator_19": 4,
            "Indikator_20": 4,
            "Indikator_21": 4,
            "Indikator_22": 4.17,
            "Indikator_23": 4.17
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Lebih baik lagi klo sering mendangpinl siswa  supaya lebih baik dan semangat lagi"
        ],
        "constructive": [
            "Lebih ditingkatkan lagi",
            "Perlunya diklat atau webinar",
            "Sudah aktif , dipertahankan dan ditingkatkan",
            "Mohon untuk terus mendampingi guru dalam membuat atau menyusun program individual",
            "Waktu yg diberikan dalam memberikan layanan ke sekolah masih sangat kurang"
        ]
    },
    {
        "name": "Mutin Kartika Dewi, S.Pd.SD, M.Pd",
        "respondents": 6,
        "schools": [
            "SDN BATOK 01",
            "SD NEGERI BALEREJO 02",
            "SDN DURENAN 02",
            "SDN Sugihwaras 08",
            "SDN SUMBERBENING 01",
            "SDN SUGIHWARAS 02"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.17,
            "Indikator_2": 3.83,
            "Indikator_3": 4.17,
            "Indikator_4": 3.83,
            "Indikator_5": 4,
            "Indikator_6": 4.17,
            "Indikator_7": 4.33,
            "Indikator_8": 4.33,
            "Indikator_9": 4.17,
            "Indikator_10": 4.5,
            "Indikator_11": 4.33,
            "Indikator_12": 4.17,
            "Indikator_13": 4.17,
            "Indikator_14": 4.17,
            "Indikator_15": 4.33,
            "Indikator_16": 4.33,
            "Indikator_17": 4.5,
            "Indikator_18": 4.33,
            "Indikator_19": 4.17,
            "Indikator_20": 4,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4.17
        },
        "scores_low_pct": {
            "Indikator_1": 16.67,
            "Indikator_2": 16.67,
            "Indikator_3": 16.67,
            "Indikator_4": 16.67,
            "Indikator_5": 16.67,
            "Indikator_6": 16.67,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 16.67,
            "Indikator_20": 16.67,
            "Indikator_21": 16.67,
            "Indikator_22": 16.67,
            "Indikator_23": 16.67
        },
        "low_details": [
            {
                "indicator": "Indikator_1",
                "label": "Memahami Kebutuhan",
                "score": 2
            },
            {
                "indicator": "Indikator_2",
                "label": "Media Layak",
                "score": 2
            },
            {
                "indicator": "Indikator_3",
                "label": "Media Membantu",
                "score": 2
            },
            {
                "indicator": "Indikator_4",
                "label": "Strategi Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_5",
                "label": "Hak Belajar",
                "score": 2
            },
            {
                "indicator": "Indikator_6",
                "label": "Konsistensi",
                "score": 2
            },
            {
                "indicator": "Indikator_19",
                "label": "Kepuasan",
                "score": 2
            },
            {
                "indicator": "Indikator_20",
                "label": "Bantu Inklusi",
                "score": 2
            },
            {
                "indicator": "Indikator_21",
                "label": "Layanan Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_22",
                "label": "Iklim Sekolah",
                "score": 2
            },
            {
                "indicator": "Indikator_23",
                "label": "Rekomendasi",
                "score": 2
            }
        ],
        "positive": [
            "Sangat kompeten dalam menyesuaikan materi pelajaran dengan kebutuhan individu siswa. Kehadiran GPK sangat membantu guru kelas dan siswa dalam mencapai target pembelajaran inklusif secara optimal.",
            "Sebaiknya dilanjutkan kembali pembelajaran inklusi nya"
        ],
        "constructive": [
            "Gunakan metode yang bervariasi dan menarik",
            "Sekolah sudah sangat terbantu dengan adanya GPK untuk pendampingan anak inklusi,sehingga anak tersebut semakin paham akan dunia sekolah.Dan diharapkan GPK terus memantau perkembangan anak tersebut.",
            "Demi keberhasilan utk menangani peserta didik inklusif mohon kepada GPK untuk sering sering berkunjung ke lembaga/SD yg mempunyai anak inklusif minimal 3 bln sekali untuk mengetahui perkembangan anak tsb sehingga dpt mengatasi permasalahan dlm hal menangani anak inklusif. Terimakasih",
            "Lebih tingkatkan lagi"
        ]
    },
    {
        "name": "Nanin Retiana, S.Pd",
        "respondents": 2,
        "schools": [
            "SMPN 2 Dolopo",
            "SMPN 2 Pilangkenceng"
        ],
        "roles": [
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 3.5,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 4,
            "Indikator_6": 4.5,
            "Indikator_7": 4,
            "Indikator_8": 4.5,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4,
            "Indikator_12": 3.5,
            "Indikator_13": 4.5,
            "Indikator_14": 3.5,
            "Indikator_15": 4,
            "Indikator_16": 4.5,
            "Indikator_17": 4,
            "Indikator_18": 4.5,
            "Indikator_19": 4,
            "Indikator_20": 4.5,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4.5
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Lebih ditingkatkan lebih baik lagi"
        ],
        "constructive": [
            "Dalam pelaksanaannya masih belum maksimal,mohon adanya guru pembimbing khusus."
        ]
    },
    {
        "name": "Ni Sekar Ayu Agvitra Mahardi",
        "respondents": 10,
        "schools": [
            "SMPN 3 Mejayan",
            "SDN SUGIHWARAS 04",
            "SMP N 3 SARADAN",
            "SMP N 1 Saradan",
            "SMP N 1 SARADAN",
            "SMP Negeri 1 Mejayan",
            "SMPN 2 SARADAN",
            "SMP NEGERI 1 MEJAYAN"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4.5,
            "Indikator_2": 4.3,
            "Indikator_3": 4.3,
            "Indikator_4": 4.4,
            "Indikator_5": 4.4,
            "Indikator_6": 4.4,
            "Indikator_7": 4.6,
            "Indikator_8": 4.4,
            "Indikator_9": 4.2,
            "Indikator_10": 4.4,
            "Indikator_11": 4.4,
            "Indikator_12": 4.4,
            "Indikator_13": 4.4,
            "Indikator_14": 4.3,
            "Indikator_15": 4.5,
            "Indikator_16": 4.4,
            "Indikator_17": 4.3,
            "Indikator_18": 4.4,
            "Indikator_19": 4.5,
            "Indikator_20": 4.5,
            "Indikator_21": 4.4,
            "Indikator_22": 4.5,
            "Indikator_23": 4.6
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Pendampingan sebaiknya bersifat fleksibel, menggunakan strategi yang disesuaikan dengan kemampuan dan gaya belajar siswa",
            "Sudah sangat baik dan responsiv",
            "Bisa dilanjutkan",
            "GPK di sekolah kami sudah melaksanakan tugas dengan baik dan bertanggung jawab. Meskipun dengan segala keterbatasan ilmu dan dengan melaksanakan kewajiban utama di sekolah kami. Harapannya GPK mendapatkan ilmu yang lebih banyak sehingga dapat mendampingi siswa berkebutuhan khusus dengan tingkatan yang lebih berat.",
            "GPK sudah berusaha dan bertanggungjawab atas tugas yang diberikan dengan keterbatasan yang ada. Semoga kedepannya ada pendalaman materi lagi agar pembelajaran untuk siswa inklusi bisa berjalan semakin lancar dan baik."
        ],
        "constructive": [
            "Hendaknya datang ke sekolah secara berkala dan terjadwal",
            "SELURUH GURU KELAS PERLU DILIBATKAN DALAM PELAYANAN PDBK",
            "PERLU DILAKUKAN SOSIALISASI JUGA KEPADA GURU LAIN DAN SELURUH STAF TENTANG PELAYANAN PDBK",
            "Perbanyak kolaborasi dengan guru mata pelajaran dan Bangun komunikasi positif dengan orang tua"
        ]
    },
    {
        "name": "Prastyo Budiningsih, S.Pd.SD, M.Pd",
        "respondents": 3,
        "schools": [
            "SD N SARENG 02",
            "SDN Sangen 01"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 3,
            "Indikator_3": 3,
            "Indikator_4": 3.33,
            "Indikator_5": 3.33,
            "Indikator_6": 2.67,
            "Indikator_7": 4.33,
            "Indikator_8": 3.33,
            "Indikator_9": 2.67,
            "Indikator_10": 3.33,
            "Indikator_11": 3.33,
            "Indikator_12": 4.33,
            "Indikator_13": 4.33,
            "Indikator_14": 2.67,
            "Indikator_15": 3.33,
            "Indikator_16": 3.33,
            "Indikator_17": 4,
            "Indikator_18": 3.33,
            "Indikator_19": 3,
            "Indikator_20": 3.33,
            "Indikator_21": 3.33,
            "Indikator_22": 3.33,
            "Indikator_23": 4.67
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 33.33,
            "Indikator_5": 0,
            "Indikator_6": 66.67,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 66.67,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 66.67,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 33.33,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [
            {
                "indicator": "Indikator_4",
                "label": "Strategi Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_6",
                "label": "Konsistensi",
                "score": 2
            },
            {
                "indicator": "Indikator_9",
                "label": "Akademik",
                "score": 2
            },
            {
                "indicator": "Indikator_14",
                "label": "Susun PPI",
                "score": 2
            },
            {
                "indicator": "Indikator_19",
                "label": "Kepuasan",
                "score": 2
            }
        ],
        "positive": [
            "Sudah baik dan sangat membantu"
        ],
        "constructive": [
            "Intensitas pendampingan lebih ditingkatkan",
            "Pendampingan dalam satu semester tdk hanya \nsekali tetapi diharapkan sebulan sekali.( berkala)"
        ]
    },
    {
        "name": "Retno Saraswati,S.Pd, M.Pd",
        "respondents": 1,
        "schools": [
            "SMP Negeri 2 Pilangkenceng"
        ],
        "roles": [
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 3,
            "Indikator_3": 3,
            "Indikator_4": 4,
            "Indikator_5": 3,
            "Indikator_6": 3,
            "Indikator_7": 4,
            "Indikator_8": 3,
            "Indikator_9": 3,
            "Indikator_10": 3,
            "Indikator_11": 4,
            "Indikator_12": 4,
            "Indikator_13": 3,
            "Indikator_14": 3,
            "Indikator_15": 4,
            "Indikator_16": 4,
            "Indikator_17": 4,
            "Indikator_18": 3,
            "Indikator_19": 4,
            "Indikator_20": 3,
            "Indikator_21": 3,
            "Indikator_22": 4,
            "Indikator_23": 4
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [],
        "constructive": [
            "Perlu menambah jadwal pertemuan dengan siswa berkebutuhan, sehingga hasil lyang diharapkan ebih maksimal"
        ]
    },
    {
        "name": "Rinti Pujiastuti, S.Pd, M.Pd",
        "respondents": 11,
        "schools": [
            "SDN Jetis",
            "SDN Ngranget",
            "SDN BAKUR 01",
            "SDN Mruwak 01",
            "Sdn Mruwak 01",
            "SDN mruwak 03",
            "-",
            "SDN JETIS 01",
            "SDN MRUWAK 03",
            "SDN Prambon"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.64,
            "Indikator_2": 4.45,
            "Indikator_3": 4.55,
            "Indikator_4": 4.45,
            "Indikator_5": 4.64,
            "Indikator_6": 4.73,
            "Indikator_7": 4.73,
            "Indikator_8": 4.55,
            "Indikator_9": 4.45,
            "Indikator_10": 4.45,
            "Indikator_11": 4.73,
            "Indikator_12": 4.82,
            "Indikator_13": 4.73,
            "Indikator_14": 4.27,
            "Indikator_15": 4.73,
            "Indikator_16": 4.64,
            "Indikator_17": 4.64,
            "Indikator_18": 4.82,
            "Indikator_19": 4.45,
            "Indikator_20": 4.45,
            "Indikator_21": 4.64,
            "Indikator_22": 4.45,
            "Indikator_23": 4.64
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Pastikan program berkelanjutan",
            "Adanya GPK sangat membantu kami sebagai guru umum untuk tetap melaksanakan pembelajaran yang efektif bagi anak yang berkebutuhan khusus, tetap semangat untuk mendampingi anak didik",
            "Sudah sangat baik dalam mendampingi peserta didik yang berkebutuhan khusus 👍",
            "Semoga bisa lebih baik dan konsisten dalam pendampingan",
            "Pelatihan berkelanjutan bagi GPK yang berfokus pada strategi pengajaran adaptif, inklusif, dan ketrampilan merancang materi yang dapat diakses oleh semua siswa.",
            "Peran sebagai guru pendamping inklusi sangat berharga. Dedikasi anda membuka pintu kesempatan bagi siswa untuk mencapai potensi penuh mereka. Teruslah bersemangat, berempati, dan berinovasi dalam pendekatan anda.",
            "Dengan adanya pendidikan inklusi di sekolah serta adanya peran GPK sangat membantu guru dalam memberikan pelayanan pendidikan di sekolah inklusi",
            "Semoga lebih baik"
        ],
        "constructive": [
            "Untuk jadwal dibuat  lebih sering",
            "GPK sudah sangat sesuai menjalankan pendampingannya terhadap Anak Berkebutuhan Khusus di Sekolah SDN Mruwak 01",
            "Pendampingan lbh rutin misal seminggu 2x atau anak ABK pendampingannya dijadikan 1 lokasi se kecamatan biar efektif dan efesien, terima kasih banyak"
        ]
    },
    {
        "name": "Risa Yuliana Dewi, S.Kom",
        "respondents": 6,
        "schools": [
            "SDN KUWIRAN 02",
            "SDN KARE 06",
            "Dinas Pendidikan dan Kebudayaan",
            "SDIT Adzkia"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.17,
            "Indikator_2": 4,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 4,
            "Indikator_6": 4,
            "Indikator_7": 4,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 3.83,
            "Indikator_12": 4,
            "Indikator_13": 4,
            "Indikator_14": 3.83,
            "Indikator_15": 3.83,
            "Indikator_16": 3.83,
            "Indikator_17": 3.83,
            "Indikator_18": 3.83,
            "Indikator_19": 4,
            "Indikator_20": 4,
            "Indikator_21": 3.83,
            "Indikator_22": 4,
            "Indikator_23": 3.83
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 16.67,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 16.67,
            "Indikator_15": 16.67,
            "Indikator_16": 16.67,
            "Indikator_17": 16.67,
            "Indikator_18": 16.67,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 16.67,
            "Indikator_22": 16.67,
            "Indikator_23": 16.67
        },
        "low_details": [
            {
                "indicator": "Indikator_11",
                "label": "Kerjasama Guru",
                "score": 2
            },
            {
                "indicator": "Indikator_14",
                "label": "Susun PPI",
                "score": 2
            },
            {
                "indicator": "Indikator_15",
                "label": "Tanggung Jawab",
                "score": 2
            },
            {
                "indicator": "Indikator_16",
                "label": "Disiplin",
                "score": 2
            },
            {
                "indicator": "Indikator_17",
                "label": "Profesional",
                "score": 2
            },
            {
                "indicator": "Indikator_18",
                "label": "Terbuka Evaluasi",
                "score": 2
            },
            {
                "indicator": "Indikator_21",
                "label": "Layanan Sesuai",
                "score": 2
            },
            {
                "indicator": "Indikator_22",
                "label": "Iklim Sekolah",
                "score": 2
            },
            {
                "indicator": "Indikator_23",
                "label": "Rekomendasi",
                "score": 2
            }
        ],
        "positive": [
            "GPK udah baik pelaksanaannya mohon dipertahankan dan ditingkatkan",
            "Guru GPK sudah baik, mohon ditingkatkan lagi     dalam pendampingannya",
            "Tetap semangat dalam pendampingan dan Optimis ,memberkan pelayanan terbaik untuk anak-anak kita",
            "Semoga pendampingan khusus untuk ABK berlangsung secara rutin dan berkelanjutan."
        ],
        "constructive": [
            "Guru GPK waktu datang ke SD baru 2x belum menerapkan strategi dan penerapan inklusi ke anak langsung",
            "Lebih cepat. Karena GPK datang, anak yg terdata sudah lulus."
        ]
    },
    {
        "name": "Rita Kasturiani, S.H",
        "respondents": 2,
        "schools": [
            "SD Negeri Wonorejo 01",
            "SDN WONOREJO 01"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 4,
            "Indikator_3": 4.5,
            "Indikator_4": 4,
            "Indikator_5": 4.5,
            "Indikator_6": 3,
            "Indikator_7": 4,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4,
            "Indikator_12": 4,
            "Indikator_13": 4,
            "Indikator_14": 3.5,
            "Indikator_15": 4,
            "Indikator_16": 3,
            "Indikator_17": 4,
            "Indikator_18": 4,
            "Indikator_19": 3.5,
            "Indikator_20": 4,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 50,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 50,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [
            {
                "indicator": "Indikator_6",
                "label": "Konsistensi",
                "score": 2
            },
            {
                "indicator": "Indikator_16",
                "label": "Disiplin",
                "score": 2
            }
        ],
        "positive": [
            "untuk pendampingan mohon dilakukan secara konsisten dan berkelanjutan sebab sampai saat ini baru sekali didampingi"
        ],
        "constructive": [
            "Terima kasih untuk guru pendamping"
        ]
    },
    {
        "name": "Sri Wiji Lestari",
        "respondents": 2,
        "schools": [
            "SDN GLONGGONG 04",
            "SDN BOLO 01"
        ],
        "roles": [
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4,
            "Indikator_2": 4,
            "Indikator_3": 4,
            "Indikator_4": 4,
            "Indikator_5": 4,
            "Indikator_6": 4,
            "Indikator_7": 4,
            "Indikator_8": 4,
            "Indikator_9": 4,
            "Indikator_10": 4,
            "Indikator_11": 4,
            "Indikator_12": 4,
            "Indikator_13": 4,
            "Indikator_14": 3.5,
            "Indikator_15": 4,
            "Indikator_16": 4.5,
            "Indikator_17": 4.5,
            "Indikator_18": 4,
            "Indikator_19": 4,
            "Indikator_20": 4.5,
            "Indikator_21": 4.5,
            "Indikator_22": 4,
            "Indikator_23": 4.5
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Sudah baik dan perlu peningkatan",
            "Kinerja sudah cukup baik"
        ],
        "constructive": []
    },
    {
        "name": "Sulasih, S.Pd., M.Pd.",
        "respondents": 2,
        "schools": [
            "SMPN 2 BALEREJO",
            "SMPN 2;Balerejo"
        ],
        "roles": [
            "Guru Kelas",
            "Kepala Sekolah"
        ],
        "scores_ikt": {
            "Indikator_1": 4.5,
            "Indikator_2": 4.5,
            "Indikator_3": 4.5,
            "Indikator_4": 4.5,
            "Indikator_5": 4.5,
            "Indikator_6": 4.5,
            "Indikator_7": 4.5,
            "Indikator_8": 4.5,
            "Indikator_9": 4.5,
            "Indikator_10": 4.5,
            "Indikator_11": 4.5,
            "Indikator_12": 4.5,
            "Indikator_13": 4.5,
            "Indikator_14": 4.5,
            "Indikator_15": 4.5,
            "Indikator_16": 4.5,
            "Indikator_17": 4.5,
            "Indikator_18": 4.5,
            "Indikator_19": 4.5,
            "Indikator_20": 4,
            "Indikator_21": 4,
            "Indikator_22": 4,
            "Indikator_23": 4.5
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Lanjutkan pelayanan pendampingan siswa berkebutuhan khusus."
        ],
        "constructive": [
            "Untuk terus menjalankan perannya dan selalu bertanggung jawab"
        ]
    },
    {
        "name": "Suprihadi, S.Pd, M.Pd",
        "respondents": 16,
        "schools": [
            "SDN Banaran 02",
            "SDN Sumberejo 02",
            "SDN SENDANGREJO",
            "SDN DIMONG 01",
            "SDN Bagi 03",
            "SD N Dimong 01",
            "SD N Bagi 01",
            "SDN Tanjungrejo 01",
            "SDN Betek",
            "SD N BAGI 01",
            "SDN SIRAPAN 02",
            "-",
            "SD N BAGI 02",
            "SDN NGLAMES 01",
            "SDN KLANGON 01"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas",
            "Pengawas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.44,
            "Indikator_2": 4.38,
            "Indikator_3": 4.25,
            "Indikator_4": 4.5,
            "Indikator_5": 4.38,
            "Indikator_6": 4.31,
            "Indikator_7": 4.5,
            "Indikator_8": 4.38,
            "Indikator_9": 4.38,
            "Indikator_10": 4.31,
            "Indikator_11": 4.56,
            "Indikator_12": 4.31,
            "Indikator_13": 4.38,
            "Indikator_14": 4.19,
            "Indikator_15": 4.63,
            "Indikator_16": 4.56,
            "Indikator_17": 4.44,
            "Indikator_18": 4.5,
            "Indikator_19": 4.63,
            "Indikator_20": 4.44,
            "Indikator_21": 4.25,
            "Indikator_22": 4.44,
            "Indikator_23": 4.5
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "Lanjutkan",
            "Pendampingan yang telah dilakukan oleh GPK sangat membantu sekolah dalam menangani anak inklusi",
            "Ketika melakukan pendampingan alangkah lebih baik GPK membawakan media pembelajaran konkret yang menarik untuk peserta didik disabilitas",
            "Sangat baik dan mohon dilanjutkan",
            "Program pendampingan ini sangat bermanfaat bagi anak ABK. Dengan adanya pendampingan yang konsisten anak ABK lebih bisa mandiri dan menjadi anak yang berkarakter .  Lanjutkan !!!",
            "Sangat puas dengan pendampingan Bapak Suprihadi, karena beliau memberikan kesempatan untuk konsultasi tidak berbatas waktu.",
            "Sudah baik semoga kedepannya lebih baik lagi",
            "Sudah sesuai dan tolong dilanjutkan pendampingannya. Karena kami sebagai guru kelas butuh ide2 dalam mengajar anak2 yang berkebutuhan khusus tersebut. Terimakasih",
            "Sdh baik semua",
            "GPK kami sangat mendukung dan membantu mendampingi guru kelas dan peserta didik yang berkebutuhan khusus.",
            "Harapannya ada pendampingan secara berkelanjutan."
        ],
        "constructive": [
            "Kami mohon pendampingan rutin dan terjadwal.\n Ketika pendampingan membawa media pembelajaran konkrit yang menarik dan menyenangkan untuk peserta didik disabilitas.",
            "GPK mungkin bisa lebih banyak mereferensikan alat bantu ajar agar anak tidak gampang bosan",
            "Lakukan asesmen pelatihan dan lokakarya terkini mengenai berbagai jenis disabilitas.",
            "Tingkatkan terus GPK"
        ]
    },
    {
        "name": "Yeni Sulistyaningrum. S.Pd,M.Pd",
        "respondents": 9,
        "schools": [
            "SDN Klumutan 07",
            "SDN Kedungrejo 02",
            "SD NEGERI SIMO 01",
            "SD NEGERI BALEREJO 02",
            "SDN SIDOREJO 01",
            "sdn banaran",
            "SDN GARON 01",
            "SDN Garon 01"
        ],
        "roles": [
            "Kepala Sekolah",
            "Guru Kelas"
        ],
        "scores_ikt": {
            "Indikator_1": 4.22,
            "Indikator_2": 4.11,
            "Indikator_3": 4.22,
            "Indikator_4": 4.11,
            "Indikator_5": 4.11,
            "Indikator_6": 3.89,
            "Indikator_7": 4.33,
            "Indikator_8": 4.33,
            "Indikator_9": 4.11,
            "Indikator_10": 4.22,
            "Indikator_11": 4.11,
            "Indikator_12": 4.11,
            "Indikator_13": 4.11,
            "Indikator_14": 4,
            "Indikator_15": 4.33,
            "Indikator_16": 4.11,
            "Indikator_17": 4.33,
            "Indikator_18": 4.33,
            "Indikator_19": 4.22,
            "Indikator_20": 4.33,
            "Indikator_21": 4.33,
            "Indikator_22": 4.33,
            "Indikator_23": 4.33
        },
        "scores_low_pct": {
            "Indikator_1": 0,
            "Indikator_2": 0,
            "Indikator_3": 0,
            "Indikator_4": 0,
            "Indikator_5": 0,
            "Indikator_6": 0,
            "Indikator_7": 0,
            "Indikator_8": 0,
            "Indikator_9": 0,
            "Indikator_10": 0,
            "Indikator_11": 0,
            "Indikator_12": 0,
            "Indikator_13": 0,
            "Indikator_14": 0,
            "Indikator_15": 0,
            "Indikator_16": 0,
            "Indikator_17": 0,
            "Indikator_18": 0,
            "Indikator_19": 0,
            "Indikator_20": 0,
            "Indikator_21": 0,
            "Indikator_22": 0,
            "Indikator_23": 0
        },
        "low_details": [],
        "positive": [
            "GPK melakukan studi kasus terhadap siswa yang didampingi agar dapat membantu guru dalam mengindentifikasi tantangan spesifik dan menemukan solusi.",
            "Sudah baik",
            "Pendampinnya sudah bagus  dan sangat membantu bagi anak ABK."
        ],
        "constructive": [
            "Saya belum bisa menilai secara keseluruhan karena hanya datang sekali ke tempat kami, seharusnya pendampingan tersebut dapat dilaksakan secara konsisten dan berkesinambungan agar terlihat manfaatnya.",
            "Managemen waktu lebih di atur supaya semua ABK bisa terkondisikan dan terjadwal observasinya.",
            "Penambahan waktu pendampingan",
            "Sekolah sudah sangat terbantu dengan adanya GPK sehingga peserta didik tersebut paham akan dunia pendidikan.Dan diharapkan GPK terus memantau perkembangan peserta didik tersebut serta penambahan waktu untuk pendampingan.",
            "lebih ditingkatkan kembali",
            "Semoga Guru Pendamping siswa berkebutuhan khusus jadwal berkunjungnya ke sekolah ditambah."
        ]
    }
];
