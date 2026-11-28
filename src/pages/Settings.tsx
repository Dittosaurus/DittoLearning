import { AuthPanel } from '../features/auth/AuthPanel';
import { MigrationPanel } from '../features/auth/MigrationPanel';
import { StudySchedules } from '../components/shared/StudySchedules';
import { getReminderSettings, requestNotificationPermission, saveReminderSettings } from '../services/reminders';
import { subscribeToPush } from '../services/push';
import { useStore } from '../services/store';
import { useEffect, useRef, useState } from 'react';

export function Settings() {
	const s = useStore();
	const input = useRef<HTMLInputElement>(null);
	const [message, setMessage] = useState('');
	const [reminders, setReminders] = useState(getReminderSettings);

	useEffect(() => saveReminderSettings(reminders), [reminders]);

	const exportData = () => {
		const blob = new Blob(
			[JSON.stringify({ schemaVersion: '3.0', exportedAt: new Date().toISOString(), data: s.data, attachments: 'references-and-local-indexeddb-only' }, null, 2)],
			{ type: 'application/json' }
		);
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `dittolearning-backup-${new Date().toISOString().slice(0, 10)}.json`;
		a.click();
		URL.revokeObjectURL(url);
		setMessage('Cadangan data berhasil diekspor. Lampiran Google Drive tetap berada di Drive; lampiran IndexedDB lama tidak disertakan sebagai binary.');
	};

	const importData = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (!confirm('Mengimpor akan mengganti seluruh data saat ini. Lanjutkan?')) return;
		try {
			const parsed = JSON.parse(await file.text());
			const data = parsed.data ?? parsed;
			if (!data.courses || !data.tasks || !data.notes) throw new Error('Format tidak dikenali');
			s.replaceData({ ...data, schedules: data.schedules || [] });
			setMessage('Cadangan berhasil dipulihkan. Periksa referensi lampiran setelah pemulihan.');
		} catch {
			setMessage('File cadangan tidak valid.');
		}
	};

	const permission = async () => {
		if (!('Notification' in window)) {
			setMessage('Browser ini tidak mendukung pengingat eksternal. Pengingat tenggat tetap ditampilkan di aplikasi.');
			return;
		}
		const result = await requestNotificationPermission();
		if (result === 'granted') {
			const push = await subscribeToPush();
			setMessage(
				push.ok
					? 'Izin dan push subscription berhasil dibuat. Pengiriman akhir tetap bergantung pada backend scheduler.'
					: String(push.error)
			);
		} else if (result === 'denied') {
			setMessage('Izin ditolak. Anda tetap dapat melihat pengingat di dashboard.');
		} else setMessage('Izin belum ditetapkan.');
	};

	return (
		<>
			<div className="page-heading">
				<div>
					<span className="eyebrow">Kendali aplikasi</span>
					<h1>Pengaturan</h1>
				</div>
			</div>
			<div className="settings-grid">
				<AuthPanel />
				<MigrationPanel />
				<section className="settings-section">
					<header>
						<b>◐</b>
						<div>
							<h2>Tampilan</h2>
							<p>Sesuaikan tampilan DittoLearning</p>
						</div>
					</header>
					<div className="setting-row">
						<div>
							<b>Mode tema</b>
							<span>Terang atau gelap</span>
						</div>
						<select
							value={localStorage.getItem('ditto.theme') === 'dark' ? 'dark' : 'light'}
							onChange={e => {
								localStorage.setItem('ditto.theme', e.target.value);
								document.documentElement.dataset.theme = e.target.value;
							}}
						>
							<option value="light">Terang</option>
							<option value="dark">Gelap</option>
						</select>
					</div>
				</section>
				<section className="settings-section">
					<header>
						<b>◷</b>
						<div>
							<h2>Pengingat tugas</h2>
							<p>Pengingat lembut saat tenggat mendekat</p>
						</div>
					</header>
					<div className="reminder-options">
						<label>
							<input
								type="checkbox"
								checked={reminders.assignmentEnabled}
								onChange={e => setReminders({ ...reminders, assignmentEnabled: e.target.checked })}
							/>{' '}
							Aktifkan pengingat tugas
						</label>
						<label>
							<input
								type="checkbox"
								checked={reminders.threeDays}
								onChange={e => setReminders({ ...reminders, threeDays: e.target.checked })}
							/>{' '}
							3 hari sebelum
						</label>
						<label>
							<input
								type="checkbox"
								checked={reminders.dayBefore}
								onChange={e => setReminders({ ...reminders, dayBefore: e.target.checked })}
							/>{' '}
							1 hari sebelum
						</label>
						<label>
							<input
								type="checkbox"
								checked={reminders.deadlineDay}
								onChange={e => setReminders({ ...reminders, deadlineDay: e.target.checked })}
							/>{' '}
							Pada hari tenggat
						</label>
						<button className="secondary" onClick={permission}>
							Aktifkan pengingat browser
						</button>
						<small>
							Pengiriman saat situs tertutup memerlukan subscription, VAPID, dan scheduler backend.
						</small>
					</div>
				</section>
				<StudySchedules />
				<section className="settings-section">
					<header>
						<b>▣</b>
						<div>
							<h2>Data lokal</h2>
							<p>Data tersimpan di browser ini</p>
						</div>
					</header>
					<div className="setting-actions">
						<button onClick={exportData}>↓ Ekspor cadangan</button>
						<button onClick={() => input.current?.click()}>↑ Pulihkan cadangan</button>
						<input
							ref={input}
							className="hidden"
							type="file"
							accept="application/json"
							onChange={importData}
						/>
						<button
							className="danger-button"
							onClick={() => confirm('Hapus seluruh data aplikasi?') && s.reset()}
						>
							× Reset data
						</button>
					</div>
					{message && <p className="settings-message">{message}</p>}
				</section>
			</div>
		</>
	);
}
