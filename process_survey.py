import json

# Your raw survey data goes here (paste the JSON array from the user)
raw_data = [
    {
        "Nama Lengkap": "Badrut Tamam, S. Pd",
        "Jabatan": "Kepala Sekolah",
        "Asal Sekolah": "SDN Jetis",
        "Kecamatan": "Dagangan",
        "Pilih Salah Satu Nama GPK Di Bawah Ini": "Rinti Pujiastuti, S.Pd, M.Pd",
        "Guru Pendamping Khusus memahami kebutuhan peserta didik penyandang disabilitas": 5,
        # ... rest of indicators
    }
    # ... rest of responses
]

# Indicator labels in order
indicator_labels = [
    'Guru Pendamping Khusus memahami kebutuhan peserta didik penyandang disabilitas',
    'Guru Pendamping Khusus menerapkan Media Pembelajaran yang layak sesuai kebutuhan peserta didik',
    'Media Pembelajaran yang diberikan membantu peserta didik mengikuti pembelajaran',
    'Strategi pendampingan disesuaikan dengan jenis hambatan peserta didik',
    'Guru Pendamping Khusus memastikan hak belajar peserta didik terpenuhi',
    'Pendampingan diberikan secara konsisten dan berkelanjutan',
    'Guru Pendamping Khusus bersikap sabar dan empatik',
    'Pendampingan membantu kemandirian peserta didik',
    'Pendampingan mendukung perkembangan akademik peserta didik',
    'Pendampingan mendukung perkembangan sosial dan emosional',
    'Bekerja sama dengan guru kelas dalam pembelajaran',
    'Memberikan masukan strategi pembelajaran inklusif',
    'Membantu guru memahami karakteristik peserta didik berkebutuhan khusus',
    'Terlibat dalam penyusunan Program Pembelajaran Individual',
    'Menjalankan tugas sesuai tanggung jawab',
    'Disiplin dalam kehadiran dan pendampingan',
    'Bersikap profesional kepada seluruh warga sekolah',
    'Terbuka terhadap evaluasi dan saran',
    'Saya puas terhadap kinerja Guru Pendamping Khusus',
    'Kehadiran GPK membantu penyelenggaraan pendidikan inklusif',
    'Layanan sesuai kebutuhan peserta didik',
    'GPK berkontribusi positif terhadap iklim sekolah inklusif',
    'Saya merekomendasikan GPK untuk terus menjalankan perannya'
]

# Group by GPK
gpk_groups = {}
for response in raw_data:
    gpk_name = response.get('Pilih Salah Satu Nama GPK Di Bawah Ini', '').strip()
    if not gpk_name:
        continue
    
    if gpk_name not in gpk_groups:
        gpk_groups[gpk_name] = []
    gpk_groups[gpk_name].append(response)

# Process each GPK
output_data = []
for gpk_name, responses in sorted(gpk_groups.items()):
    respondents = len(responses)
    schools = list(set([r.get('Asal Sekolah', '') for r in responses if r.get('Asal Sekolah')]))
    roles = list(set([r.get('Jabatan', '') for r in responses if r.get('Jabatan')]))
    
    # Calculate scores
    scores_ikt = {}
    scores_low_pct = {}
    low_details = []
    
    for i, label in enumerate(indicator_labels, 1):
        key = f'Indikator_{i}'
        values = []
        low_count = 0
        
        for r in responses:
            val = r.get(label)
            # Handle different value types
            if isinstance(val, (int, float)):
                values.append(float(val))
            elif isinstance(val, str):
                try:
                    num_val = float(val)
                    values.append(num_val)
                except:
                    pass
        
        if values:
            avg = sum(values) / len(values)
            low_count = sum(1 for v in values if v <= 2)
            low_pct = (low_count / len(values)) * 100
            
            scores_ikt[key] = round(avg, 2)
            scores_low_pct[key] = round(low_pct, 2)
            
            # Track low scores
            for v in [vv for vv in values if vv <= 2]:
                if low_pct > 10:
                    low_details.append({
                        'indicator': key,
                        'score': v,
                        'label': key.replace('Indikator_', '')
                    })
    
    # Process comments
    positive = []
    constructive = []
    
    for r in responses:
        comment = r.get('Saran dan Masukan', '').strip()
        if comment and comment != '-' and len(comment) > 3:
            lower = comment.lower()
            if any(word in lower for word in ['baik', 'bagus', 'sangat', 'lanjut', 'puas', 'membantu']):
                positive.append(comment)
            else:
                constructive.append(comment)
    
    # Create GPK entry
    gpk_entry = {
        'name': gpk_name,
        'respondents': respondents,
        'schools': schools[:10],  # Limit schools list
        'roles': roles,
        'scores_ikt': scores_ikt,
        'scores_low_pct': scores_low_pct,
        'low_details': low_details[:5],  # Limit low details
        'positive': positive[:5],  # Limit comments
        'constructive': constructive[:3]
    }
    
    output_data.append(gpk_entry)

# Save to file
with open('processed_data.json', 'w', encoding='utf-8') as f:
    json.dump(output_data, f, ensure_ascii=False, indent=2)

print(f"Processed {len(output_data)} GPKs from {sum(len(g) for g in gpk_groups.values())} responses")
