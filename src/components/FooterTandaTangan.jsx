export default function FooterTandaTangan({ mahasiswa, formatTanggalIndo }) {
  if (!mahasiswa?.isMahasiswa) return null;

  return (
    <div className="mt-10 flex justify-between items-end">
      {/* Bagian Kiri: Logo & Hak Cipta */}
      <div className="flex items-center gap-3 text-xs text-slate-600">
        <img
          src="/akper.png"
          alt="Logo Akper Berkala Widya Husada"
          className="w-12 h-12 object-contain shrink-0"
        />
        <div>
          <p className="font-semibold text-slate-800">
            &copy; {new Date().getFullYear()} Hak Cipta
          </p>
          <p>Akper Berkala Widya Husada</p>
        </div>
      </div>

      {/* Bagian Kanan: Tanda Tangan Mahasiswa */}
      <div className="w-64 text-center text-sm">
        <p>
          {mahasiswa.ruang || "Ruang Perawatan"},{" "}
          {formatTanggalIndo(mahasiswa.tgl)}
        </p>
        <p className="mt-1">Mahasiswa Praktikan,</p>
        <div className="h-16" />
        <p className="font-bold underline">
          {mahasiswa.namaMhs || "(....................................)"}
        </p>
        <p className="text-xs mt-0.5">NIM. {mahasiswa.nim || "-"}</p>
      </div>
    </div>
  );
}