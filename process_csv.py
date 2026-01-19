import csv
import json
from collections import defaultdict

# Read CSV file
csv_file = r'c:\Users\hp\Desktop\RAPORT GPK\Survei Kepuasan Kinerja Guru Pendamping Khusus (GPK) (Jawaban) - Form Responses 1.csv'

# Indicator columns (in order from the form)
indicator_columns = [
    'Guru Pendamping Khusus memahami kebutuhan peserta didik penyandang disabilitas  ',
    'Guru Pendamping Khusus menerapkan Media Pembelajaran yang layak sesuai kebutuhan peserta didik ',
    'Media Pembelajaran yang diberikan membantu peserta didik mengikuti pembelajaran ',
    'Strategi pendampingan disesuaikan dengan jenis hambatan peserta didik ',
    'Guru Pendamping Khusus memastikan hak belajar peserta didik terpenuhi ',
    'Pendampingan diberikan secara konsisten dan berkelanjutan ',
    'Guru Pendamping Khusus bersikap sabar dan empatik ',
    'Pendampingan membantu kemandirian peserta didik ',
    'Pendampingan mendukung perkembangan akademik peserta didik ',
    'Pendampingan mendukung perkembangan sosial dan emosional ',
    'Bekerja sama dengan guru kelas dalam pembelajaran ',
    'Memberikan masukan strategi pembelajaran inklusif ',
    'Membantu guru memahami karakteristik peserta didik berkebutuhan khusus ',
    'Terlibat dalam penyusunan Program Pembelajaran Individual ',
    'Menjalankan tugas sesuai tanggung jawab ',
    'Disiplin dalam kehadiran dan pendampingan ',
    'Bersikap profesional kepada seluruh warga sekolah ',
    'Terbuka terhadap evaluasi dan saran ',
    'Saya puas terhadap kinerja Guru Pendamping Khusus ',
    'Kehadiran GPK membantu penyelenggaraan pendidikan inklusif ',
    'Layanan sesuai kebutuhan peserta didik ',
    'GPK berkontribusi positif terhadap iklim sekolah inklusif ',
    'Saya merekomendasikan GPK untuk terus menjalankan perannya '
]

# Group data by GPK
gpk_data = defaultdict(lambda: {
    'responses': [],
    'schools': set(),
    'roles': set(),
    'comments': []
})

with open(csv_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        gpk_name = row.get('Pilih Salah Satu Nama GPK Di Bawah Ini', '').strip()
        if not gpk_name:
            continue
            
        gpk_data[gpk_name]['responses'].append(row)
        
        school = row.get('Asal Sekolah', '').strip()
        if school:
            gpk_data[gpk_name]['schools'].add(school)
            
        role = row.get('Jabatan', '').strip()
        if role:
            gpk_data[gpk_name]['roles'].add(role)
            
        comment = row.get('Saran dan Masukan  ', '').strip()
        if comment and comment != '-' and len(comment) > 3:
            gpk_data[gpk_name]['comments'].append(comment)

# Process each GPK
output_data = []

for gpk_name in sorted(gpk_data.keys()):
    data = gpk_data[gpk_name]
    respondents = len(data['responses'])
    
    # Calculate scores for each indicator
    scores_ikt = {}
    scores_low_pct = {}
    low_details = []
    
    for idx, col_name in enumerate(indicator_columns, 1):
        indicator_key = f'Indikator_{idx}'
        values = []
        
        for response in data['responses']:
            val_str = response.get(col_name, '').strip()
            try:
                val = float(val_str)
                if 1 <= val <= 5:
                    values.append(val)
            except:
                pass
        
        if values:
            avg = sum(values) / len(values)
            low_count = sum(1 for v in values if v <= 2)
            low_pct = (low_count / len(values)) * 100
            
            scores_ikt[indicator_key] = round(avg, 2)
            scores_low_pct[indicator_key] = round(low_pct, 2)
            
            # Track problematic areas
            if low_pct > 10:
                for v in values:
                    if v <= 2:
                        low_details.append({
                            'indicator': indicator_key,
                            'score': int(v),
                            'label': indicator_key.replace('Indikator_', '')
                        })
    
    # Categorize comments
    positive = []
    constructive = []
    
    for comment in data['comments']:
        lower = comment.lower()
        if any(word in lower for word in ['baik', 'bagus', 'sangat', 'lanjut', 'puas', 'membantu', 'kompeten', 'profesional', 'efektif']):
            positive.append(comment)
        else:
            constructive.append(comment)
    
    # Create entry
    entry = {
        'name': gpk_name,
        'respondents': respondents,
        'schools': sorted(list(data['schools']))[:10],  # Limit to 10 schools
        'roles': sorted(list(data['roles'])),
        'scores_ikt': scores_ikt,
        'scores_low_pct': scores_low_pct,
        'low_details': low_details[:5],  # Limit low details
        'positive': positive[:5],  # Limit comments
        'constructive': constructive[:3]
    }
    
    output_data.append(entry)

# Save to JSON
with open('processed_gpk_data.json', 'w', encoding='utf-8') as f:
    json.dump(output_data, f, ensure_ascii=False, indent=2)

print(f"✅ Processed {len(output_data)} GPKs from {sum(len(gpk_data[k]['responses']) for k in gpk_data)} total responses")
print(f"\nGPK List:")
for entry in output_data:
    print(f"  - {entry['name']}: {entry['respondents']} responden")
