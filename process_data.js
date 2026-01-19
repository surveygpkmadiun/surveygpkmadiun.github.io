// Script to process raw survey data into aggregated GPK data
const fs = require('fs');

// Raw data will be inserted here
const rawData = require('./raw_survey_data.json');

// Indicator mapping
const indicatorMap = {
    'Guru Pendamping Khusus memahami kebutuhan peserta didik penyandang disabilitas': 'Indikator_1',
    'Guru Pendamping Khusus menerapkan Media Pembelajaran yang layak sesuai kebutuhan peserta didik': 'Indikator_2',
    'Media Pembelajaran yang diberikan membantu peserta didik mengikuti pembelajaran': 'Indikator_3',
    'Strategi pendampingan disesuaikan dengan jenis hambatan peserta didik': 'Indikator_4',
    'Guru Pendamping Khusus memastikan hak belajar peserta didik terpenuhi': 'Indikator_5',
    'Pendampingan diberikan secara konsisten dan berkelanjutan': 'Indikator_6',
    'Guru Pendamping Khusus bersikap sabar dan empatik': 'Indikator_7',
    'Pendampingan membantu kemandirian peserta didik': 'Indikator_8',
    'Pendampingan mendukung perkembangan akademik peserta didik': 'Indikator_9',
    'Pendampingan mendukung perkembangan sosial dan emosional': 'Indikator_10',
    'Bekerja sama dengan guru kelas dalam pembelajaran': 'Indikator_11',
    'Memberikan masukan strategi pembelajaran inklusif': 'Indikator_12',
    'Membantu guru memahami karakteristik peserta didik berkebutuhan khusus': 'Indikator_13',
    'Terlibat dalam penyusunan Program Pembelajaran Individual': 'Indikator_14',
    'Menjalankan tugas sesuai tanggung jawab': 'Indikator_15',
    'Disiplin dalam kehadiran dan pendampingan': 'Indikator_16',
    'Bersikap profesional kepada seluruh warga sekolah': 'Indikator_17',
    'Terbuka terhadap evaluasi dan saran': 'Indikator_18',
    'Saya puas terhadap kinerja Guru Pendamping Khusus': 'Indikator_19',
    'Kehadiran GPK membantu penyelenggaraan pendidikan inklusif': 'Indikator_20',
    'Layanan sesuai kebutuhan peserta didik': 'Indikator_21',
    'GPK berkontribusi positif terhadap iklim sekolah inklusif': 'Indikator_22',
    'Saya merekomendasikan GPK untuk terus menjalankan perannya': 'Indikator_23'
};

// Process data by GPK
const gpkData = {};

rawData.forEach(response => {
    const gpkName = response['Pilih Salah Satu Nama GPK Di Bawah Ini'];

    if (!gpkData[gpkName]) {
        gpkData[gpkName] = {
            responses: [],
            schools: new Set(),
            roles: new Set(),
            comments: []
        };
    }

    gpkData[gpkName].responses.push(response);
    gpkData[gpkName].schools.add(response['Asal Sekolah']);
    gpkData[gpkName].roles.add(response['Jabatan']);

    const comment = response['Saran dan Masukan'];
    if (comment && comment.trim() && comment !== '-') {
        gpkData[gpkName].comments.push(comment.trim());
    }
});

// Calculate aggregated metrics for each GPK
const processedData = [];

Object.keys(gpkData).forEach(gpkName => {
    const data = gpkData[gpkName];
    const respondentCount = data.responses.length;

    // Initialize scores
    const scoresIKT = {};
    const scoresLowPct = {};
    const lowDetails = [];

    // Process each indicator
    Object.keys(indicatorMap).forEach(question => {
        const indicatorKey = indicatorMap[question];
        let totalScore = 0;
        let lowCount = 0;
        let validResponses = 0;

        data.responses.forEach(response => {
            const value = response[question];
            const numValue = typeof value === 'number' ? value : parseFloat(value);

            if (!isNaN(numValue) && numValue >= 1 && numValue <= 5) {
                totalScore += numValue;
                if (numValue <= 2) {
                    lowCount++;
                }
                validResponses++;
            }
        });

        const avgScore = validResponses > 0 ? totalScore / validResponses : 0;
        const lowPct = validResponses > 0 ? (lowCount / validResponses) * 100 : 0;

        scoresIKT[indicatorKey] = parseFloat(avgScore.toFixed(2));
        scoresLowPct[indicatorKey] = parseFloat(lowPct.toFixed(2));

        // Track problematic indicators
        if (lowPct > 10) {
            data.responses.forEach(response => {
                const value = response[question];
                const numValue = typeof value === 'number' ? value : parseFloat(value);
                if (!isNaN(numValue) && numValue <= 2) {
                    lowDetails.push({
                        indicator: indicatorKey,
                        score: numValue,
                        label: indicatorKey.replace('Indikator_', '')
                    });
                }
            });
        }
    });

    // Categorize comments
    const positive = [];
    const constructive = [];

    data.comments.forEach(comment => {
        const lowerComment = comment.toLowerCase();
        // Simple categorization based on keywords
        if (lowerComment.includes('baik') || lowerComment.includes('bagus') ||
            lowerComment.includes('sangat') || lowerComment.includes('lanjut') ||
            lowerComment.includes('puas') || lowerComment.includes('membantu') ||
            lowerComment.includes('kompeten') || lowerComment.includes('profesional')) {
            positive.push(comment);
        } else if (lowerComment.includes('lebih') || lowerComment.includes('perlu') ||
            lowerComment.includes('mohon') || lowerComment.includes('harap') ||
            lowerComment.includes('sebaiknya') || lowerComment.includes('tingkat')) {
            constructive.push(comment);
        } else {
            // If unclear, add to positive if short, constructive if longer
            if (comment.length < 50) {
                positive.push(comment);
            } else {
                constructive.push(comment);
            }
        }
    });

    processedData.push({
        name: gpkName,
        respondents: respondentCount,
        schools: Array.from(data.schools),
        roles: Array.from(data.roles),
        scores_ikt: scoresIKT,
        scores_low_pct: scoresLowPct,
        low_details: lowDetails,
        positive: positive,
        constructive: constructive
    });
});

// Sort by name
processedData.sort((a, b) => a.name.localeCompare(b.name));

// Write to file
const output = JSON.stringify(processedData, null, 2);
fs.writeFileSync('processed_gpk_data.json', output);

console.log(`Processed data for ${processedData.length} GPKs`);
console.log(`Total responses: ${rawData.length}`);
