// =====================================================================
// DATA & MODUL JURNAL KAS MASUK DAN KAS KELUAR (js/jurnal.js)
// Berdasarkan data resmi pembukuan kas InfaqMu (191 Transaksi)
// Total Kas Masuk  : Rp 6.623.500
// Total Kas Keluar : Rp 5.564.656
// Saldo Kas Akhir  : Rp 1.058.844
// =====================================================================

const INITIAL_JURNAL_KAS = [
    {
        "id": "jk-1",
        "no": 1,
        "date": "25/12/2023",
        "isoDate": "2023-12-25",
        "desc": "Pembayaran uang kalender 2024 sebanyak 14 lembar @24.000",
        "category": "Biaya Pembelian",
        "type": "out",
        "in": 0,
        "out": 336000,
        "amount": 336000
    },
    {
        "id": "jk-2",
        "no": 2,
        "date": "25/12/2023",
        "isoDate": "2023-12-25",
        "desc": "Bayar uang Transport pengajian daerah",
        "category": "Biaya Transportasi",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-3",
        "no": 3,
        "date": "30/12/2023",
        "isoDate": "2023-12-30",
        "desc": "Bayar Uang transport musywil pemuda 3 orang.",
        "category": "Biaya Transportasi",
        "type": "out",
        "in": 0,
        "out": 300000,
        "amount": 300000
    },
    {
        "id": "jk-4",
        "no": 4,
        "date": "03/01/2024",
        "isoDate": "2024-01-03",
        "desc": "Infaq tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 41500,
        "out": 0,
        "amount": 41500
    },
    {
        "id": "jk-5",
        "no": 5,
        "date": "27/01/2024",
        "isoDate": "2024-01-27",
        "desc": "Infaq tabung pengajian dirumah Bpk. Masta",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 54000,
        "out": 0,
        "amount": 54000
    },
    {
        "id": "jk-6",
        "no": 6,
        "date": "10/02/2024",
        "isoDate": "2024-02-10",
        "desc": "Infaq tabung pengajian dirumah bpk yahman damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 55000,
        "out": 0,
        "amount": 55000
    },
    {
        "id": "jk-7",
        "no": 7,
        "date": "10/02/2024",
        "isoDate": "2024-02-10",
        "desc": "Bayar ke bpk Hendrik untuk Servis batere speaker",
        "category": "Biaya Servis / Perbaikan",
        "type": "out",
        "in": 0,
        "out": 125000,
        "amount": 125000
    },
    {
        "id": "jk-8",
        "no": 8,
        "date": "25/02/2024",
        "isoDate": "2024-02-25",
        "desc": "Terima Uang kalender pak kardi",
        "category": "Uang Kalender",
        "type": "in",
        "in": 25000,
        "out": 0,
        "amount": 25000
    },
    {
        "id": "jk-9",
        "no": 9,
        "date": "25/02/2024",
        "isoDate": "2024-02-25",
        "desc": "Infaq tabung Pengajian di rumah ibuk Risniatik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83000,
        "out": 0,
        "amount": 83000
    },
    {
        "id": "jk-10",
        "no": 10,
        "date": "09/03/2024",
        "isoDate": "2024-03-09",
        "desc": "Infaq tabung Pengajian dirumah bpk adi kusdi",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 61000,
        "out": 0,
        "amount": 61000
    },
    {
        "id": "jk-11",
        "no": 11,
        "date": "09/05/2024",
        "isoDate": "2024-05-09",
        "desc": "Bayar Uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 300000,
        "amount": 300000
    },
    {
        "id": "jk-12",
        "no": 12,
        "date": "18/05/2024",
        "isoDate": "2024-05-18",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Yahman",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 71000,
        "out": 0,
        "amount": 71000
    },
    {
        "id": "jk-13",
        "no": 13,
        "date": "01/06/2024",
        "isoDate": "2024-06-01",
        "desc": "Infaq tabung Pengajian di rumah bapak irul",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 64000,
        "out": 0,
        "amount": 64000
    },
    {
        "id": "jk-14",
        "no": 14,
        "date": "11/08/2024",
        "isoDate": "2024-08-11",
        "desc": "Infaq Tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 66000,
        "out": 0,
        "amount": 66000
    },
    {
        "id": "jk-15",
        "no": 15,
        "date": "24/08/2024",
        "isoDate": "2024-08-24",
        "desc": "Infaq Tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 72000,
        "out": 0,
        "amount": 72000
    },
    {
        "id": "jk-16",
        "no": 16,
        "date": "21/09/2024",
        "isoDate": "2024-09-21",
        "desc": "Infaq Tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 94500,
        "out": 0,
        "amount": 94500
    },
    {
        "id": "jk-17",
        "no": 17,
        "date": "05/10/2024",
        "isoDate": "2024-10-05",
        "desc": "Infaq tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83000,
        "out": 0,
        "amount": 83000
    },
    {
        "id": "jk-18",
        "no": 18,
        "date": "05/10/2024",
        "isoDate": "2024-10-05",
        "desc": "Infaq tabung pengajian dirumah bpk Azis Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83000,
        "out": 0,
        "amount": 83000
    },
    {
        "id": "jk-19",
        "no": 19,
        "date": "08/10/2024",
        "isoDate": "2024-10-08",
        "desc": "Bayar uang takziah (istri Bapak Kardi)",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-20",
        "no": 20,
        "date": "27/10/2024",
        "isoDate": "2024-10-27",
        "desc": "Bayar uang Takziah orang tua Bpk Adi Kusdi",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-21",
        "no": 21,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Infaq tabung pengajian di rumah ibu Nurpiah",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 67000,
        "out": 0,
        "amount": 67000
    },
    {
        "id": "jk-22",
        "no": 22,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk fatwa fayandi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-23",
        "no": 23,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk adi kusdi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-24",
        "no": 24,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-25",
        "no": 25,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-26",
        "no": 26,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk azhar",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-27",
        "no": 27,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk sahri",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-28",
        "no": 28,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk kaliaman",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-29",
        "no": 29,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk yogi w.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-30",
        "no": 30,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk kamal",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-31",
        "no": 31,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk Rahmat Fadli",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-32",
        "no": 32,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk zulkarnain",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-33",
        "no": 33,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk yahman s.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-34",
        "no": 34,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah bpk budi setiawan",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-35",
        "no": 35,
        "date": "02/11/2024",
        "isoDate": "2024-11-02",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-36",
        "no": 36,
        "date": "03/11/2024",
        "isoDate": "2024-11-03",
        "desc": "Bayar uang takziah bpk simangunsong ranting silau malela",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-37",
        "no": 37,
        "date": "03/11/2024",
        "isoDate": "2024-11-03",
        "desc": "Beli Batere AA untuk mic 4 biji.",
        "category": "Biaya Pembelian",
        "type": "out",
        "in": 0,
        "out": 12000,
        "amount": 12000
    },
    {
        "id": "jk-38",
        "no": 38,
        "date": "15/11/2024",
        "isoDate": "2024-11-15",
        "desc": "Bayar uang takziah bpk. Sono Bt. Tomok",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-39",
        "no": 39,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Infaq tabung pengajian dirumah bpk Edi kurniawan Saragih.",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 70000,
        "out": 0,
        "amount": 70000
    },
    {
        "id": "jk-40",
        "no": 40,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-41",
        "no": 41,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk adi kusdi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-42",
        "no": 42,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk zulkarnain",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-43",
        "no": 43,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-44",
        "no": 44,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk kamal",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-45",
        "no": 45,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk Rahmat Fadli",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-46",
        "no": 46,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk sahri",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-47",
        "no": 47,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk sudianto",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-48",
        "no": 48,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-49",
        "no": 49,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk Edi Kurniawan S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-50",
        "no": 50,
        "date": "16/11/2024",
        "isoDate": "2024-11-16",
        "desc": "Iuran takziah bpk Masta",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-51",
        "no": 51,
        "date": "22/11/2024",
        "isoDate": "2024-11-22",
        "desc": "Bayar uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-52",
        "no": 52,
        "date": "28/11/2024",
        "isoDate": "2024-11-28",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Dodi suhendra",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 78000,
        "out": 0,
        "amount": 78000
    },
    {
        "id": "jk-53",
        "no": 53,
        "date": "14/12/2024",
        "isoDate": "2024-12-14",
        "desc": "Iuran takziah bpk Dodi Saragih",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-54",
        "no": 54,
        "date": "14/12/2024",
        "isoDate": "2024-12-14",
        "desc": "Infaq tabung Pengajian di rumah bapak Junaedi damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83500,
        "out": 0,
        "amount": 83500
    },
    {
        "id": "jk-55",
        "no": 55,
        "date": "29/12/2024",
        "isoDate": "2024-12-29",
        "desc": "Infaq tabung Pengajian di rumah bapak Kaliaman Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-56",
        "no": 56,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Iuran Takziah bpk Azis Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-57",
        "no": 57,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Iuran Takziah bpk Azhar Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-58",
        "no": 58,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Iuran Takziah bpk Dzulkifli Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-59",
        "no": 59,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Iuran Takziah bpk Junaidi Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-60",
        "no": 60,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Infaq tabung Pengajian di rumah bapak Yogi Wardana",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 69000,
        "out": 0,
        "amount": 69000
    },
    {
        "id": "jk-61",
        "no": 61,
        "date": "11/01/2025",
        "isoDate": "2025-01-11",
        "desc": "Iuran takziah Bpk Fatwa Fayandi Kalimantan",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-62",
        "no": 62,
        "date": "25/01/2025",
        "isoDate": "2025-01-25",
        "desc": "Infaq tabung Pengajian di rumah bapak Dzulkifli Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 77000,
        "out": 0,
        "amount": 77000
    },
    {
        "id": "jk-63",
        "no": 63,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran Takziah bpk Azis Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-64",
        "no": 64,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-65",
        "no": 65,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk adi kusdi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-66",
        "no": 66,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran Takziah bpk Azhar Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-67",
        "no": 67,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk budi setiawan",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-68",
        "no": 68,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran Takziah bpk Dzulkifli Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-69",
        "no": 69,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran Takziah bpk Junaidi Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-70",
        "no": 70,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk kamal damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-71",
        "no": 71,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk sahri",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-72",
        "no": 72,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk sudianto",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-73",
        "no": 73,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-74",
        "no": 74,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Iuran takziah bpk yahman srg",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-75",
        "no": 75,
        "date": "09/02/2025",
        "isoDate": "2025-02-09",
        "desc": "Infaq tabung Pengajian di rumah bapak Kardi",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 51000,
        "out": 0,
        "amount": 51000
    },
    {
        "id": "jk-76",
        "no": 76,
        "date": "27/02/2025",
        "isoDate": "2025-02-27",
        "desc": "Iuran takziah bpk kaliaman",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-77",
        "no": 77,
        "date": "27/02/2025",
        "isoDate": "2025-02-27",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-78",
        "no": 78,
        "date": "27/02/2025",
        "isoDate": "2025-02-27",
        "desc": "Iuran takziah bpk adi kusdi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-79",
        "no": 79,
        "date": "27/02/2025",
        "isoDate": "2025-02-27",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Budi S.",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 82000,
        "out": 0,
        "amount": 82000
    },
    {
        "id": "jk-80",
        "no": 80,
        "date": "18/04/2025",
        "isoDate": "2025-04-18",
        "desc": "Bayar Uang jajan pengajian cabang / halal bi halal",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 250000,
        "amount": 250000
    },
    {
        "id": "jk-81",
        "no": 81,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-82",
        "no": 82,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-83",
        "no": 83,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Iuran takziah bpk kamal",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-84",
        "no": 84,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Iuran Takziah bpk Khairul A.F.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-85",
        "no": 85,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Iuran takziah bpk Rindu Syuhada",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 70000,
        "out": 0,
        "amount": 70000
    },
    {
        "id": "jk-86",
        "no": 86,
        "date": "03/05/2025",
        "isoDate": "2025-05-03",
        "desc": "Infaq tabung Pengajian di rumah bapak Sahriudin Saragih",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 102000,
        "out": 0,
        "amount": 102000
    },
    {
        "id": "jk-87",
        "no": 87,
        "date": "17/05/2025",
        "isoDate": "2025-05-17",
        "desc": "Infaq tabung Pengajian di rumah bapak Abdul Azis Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 80000,
        "out": 0,
        "amount": 80000
    },
    {
        "id": "jk-88",
        "no": 88,
        "date": "17/05/2025",
        "isoDate": "2025-05-17",
        "desc": "Iuran Takziah bpk Azis Damanik",
        "category": "Infaq Perorangan",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-89",
        "no": 89,
        "date": "17/05/2025",
        "isoDate": "2025-05-17",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-90",
        "no": 90,
        "date": "17/05/2025",
        "isoDate": "2025-05-17",
        "desc": "Iuran takziah bpk Kaliaman Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-91",
        "no": 91,
        "date": "09/06/2025",
        "isoDate": "2025-06-09",
        "desc": "Bayar uang Takziah orang tua Bpk Suprat bt tomok",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-92",
        "no": 92,
        "date": "09/06/2025",
        "isoDate": "2025-06-09",
        "desc": "Bayar uang Takziah  mertua Bpk Sudianto",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-93",
        "no": 93,
        "date": "09/06/2025",
        "isoDate": "2025-06-09",
        "desc": "Iuran takziah Bpk Fatwa Fayandi Kalimantan",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-94",
        "no": 94,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran Takziah bpk Azis Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-95",
        "no": 95,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Infaq tabung Pengajian di rumah bapak Julianto damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 65000,
        "out": 0,
        "amount": 65000
    },
    {
        "id": "jk-96",
        "no": 96,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran Takziah bpk Azis Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-97",
        "no": 97,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-98",
        "no": 98,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran Takziah bpk Dzulkarnain Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-99",
        "no": 99,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran Takziah bpk Julianto Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 90000,
        "out": 0,
        "amount": 90000
    },
    {
        "id": "jk-100",
        "no": 100,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran Takziah bpk Junaidi Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-101",
        "no": 101,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah bpk kamal damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-102",
        "no": 102,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah bpk suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-103",
        "no": 103,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah bpk Yogi W. Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 80000,
        "out": 0,
        "amount": 80000
    },
    {
        "id": "jk-104",
        "no": 104,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah bpk Edi Kurniawan S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-105",
        "no": 105,
        "date": "14/06/2025",
        "isoDate": "2025-06-14",
        "desc": "Iuran takziah bpk kamsino",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-106",
        "no": 106,
        "date": "28/06/2025",
        "isoDate": "2025-06-28",
        "desc": "Iuran takziah bpk Masta Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-107",
        "no": 107,
        "date": "28/06/2025",
        "isoDate": "2025-06-28",
        "desc": "Infaq tabung Pengajian di rumah ibuk Sarniah Srg",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-108",
        "no": 108,
        "date": "09/07/2025",
        "isoDate": "2025-07-09",
        "desc": "Beli spidol 4 buah dan penghapus whiteboard",
        "category": "Biaya Pembelian",
        "type": "out",
        "in": 0,
        "out": 42500,
        "amount": 42500
    },
    {
        "id": "jk-109",
        "no": 109,
        "date": "12/07/2025",
        "isoDate": "2025-07-12",
        "desc": "Iuran Takziah bpk Taufiq Simangunsong",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-110",
        "no": 110,
        "date": "12/07/2025",
        "isoDate": "2025-07-12",
        "desc": "Iuran takziah bpk Rindu Syuhada",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-111",
        "no": 111,
        "date": "12/07/2025",
        "isoDate": "2025-07-12",
        "desc": "Infaq Tabung pengajian dirumah Ibu Sariamah Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 80000,
        "out": 0,
        "amount": 80000
    },
    {
        "id": "jk-112",
        "no": 112,
        "date": "26/07/2025",
        "isoDate": "2025-07-26",
        "desc": "Infaq tabung Pengajian di rumah ibuk Risniatik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83000,
        "out": 0,
        "amount": 83000
    },
    {
        "id": "jk-113",
        "no": 113,
        "date": "26/07/2025",
        "isoDate": "2025-07-26",
        "desc": "Iuran takziah bpk kamsino",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-114",
        "no": 114,
        "date": "26/07/2025",
        "isoDate": "2025-07-26",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-115",
        "no": 115,
        "date": "06/08/2025",
        "isoDate": "2025-08-06",
        "desc": "Beli 1 buah charger batere AA Taffware C903W",
        "category": "Biaya Pembelian",
        "type": "out",
        "in": 0,
        "out": 91900,
        "amount": 91900
    },
    {
        "id": "jk-116",
        "no": 116,
        "date": "08/08/2025",
        "isoDate": "2025-08-08",
        "desc": "Beli 4 buah batere AA recharger Panasonic Eneloop.",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 105256,
        "amount": 105256
    },
    {
        "id": "jk-117",
        "no": 117,
        "date": "09/08/2025",
        "isoDate": "2025-08-09",
        "desc": "Infaq tabung Pengajian di rumah bapak Azhar Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 85000,
        "out": 0,
        "amount": 85000
    },
    {
        "id": "jk-118",
        "no": 118,
        "date": "09/08/2025",
        "isoDate": "2025-08-09",
        "desc": "Iuran takziah bpk Edi Kurniawan S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-119",
        "no": 119,
        "date": "09/08/2025",
        "isoDate": "2025-08-09",
        "desc": "Iuran Takziah bpk Khairul A.F.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-120",
        "no": 120,
        "date": "23/08/2025",
        "isoDate": "2025-08-23",
        "desc": "Infaq Tabung pengajian dirumah Bpk Fadli",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 53000,
        "out": 0,
        "amount": 53000
    },
    {
        "id": "jk-121",
        "no": 121,
        "date": "06/09/2025",
        "isoDate": "2025-09-06",
        "desc": "Infaq Tabung pengajian dirumah Bpk Kamsino",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 73000,
        "out": 0,
        "amount": 73000
    },
    {
        "id": "jk-122",
        "no": 122,
        "date": "11/09/2025",
        "isoDate": "2025-09-11",
        "desc": "Bayar Uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-123",
        "no": 123,
        "date": "20/09/2025",
        "isoDate": "2025-09-20",
        "desc": "Iuran Takziah bpk Azhar Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-124",
        "no": 124,
        "date": "20/09/2025",
        "isoDate": "2025-09-20",
        "desc": "Iuran takziah bpk Kaliaman Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-125",
        "no": 125,
        "date": "20/09/2025",
        "isoDate": "2025-09-20",
        "desc": "Iuran takziah bpk Suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-126",
        "no": 126,
        "date": "04/10/2025",
        "isoDate": "2025-10-04",
        "desc": "Infaq Tabung pengajian dirumah Bpk Rindu Syuhada S.",
        "category": "Infaq Perorangan",
        "type": "in",
        "in": 74000,
        "out": 0,
        "amount": 74000
    },
    {
        "id": "jk-127",
        "no": 127,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Infaq tabung pengajian dirumah bpk Edi kurniawan Saragih.",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 67000,
        "out": 0,
        "amount": 67000
    },
    {
        "id": "jk-128",
        "no": 128,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk kardi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-129",
        "no": 129,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Bayar uang Takziah Bpk Saridun pematang",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-130",
        "no": 130,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk Suhendy",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-131",
        "no": 131,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk kamal damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-132",
        "no": 132,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk sahri",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-133",
        "no": 133,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk kamsino",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-134",
        "no": 134,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Infaq Perorangan",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-135",
        "no": 135,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk Kaliaman Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-136",
        "no": 136,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk Edi Kurniawan S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-137",
        "no": 137,
        "date": "15/11/2025",
        "isoDate": "2025-11-15",
        "desc": "Iuran takziah bpk adi kusdi",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-138",
        "no": 138,
        "date": "29/11/2025",
        "isoDate": "2025-11-29",
        "desc": "Infaq tabung pengajian dirumah bpk Kamal Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 80000,
        "out": 0,
        "amount": 80000
    },
    {
        "id": "jk-139",
        "no": 139,
        "date": "29/11/2025",
        "isoDate": "2025-11-29",
        "desc": "Iuran takziah bpk Masta Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-140",
        "no": 140,
        "date": "29/11/2025",
        "isoDate": "2025-11-29",
        "desc": "Iuran takziah bpk kamal damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-141",
        "no": 141,
        "date": "01/12/2025",
        "isoDate": "2025-12-01",
        "desc": "Bayar uang Takziah  istri Bpk Saridun Sinaga",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-142",
        "no": 142,
        "date": "13/12/2025",
        "isoDate": "2025-12-13",
        "desc": "Infaq tabung Pengajian dirumah bpk adi kusdi",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 77000,
        "out": 0,
        "amount": 77000
    },
    {
        "id": "jk-143",
        "no": 143,
        "date": "27/12/2025",
        "isoDate": "2025-12-27",
        "desc": "Infaq tabung pengajian dirumah bpk yahman saragih",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 83000,
        "out": 0,
        "amount": 83000
    },
    {
        "id": "jk-144",
        "no": 144,
        "date": "10/01/2026",
        "isoDate": "2026-01-10",
        "desc": "Iuran takziah bpk Yogi W. Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 30000,
        "out": 0,
        "amount": 30000
    },
    {
        "id": "jk-145",
        "no": 145,
        "date": "10/01/2026",
        "isoDate": "2026-01-10",
        "desc": "Iuran takziah bpk zulkarnain",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-146",
        "no": 146,
        "date": "10/01/2026",
        "isoDate": "2026-01-10",
        "desc": "Iuran takziah bpk azhar",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-147",
        "no": 147,
        "date": "10/01/2026",
        "isoDate": "2026-01-10",
        "desc": "Iuran takziah bpk kamsino",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-148",
        "no": 148,
        "date": "24/01/2026",
        "isoDate": "2026-01-24",
        "desc": "Infaq tabung Pengajian di rumah bapak Yogi Wardana",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 74000,
        "out": 0,
        "amount": 74000
    },
    {
        "id": "jk-149",
        "no": 149,
        "date": "04/02/2026",
        "isoDate": "2026-02-04",
        "desc": "Proposal HW Simalungun",
        "category": "Biaya Lain-lain",
        "type": "out",
        "in": 0,
        "out": 200000,
        "amount": 200000
    },
    {
        "id": "jk-150",
        "no": 150,
        "date": "07/02/2026",
        "isoDate": "2026-02-07",
        "desc": "Iuran takziah bpk Rahmat Fadli",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-151",
        "no": 151,
        "date": "07/02/2026",
        "isoDate": "2026-02-07",
        "desc": "Infaq tabung Pengajian di rumah bapak Dzulkarnain Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 60000,
        "out": 0,
        "amount": 60000
    },
    {
        "id": "jk-152",
        "no": 152,
        "date": "07/02/2026",
        "isoDate": "2026-02-07",
        "desc": "Subsidi sumbangan Isra Miraj PHBI Nagori bandar Malela",
        "category": "Biaya Lain-lain",
        "type": "out",
        "in": 0,
        "out": 52000,
        "amount": 52000
    },
    {
        "id": "jk-153",
        "no": 153,
        "date": "15/02/2026",
        "isoDate": "2026-02-15",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Taufiq Simangunsong",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 59000,
        "out": 0,
        "amount": 59000
    },
    {
        "id": "jk-154",
        "no": 154,
        "date": "02/03/2026",
        "isoDate": "2026-03-02",
        "desc": "Bayar uang Takziah orang tua Bpk Andi Kalimantan",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-155",
        "no": 155,
        "date": "04/04/2026",
        "isoDate": "2026-04-04",
        "desc": "Infaq tabung Pengajian di rumah bapak Kaliaman Damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 73000,
        "out": 0,
        "amount": 73000
    },
    {
        "id": "jk-156",
        "no": 156,
        "date": "04/04/2026",
        "isoDate": "2026-04-04",
        "desc": "Bayar Uang jajan pengajian cabang / halal bilhalal   1447H",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 300000,
        "amount": 300000
    },
    {
        "id": "jk-157",
        "no": 157,
        "date": "18/04/2026",
        "isoDate": "2026-04-18",
        "desc": "Infaq tabung Pengajian dirumah bpk adi kusdi",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 86000,
        "out": 0,
        "amount": 86000
    },
    {
        "id": "jk-158",
        "no": 158,
        "date": "01/05/2026",
        "isoDate": "2026-05-01",
        "desc": "Infaq tabung Pengajian di rumah bapak Julianto damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 58000,
        "out": 0,
        "amount": 58000
    },
    {
        "id": "jk-159",
        "no": 159,
        "date": "27/05/2026",
        "isoDate": "2026-05-27",
        "desc": "Bayar uang Takziah ibu Ngatinem (ortu Bpk Dodi Suhendra Saragih)",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-160",
        "no": 160,
        "date": "28/05/2026",
        "isoDate": "2026-05-28",
        "desc": "Bayar uang takziah mertua Bpk Abdul Hamid Saragih",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-161",
        "no": 161,
        "date": "06/06/2026",
        "isoDate": "2026-06-06",
        "desc": "Bayar Uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-162",
        "no": 162,
        "date": "13/06/2026",
        "isoDate": "2026-06-13",
        "desc": "Infaq Tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 46000,
        "out": 0,
        "amount": 46000
    },
    {
        "id": "jk-163",
        "no": 163,
        "date": "26/06/2026",
        "isoDate": "2026-06-26",
        "desc": "Infaq tabung Pengajian di rumah bapak Junaedi damanik",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 96000,
        "out": 0,
        "amount": 96000
    },
    {
        "id": "jk-164",
        "no": 164,
        "date": "10/07/2026",
        "isoDate": "2026-07-10",
        "desc": "Infaq tabung pengajian",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 64000,
        "out": 0,
        "amount": 64000
    },
    {
        "id": "jk-165",
        "no": 165,
        "date": "25/07/2026",
        "isoDate": "2026-07-25",
        "desc": "Infaq Tabung pengajian",
        "category": "Infaq Perorangan",
        "type": "in",
        "in": 92000,
        "out": 0,
        "amount": 92000
    },
    {
        "id": "jk-166",
        "no": 166,
        "date": "01/08/2026",
        "isoDate": "2026-08-01",
        "desc": "Bayar Uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-167",
        "no": 167,
        "date": "08/08/2026",
        "isoDate": "2026-08-08",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Taufiq Simangunsong",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 92000,
        "out": 0,
        "amount": 92000
    },
    {
        "id": "jk-168",
        "no": 168,
        "date": "10/08/2026",
        "isoDate": "2026-08-10",
        "desc": "Debet kas (pinjaman an. Junaidi Damanik)",
        "category": "Biaya Lain-lain",
        "type": "out",
        "in": 0,
        "out": 500000,
        "amount": 500000
    },
    {
        "id": "jk-169",
        "no": 169,
        "date": "12/08/2026",
        "isoDate": "2026-08-12",
        "desc": "Bayar uang Takziah pak Siman Silau Malela (ortu bpk Salipok)",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-170",
        "no": 170,
        "date": "22/08/2026",
        "isoDate": "2026-08-22",
        "desc": "Infaq Tabung pengajian dirumah Bpk. Dodi suhendra saragih",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 68000,
        "out": 0,
        "amount": 68000
    },
    {
        "id": "jk-171",
        "no": 171,
        "date": "05/09/2026",
        "isoDate": "2026-09-05",
        "desc": "Iuran Takziah bpk Khairul A.F.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-172",
        "no": 172,
        "date": "05/09/2026",
        "isoDate": "2026-09-05",
        "desc": "Iuran takziah Bpk Fatwa Fayandi Kalimantan",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 10000,
        "out": 0,
        "amount": 10000
    },
    {
        "id": "jk-173",
        "no": 173,
        "date": "05/09/2026",
        "isoDate": "2026-09-05",
        "desc": "Infaq Tabung pengajian dirumah Bpk Fadli",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 117000,
        "out": 0,
        "amount": 117000
    },
    {
        "id": "jk-174",
        "no": 174,
        "date": "05/09/2026",
        "isoDate": "2026-09-05",
        "desc": "Bayar uang ustadz pengajian ranting dirumah Bpk. Rahmat Fadli",
        "category": "Subsidi ustadz",
        "type": "out",
        "in": 0,
        "out": 100000,
        "amount": 100000
    },
    {
        "id": "jk-175",
        "no": 175,
        "date": "19/09/2026",
        "isoDate": "2026-09-19",
        "desc": "Infaq tabung Pengajian di rumah ibuk Sarniah Srg",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 58000,
        "out": 0,
        "amount": 58000
    },
    {
        "id": "jk-176",
        "no": 176,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran Takziah bpk Dzulkarnain Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-177",
        "no": 177,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah bpk Rindu Syuhada",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-178",
        "no": 178,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran Takziah bpk Taufiq Simangunsong",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-179",
        "no": 179,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah bpk sahriudin saragih",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-180",
        "no": 180,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah bpk kamsino",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-181",
        "no": 181,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran Takziah bpk Azhar Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 50000,
        "out": 0,
        "amount": 50000
    },
    {
        "id": "jk-182",
        "no": 182,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah Bpk Abdul Hamid S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 60000,
        "out": 0,
        "amount": 60000
    },
    {
        "id": "jk-183",
        "no": 183,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah bpk Edi Kurniawan S.",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 60000,
        "out": 0,
        "amount": 60000
    },
    {
        "id": "jk-184",
        "no": 184,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Infaq tabung Pengajian di rumah bapak Sahriudin Saragih",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 89000,
        "out": 0,
        "amount": 89000
    },
    {
        "id": "jk-185",
        "no": 185,
        "date": "03/10/2026",
        "isoDate": "2026-10-03",
        "desc": "Iuran takziah bpk Kaliaman Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    },
    {
        "id": "jk-186",
        "no": 186,
        "date": "10/10/2026",
        "isoDate": "2026-10-10",
        "desc": "Bayar uang Takziah  mertua Bpk Rindu S.",
        "category": "Biaya Sumbangan Kemalangan",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-187",
        "no": 187,
        "date": "10/10/2026",
        "isoDate": "2026-10-10",
        "desc": "Bayar Uang jajan pengajian cabang",
        "category": "Biaya Iuran Pengajian Cabang",
        "type": "out",
        "in": 0,
        "out": 150000,
        "amount": 150000
    },
    {
        "id": "jk-188",
        "no": 188,
        "date": "31/10/2026",
        "isoDate": "2026-10-31",
        "desc": "Infaq Tabung pengajian dirumah ibu risniatik srg.",
        "category": "Infaq Tabung Pengajian",
        "type": "in",
        "in": 69000,
        "out": 0,
        "amount": 69000
    },
    {
        "id": "jk-189",
        "no": 189,
        "date": "31/10/2026",
        "isoDate": "2026-10-31",
        "desc": "Iuran takziah bpk Masta Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 70000,
        "out": 0,
        "amount": 70000
    },
    {
        "id": "jk-190",
        "no": 190,
        "date": "31/10/2026",
        "isoDate": "2026-10-31",
        "desc": "Iuran takziah bpk Kaliaman Damanik",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 40000,
        "out": 0,
        "amount": 40000
    },
    {
        "id": "jk-191",
        "no": 191,
        "date": "31/10/2026",
        "isoDate": "2026-10-31",
        "desc": "Iuran takziah bpk yahman srg",
        "category": "Iuran Takziah",
        "type": "in",
        "in": 20000,
        "out": 0,
        "amount": 20000
    }
];

let jurnalKasState = [...INITIAL_JURNAL_KAS];
let jurnalKasCategories = [];

function getJurnalDefaultFilter() {
    const now = new Date();
    const curYear = String(now.getFullYear());
    const curMonth = String(now.getMonth() + 1).padStart(2, '0');
    return {
        search: '',
        year: curYear,
        month: curMonth,
        type: 'all',
        category: 'all',
        sort: 'asc' // 'asc' (tanggal terlama ke terbaru) atau 'desc' (terbaru ke terlama)
    };
}

let jurnalFilter = getJurnalDefaultFilter();
let isJurnalManageMode = true;
let jurnalFilterWasChanged = false;
let jurnalExportCategory = 'all';

function getTakziahJournalDescription(member, eventIds = []) {
    const eventOrder = new Map(
        (typeof takziahState !== 'undefined' && Array.isArray(takziahState.events) ? takziahState.events : [])
            .map((event, index) => [event.id, index + 1])
    );
    const paidEventNumbers = eventIds.map(id => eventOrder.get(id)).filter(Number.isInteger);
    const paymentLabel = paidEventNumbers.length ? ` ${paidEventNumbers.map(number => `#${number}`).join(',')}` : '';
    return `Iuran Takziah${paymentLabel} - ${member.name}`;
}


function loadJurnalKasState() {
    let loaded = false;
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.JURNAL_KAS)
            ? STORAGE_KEYS.JURNAL_KAS
            : 'infaqmu_jurnal_kas_v1';
        const raw = localStorage.getItem(key);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                jurnalKasState = parsed;
                loaded = true;
            }
        }
    } catch (e) {}
    if (!loaded) jurnalKasState = JSON.parse(JSON.stringify(INITIAL_JURNAL_KAS));

    try {
        const rawCategories = localStorage.getItem(STORAGE_KEYS.JURNAL_CATEGORIES);
        const parsedCategories = rawCategories ? JSON.parse(rawCategories) : null;
        jurnalKasCategories = Array.isArray(parsedCategories)
            ? parsedCategories.filter(category => typeof category === 'string' && category.trim())
            : [];
    } catch (e) {
        jurnalKasCategories = [];
    }

    if (migrateLegacyJurnalCategoryName()) {
        saveJurnalKasState(true);
        saveJurnalCategoryState(true);
    }

    if (typeof takziahState !== 'undefined' && Array.isArray(takziahState.members)) {
        let descriptionsChanged = false;
        jurnalKasState.forEach(item => {
            if (!String(item.sourceKey || '').startsWith('takziah')) return;
            let memberId = '';
            let eventIds = [];
            if (item.sourceKey.startsWith('takziah-payment:')) {
                const transactionId = item.sourceKey.slice('takziah-payment:'.length);
                const payment = (takziahState.paymentTransactions || []).find(tx => tx.id === transactionId);
                memberId = payment?.memberId || '';
                eventIds = payment?.eventIds || [];
            } else if (item.sourceKey.startsWith('takziah:')) {
                const [, linkedMemberId, eventId] = item.sourceKey.split(':');
                memberId = linkedMemberId || '';
                eventIds = eventId ? [eventId] : [];
            }
            const member = takziahState.members.find(entry => entry.id === memberId)
                || takziahState.members.find(entry => entry.name && String(item.desc || '').toLowerCase().includes(String(entry.name).toLowerCase()));
            if (!member) return;
            const description = getTakziahJournalDescription(member, eventIds);
            if (item.desc !== description) {
                item.desc = description;
                descriptionsChanged = true;
            }
        });
        if (descriptionsChanged) saveJurnalKasState();
    }
}

function saveJurnalKasState(skipCloud = false) {
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.JURNAL_KAS)
            ? STORAGE_KEYS.JURNAL_KAS
            : 'infaqmu_jurnal_kas_v1';
        localStorage.setItem(key, JSON.stringify(jurnalKasState));
    } catch (e) {}
    if (!skipCloud && typeof queueSharedAppStateSave === 'function') {
        queueSharedAppStateSave('jurnal_kas_data', jurnalKasState);
    }
}

// Keep every Takziah payment submission mirrored to exactly one Journal row.
function syncTakziahPaymentsToJournal(changes, skipCloudSave = false) {
    if (!Array.isArray(changes) || !changes.length || !Array.isArray(jurnalKasState)) return;
    let changed = false;

    changes.forEach(change => {
        if (change.legacyMemberId || change.legacyEventIds) {
            const eventIds = change.legacyEventIds || [];
            const before = jurnalKasState.length;
            jurnalKasState = jurnalKasState.filter(item => {
                if (!item.sourceKey || !item.sourceKey.startsWith('takziah:')) return true;
                const [, memberId, eventId] = item.sourceKey.split(':');
                return !((!change.legacyMemberId || memberId === change.legacyMemberId) && (!eventIds.length || eventIds.includes(eventId)));
            });
            if (jurnalKasState.length !== before) changed = true;
        }

        const { transaction, member, events = [], remove, createIfMissing } = change;
        if (!transaction) return;
        const sourceKey = `takziah-payment:${transaction.id}`;
        const existingIndex = jurnalKasState.findIndex(item => item.sourceKey === sourceKey);
        if (remove || Number(transaction.amount) <= 0 || !member) {
            if (existingIndex >= 0) {
                jurnalKasState.splice(existingIndex, 1);
                changed = true;
            }
            return;
        }

        const rawDate = String(transaction.date || '').trim();
        let isoDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : '';
        if (!isoDate) {
            const dmy = rawDate.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
            if (dmy) isoDate = `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
        }
        if (!isoDate) isoDate = new Date().toISOString().slice(0, 10);
        const [year, month, day] = isoDate.split('-');
        const dateFormatted = `${day}/${month}/${year}`;
        const description = getTakziahJournalDescription(member, transaction.eventIds || []);
        const value = Number(transaction.amount) || 0;

        if (existingIndex >= 0) {
            const item = jurnalKasState[existingIndex];
            if (item.date !== dateFormatted || item.isoDate !== isoDate || item.desc !== description || item.category !== 'Iuran Takziah' || item.type !== 'in' || Number(item.in) !== value || Number(item.out) !== 0 || Number(item.amount) !== value) {
                Object.assign(item, { date: dateFormatted, isoDate, desc: description, category: 'Iuran Takziah', type: 'in', in: value, out: 0, amount: value });
                changed = true;
            }
            return;
        }
        if (!createIfMissing) return;

        const nextNo = jurnalKasState.reduce((max, item) => Math.max(max, Number(item.no) || 0), 0) + 1;
        jurnalKasState.push({
            id: `jk-takziah-${Date.now()}-${nextNo}`,
            sourceKey,
            no: nextNo,
            date: dateFormatted,
            isoDate,
            desc: description,
            category: 'Iuran Takziah',
            type: 'in',
            in: value,
            out: 0,
            amount: value
        });
        changed = true;
    });

    if (!changed) return;
    renumberJurnalTransactionsByDate(true);
    saveJurnalKasState(skipCloudSave);
    if (typeof renderJurnalView === 'function' && document.getElementById('jurnal-view')) renderJurnalView();
}

function saveJurnalCategoryState(skipCloud = false) {
    try {
        localStorage.setItem(STORAGE_KEYS.JURNAL_CATEGORIES, JSON.stringify(jurnalKasCategories));
    } catch (e) {}
    if (!skipCloud && typeof queueSharedAppStateSave === 'function') {
        queueSharedAppStateSave('jurnal_kas_categories', jurnalKasCategories);
    }
}

async function resetJurnalKasToDefault() {
    if (!confirm('Apakah Anda yakin ingin memulihkan 191 data Jurnal Kas ke data awal?')) return;
    if (!await confirmAdminPinForDeletion('mereset data Jurnal Kas')) return;
    const linkedTakziahItems = (jurnalKasState || []).filter(isTakziahLinkedJurnalItem);
    const defaultItems = JSON.parse(JSON.stringify(INITIAL_JURNAL_KAS));
    const mergedItems = new Map(defaultItems.map(item => [item.id, item]));
    linkedTakziahItems.forEach(item => mergedItems.set(item.id, item));
    jurnalKasState = Array.from(mergedItems.values());
    renumberJurnalTransactionsByDate(true);
    saveJurnalKasState();
    renderJurnalView();
    showToast(`Data Jurnal Kas dipulihkan; ${linkedTakziahItems.length} transaksi Iuran Takziah tetap tersimpan.`, 'success');
}

function isTakziahLinkedJurnalItem(item) {
    return String(item?.sourceKey || '').startsWith('takziah');
}

function getTakziahJournalReconciliation() {
    const members = takziahState.members || [];
    const events = takziahState.events || [];
    const groups = [];
    const covered = new Set();
    const issues = [];
    let expected = 0;
    const cellKey = (memberId, eventId) => JSON.stringify([String(memberId), String(eventId)]);
    members.forEach(member => events.forEach(event => {
        expected += Math.max(0, Number(member.payments?.[event.id]) || 0);
    }));
    (takziahState.paymentTransactions || []).forEach(tx => {
        const member = members.find(m => String(m.id) === String(tx.memberId));
        const ids = Array.isArray(tx.eventIds) ? tx.eventIds : [];
        const validIds = ids.filter(id => events.some(ev => String(ev.id) === String(id)) && Number(member?.payments?.[id]) > 0);
        if (!member || !tx.id || !validIds.length || validIds.length !== ids.length ||
            validIds.some(id => covered.has(cellKey(tx.memberId, id))) || new Set(validIds.map(String)).size !== validIds.length) {
            issues.push('Ada transaksi pembayaran dengan anggota atau musibah yang tidak cocok.');
            return;
        }
        validIds.forEach(id => covered.add(cellKey(member.id, id)));
        groups.push({
            sourceKey: `takziah-payment:${tx.id}`, member, eventIds: validIds,
            date: tx.date, amount: validIds.reduce((sum, id) => sum + Number(member.payments[id]), 0), transaction: tx
        });
    });
    members.forEach(member => events.forEach(event => {
        const amount = Number(member.payments?.[event.id]) || 0;
        if (amount > 0 && !covered.has(cellKey(member.id, event.id))) {
            groups.push({ sourceKey: `takziah:${member.id}:${event.id}`, member, eventIds: [event.id], date: member.paymentDates?.[event.id], amount });
        }
    }));
    const rows = (jurnalKasState || []).filter(item => isTakziahLinkedJurnalItem(item) ||
        String(item.category || '').trim().toLowerCase() === 'iuran takziah');
    const actual = rows.reduce((sum, item) => sum + (item.type === 'in' ? Number(item.in ?? item.amount) || 0 : 0), 0);
    return { expected, actual, difference: expected - actual, groups, rows, issues };
}

function getTakziahReconciliationDetails(audit) {
    const members = takziahState.members || [];
    const events = takziahState.events || [];
    const groupMembers = new Map(audit.groups.map(group => [group.sourceKey, group.member]));
    const rowsByMember = new Map(members.map(member => [String(member.id), []]));
    const unassigned = [];
    const nameTokens = value => String(value || '').toLowerCase()
        .replace(/\b(iuran|takziah|bpk|bapak|pak|ibu|bu|bp|almh|alm)\b/g, ' ')
        .replace(/[^a-z\s]/g, ' ').trim().split(/\s+/).filter(Boolean)
        .map(word => word.replace(/^dz/, 'z').replace(/z/g, 's').replace(/q/g, 'k'));
    const matchesName = (description, name) => {
        const words = nameTokens(description);
        const target = nameTokens(name);
        const wordMatches = (a, b) => a === b || (a.length <= 2 && b.startsWith(a));
        return words.length > 0 && (
            words.length <= target.length && words.every((word, index) => wordMatches(word, target[index])) ||
            words.length > 1 && words.length <= target.length && words.every((word, index) => wordMatches(word, target[target.length - words.length + index]))
        );
    };
    audit.rows.forEach(row => {
        let member = groupMembers.get(row.sourceKey);
        const key = String(row.sourceKey || '');
        if (!member && key.startsWith('takziah:')) {
            member = members.find(item => String(item.id) === key.split(':')[1]);
        }
        let estimated = false;
        if (!member) {
            const candidates = members.filter(item => matchesName(row.desc, item.name));
            if (candidates.length === 1) {
                member = candidates[0];
                estimated = true;
            }
        }
        const entry = { row, estimated };
        if (member) rowsByMember.get(String(member.id))?.push(entry);
        else unassigned.push(entry);
    });
    const details = members.map(member => {
        const payments = events.filter(event => Number(member.payments?.[event.id]) > 0).map(event => {
            const tx = (takziahState.paymentTransactions || []).find(item =>
                String(item.memberId) === String(member.id) && (item.eventIds || []).map(String).includes(String(event.id)));
            return { event: event.label, amount: Number(member.payments[event.id]), date: member.paymentDates?.[event.id] || tx?.date || '' };
        });
        const dateOrder = (a, b) => {
            const left = normalizeTakziahPaymentDate(a);
            const right = normalizeTakziahPaymentDate(b);
            return (left || '9999').localeCompare(right || '9999');
        };
        payments.sort((a, b) => dateOrder(a.date, b.date));
        const journal = rowsByMember.get(String(member.id)) || [];
        journal.sort((a, b) => dateOrder(a.row.isoDate || a.row.date, b.row.isoDate || b.row.date));
        const iuran = payments.reduce((sum, payment) => sum + payment.amount, 0);
        const jurnal = journal.reduce((sum, entry) => sum + (entry.row.type === 'in' ? Number(entry.row.in ?? entry.row.amount) || 0 : 0), 0);
        return { member, payments, journal, iuran, jurnal, difference: iuran - jurnal };
    });
    return { details, unassigned };
}

function renderTakziahReconciliationDetails(audit) {
    const { details, unassigned } = getTakziahReconciliationDetails(audit);
    const dateLabel = value => formatTakziahDateText(value) || 'Tanggal belum tercatat';
    const journalTable = entries => entries.length ? `<div class="overflow-x-auto"><table class="w-full text-left text-[11px]">
        <thead><tr><th class="p-1">Tanggal jurnal</th><th class="p-1">Keterangan</th><th class="p-1 text-right">Nominal</th></tr></thead>
        <tbody>${entries.map(({ row, estimated }) => `<tr class="border-t border-current/15">
            <td class="p-1 whitespace-nowrap">${escapeHtml(dateLabel(row.isoDate || row.date))}</td>
            <td class="p-1">${escapeHtml(row.desc || '')}${estimated ? ' <span class="font-semibold">(perkiraan nama)</span>' : ''}</td>
            <td class="p-1 text-right whitespace-nowrap">${formatRupiahCompactNoSpace(row.in ?? row.amount)}</td>
        </tr>`).join('')}</tbody></table></div>` : '<p class="text-[11px]">Tidak ada jurnal yang teridentifikasi.</p>';
    const differing = details.filter(item => item.difference !== 0);
    return `<details class="mt-2 rounded-lg border border-current/20 bg-white/60 p-2">
        <summary class="cursor-pointer font-bold">Lihat rincian tanggal transaksi</summary>
        <p class="my-2 text-[11px]">Jurnal lama dapat dicocokkan dari nama secara perkiraan. Periksa keterangannya sebelum menyimpulkan selisih per anggota.</p>
        ${differing.map(({ member, payments, journal, iuran, jurnal, difference }) => `<details class="my-1 rounded border border-current/20 p-2">
            <summary class="cursor-pointer font-semibold">${escapeHtml(member.name)} · Iuran ${formatRupiahCompactNoSpace(iuran)} · Jurnal ${formatRupiahCompactNoSpace(jurnal)} · Selisih ${difference < 0 ? '−' : '+'}${formatRupiahCompactNoSpace(Math.abs(difference))}</summary>
            <h4 class="mt-2 font-bold">Tabel Iuran Takziah</h4>
            ${payments.length ? `<div class="overflow-x-auto"><table class="w-full text-left text-[11px]">
                <thead><tr><th class="p-1">Tanggal pembayaran</th><th class="p-1">Musibah</th><th class="p-1 text-right">Nominal</th></tr></thead>
                <tbody>${payments.map(payment => `<tr class="border-t border-current/15"><td class="p-1 whitespace-nowrap">${escapeHtml(dateLabel(payment.date))}</td>
                    <td class="p-1">${escapeHtml(payment.event || '')}</td><td class="p-1 text-right whitespace-nowrap">${formatRupiahCompactNoSpace(payment.amount)}</td></tr>`).join('')}</tbody>
            </table></div>` : '<p class="text-[11px]">Tidak ada pembayaran tercatat.</p>'}
            <h4 class="mt-2 font-bold">Tabel Jurnal Kas Ranting</h4>${journalTable(journal)}
        </details>`).join('') || '<p class="text-[11px]">Tidak ada selisih pada anggota yang teridentifikasi.</p>'}
        ${unassigned.length ? `<h4 class="mt-2 font-bold">Jurnal yang belum dapat dicocokkan</h4>${journalTable(unassigned)}` : ''}
    </details>`;
}

function renderTakziahReconciliationNotice() {
    if (currentRole !== 'admin') return '';
    if (typeof takziahState === 'undefined' || !Array.isArray(jurnalKasState)) return '';
    const audit = getTakziahJournalReconciliation();
    const mismatch = audit.difference !== 0 || audit.issues.length > 0;
    return `<div class="no-print rounded-xl border ${mismatch ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-emerald-200 bg-emerald-50 text-emerald-900'} p-3 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <strong>${mismatch ? 'Penerimaan Iuran Takziah belum sinkron' : 'Penerimaan Iuran Takziah sinkron'}</strong>
            ${mismatch && currentRole === 'admin' ? '<button type="button" onclick="reconcileTakziahJournal()" class="rounded-lg bg-amber-700 px-3 py-1.5 font-bold text-white">Sinkronkan</button>' : ''}
        </div>
        <div class="mt-1">Tabel Iuran: ${formatRupiahCompactNoSpace(audit.expected)} · Jurnal Kas: ${formatRupiahCompactNoSpace(audit.actual)}</div>
        ${mismatch ? `<div class="mt-1 font-semibold">Selisih: ${formatRupiahCompactNoSpace(Math.abs(audit.difference))}${audit.issues.length ? ' · Periksa data pembayaran yang tidak cocok.' : ''}</div>
            ${currentRole === 'admin' && audit.rows.some(row => !isTakziahLinkedJurnalItem(row)) ? '<div class="mt-1">Sebagian jurnal lama belum memiliki tautan pembayaran. Sinkronisasi memerlukan kecocokan nama dan nominal yang unik.</div>' : ''}` : ''}
        ${currentRole === 'admin' ? renderTakziahReconciliationDetails(audit) : ''}
    </div>`;
}

async function reconcileTakziahJournal() {
    if (currentRole !== 'admin') return;
    if (typeof sharedStateSaveQueue !== 'undefined') await sharedStateSaveQueue;
    const audit = getTakziahJournalReconciliation();
    if (audit.issues.length) {
        showToast('Sinkronisasi dihentikan. Periksa transaksi pembayaran yang tidak cocok terlebih dahulu.', 'error');
        return;
    }
    const groupsByKey = new Map(audit.groups.map(group => [group.sourceKey, group]));
    const matched = new Map();
    const unlinked = [];
    for (const row of audit.rows) {
        if (!isTakziahLinkedJurnalItem(row)) {
            unlinked.push(row);
        } else if (groupsByKey.has(row.sourceKey)) {
            if (matched.has(row.sourceKey)) {
                showToast('Ada tautan jurnal ganda. Periksa transaksi tersebut sebelum sinkronisasi.', 'error');
                return;
            }
            matched.set(row.sourceKey, row);
        } else {
            showToast('Ada tautan jurnal lama yang tidak ditemukan pada tabel iuran. Periksa tautan tersebut sebelum sinkronisasi.', 'error');
            return;
        }
    }
    // Jurnal lama tanpa tautan hanya dipasangkan jika nama dan nominal cocok secara unik.
    for (const row of unlinked) {
        const candidates = audit.groups.filter(group => !matched.has(group.sourceKey) &&
            row.type === 'in' && Number(row.in ?? row.amount) === group.amount &&
            String(row.desc || '').toLocaleLowerCase('id-ID').includes(String(group.member.name).trim().toLocaleLowerCase('id-ID')));
        if (candidates.length !== 1) {
            showToast('Ada jurnal lama yang belum dapat dicocokkan dengan pasti. Periksa nominal dan nama pada jurnal.', 'error');
            return;
        }
        matched.set(candidates[0].sourceKey, row);
    }
    const ok = await showInAppDialog({
        title: 'Sinkronkan Penerimaan Takziah',
        message: 'Samakan jurnal penerimaan dengan pembayaran pada tabel Iuran Takziah? Transaksi jurnal yang tertaut akan diperbarui sesuai tabel iuran.',
        confirmText: 'Sinkronkan', cancelText: 'Batal'
    });
    if (!ok) return;
    const previousJournal = JSON.parse(JSON.stringify(jurnalKasState));
    const previousTakziah = JSON.parse(JSON.stringify(takziahState));
    try {
        const affected = new Set(audit.rows);
        const remaining = jurnalKasState.filter(row => !affected.has(row));
        let nextNo = remaining.reduce((max, row) => Math.max(max, Number(row.no) || 0), 0);
        audit.groups.forEach((group, index) => {
            const old = matched.get(group.sourceKey);
            const isoDate = normalizeTakziahPaymentDate(group.date) || getJurnalTransactionIsoDate(old);
            const date = isoDate ? isoDate.split('-').reverse().join('/') : '';
            remaining.push({
                ...(old || { id: `jk-takziah-sync-${Date.now()}-${index}`, no: ++nextNo }),
                sourceKey: group.sourceKey, isoDate, date,
                desc: getTakziahJournalDescription(group.member, group.eventIds),
                category: 'Iuran Takziah', type: 'in', in: group.amount, out: 0, amount: group.amount
            });
            if (group.transaction) group.transaction.amount = group.amount;
        });
        jurnalKasState = remaining;
        renumberJurnalTransactionsByDate(true);
        saveJurnalKasState(true);
        saveTakziahState(true);
        if (sbCredentials?.url && sbCredentials?.key) {
            const saved = await saveSharedAppStatePatch({ jurnal_kas_data: jurnalKasState, takziah_data: takziahState });
            if (!saved) throw new Error('Cloud tidak mengonfirmasi penyimpanan.');
        }
        if (currentMainView === 'takziah') renderTakziahView();
        if (currentMainView === 'jurnal') renderJurnalView();
        showToast('Penerimaan Iuran Takziah dan Jurnal Kas berhasil disinkronkan.', 'success');
    } catch (error) {
        jurnalKasState = previousJournal;
        takziahState = previousTakziah;
        saveJurnalKasState(true);
        saveTakziahState(true);
        if (currentMainView === 'takziah') renderTakziahView();
        if (currentMainView === 'jurnal') renderJurnalView();
        showToast(`Sinkronisasi gagal: ${error.message}`, 'error');
    }
}

function getJurnalTransactionIsoDate(item) {
    const isoDate = String(item?.isoDate || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
    const dmy = String(item?.date || '').trim().match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    return dmy ? `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}` : '';
}

function renumberJurnalTransactionsByDate(skipCloudSave = false) {
    if (!Array.isArray(jurnalKasState) || !jurnalKasState.length) return false;
    const chronological = [...jurnalKasState].sort((a, b) => {
        const dateA = getJurnalTransactionIsoDate(a);
        const dateB = getJurnalTransactionIsoDate(b);
        if (dateA !== dateB) {
            if (!dateA) return 1;
            if (!dateB) return -1;
            return dateA.localeCompare(dateB);
        }
        return (Number(a.no) || 0) - (Number(b.no) || 0);
    });
    const changed = chronological.some((item, index) => Number(item.no) !== index + 1);
    if (!changed) return false;
    chronological.forEach((item, index) => { item.no = index + 1; });
    saveJurnalKasState(skipCloudSave);
    return true;
}

// Saldo kumulatif dihitung sesuai tanggal transaksi; No dipakai sebagai tie-breaker.
function getJurnalWithCumulativeBalance() {
    const sortedChronological = [...jurnalKasState].sort((a, b) => {
        const dateA = getJurnalTransactionIsoDate(a);
        const dateB = getJurnalTransactionIsoDate(b);
        if (dateA !== dateB) {
            if (!dateA) return 1;
            if (!dateB) return -1;
            return dateA.localeCompare(dateB);
        }
        return (Number(a.no) || 0) - (Number(b.no) || 0);
    });
    let running = 0;
    sortedChronological.forEach(item => {
        const inAmt = Number(item.in) || 0;
        const outAmt = Number(item.out) || 0;
        running += (inAmt - outAmt);
        item.runningBalance = running;
    });
    return sortedChronological;
}

function getJurnalUniqueCategories() {
    const cats = new Set(jurnalKasCategories);
    jurnalKasState.forEach(item => {
        if (item.category) cats.add(item.category);
    });
    return Array.from(cats).sort();
}

function refreshJurnalCategorySelect(selectId, selectedValue = '', lockTakziah = false) {
    const select = document.getElementById(selectId);
    if (!select) return;
    const categories = getJurnalUniqueCategories();
    select.innerHTML = [
        '<option value="">Pilih kategori transaksi</option>',
        ...categories.map(category => {
            const locked = lockTakziah && isTakziahJournalCategory(category);
            const label = locked ? `${category} (khusus form edit)` : category;
            return `<option value="${escapeHtml(category)}" ${locked ? 'disabled' : ''}>${escapeHtml(label)}</option>`;
        })
    ].join('');
    select.value = categories.includes(selectedValue) && !(lockTakziah && isTakziahJournalCategory(selectedValue)) ? selectedValue : '';
}

function refreshNewJurnalCategorySelect(selectedValue = '') {
    refreshJurnalCategorySelect('new-jurnal-category', selectedValue, true);
}

function refreshEditJurnalCategorySelect(selectedValue = '') {
    refreshJurnalCategorySelect('edit-jurnal-category', selectedValue);
}

function isTakziahJournalCategory(category) {
    return String(category || '').trim().toLowerCase() === 'iuran takziah';
}

function findTakziahMemberIdFromDescription(description) {
    if (typeof takziahState === 'undefined' || !Array.isArray(takziahState.members)) return '';
    const normalized = String(description || '').toLowerCase();
    const match = [...takziahState.members]
        .filter(member => member.name && normalized.includes(String(member.name).toLowerCase()))
        .sort((a, b) => String(b.name).length - String(a.name).length)[0];
    return match ? match.id : '';
}

function getJurnalDescriptionValue(mode) {
    const memberSelect = document.getElementById(`${mode}-jurnal-desc-member`);
    if (memberSelect) {
        const member = (typeof takziahState !== 'undefined' ? takziahState.members : []).find(item => item.id === memberSelect.value);
        return member ? `Iuran Takziah - ${member.name}` : '';
    }
    return document.getElementById(`${mode}-jurnal-desc`)?.value.trim() || '';
}

function renderJurnalDescriptionField(mode, currentValue = '') {
    const container = document.getElementById(`${mode}-jurnal-desc-container`);
    const categorySelect = document.getElementById(`${mode}-jurnal-category`);
    if (!container || !categorySelect) return;

    if (isTakziahJournalCategory(categorySelect.value)) {
        const members = typeof takziahState !== 'undefined' && Array.isArray(takziahState.members)
            ? [...takziahState.members].sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'id'))
            : [];
        const selectedMemberId = findTakziahMemberIdFromDescription(currentValue);
        container.innerHTML = `
            <label for="${mode}-jurnal-desc-member" class="block text-xs font-bold text-slate-700 mb-1">Keterangan Lengkap</label>
            <select id="${mode}-jurnal-desc-member" required class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold outline-none focus:border-emerald-500">
                <option value="">${members.length ? 'Pilih nama anggota' : 'Belum ada anggota Takziah'}</option>
                ${members.map(member => `<option value="${escapeHtml(member.id)}" ${member.id === selectedMemberId ? 'selected' : ''}>${escapeHtml(member.name)}</option>`).join('')}
            </select>
        `;
        return;
    }

    container.innerHTML = `
        <label for="${mode}-jurnal-desc" class="block text-xs font-bold text-slate-700 mb-1">Keterangan Lengkap</label>
        <textarea id="${mode}-jurnal-desc" required rows="2" placeholder="Tuliskan keterangan detail transaksi..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold outline-none focus:border-emerald-500">${escapeHtml(currentValue)}</textarea>
    `;
}

function handleJurnalCategorySelection(mode) {
    renderJurnalDescriptionField(mode, getJurnalDescriptionValue(mode));
}

function openJurnalCategoryManager() {
    if (currentRole !== 'admin') return;
    let modal = document.getElementById('jurnal-category-manager-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'jurnal-category-manager-modal';
        modal.className = 'fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-sm hidden items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full p-5 space-y-4 max-h-[85vh] flex flex-col">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
                    <div>
                        <h3 class="font-display font-extrabold text-base text-slate-900">Kelola Kategori Jurnal Kas</h3>
                        <p class="text-[11px] text-slate-500 mt-0.5">Kategori yang dipakai transaksi tidak dapat dihapus.</p>
                    </div>
                    <button type="button" onclick="closeJurnalCategoryManager()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">×</button>
                </div>
                <form id="form-add-jurnal-category" class="flex gap-2 shrink-0">
                    <input type="text" id="new-jurnal-category-name" required maxlength="80" placeholder="Nama kategori baru" class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold outline-none focus:border-emerald-500">
                    <button type="submit" class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Tambah</button>
                </form>
                <div id="jurnal-category-manager-list" class="flex-1 overflow-y-auto space-y-2 pr-1"></div>
            </div>
        `;
        document.body.appendChild(modal);
        modal.querySelector('#form-add-jurnal-category').addEventListener('submit', handleAddJurnalCategory);
        modal.querySelector('#jurnal-category-manager-list').addEventListener('click', handleJurnalCategoryManagerAction);
    }
    renderJurnalCategoryManager();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeJurnalCategoryManager() {
    const modal = document.getElementById('jurnal-category-manager-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function renderJurnalCategoryManager() {
    const list = document.getElementById('jurnal-category-manager-list');
    if (!list) return;
    const categories = getJurnalUniqueCategories();
    if (categories.length === 0) {
        list.innerHTML = '<p class="py-8 text-center text-xs text-slate-400">Belum ada kategori.</p>';
        return;
    }
    list.innerHTML = categories.map(category => {
        const usageCount = jurnalKasState.filter(item => item.category === category).length;
        return `
            <div class="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                <div class="min-w-0 flex-1">
                    <div class="truncate text-xs font-bold text-slate-800">${escapeHtml(category)}</div>
                    <div class="text-[10px] text-slate-500">${usageCount} transaksi</div>
                </div>
                <button type="button" data-category-action="rename" data-category="${escapeHtml(category)}" class="px-2 py-1 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 text-[10px] font-bold">Ubah</button>
                <button type="button" data-category-action="delete" data-category="${escapeHtml(category)}" class="px-2 py-1 rounded-lg ${usageCount ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'} text-[10px] font-bold" ${usageCount ? 'disabled' : ''}>Hapus</button>
            </div>
        `;
    }).join('');
}

function handleAddJurnalCategory(event) {
    event.preventDefault();
    if (currentRole !== 'admin') return;
    const input = document.getElementById('new-jurnal-category-name');
    const name = input?.value.trim();
    if (!name) return;
    if (getJurnalUniqueCategories().some(category => category.toLowerCase() === name.toLowerCase())) {
        showToast('Kategori tersebut sudah ada.', 'error');
        return;
    }
    jurnalKasCategories = getJurnalUniqueCategories();
    jurnalKasCategories.push(name);
    saveJurnalCategoryState();
    refreshNewJurnalCategorySelect(name);
    refreshEditJurnalCategorySelect(document.getElementById('edit-jurnal-category')?.value || '');
    handleJurnalCategorySelection('new');
    handleJurnalCategorySelection('edit');
    renderJurnalCategoryManager();
    input.value = '';
    showToast(`Kategori “${name}” berhasil ditambahkan.`, 'success');
}

async function handleJurnalCategoryManagerAction(event) {
    if (currentRole !== 'admin') return;
    const button = event.target.closest('[data-category-action]');
    if (!button) return;
    const category = button.dataset.category;
    const editSelectedCategory = document.getElementById('edit-jurnal-category')?.value || '';

    if (button.dataset.categoryAction === 'rename') {
        const newName = await showInAppDialog({
            title: 'Ubah Kategori Jurnal Kas',
            message: 'Nama baru juga akan diterapkan ke transaksi yang menggunakan kategori ini.',
            inputDefault: category,
            confirmText: 'Simpan'
        });
        if (!newName || !newName.trim()) return;
        const cleanedName = newName.trim();
        if (cleanedName.toLowerCase() !== category.toLowerCase() && getJurnalUniqueCategories().some(item => item.toLowerCase() === cleanedName.toLowerCase())) {
            showToast('Kategori dengan nama tersebut sudah ada.', 'error');
            return;
        }
        jurnalKasCategories = getJurnalUniqueCategories().map(item => item === category ? cleanedName : item);
        jurnalKasState.forEach(item => {
            if (item.category === category) item.category = cleanedName;
        });
        if (jurnalFilter.category === category) jurnalFilter.category = cleanedName;
        saveJurnalCategoryState();
        saveJurnalKasState();
        refreshNewJurnalCategorySelect(cleanedName);
        refreshEditJurnalCategorySelect(editSelectedCategory === category ? cleanedName : editSelectedCategory);
        handleJurnalCategorySelection('new');
        handleJurnalCategorySelection('edit');
        renderJurnalCategoryManager();
        renderJurnalView();
        showToast('Kategori dan transaksi terkait berhasil diperbarui.', 'success');
        return;
    }

    if (button.dataset.categoryAction === 'delete') {
        const usageCount = jurnalKasState.filter(item => item.category === category).length;
        if (usageCount > 0) {
            showToast('Kategori masih dipakai transaksi dan tidak dapat dihapus.', 'error');
            return;
        }
        const confirmed = await showInAppDialog({
            title: 'Hapus Kategori?',
            message: `Kategori “${category}” akan dihapus dari daftar referensi.`,
            confirmText: 'Hapus',
            cancelText: 'Batal'
        });
        if (!confirmed) return;
        jurnalKasCategories = getJurnalUniqueCategories().filter(item => item !== category);
        saveJurnalCategoryState();
        refreshNewJurnalCategorySelect();
        refreshEditJurnalCategorySelect(editSelectedCategory);
        handleJurnalCategorySelection('new');
        handleJurnalCategorySelection('edit');
        renderJurnalCategoryManager();
        renderJurnalView();
        showToast('Kategori berhasil dihapus.', 'success');
    }
}

function getJurnalUniqueYears() {
    const years = new Set();
    const curYear = String(new Date().getFullYear());
    years.add(curYear);
    jurnalKasState.forEach(item => {
        if (item.isoDate && item.isoDate.length >= 4) {
            years.add(item.isoDate.substring(0, 4));
        }
    });
    return Array.from(years).sort().reverse();
}

function setJurnalFilter(key, value) {
    jurnalFilter[key] = value;
    jurnalFilterWasChanged = true;
    renderJurnalView();
}

function resetJurnalFilters() {
    jurnalFilter = getJurnalDefaultFilter();
    jurnalFilterWasChanged = false;
    renderJurnalView();
}

let isJurnalFilterCollapsed = true;
let lastJurnalScrollY = 0;
let jurnalScrollDownStartY = null;
let isJurnalHeaderCompact = false;
let jurnalScrollFrame = null;

function toggleJurnalManageMode() {
    if (currentRole !== 'admin') return;
    isJurnalManageMode = !isJurnalManageMode;
    renderJurnalView();
}

function toggleJurnalFilterCollapse() {
    isJurnalFilterCollapsed = !isJurnalFilterCollapsed;
    renderJurnalView();
}

function collapseJurnalFilterOnScroll() {
    if (isJurnalFilterCollapsed) return;
    isJurnalFilterCollapsed = true;
    const filterBody = document.getElementById('jurnal-filter-body');
    filterBody?.classList.add('hidden');
    filterBody?.classList.remove('space-y-3', 'pt-1');

    const toggleButton = document.getElementById('jurnal-filter-collapse-button');
    const toggleLabel = toggleButton?.querySelector('span');
    if (toggleLabel) toggleLabel.textContent = 'Tampilkan Filter';
    toggleButton?.querySelector('svg')?.classList.remove('rotate-180');
}

function renderJurnalView() {
    const container = document.getElementById('jurnal-view');
    if (!container) return;

    loadJurnalKasState();
    renumberJurnalTransactionsByDate();
    const isAdmin = currentRole === 'admin';
    const canManageRows = isAdmin && isJurnalManageMode;

    if (!jurnalFilterWasChanged) {
        const availableDates = jurnalKasState
            .map(item => getJurnalTransactionIsoDate(item))
            .filter(Boolean)
            .sort();
        const latestIsoDate = availableDates[availableDates.length - 1];
        if (latestIsoDate) {
            jurnalFilter.year = latestIsoDate.slice(0, 4);
            jurnalFilter.month = latestIsoDate.slice(5, 7);
        }
        jurnalFilter.sort = 'asc';
    }

    // 1. Dapatkan semua data dengan saldo kumulatif berjalan
    const allChronological = getJurnalWithCumulativeBalance();

    // 2. Hitung Grand Total Keseluruhan (All Time)
    const grandTotalIn = allChronological.reduce((acc, it) => acc + (Number(it.in) || 0), 0);
    const grandTotalOut = allChronological.reduce((acc, it) => acc + (Number(it.out) || 0), 0);
    const grandTotalBalance = grandTotalIn - grandTotalOut;

    // 3. Filter data sesuai filter aktif
    const searchLow = (jurnalFilter.search || '').trim().toLowerCase();
    let filtered = allChronological.filter(item => {
        if (searchLow) {
            const matchDesc = (item.desc || '').toLowerCase().includes(searchLow);
            const matchCat = (item.category || '').toLowerCase().includes(searchLow);
            const matchDate = (item.date || '').toLowerCase().includes(searchLow);
            const matchNo = String(item.no) === searchLow;
            if (!matchDesc && !matchCat && !matchDate && !matchNo) return false;
        }
        if (jurnalFilter.year !== 'all') {
            if (!item.isoDate || !item.isoDate.startsWith(jurnalFilter.year)) return false;
        }
        if (jurnalFilter.month !== 'all') {
            const expectedYm = jurnalFilter.year !== 'all'
                ? `${jurnalFilter.year}-${jurnalFilter.month}`
                : `-${jurnalFilter.month}-`;
            if (!item.isoDate || !item.isoDate.includes(expectedYm)) return false;
        }
        if (jurnalFilter.type !== 'all') {
            if (item.type !== jurnalFilter.type) return false;
        }
        if (jurnalFilter.category !== 'all') {
            if (item.category !== jurnalFilter.category) return false;
        }
        return true;
    });

    // 4. Urutkan tampilan
    if (jurnalFilter.sort === 'desc') {
        filtered = [...filtered].reverse();
    }

    // 5. Hitung subtotal filter
    const filteredIn = filtered.reduce((acc, it) => acc + (Number(it.in) || 0), 0);
    const filteredOut = filtered.reduce((acc, it) => acc + (Number(it.out) || 0), 0);
    const filteredNet = filteredIn - filteredOut;

    const uniqueCats = getJurnalUniqueCategories();
    const uniqueYears = getJurnalUniqueYears();

    // Render HTML
    container.innerHTML = `
        <!-- HEADER JURNAL KAS (TERKUNCI / STICKY DI ATAS) -->
        <div id="jurnal-header-card-wrapper" class="relative sticky top-[56px] z-40 -mx-4 px-4 py-1.5 flex flex-col gap-2 bg-white/95 backdrop-blur-md transition-all shadow-2xs">
            <div id="jurnal-header-banner" class="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white shadow-md border border-emerald-900/40 transition-all duration-200">
                <div class="flex items-center justify-between">
                    <div>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                            Buku Kas Umum
                        </span>
                        <h2 id="jurnal-header-title" class="font-display font-extrabold text-base sm:text-lg mt-0.5 text-white">
                            Jurnal Kas Ranting Muhammadiyah Bandar Malela (Kas Masuk &amp; Kas Keluar)
                        </h2>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="text-[11px] font-semibold text-emerald-300 block">Total ${allChronological.length} Transaksi</span>
                        <span class="text-[10px] text-slate-300">2023 - 2026</span>
                    </div>
                </div>
            </div>

        <!-- 3 KPI RINGKASAN KAS -->
        <div id="jurnal-kpi-sticky-section" class="mx-auto w-full max-w-[680px]">
        <div class="grid grid-cols-3 gap-1 sm:gap-2">
            <div class="min-w-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl bg-emerald-50/90 border border-emerald-200 shadow-2xs">
                <div class="text-[8px] sm:text-[11px] font-bold text-emerald-800 uppercase tracking-normal sm:tracking-wider whitespace-nowrap">Total Kas Masuk</div>
                <div class="font-display font-extrabold text-[10px] sm:text-lg text-emerald-900 mt-0.5 sm:mt-1 whitespace-nowrap">
                    Rp${formatIndoDots(grandTotalIn)}
                </div>
            </div>

            <div class="min-w-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl bg-rose-50/90 border border-rose-200 shadow-2xs">
                <div class="text-[8px] sm:text-[11px] font-bold text-rose-800 uppercase tracking-normal sm:tracking-wider whitespace-nowrap">Total Kas Keluar</div>
                <div class="font-display font-extrabold text-[10px] sm:text-lg text-rose-900 mt-0.5 sm:mt-1 whitespace-nowrap">
                    Rp${formatIndoDots(grandTotalOut)}
                </div>
            </div>

            <div class="min-w-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-100/70 border border-teal-300 shadow-2xs">
                <div class="flex items-center justify-between">
                    <div class="text-[8px] sm:text-[11px] font-bold text-teal-900 uppercase tracking-normal sm:tracking-wider whitespace-nowrap">Saldo Kas Akhir</div>
                    <span class="text-[7px] sm:text-[9px] px-1 sm:px-1.5 py-0.2 rounded bg-teal-600 text-white font-bold">Real</span>
                </div>
                <div class="font-display font-extrabold text-[10px] sm:text-lg text-teal-950 mt-0.5 sm:mt-1 whitespace-nowrap">
                    Rp${formatIndoDots(grandTotalBalance)}
                </div>
            </div>
        </div>
        </div>

        <!-- FILTER & PENCARIAN CONTROLS (NO-PRINT) -->
        <div id="jurnal-filter-sticky-section" class="bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-50 rounded-2xl border border-orange-200 p-2.5 space-y-2 shadow-xs no-print">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <span class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                        <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                        </svg>
                        Filter & Pencarian Jurnal
                    </span>
                    <button type="button" id="jurnal-filter-collapse-button" onclick="toggleJurnalFilterCollapse()" class="px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-200 transition-colors flex items-center gap-1">
                        <span>${isJurnalFilterCollapsed ? 'Tampilkan Filter' : 'Sembunyikan Filter'}</span>
                        <svg class="w-3.5 h-3.5 transition-transform duration-200 ${isJurnalFilterCollapsed ? '' : 'rotate-180'}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                </div>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="resetJurnalFilters()" class="text-[11px] font-bold text-slate-500 hover:text-slate-800 hover:underline">
                        Reset Filter
                    </button>
                    ${isAdmin ? `
                        <button type="button" onclick="toggleJurnalManageMode()" aria-pressed="${isJurnalManageMode}" class="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold ${isJurnalManageMode ? 'border-amber-300 bg-amber-100 text-amber-900' : 'border-slate-300 bg-white text-slate-600'}">
                            ${isJurnalManageMode ? 'Mode Ubah &amp; Hapus Aktif' : 'Aktifkan Ubah &amp; Hapus'}
                        </button>
                        <button type="button" onclick="openAddJurnalModal()" class="px-3.5 py-2 rounded-xl border border-sky-300 border-b-4 border-b-indigo-800 bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 text-white text-xs font-extrabold shadow-lg shadow-blue-300/60 transition-all hover:from-sky-300 hover:via-blue-500 hover:to-indigo-500 active:translate-y-0.5 active:border-b-2 active:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2">
                            + Transaksi Baru
                        </button>
                    ` : ''}
                </div>
            </div>

            <div class="space-y-2 pt-1">
                <div class="relative">
                    <input type="text"
                        id="jurnal-search-input"
                        value="${escapeHtml(jurnalFilter.search)}"
                        oninput="setJurnalFilter('search', this.value)"
                        placeholder="Cari transaksi, keterangan, nama jamaah, atau kategori..."
                        class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-emerald-500 bg-slate-50/50">
                    <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <div>
                        <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Tahun</label>
                        <select onchange="setJurnalFilter('year', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white text-slate-800 outline-none">
                            <option value="all" ${jurnalFilter.year === 'all' ? 'selected' : ''}>Semua Tahun</option>
                            ${uniqueYears.map(y => `<option value="${y}" ${jurnalFilter.year === y ? 'selected' : ''}>${y}</option>`).join('')}
                        </select>
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Bulan</label>
                        <select onchange="setJurnalFilter('month', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white text-slate-800 outline-none">
                            <option value="all" ${jurnalFilter.month === 'all' ? 'selected' : ''}>Semua Bulan</option>
                            <option value="01" ${jurnalFilter.month === '01' ? 'selected' : ''}>01 - Januari</option>
                            <option value="02" ${jurnalFilter.month === '02' ? 'selected' : ''}>02 - Februari</option>
                            <option value="03" ${jurnalFilter.month === '03' ? 'selected' : ''}>03 - Maret</option>
                            <option value="04" ${jurnalFilter.month === '04' ? 'selected' : ''}>04 - April</option>
                            <option value="05" ${jurnalFilter.month === '05' ? 'selected' : ''}>05 - Mei</option>
                            <option value="06" ${jurnalFilter.month === '06' ? 'selected' : ''}>06 - Juni</option>
                            <option value="07" ${jurnalFilter.month === '07' ? 'selected' : ''}>07 - Juli</option>
                            <option value="08" ${jurnalFilter.month === '08' ? 'selected' : ''}>08 - Agustus</option>
                            <option value="09" ${jurnalFilter.month === '09' ? 'selected' : ''}>09 - September</option>
                            <option value="10" ${jurnalFilter.month === '10' ? 'selected' : ''}>10 - Oktober</option>
                            <option value="11" ${jurnalFilter.month === '11' ? 'selected' : ''}>11 - November</option>
                            <option value="12" ${jurnalFilter.month === '12' ? 'selected' : ''}>12 - Desember</option>
                        </select>
                    </div>

                </div>
            </div>
            <div id="jurnal-filter-body" class="${isJurnalFilterCollapsed ? 'hidden' : 'space-y-3 pt-1'}">
                <div class="grid grid-cols-2 gap-2">
                    <div>
                        <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Jenis Kas</label>
                        <select onchange="setJurnalFilter('type', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white text-slate-800 outline-none">
                            <option value="all" ${jurnalFilter.type === 'all' ? 'selected' : ''}>Semua (Masuk & Keluar)</option>
                            <option value="in" ${jurnalFilter.type === 'in' ? 'selected' : ''}>Kas Masuk (+)</option>
                            <option value="out" ${jurnalFilter.type === 'out' ? 'selected' : ''}>Kas Keluar (-)</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Urutan Tanggal</label>
                        <select onchange="setJurnalFilter('sort', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white text-slate-800 outline-none">
                            <option value="asc" ${jurnalFilter.sort === 'asc' ? 'selected' : ''}>Terlama → Terbaru</option>
                            <option value="desc" ${jurnalFilter.sort === 'desc' ? 'selected' : ''}>Terbaru → Terlama</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Kategori Transaksi</label>
                    <select onchange="setJurnalFilter('category', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white text-slate-800 outline-none">
                        <option value="all" ${jurnalFilter.category === 'all' ? 'selected' : ''}>Semua Kategori</option>
                        ${uniqueCats.map(cat => `<option value="${cat}" ${jurnalFilter.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
                    </select>
                </div>

                <!-- TOMBOL EKSPOR & AKSI -->
                <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-100">
                    <span class="text-[11px] font-semibold text-slate-500">
                        Menampilkan <strong>${filtered.length}</strong> dari ${allChronological.length} transaksi
                    </span>
                    <div class="flex flex-wrap items-center gap-1.5">
                        <button type="button" onclick="copyJurnalSummaryText()" class="px-2.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs">
                            Salin Rekap
                        </button>
                        <select id="jurnal-export-category" onchange="setJurnalExportCategory(this.value)" aria-label="Pilih kategori ekspor" title="Pilih kategori laporan yang akan diekspor" class="max-w-40 px-2 py-1.5 rounded-xl border border-slate-200 bg-white text-[11px] font-bold text-slate-700">
                            <option value="all" ${jurnalExportCategory === 'all' ? 'selected' : ''}>Semua Kategori</option>
                            ${uniqueCats.map(category => `<option value="${escapeHtml(category)}" ${jurnalExportCategory === category ? 'selected' : ''}>${escapeHtml(category)}</option>`).join('')}
                        </select>
                        <button type="button" onclick="exportJurnalToPDF()" class="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs">
                            Ekspor PDF
                        </button>
                        <button type="button" onclick="exportJurnalToExcel()" class="px-2.5 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs">
                            Ekspor Excel
                        </button>
                    </div>
                </div>
            </div>
        </div>

            <!-- TABEL HEADER TERKUNCI DI BAWAH RINGKASAN DAN FILTER -->
            <div id="jurnal-sticky-table-header-wrap" class="hidden absolute -bottom-10 left-4 right-4 z-40 rounded-xl overflow-hidden shadow-md border border-slate-800 bg-slate-900 transition-opacity">
                <div id="jurnal-sticky-table-header-scroll" class="overflow-x-hidden no-scrollbar">
                    <table id="jurnal-sticky-clone-table" class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="bg-slate-900 text-white text-[11px] font-bold tracking-wide">
                                <th class="py-2.5 px-2.5 text-center border-r border-slate-800 w-10">No</th>
                                <th class="py-2.5 px-2.5 border-r border-slate-800 w-24 bg-slate-900 text-white font-bold">Tanggal</th>
                                <th class="py-2.5 px-3 border-r border-slate-800 min-w-[200px]">Keterangan & Kategori</th>
                                <th class="py-2.5 px-3 text-right border-r border-slate-800 text-emerald-300 w-28">Kas Masuk</th>
                                <th class="py-2.5 px-3 text-right border-r border-slate-800 text-rose-300 w-28">Kas Keluar</th>
                                <th class="py-2.5 px-3 text-right text-teal-300 w-32">Saldo Kas</th>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>

        ${renderTakziahReconciliationNotice()}
        <!-- TABEL JURNAL KAS AKUNTANSI -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div id="jurnal-table-scroll-container" class="overflow-x-auto no-scrollbar">
                <table id="jurnal-main-table" class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="bg-slate-900 text-white text-[11px] font-bold tracking-wide">
                            <th class="py-2.5 px-2.5 text-center border-r border-slate-800 w-10">No</th>
                            <th class="py-2.5 px-2.5 border-r border-slate-800 w-24 bg-slate-900 text-white font-bold" style="position: static !important; box-shadow: none !important;">Tanggal</th>
                            <th class="py-2.5 px-3 border-r border-slate-800 min-w-[200px]">Keterangan & Kategori</th>
                            <th class="py-2.5 px-3 text-right border-r border-slate-800 text-emerald-300 w-28">Kas Masuk</th>
                            <th class="py-2.5 px-3 text-right border-r border-slate-800 text-rose-300 w-28">Kas Keluar</th>
                            <th class="py-2.5 px-3 text-right text-teal-300 w-32">Saldo Kas</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 font-medium">
                        ${filtered.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-8 text-center text-slate-400 text-xs">
                                    Tidak ada data transaksi yang cocok dengan filter.
                                </td>
                            </tr>
                        ` : filtered.map((item, idx) => {
                            const isMasuk = item.in > 0;
                            const isKeluar = item.out > 0;
                            const isTakziahLinked = isTakziahLinkedJurnalItem(item);
                            const catBadgeCls = getJurnalCategoryBadgeClass(item.category);
                            const rowBg = idx % 2 === 1 ? 'bg-slate-100/75' : 'bg-white';
                            return `
                                <tr class="${rowBg} hover:bg-emerald-50/80 transition-colors ${canManageRows && !isTakziahLinked ? 'cursor-pointer' : ''}" ${canManageRows && !isTakziahLinked ? `onclick="if (!event.target.closest('button')) openEditJurnalModal('${item.id}')"` : ''}>
                                    <td class="py-2.5 px-2.5 text-center text-slate-500 font-bold border-r border-slate-200/80">
                                        ${item.no}
                                    </td>
                                    <td class="py-2.5 px-2.5 text-slate-800 font-semibold border-r border-slate-200/80 whitespace-nowrap" style="position: static !important; box-shadow: none !important;">
                                        ${item.date}
                                    </td>
                                    <td class="py-2.5 px-3 border-r border-slate-200/80 leading-snug">
                                        <div class="font-semibold text-slate-900">${escapeHtml(item.desc)}</div>
                                        <div class="mt-1.5 flex items-center justify-between gap-1.5 flex-wrap">
                                            <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${catBadgeCls}">
                                                ${escapeHtml(item.category)}
                                            </span>
                                            ${canManageRows ? `
                                                <div class="inline-flex items-center gap-1.5 no-print" onclick="event.stopPropagation()">
                                                    <button type="button" onclick="openEditJurnalModal('${item.id}')" ${isTakziahLinked ? 'disabled title="Ubah transaksi ini dari tabel Iuran Takziah"' : `title="Ubah Transaksi #${item.no}"`} class="px-2 py-0.5 rounded-md ${isTakziahLinked ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-amber-50 hover:bg-amber-100 text-amber-800'} text-[10px] font-bold border border-amber-300 transition-colors inline-flex items-center gap-1 shadow-2xs">
                                                        <svg class="w-3 h-3 text-amber-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                                        <span>Ubah</span>
                                                    </button>
                                                    ${isTakziahLinked ? `
                                                        <span title="Transaksi ini dikelola dari tabel Iuran Takziah" class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 text-[10px] font-semibold border border-sky-200">Dikelola dari Iuran Takziah</span>
                                                    ` : `
                                                        <button type="button" onclick="confirmDeleteJurnalItem('${item.id}')" title="Hapus Transaksi #${item.no}" class="px-2 py-0.5 rounded-md bg-rose-50 hover:bg-rose-100 text-rose-800 text-[10px] font-bold border border-rose-300 transition-colors inline-flex items-center gap-1 shadow-2xs">
                                                            <svg class="w-3 h-3 text-rose-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                                            <span>Hapus</span>
                                                        </button>
                                                    `}
                                                </div>
                                            ` : ''}
                                        </div>
                                    </td>
                                    <td class="py-2.5 px-3 text-right border-r border-slate-200/80 whitespace-nowrap font-bold ${isMasuk ? 'text-emerald-700 font-extrabold' : 'text-slate-300'}">
                                        ${isMasuk ? '+ Rp' + formatIndoDots(item.in) : '-'}
                                    </td>
                                    <td class="py-2.5 px-3 text-right border-r border-slate-200/80 whitespace-nowrap font-bold ${isKeluar ? 'text-rose-700 font-extrabold' : 'text-slate-300'}">
                                        ${isKeluar ? '- Rp' + formatIndoDots(item.out) : '-'}
                                    </td>
                                    <td class="py-2.5 px-3 text-right whitespace-nowrap font-extrabold text-slate-900">
                                        Rp${formatIndoDots(item.runningBalance)}
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                    <tfoot>
                        <tr class="bg-slate-950 text-white font-extrabold text-xs">
                            <td colspan="3" class="py-3 px-3 text-right border-r border-slate-800 bg-slate-950 text-white">
                                SUBTOTAL HASIL FILTER:
                            </td>
                            <td class="py-3 px-3 text-right border-r border-slate-800 text-emerald-400 whitespace-nowrap bg-slate-950">
                                + Rp${formatIndoDots(filteredIn)}
                            </td>
                            <td class="py-3 px-3 text-right border-r border-slate-800 text-rose-400 whitespace-nowrap bg-slate-950">
                                - Rp${formatIndoDots(filteredOut)}
                            </td>
                            <td class="py-3 px-3 text-right text-teal-300 whitespace-nowrap bg-slate-950">
                                Rp${formatIndoDots(filteredNet)}
                            </td>
                        </tr>
                        <tr class="bg-slate-900 text-slate-200 font-extrabold text-[11px] border-t border-slate-800">
                            <td colspan="3" class="py-2.5 px-3 text-right border-r border-slate-800 bg-slate-900 text-slate-200">
                                TOTAL KAS AKHIR KESELURUHAN (ALL TIME):
                            </td>
                            <td class="py-2.5 px-3 text-right border-r border-slate-800 text-emerald-300 whitespace-nowrap bg-slate-900">
                                Rp${formatIndoDots(grandTotalIn)}
                            </td>
                            <td class="py-2.5 px-3 text-right border-r border-slate-800 text-rose-300 whitespace-nowrap bg-slate-900">
                                Rp${formatIndoDots(grandTotalOut)}
                            </td>
                            <td class="py-2.5 px-3 text-right text-emerald-300 whitespace-nowrap font-bold text-xs bg-slate-900">
                                Rp${formatIndoDots(grandTotalBalance)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>

        ${isAdmin ? `
            <div class="p-3 bg-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-600 no-print">
                <span>Mode Admin Aktif: Anda dapat menambah, mengedit, atau menghapus transaksi.</span>
                <button type="button" onclick="resetJurnalKasToDefault()" class="px-2 py-1 rounded bg-white hover:bg-slate-200 text-rose-700 font-bold text-[11px] border border-slate-300">
                    Reset 191 Data Awal
                </button>
            </div>
        ` : ''}
    `;

    setTimeout(setupStickyJurnalHeader, 30);
}

function syncJurnalHeaderWidths() {
    const mainThs = document.querySelectorAll('#jurnal-main-table thead th');
    const cloneThs = document.querySelectorAll('#jurnal-sticky-clone-table thead th');
    const mainTable = document.getElementById('jurnal-main-table');
    const cloneTable = document.getElementById('jurnal-sticky-clone-table');
    if (!mainTable || !cloneTable || mainThs.length === 0 || cloneThs.length === 0) return;

    cloneTable.style.width = `${mainTable.offsetWidth}px`;
    mainThs.forEach((th, idx) => {
        if (cloneThs[idx]) {
            const w = th.getBoundingClientRect().width;
            cloneThs[idx].style.width = `${w}px`;
            cloneThs[idx].style.minWidth = `${w}px`;
            cloneThs[idx].style.maxWidth = `${w}px`;
        }
    });
}

function handleJurnalScroll() {
    const wrapper = document.getElementById('jurnal-header-card-wrapper');
    const stickyHeader = document.getElementById('jurnal-sticky-table-header-wrap');
    const mainTable = document.getElementById('jurnal-main-table');
    if (!wrapper || !stickyHeader || !mainTable) return;

    const currentScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const isMobileViewport = window.matchMedia('(max-width: 639px)').matches;
    // Hysteresis prevents the compact state from toggling repeatedly near one scroll threshold.
    if (!isMobileViewport) {
        isJurnalHeaderCompact = false;
    } else if (!isJurnalHeaderCompact && currentScrollY >= 56) {
        isJurnalHeaderCompact = true;
    } else if (isJurnalHeaderCompact && currentScrollY <= 20) {
        isJurnalHeaderCompact = false;
    }
    const isScrolledOnMobile = isMobileViewport && isJurnalHeaderCompact;
    const headerBanner = document.getElementById('jurnal-header-banner');
    const headerDescription = document.getElementById('jurnal-header-description');
    const headerTitle = document.getElementById('jurnal-header-title');
    if (headerDescription) {
        const compactState = String(isScrolledOnMobile);
        if (headerDescription.dataset.compact !== compactState) {
            headerDescription.style.maxHeight = isScrolledOnMobile ? '0px' : `${headerDescription.scrollHeight}px`;
            headerDescription.style.opacity = isScrolledOnMobile ? '0' : '1';
            headerDescription.style.marginTop = isScrolledOnMobile ? '0px' : '';
            headerDescription.setAttribute('aria-hidden', compactState);
            headerDescription.dataset.compact = compactState;
        }
    }
    if (headerBanner) {
        headerBanner.classList.toggle('!p-2', isScrolledOnMobile);
        headerBanner.classList.toggle('sm:!p-4', isScrolledOnMobile);
    }
    if (headerTitle) {
        headerTitle.classList.toggle('!text-sm', isScrolledOnMobile);
        headerTitle.classList.toggle('sm:!text-lg', isScrolledOnMobile);
    }
    if (currentScrollY > lastJurnalScrollY + 1) {
        if (jurnalScrollDownStartY === null) jurnalScrollDownStartY = lastJurnalScrollY;
        if (currentScrollY - jurnalScrollDownStartY >= 12) {
            collapseJurnalFilterOnScroll();
            jurnalScrollDownStartY = null;
        }
    } else if (currentScrollY < lastJurnalScrollY - 1) {
        jurnalScrollDownStartY = null;
    }
    lastJurnalScrollY = currentScrollY;

    const stickyStackBottom = wrapper.getBoundingClientRect().bottom;
    const tableRect = mainTable.getBoundingClientRect();

    // Tampilkan salinan header tabel tepat di bawah seluruh stack judul, KPI, dan filter.
    const isTableUnderStack = tableRect.top <= (stickyStackBottom + 4);
    const isTableStillVisible = tableRect.bottom > (stickyStackBottom + 40);

    if (isTableUnderStack && isTableStillVisible) {
        stickyHeader.classList.remove('hidden');
        syncJurnalHeaderWidths();
        const mainScroll = document.getElementById('jurnal-table-scroll-container');
        const cloneScroll = document.getElementById('jurnal-sticky-table-header-scroll');
        if (mainScroll && cloneScroll) {
            cloneScroll.scrollLeft = mainScroll.scrollLeft;
        }
    } else {
        stickyHeader.classList.add('hidden');
    }
}

function setupStickyJurnalHeader() {
    const wrapper = document.getElementById('jurnal-header-card-wrapper');
    if (!wrapper) return;
    const mainHeader = document.querySelector('#main-app header');
    const headerHeight = mainHeader ? mainHeader.offsetHeight : 56;
    wrapper.style.top = `${headerHeight}px`;
    lastJurnalScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    jurnalScrollDownStartY = null;

    const mainScroll = document.getElementById('jurnal-table-scroll-container');
    const cloneScroll = document.getElementById('jurnal-sticky-table-header-scroll');
    if (mainScroll && cloneScroll) {
        mainScroll.onscroll = () => {
            cloneScroll.scrollLeft = mainScroll.scrollLeft;
        };
    }

    syncJurnalHeaderWidths();
    handleJurnalScroll();
}

if (typeof window !== 'undefined') {
    const scheduleJurnalScroll = () => {
        if (jurnalScrollFrame !== null) return;
        jurnalScrollFrame = window.requestAnimationFrame(() => {
            jurnalScrollFrame = null;
            handleJurnalScroll();
        });
    };
    window.addEventListener('resize', () => {
        setupStickyJurnalHeader();
        syncJurnalHeaderWidths();
        handleJurnalScroll();
    });
    window.addEventListener('scroll', scheduleJurnalScroll, { passive: true });
}

function getJurnalCategoryBadgeClass(category) {
    if (!category) return 'bg-slate-100 text-slate-700';
    const c = category.toLowerCase();
    if (c.includes('infaq tabung') || c.includes('infaq perorangan')) {
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
    }
    if (c.includes('iuran takziah')) {
        return 'bg-sky-100 text-sky-800 border border-sky-200';
    }
    if (c.includes('takziah') || c.includes('kemalangan')) {
        return 'bg-purple-100 text-purple-800 border border-purple-200';
    }
    if (c.includes('pengajian cabang')) {
        return 'bg-blue-100 text-blue-800 border border-blue-200';
    }
    if (c.includes('pembelian') || c.includes('servis')) {
        return 'bg-amber-100 text-amber-800 border border-amber-200';
    }
    if (c.includes('transportasi')) {
        return 'bg-orange-100 text-orange-800 border border-orange-200';
    }
    if (c.includes('kalender')) {
        return 'bg-teal-100 text-teal-800 border border-teal-200';
    }
    return 'bg-slate-100 text-slate-800 border border-slate-200';
}

function copyJurnalSummaryText() {
    const all = getJurnalWithCumulativeBalance();
    const grandTotalIn = all.reduce((acc, it) => acc + (Number(it.in) || 0), 0);
    const grandTotalOut = all.reduce((acc, it) => acc + (Number(it.out) || 0), 0);
    const grandBalance = grandTotalIn - grandTotalOut;

    const lines = [
        `*JURNAL BUKU KAS INFAQMU*`,
        `Periode: 2023 - 2026 (Total ${all.length} Transaksi)`,
        `====================================`,
        `Total Kas Masuk  : Rp ${formatIndoDots(grandTotalIn)}`,
        `Total Kas Keluar : Rp ${formatIndoDots(grandTotalOut)}`,
        `*SALDO KAS AKHIR : Rp ${formatIndoDots(grandBalance)}*`,
        `====================================`,
        `Catatan: Seluruh data kas masuk & keluar tercatat rapi secara digital di sistem InfaqMu.`
    ];

    copyTextFallback(lines.join('\n'), 'Ringkasan Jurnal Kas berhasil disalin!');
}

function exportJurnalToCSV() {
    const all = getJurnalWithCumulativeBalance();
    const headers = ['No', 'Tanggal', 'Keterangan', 'Kategori', 'Kas Masuk', 'Kas Keluar', 'Saldo Kumulatif'];
    const rows = [headers];

    all.forEach(item => {
        rows.push([
            item.no,
            `"${item.date}"`,
            `"${(item.desc || '').replace(/"/g, '""')}"`,
            `"${(item.category || '').replace(/"/g, '""')}"`,
            item.in || 0,
            item.out || 0,
            item.runningBalance || 0
        ]);
    });

    const csvContent = '\uFEFF' + rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jurnal_kas_infaqmu_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('File CSV Jurnal Kas berhasil diunduh!', 'success');
}

function setJurnalExportCategory(category) {
    jurnalExportCategory = category || 'all';
}

function getJurnalExportData() {
    const selectedCategory = jurnalExportCategory || 'all';
    const searchLow = (jurnalFilter.search || '').trim().toLowerCase();
    let rows = getJurnalWithCumulativeBalance().filter(item => {
        const isoDate = getJurnalTransactionIsoDate(item);
        if (searchLow) {
            const matches = [item.desc, item.category, item.date, item.no]
                .some(value => String(value || '').toLowerCase().includes(searchLow));
            if (!matches) return false;
        }
        if (jurnalFilter.year !== 'all' && (!isoDate || !isoDate.startsWith(jurnalFilter.year))) return false;
        if (jurnalFilter.month !== 'all') {
            const expectedMonth = jurnalFilter.year !== 'all'
                ? `${jurnalFilter.year}-${jurnalFilter.month}`
                : `-${jurnalFilter.month}-`;
            if (!isoDate || !isoDate.includes(expectedMonth)) return false;
        }
        if (jurnalFilter.type !== 'all' && item.type !== jurnalFilter.type) return false;
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        return true;
    });
    if (jurnalFilter.sort === 'desc') rows = rows.reverse();
    return { rows, category: selectedCategory };
}

function getJurnalExportFilename(extension, category) {
    const safeCategory = category === 'all' ? 'semua-kategori' : String(category)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    const date = new Date().toISOString().slice(0, 10);
    return `jurnal-kas-ranting-${safeCategory}-${date}.${extension}`;
}

function getJurnalExportTotals(rows) {
    const latest = rows.reduce((current, item) => {
        if (!current || getJurnalTransactionIsoDate(item) >= getJurnalTransactionIsoDate(current)) return item;
        return current;
    }, null);
    return {
        income: rows.reduce((sum, item) => sum + (Number(item.in) || 0), 0),
        expense: rows.reduce((sum, item) => sum + (Number(item.out) || 0), 0),
        finalBalance: latest ? Number(latest.runningBalance) || 0 : 0
    };
}

function exportJurnalToExcel() {
    const { rows, category } = getJurnalExportData();
    if (!rows.length) {
        showToast('Tidak ada transaksi untuk kategori dan filter yang dipilih.', 'info');
        return;
    }
    const totals = getJurnalExportTotals(rows);
    const tableRows = rows.map(item => `
        <tr>
            <td>${Number(item.no) || ''}</td>
            <td>${escapeHtml(item.date || '')}</td>
            <td>${escapeHtml(item.desc || '')}</td>
            <td>${escapeHtml(item.category || '')}</td>
            <td>${Number(item.in) || 0}</td>
            <td>${Number(item.out) || 0}</td>
            <td>${Number(item.runningBalance) || 0}</td>
        </tr>`).join('');
    const workbookHtml = `<!doctype html><html><head><meta charset="utf-8"></head><body>
        <h2>Laporan Jurnal Kas Ranting Masuk & Keluar</h2>
        <p>Kategori: ${escapeHtml(category === 'all' ? 'Semua Kategori' : category)} | Jumlah transaksi: ${rows.length}</p>
        <table border="1"><thead><tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Kas Masuk (Rp)</th><th>Kas Keluar (Rp)</th><th>Saldo Kumulatif (Rp)</th></tr></thead>
        <tbody>${tableRows}</tbody>
        <tfoot><tr><th colspan="4">Total</th><th>${totals.income}</th><th>${totals.expense}</th><th>${totals.finalBalance}</th></tr></tfoot></table>
        </body></html>`;
    const blob = new Blob(['\uFEFF', workbookHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = getJurnalExportFilename('xls', category);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Laporan Jurnal Kas Excel berhasil diunduh.', 'success');
}

function exportJurnalToPDF() {
    const { rows, category } = getJurnalExportData();
    if (!rows.length) {
        showToast('Tidak ada transaksi untuk kategori dan filter yang dipilih.', 'info');
        return;
    }
    const totals = getJurnalExportTotals(rows);
    const tableRows = rows.map(item => `
        <tr>
            <td>${Number(item.no) || ''}</td>
            <td>${escapeHtml(item.date || '')}</td>
            <td>${escapeHtml(item.desc || '')}</td>
            <td>${escapeHtml(item.category || '')}</td>
            <td class="number">${formatIndoDots(item.in)}</td>
            <td class="number">${formatIndoDots(item.out)}</td>
            <td class="number">${formatIndoDots(item.runningBalance)}</td>
        </tr>`).join('');
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        showToast('Jendela cetak diblokir browser. Izinkan pop-up untuk menyimpan laporan sebagai PDF.', 'error');
        return;
    }
    printWindow.document.open();
    printWindow.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Laporan Jurnal Kas Ranting</title>
        <style>
            @page { size: A4 landscape; margin: 12mm; }
            body { font: 10px Arial, sans-serif; color: #0f172a; }
            h1 { margin: 0 0 4px; font-size: 18px; }
            .meta { margin: 0 0 12px; color: #475569; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #334155; padding: 5px; vertical-align: top; }
            th { background: #e2e8f0; text-align: center; }
            td.number { text-align: right; white-space: nowrap; }
            tr { break-inside: avoid; }
            thead { display: table-header-group; }
            tfoot { display: table-footer-group; font-weight: bold; background: #f1f5f9; }
            @media screen { body { padding: 20px; } .toolbar { margin-bottom: 12px; } }
            @media print { .toolbar { display: none; } }
        </style></head><body>
        <div class="toolbar"><button onclick="window.print()">Cetak / Simpan sebagai PDF</button></div>
        <h1>Laporan Jurnal Kas Ranting Masuk & Keluar</h1>
        <p class="meta">Kategori: ${escapeHtml(category === 'all' ? 'Semua Kategori' : category)} • ${rows.length} transaksi • Dicetak ${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date())}</p>
        <table><thead><tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Kas Masuk (Rp)</th><th>Kas Keluar (Rp)</th><th>Saldo Kumulatif (Rp)</th></tr></thead>
        <tbody>${tableRows}</tbody><tfoot><tr><td colspan="4">Total</td><td class="number">${formatIndoDots(totals.income)}</td><td class="number">${formatIndoDots(totals.expense)}</td><td class="number">${formatIndoDots(totals.finalBalance)}</td></tr></tfoot></table>
        </body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.onafterprint = () => printWindow.close();
    printWindow.setTimeout(() => printWindow.print(), 250);
}

let jurnalReportPeriod = null;

function migrateLegacyJurnalCategoryName() {
    const oldName = 'Infaq Tabung Pengajian';
    const newName = 'Infaq Keranjang Pengajian';
    let changed = false;
    (jurnalKasState || []).forEach(item => {
        if (item.category === oldName) {
            item.category = newName;
            changed = true;
        }
    });
    if ((jurnalKasCategories || []).includes(oldName)) {
        jurnalKasCategories = jurnalKasCategories.map(category => category === oldName ? newName : category);
        changed = true;
    }
    return changed;
}

function getJurnalReportPeriod() {
    if (jurnalReportPeriod) return jurnalReportPeriod;
    const latest = getJurnalWithCumulativeBalance()
        .map(item => getJurnalTransactionIsoDate(item))
        .filter(Boolean)
        .sort()
        .pop();
    const fallback = new Date().toISOString().slice(0, 7);
    const period = latest ? latest.slice(0, 7) : fallback;
    jurnalReportPeriod = {
        mode: 'month',
        year: period.slice(0, 4),
        month: period.slice(5, 7),
        startYear: period.slice(0, 4),
        endYear: period.slice(0, 4)
    };
    return jurnalReportPeriod;
}

function setJurnalReportPeriod(key, value) {
    const period = getJurnalReportPeriod();
    period[key] = value;
    if (key === 'mode' && value === 'range') {
        period.startYear = period.year;
        period.endYear = period.year;
    }
    if (key === 'startYear' && Number(period.startYear) > Number(period.endYear)) period.endYear = period.startYear;
    if (key === 'endYear' && Number(period.endYear) < Number(period.startYear)) period.startYear = period.endYear;
    renderJurnalReportView();
}

function getJurnalReportData() {
    const period = getJurnalReportPeriod();
    const rows = getJurnalWithCumulativeBalance();
    const mode = period.mode || 'month';
    const startYear = mode === 'range' ? period.startYear : period.year;
    const endYear = mode === 'range' ? period.endYear : period.year;
    const startDate = mode === 'month' ? `${period.year}-${period.month}-01` : `${startYear}-01-01`;
    const endDate = mode === 'month'
        ? `${period.year}-${period.month}-${String(new Date(Number(period.year), Number(period.month), 0).getDate()).padStart(2, '0')}`
        : `${endYear}-12-31`;
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const periodLabel = mode === 'month'
        ? `${monthNames[Number(period.month) - 1]} ${period.year}`
        : mode === 'year' ? `Tahun ${period.year}` : `Tahun ${startYear} s.d. ${endYear}`;
    const monthRows = rows.filter(item => {
        const date = getJurnalTransactionIsoDate(item);
        return date && date >= startDate && date <= endDate;
    });
    const previousRows = rows.filter(item => {
        const date = getJurnalTransactionIsoDate(item);
        return date && date < startDate;
    });
    const incomeRows = monthRows.filter(item => Number(item.in) > 0);
    const expenseRows = monthRows.filter(item => Number(item.out) > 0);
    const income = incomeRows.reduce((sum, item) => sum + (Number(item.in) || 0), 0);
    const expense = expenseRows.reduce((sum, item) => sum + (Number(item.out) || 0), 0);
    const opening = previousRows.length ? Number(previousRows[previousRows.length - 1].runningBalance) || 0 : 0;
    const groupRows = (list, amountKey) => {
        const grouped = new Map();
        list.forEach(item => {
            const category = String(item.category || 'Tanpa Kategori').trim() || 'Tanpa Kategori';
            const current = grouped.get(category) || { category, amount: 0, count: 0 };
            current.amount += Number(item[amountKey]) || 0;
            current.count += 1;
            grouped.set(category, current);
        });
        return [...grouped.values()].sort((a, b) => a.category.localeCompare(b.category, 'id'));
    };
    return {
        period, periodLabel, startDate, endDate, monthRows, incomeRows, expenseRows,
        incomeCategories: groupRows(incomeRows, 'in'),
        expenseCategories: groupRows(expenseRows, 'out'),
        income, expense, opening, net: income - expense, closing: opening + income - expense
    };
}

function renderJurnalReportView() {
    const container = document.getElementById('jurnal-report-view');
    if (!container || currentRole === 'viewer') return;
    const data = getJurnalReportData();
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const years = [...new Set([...getJurnalWithCumulativeBalance().map(item => getJurnalTransactionIsoDate(item)?.slice(0, 4)).filter(Boolean), String(new Date().getFullYear())])].sort().reverse();
    const yearOptions = selectedYear => years.map(year => `<option value="${year}" ${selectedYear === year ? 'selected' : ''}>${year}</option>`).join('');
    const reportList = rows => rows.length ? rows.map((item, index) => `
        <div class="grid grid-cols-[24px_minmax(0,1fr)_92px_78px] items-start gap-2 border-b border-slate-100 py-2 text-xs">
            <span class="font-bold text-slate-500">${index + 1}.</span><span class="min-w-0 font-semibold text-slate-800">${escapeHtml(item.category)}</span>
            <strong class="text-right tabular-nums">Rp ${formatIndoDots(item.amount)}</strong><span aria-hidden="true"></span>
        </div>`).join('') : '<p class="py-2 text-xs italic text-slate-500">Tidak ada transaksi pada periode ini.</p>';
    const officers = {
        chair: '', treasurer: '', deputyTreasurer: '', secretary: '', deputySecretary: '',
        ...(appSettings.jurnalReportSignatories || {})
    };
    const officerFields = [
        ['chair', 'Ketua Ranting'], ['treasurer', 'Bendahara'], ['deputyTreasurer', 'Wakil Bendahara'],
        ['secretary', 'Sekretaris'], ['deputySecretary', 'Wakil Sekretaris']
    ];
    const logo = appSettings.brandLogoDataUrl
        ? `<img src="${escapeHtml(appSettings.brandLogoDataUrl)}" alt="Logo PRM Bandar Malela" class="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-0.5">`
        : `<svg viewBox="0 0 64 64" role="img" aria-label="Logo InfaqMU" class="h-14 w-14 shrink-0"><circle cx="32" cy="32" r="29" fill="#064e3b" stroke="#10b981" stroke-width="3"/><circle cx="32" cy="32" r="23" fill="none" stroke="#fbbf24" stroke-width="1.5"/><text x="32" y="36" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="15" font-weight="800">MU</text></svg>`;
    container.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div><div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">Laporan berkala</div><h2 class="mt-1 font-display text-lg font-extrabold text-slate-900">Laporan Kas</h2><p class="text-xs text-slate-600">Pilih periode lalu cetak atau simpan sebagai PDF.</p></div>
            <button type="button" onclick="printJurnalMonthlyReport()" class="rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-sky-800">Cetak Laporan / PDF</button>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
            <label class="block text-[11px] font-bold text-slate-600">Jenis Periode
                <select onchange="setJurnalReportPeriod('mode', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">
                    <option value="month" ${data.period.mode === 'month' ? 'selected' : ''}>Bulanan</option>
                    <option value="year" ${data.period.mode === 'year' ? 'selected' : ''}>Tahunan</option>
                    <option value="range" ${data.period.mode === 'range' ? 'selected' : ''}>Rentang tahun</option>
                </select>
            </label>
            ${data.period.mode === 'month' ? `<div class="mt-3 grid grid-cols-2 gap-3"><label class="text-[11px] font-bold text-slate-600">Bulan<select onchange="setJurnalReportPeriod('month', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">${monthNames.map((name, index) => `<option value="${String(index + 1).padStart(2, '0')}" ${data.period.month === String(index + 1).padStart(2, '0') ? 'selected' : ''}>${name}</option>`).join('')}</select></label><label class="text-[11px] font-bold text-slate-600">Tahun<select onchange="setJurnalReportPeriod('year', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">${yearOptions(data.period.year)}</select></label></div>` : data.period.mode === 'year' ? `<label class="mt-3 block text-[11px] font-bold text-slate-600">Tahun<select onchange="setJurnalReportPeriod('year', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">${yearOptions(data.period.year)}</select></label>` : `<div class="mt-3 grid grid-cols-2 gap-3"><label class="text-[11px] font-bold text-slate-600">Tahun awal<select onchange="setJurnalReportPeriod('startYear', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">${yearOptions(data.period.startYear)}</select></label><label class="text-[11px] font-bold text-slate-600">Tahun akhir<select onchange="setJurnalReportPeriod('endYear', this.value)" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800">${yearOptions(data.period.endYear)}</select></label></div>`}
        </div>
        ${currentRole === 'admin' ? `<details class="rounded-2xl border border-amber-200 bg-amber-50 p-4"><summary class="cursor-pointer text-sm font-extrabold text-amber-950">Kelola Logo dan Nama Pengurus</summary><p class="mt-1 text-[11px] text-amber-900">Logo yang diunggah akan dipakai bersama pada kop laporan dan logo aplikasi. Ukurannya otomatis disesuaikan.</p>${brandLogoColumnAvailable && jurnalReportSignatoriesColumnAvailable ? '' : '<p class="mt-2 rounded-lg border border-amber-300 bg-white/80 p-2 text-[10px] font-semibold text-amber-900">Sinkronisasi logo dan nama pengurus memerlukan kolom database baru. Jalankan supabase/jurnal_report_signatories.sql di Supabase SQL Editor, lalu muat ulang aplikasi.</p>'}<div class="mt-3 flex flex-wrap items-center gap-3"><div class="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-amber-200 bg-white p-1">${appSettings.brandLogoDataUrl ? `<img src="${escapeHtml(appSettings.brandLogoDataUrl)}" alt="Pratinjau logo" class="h-full w-full object-contain">` : '<span class="text-xs font-extrabold text-emerald-800">MU</span>'}</div><label class="cursor-pointer rounded-xl bg-sky-700 px-3 py-2 text-xs font-extrabold text-white hover:bg-sky-800">Unggah Logo<input type="file" accept="image/png,image/jpeg,image/webp" onchange="handleJurnalBrandLogoUpload(this)" class="hidden"></label>${appSettings.brandLogoDataUrl ? '<button type="button" onclick="removeJurnalBrandLogo()" class="rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-bold text-rose-700">Hapus Logo</button>' : ''}<span class="text-[10px] text-slate-600">PNG, JPG, atau WebP. Maksimal 8 MB.</span></div><div class="mt-4 border-t border-amber-200 pt-3"><p class="text-[11px] text-amber-900">Nama pengurus dipakai pada area pengesahan laporan cetak dan disimpan di Supabase.</p><div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">${officerFields.map(([key, label]) => `<label class="text-[11px] font-bold text-slate-700">${label}<input id="jurnal-signatory-${key}" type="text" maxlength="120" value="${escapeHtml(officers[key] || '')}" placeholder="Nama ${label.toLowerCase()}" class="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs font-semibold"></label>`).join('')}</div><button type="button" onclick="saveJurnalReportSignatories()" class="mt-3 rounded-xl bg-amber-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-amber-700">Simpan Nama Pengurus</button></div></details>` : ''}
        <article class="mx-auto w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <header class="flex items-center gap-3 border-b-2 border-slate-800 pb-3">
                ${logo}<div class="flex-1 text-center"><div class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-800">PRM Bandar Malela</div>
                <h1 class="mt-1 font-serif text-xl font-extrabold text-slate-950">LAPORAN KAS</h1>
                <p class="text-xs text-slate-600">Muhammadiyah Ranting Bandar Malela</p></div>
            </header>
            <h2 class="my-5 text-center text-sm font-extrabold uppercase text-slate-900">Laporan Kas Periode ${data.periodLabel}</h2>
            <div class="mb-4 flex justify-between gap-3 border-b border-slate-300 py-2 text-xs font-extrabold"><span>Saldo kas awal periode</span><span>Rp ${formatIndoDots(data.opening)}</span></div>
            <section class="mb-5"><h3 class="border-b border-slate-800 pb-1 text-xs font-extrabold uppercase">Pemasukan kas periode ${data.periodLabel}</h3>${reportList(data.incomeCategories)}<div class="grid grid-cols-[1fr_78px] border-t border-slate-800 pt-2 text-xs font-extrabold"><span>Total pemasukan</span><span class="text-right">Rp ${formatIndoDots(data.income)}</span></div></section>
            <section class="mb-5"><h3 class="border-b border-slate-800 pb-1 text-xs font-extrabold uppercase">Pengeluaran periode ${data.periodLabel}</h3>${reportList(data.expenseCategories)}<div class="grid grid-cols-[1fr_78px] border-t border-slate-800 pt-2 text-xs font-extrabold"><span>Total pengeluaran</span><span class="text-right">Rp ${formatIndoDots(data.expense)}</span></div></section>
            <section class="space-y-2 border-t-2 border-slate-800 pt-3 text-xs font-extrabold"><div class="flex flex-wrap items-baseline justify-start gap-x-1 gap-y-1"><span>Saldo awal + pemasukan − pengeluaran</span><span>(Rp ${formatIndoDots(data.opening)} + Rp ${formatIndoDots(data.income)} − Rp ${formatIndoDots(data.expense)})</span></div><div class="flex justify-between border-t border-slate-300 pt-2 text-sm"><span>TOTAL SALDO AKHIR</span><span>Rp ${formatIndoDots(data.closing)}</span></div></section>
            <div class="mt-10 grid grid-cols-2 gap-8 text-center text-xs text-slate-700"><div><p>Mengetahui,</p><p class="mt-1 font-bold">Ketua Ranting</p><div class="h-16"></div><p>${escapeHtml(officers.chair || '................................')}</p></div><div><p>Bandar Malela, ................................</p><p class="mt-1 font-bold">Bendahara</p><div class="h-16"></div><p>${escapeHtml(officers.treasurer || '................................')}</p></div></div>
        </article>`;
}

async function saveJurnalReportSignatories() {
    if (currentRole !== 'admin') return;
    const keys = ['chair', 'treasurer', 'deputyTreasurer', 'secretary', 'deputySecretary'];
    const names = Object.fromEntries(keys.map(key => [key, String(document.getElementById(`jurnal-signatory-${key}`)?.value || '').trim()]));
    if (keys.some(key => names[key].length > 120)) {
        showToast('Nama pengurus maksimal 120 karakter.', 'error');
        return;
    }
    if (!sbCredentials?.url || !sbCredentials?.key) {
        showToast('Koneksi Supabase belum tersedia. Nama pengurus belum tersimpan.', 'error');
        return;
    }
    try {
        await saveSharedAppState('jurnal_report_signatories', names);
        jurnalReportSignatoriesColumnAvailable = true;
        appSettings.jurnalReportSignatories = names;
        saveLocalCache();
        renderJurnalReportView();
        showToast('Referensi nama pengurus berhasil disimpan.', 'success');
    } catch (error) {
        const message = String(error?.message || error);
        if (message.includes('jurnal_report_signatories') || message.includes('PGRST204')) {
            showToast('Kolom referensi belum tersedia. Jalankan supabase/jurnal_report_signatories.sql di Supabase SQL Editor, lalu coba lagi.', 'error');
        } else {
            showToast(`Nama pengurus gagal disimpan: ${message}`, 'error');
        }
    }
}

async function persistJurnalBrandLogo(dataUrl) {
    if (currentRole !== 'admin') return;
    if (!brandLogoColumnAvailable) {
        showToast('Kolom logo belum tersedia. Jalankan supabase/jurnal_report_signatories.sql di Supabase SQL Editor, lalu coba lagi.', 'error');
        return false;
    }
    try {
        await saveSharedAppState('brand_logo_data_url', dataUrl);
        appSettings.brandLogoDataUrl = dataUrl;
        saveLocalCache();
        applyBrandLogoToApp();
        if (currentMainView === 'jurnal-report') renderJurnalReportView();
        showToast(dataUrl ? 'Logo aplikasi dan kop laporan berhasil disinkronkan.' : 'Logo aplikasi dan kop laporan berhasil dihapus.', 'success');
        return true;
    } catch (error) {
        const message = String(error?.message || error);
        if (message.includes('brand_logo_data_url') || message.includes('PGRST204')) {
            showToast('Kolom logo belum tersedia. Jalankan supabase/jurnal_report_signatories.sql di Supabase SQL Editor, lalu coba lagi.', 'error');
        } else {
            showToast(`Logo gagal disimpan: ${message}`, 'error');
        }
        return false;
    }
}

async function handleJurnalBrandLogoUpload(input) {
    if (currentRole !== 'admin') return;
    const file = input?.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        showToast('Pilih file gambar PNG, JPG, atau WebP.', 'error');
        input.value = '';
        return;
    }
    if (file.size > 8 * 1024 * 1024) {
        showToast('Ukuran gambar maksimal 8 MB.', 'error');
        input.value = '';
        return;
    }
    try {
        const bitmap = await createImageBitmap(file);
        const maxSize = 512;
        const ratio = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
        canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Browser tidak dapat memproses gambar.');
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close?.();
        let resizedLogo = '';
        for (const quality of [0.86, 0.74, 0.62, 0.5]) {
            resizedLogo = canvas.toDataURL('image/webp', quality);
            if (resizedLogo.length <= 180000) break;
        }
        if (resizedLogo.length > 180000) throw new Error('Gambar tetap terlalu besar setelah diperkecil. Coba file logo yang lebih sederhana.');
        await persistJurnalBrandLogo(resizedLogo);
    } catch (error) {
        showToast(`Logo gagal diproses: ${String(error?.message || error)}`, 'error');
    } finally {
        input.value = '';
    }
}

async function removeJurnalBrandLogo() {
    if (currentRole !== 'admin') return;
    if (!appSettings.brandLogoDataUrl) return;
    const confirmed = await showInAppDialog({
        title: 'Hapus Logo?',
        message: 'Logo akan dihapus dari kop laporan dan seluruh tampilan logo aplikasi.',
        confirmText: 'Hapus Logo',
        cancelText: 'Batal'
    });
    if (confirmed) await persistJurnalBrandLogo('');
}

function printJurnalMonthlyReport() {
    if (currentRole === 'viewer') return;
    const data = getJurnalReportData();
    const officers = { chair: '', treasurer: '', deputyTreasurer: '', secretary: '', deputySecretary: '', ...(appSettings.jurnalReportSignatories || {}) };
    const printLogo = appSettings.brandLogoDataUrl
        ? `<img class="logo" style="width:58px;height:58px;object-fit:contain;border-radius:50%;background:#fff;padding:2px" src="${escapeHtml(appSettings.brandLogoDataUrl)}" alt="Logo PRM Bandar Malela">`
        : `<svg class="logo" viewBox="0 0 64 64" aria-label="Logo InfaqMU"><circle cx="32" cy="32" r="29" fill="#064e3b" stroke="#10b981" stroke-width="3"/><circle cx="32" cy="32" r="23" fill="none" stroke="#fbbf24" stroke-width="1.5"/><text x="32" y="36" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="15" font-weight="800">MU</text></svg>`;
    const rowsHtml = rows => rows.length ? rows.map((item, index) => `<tr><td>${index + 1}.</td><td>${escapeHtml(item.category)}</td><td class="amount detail-amount">Rp ${formatIndoDots(item.amount)}</td><td class="total-column"></td></tr>`).join('') : '<tr><td colspan="4" class="empty">Tidak ada transaksi pada periode ini.</td></tr>';
    const printWindow = window.open('', '_blank');
    if (!printWindow) { showToast('Jendela cetak diblokir browser. Izinkan pop-up untuk mencetak laporan.', 'error'); return; }
    printWindow.document.open();
    printWindow.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Laporan Kas ${data.periodLabel}</title><style>
        @page{size:A4 portrait;margin:16mm}*{box-sizing:border-box}body{font:11px Arial,sans-serif;color:#111827}.toolbar{margin-bottom:14px}header{display:flex;align-items:center;gap:14px;border-bottom:2px solid #111827;padding-bottom:10px}.logo{width:58px;height:58px;flex:none}.heading{flex:1;text-align:center}.org{font-weight:bold;font-size:11px;letter-spacing:2px;color:#047857}h1{font: bold 22px Georgia,serif;margin:5px 0 2px}header p{margin:0;color:#475569}h2{text-align:center;font-size:13px;margin:20px 0;text-transform:uppercase}.line{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #cbd5e1;padding:7px 0;font-weight:bold}.equation{justify-content:flex-start}.section{margin:16px 0}h3{font-size:11px;text-transform:uppercase;border-bottom:1px solid #111827;padding-bottom:4px;margin:0}table{width:100%;border-collapse:collapse}td{padding:5px 2px;vertical-align:top;border-bottom:1px solid #e2e8f0}td:first-child{width:24px}td.amount{text-align:right;white-space:nowrap;font-weight:bold;width:100px}td.total-column{width:110px}small{display:block;color:#64748b;margin:2px 0 0 0}.empty{color:#64748b;font-style:italic}.total{display:flex;justify-content:space-between;border-top:1px solid #111827;padding-top:7px;font-weight:bold}.summary{border-top:2px solid #111827;padding-top:9px;margin-top:18px;font-weight:bold}.final{font-size:14px;border-top:1px solid #94a3b8;padding-top:8px;margin-top:8px}.signatures{display:grid;grid-template-columns:1fr 1fr;gap:40px;text-align:center;margin-top:38px}.signatures p{margin:0 0 4px}.space{height:72px}.signline{padding-top:5px}@media print{.toolbar{display:none}}
        </style></head><body><div class="toolbar"><button onclick="window.print()">Cetak / Simpan sebagai PDF</button></div><header>${printLogo}<div class="heading"><div class="org">PIMPINAN RANTING MUHAMMADIYAH</div><h1>BANDAR MALELA</h1><p>Laporan Kas Ranting</p></div></header><h2>Laporan Kas Periode ${data.periodLabel}</h2><div class="line"><span>Saldo kas awal periode</span><span>Rp ${formatIndoDots(data.opening)}</span></div><section class="section"><h3>Pemasukan kas periode ${data.periodLabel}</h3><table>${rowsHtml(data.incomeCategories)}</table><div class="total"><span>Total pemasukan</span><span>Rp ${formatIndoDots(data.income)}</span></div></section><section class="section"><h3>Pengeluaran periode ${data.periodLabel}</h3><table>${rowsHtml(data.expenseCategories)}</table><div class="total"><span>Total pengeluaran</span><span>Rp ${formatIndoDots(data.expense)}</span></div></section><div class="summary"><div class="line equation"><span>Saldo awal + pemasukan − pengeluaran</span><span>(Rp ${formatIndoDots(data.opening)} + Rp ${formatIndoDots(data.income)} − Rp ${formatIndoDots(data.expense)})</span></div><div class="line final"><span>TOTAL SALDO AKHIR SAAT INI</span><span>Rp ${formatIndoDots(data.closing)}</span></div></div><div class="signatures"><div><p>Mengetahui,</p><p><b>Ketua Ranting</b></p><div class="space"></div><div class="signline">${escapeHtml(officers.chair || '................................')}</div></div><div><p>Bandar Malela, ........................</p><p><b>Bendahara</b></p><div class="space"></div><div class="signline">${escapeHtml(officers.treasurer || '................................')}</div></div></div></body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.setTimeout(() => printWindow.print(), 250);
}

// Modal Tambah Transaksi Kas Baru
function openAddJurnalModal() {
    if (currentRole !== 'admin') return;
    const modalId = 'modal-add-jurnal-transaction';
    let modal = document.getElementById(modalId);
    if (!modal) {
        modal = document.createElement('div');
        modal.id = modalId;
        modal.className = 'fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 class="font-display font-extrabold text-base text-slate-900">Tambah Transaksi Jurnal Kas</h3>
                    <button type="button" onclick="closeAddJurnalModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold">×</button>
                </div>
                <form id="form-add-jurnal" onsubmit="handleSaveNewJurnalTransaction(event)" class="space-y-3">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Tanggal Transaksi</label>
                        <input type="date" id="new-jurnal-date" required value="${new Date().toISOString().split('T')[0]}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Jenis Kas</label>
                        <select id="new-jurnal-type" required class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold outline-none focus:border-emerald-500">
                            <option value="in">Kas Masuk (Penerimaan / Infaq)</option>
                            <option value="out">Kas Keluar (Pengeluaran / Biaya)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Nominal (Rp)</label>
                        <input type="text" id="new-jurnal-amount" required placeholder="Contoh: 100.000" oninput="formatMoneyInputLive(this)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <div class="mb-1 flex items-center justify-between gap-2">
                            <label for="new-jurnal-category" class="block text-xs font-bold text-slate-700">Kategori</label>
                            <button type="button" onclick="openJurnalCategoryManager()" class="text-[10px] font-bold text-emerald-700 hover:text-emerald-900">Kelola Kategori</button>
                        </div>
                        <select id="new-jurnal-category" required onchange="handleJurnalCategorySelection('new')" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold outline-none focus:border-emerald-500">
                            <option value="">Pilih kategori transaksi</option>
                        </select>
                    </div>
                    <div id="new-jurnal-desc-container"></div>
                    <div class="flex items-center justify-end gap-2 pt-2">
                        <button type="button" onclick="closeAddJurnalModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">Batal</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md">Simpan Transaksi</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
    refreshNewJurnalCategorySelect();
    renderJurnalDescriptionField('new', '');
    modal.classList.remove('hidden');
}

function closeAddJurnalModal() {
    const modal = document.getElementById('modal-add-jurnal-transaction');
    if (modal) modal.classList.add('hidden');
}

function handleSaveNewJurnalTransaction(e) {
    e.preventDefault();
    if (currentRole !== 'admin') return;

    const dateVal = document.getElementById('new-jurnal-date').value;
    const typeVal = document.getElementById('new-jurnal-type').value;
    const amountVal = parseIndoNumber(document.getElementById('new-jurnal-amount').value);
    const catVal = document.getElementById('new-jurnal-category').value.trim();
    const descVal = getJurnalDescriptionValue('new');

    if (isTakziahJournalCategory(catVal)) {
        showToast('Kategori Iuran Takziah hanya dapat digunakan melalui form Edit Transaksi.', 'error');
        return;
    }

    if (!amountVal || amountVal <= 0) {
        showToast('Nominal harus lebih dari 0.', 'error');
        return;
    }
    if (!descVal) {
        showToast(isTakziahJournalCategory(catVal) ? 'Silakan pilih nama anggota Takziah.' : 'Keterangan transaksi wajib diisi.', 'error');
        return;
    }

    const [y, m, d] = dateVal.split('-');
    const dateFormatted = `${d}/${m}/${y}`;
    const nextNo = jurnalKasState.length + 1;

    const newTx = {
        id: 'jk-' + nextNo + '-' + Date.now(),
        no: nextNo,
        date: dateFormatted,
        isoDate: dateVal,
        desc: descVal,
        category: catVal,
        type: typeVal,
        in: typeVal === 'in' ? amountVal : 0,
        out: typeVal === 'out' ? amountVal : 0,
        amount: amountVal
    };

    jurnalKasState.push(newTx);
    renumberJurnalTransactionsByDate(true);
    const assignedNo = newTx.no;
    saveJurnalKasState();
    closeAddJurnalModal();
    renderJurnalView();
    showToast(`Transaksi berhasil ditambahkan ke Jurnal Kas (#${assignedNo})!`, 'success');
}

// Modal Edit Transaksi Kas
function openEditJurnalModal(itemId) {
    if (currentRole !== 'admin') return;
    const item = jurnalKasState.find(it => it.id === itemId);
    if (!item) return;
    if (isTakziahLinkedJurnalItem(item)) {
        showToast('Transaksi pembayaran Iuran Takziah hanya dapat diubah dari tabel Iuran Takziah.', 'info');
        return;
    }

    let isoDateVal = item.isoDate;
    if (!isoDateVal && item.date) {
        const parts = item.date.split('/');
        if (parts.length === 3) {
            isoDateVal = `${parts[2]}-${parts[1]}-${parts[0]}`;
        }
    }

    const modalId = 'modal-edit-jurnal-transaction';
    let modal = document.getElementById(modalId);
    if (!modal) {
        modal = document.createElement('div');
        modal.id = modalId;
        modal.className = 'fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="bg-white rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                    <h3 class="font-display font-extrabold text-base text-slate-900">Edit Transaksi Jurnal Kas</h3>
                    <span class="text-[11px] font-bold text-emerald-700">Transaksi #${item.no}</span>
                </div>
                <button type="button" onclick="closeEditJurnalModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold">×</button>
            </div>
            <form id="form-edit-jurnal" onsubmit="handleUpdateJurnalTransaction(event, '${item.id}')" class="space-y-3">
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Tanggal Transaksi</label>
                    <input type="date" id="edit-jurnal-date" required value="${isoDateVal || ''}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold outline-none focus:border-emerald-500">
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Jenis Kas</label>
                    <select id="edit-jurnal-type" required class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold outline-none focus:border-emerald-500">
                        <option value="in" ${item.type === 'in' ? 'selected' : ''}>Kas Masuk (Penerimaan / Infaq)</option>
                        <option value="out" ${item.type === 'out' ? 'selected' : ''}>Kas Keluar (Pengeluaran / Biaya)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Nominal (Rp)</label>
                    <input type="text" id="edit-jurnal-amount" required value="${formatIndoDots(item.amount || item.in || item.out)}" placeholder="Contoh: 100.000" oninput="formatMoneyInputLive(this)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold outline-none focus:border-emerald-500">
                </div>
                <div>
                    <div class="mb-1 flex items-center justify-between gap-2">
                        <label for="edit-jurnal-category" class="block text-xs font-bold text-slate-700">Kategori</label>
                        <button type="button" onclick="openJurnalCategoryManager()" class="text-[10px] font-bold text-emerald-700 hover:text-emerald-900">Kelola Kategori</button>
                    </div>
                    <select id="edit-jurnal-category" required onchange="handleJurnalCategorySelection('edit')" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold outline-none focus:border-emerald-500">
                        <option value="">Pilih kategori transaksi</option>
                    </select>
                </div>
                <div id="edit-jurnal-desc-container"></div>
                <div class="flex items-center justify-end gap-2 pt-2">
                    <button type="button" onclick="closeEditJurnalModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md">Simpan Perubahan</button>
                </div>
            </form>
        </div>
    `;
    refreshEditJurnalCategorySelect(item.category || '');
    renderJurnalDescriptionField('edit', item.desc || '');
    modal.classList.remove('hidden');
}

function closeEditJurnalModal() {
    const modal = document.getElementById('modal-edit-jurnal-transaction');
    if (modal) modal.classList.add('hidden');
}

function handleUpdateJurnalTransaction(e, itemId) {
    e.preventDefault();
    if (currentRole !== 'admin') return;

    const item = jurnalKasState.find(it => it.id === itemId);
    if (!item) return;
    if (isTakziahLinkedJurnalItem(item)) {
        showToast('Transaksi pembayaran Iuran Takziah hanya dapat diubah dari tabel Iuran Takziah.', 'info');
        closeEditJurnalModal();
        return;
    }

    const dateVal = document.getElementById('edit-jurnal-date').value;
    const typeVal = document.getElementById('edit-jurnal-type').value;
    const amountVal = parseIndoNumber(document.getElementById('edit-jurnal-amount').value);
    const catVal = document.getElementById('edit-jurnal-category').value.trim();
    const descVal = getJurnalDescriptionValue('edit');

    if (!amountVal || amountVal <= 0) {
        showToast('Nominal harus lebih dari 0.', 'error');
        return;
    }
    if (!descVal) {
        showToast(isTakziahJournalCategory(catVal) ? 'Silakan pilih nama anggota Takziah.' : 'Keterangan transaksi wajib diisi.', 'error');
        return;
    }

    const [y, m, d] = dateVal.split('-');
    item.date = `${d}/${m}/${y}`;
    item.isoDate = dateVal;
    item.type = typeVal;
    item.amount = amountVal;
    item.in = typeVal === 'in' ? amountVal : 0;
    item.out = typeVal === 'out' ? amountVal : 0;
    item.category = catVal;
    item.desc = descVal;

    renumberJurnalTransactionsByDate(true);
    saveJurnalKasState();
    closeEditJurnalModal();
    renderJurnalView();
    showToast(`Transaksi #${item.no} berhasil diperbarui!`, 'success');
}

async function confirmDeleteJurnalItem(itemId) {
    if (currentRole !== 'admin') return;
    const item = jurnalKasState.find(it => it.id === itemId);
    if (!item) return;
    if (isTakziahLinkedJurnalItem(item)) {
        showToast('Transaksi pembayaran Iuran Takziah hanya dapat dihapus dari tabel Iuran Takziah.', 'info');
        return;
    }

    const typeLabel = item.type === 'in' ? 'Kas Masuk (+)' : 'Kas Keluar (-)';
    const ok = await showInAppDialog({
        title: 'Hapus Transaksi Jurnal',
        message: `Apakah Anda yakin ingin menghapus transaksi #${item.no} (${item.date})?\n\n"${item.desc}"\nNominal: ${typeLabel} Rp${formatIndoDots(item.amount || item.in || item.out)}`,
        confirmText: 'Hapus Transaksi',
        cancelText: 'Batal'
    });
    if (!ok) return;
    if (!await confirmAdminPinForDeletion('menghapus transaksi Jurnal Kas')) return;

    const deletedNo = item.no;
    jurnalKasState = jurnalKasState.filter(it => it.id !== itemId);
    renumberJurnalTransactionsByDate(true);

    saveJurnalKasState();
    renderJurnalView();
    showToast(`Transaksi #${deletedNo} berhasil dihapus.`, 'info');
}
