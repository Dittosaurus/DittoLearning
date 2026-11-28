import { useState } from 'react';
import { detectLocalData,migrateLocalData,type MigrationReport } from '../../services/cloud/migration';
import { supabaseConfigured } from '../../services/cloud/supabase';

export function MigrationPanel(){
 const[progress,setProgress]=useState('');const[report,setReport]=useState<MigrationReport|null>(null);const local=detectLocalData();
 const run=async()=>{try{setProgress('Memeriksa dan memindahkan data...');const result=await migrateLocalData(setProgress);setReport(result);setProgress('Selesai. Data lokal dipertahankan sebagai cadangan.')}catch(error){setProgress(error instanceof Error?error.message:'Migrasi gagal.')}};
 if(!local)return null;
 return <section className="migration-panel"><div><b>Data lama ditemukan di browser</b><p>Anda dapat memindahkannya ke akun DittoLearning. Data lokal tidak akan dihapus sebelum migrasi berhasil diverifikasi.</p></div>{report?<p className="settings-message">{report.courses} mata kuliah · {report.tasks} tugas · {report.notes} catatan · {report.materials} materi · {report.schedules} jadwal · {report.skipped} dilewati</p>:<button className="secondary" disabled={!supabaseConfigured} onClick={run}>Pindahkan ke akun</button>}<small>{progress}</small></section>;
}
