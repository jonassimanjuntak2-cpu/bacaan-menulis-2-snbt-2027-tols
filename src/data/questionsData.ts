import type { QuestionGroup, QuestionItem } from '../types/quiz';
import { GROUP_MOTIVATIONS } from './motivations';

export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: 'teks-1',
    code: 'Teks 1',
    label: 'Berkebun Perkotaan & Kesejahteraan Warga',
    questionRangeLabel: 'Soal 01–05',
    questionIds: [1, 2, 3, 4, 5],
    headerMotivation: GROUP_MOTIVATIONS['teks-1'].header,
    footerMotivation: GROUP_MOTIVATIONS['teks-1'].footer,
    stimulus: {
      type: 'paragraphs',
      label: 'Teks 1',
      instruction: 'Bacalah tulisan di bawah ini untuk menjawab soal 01 s.d. 05!',
      paragraphs: [
        [
          {
            num: 1,
            segments: [
              {
                text: 'Partisipasi warga dalam berkebun perkotaan menghadirkan dampak signifikan bagi kesehatan fisik dan mental masyarakat.',
              },
            ],
          },
          {
            num: 2,
            segments: [
              {
                text: 'Aktivitas warga di kebun perkotaan yang bersifat kolaboratif mengakibatkan warga menjadi lebih akrab dengan interaksi atau komunikasi yang lebih harmonis.',
              },
            ],
          },
          {
            num: 3,
            segments: [
              {
                text: 'Warga yang mengelola kebun komunitas menunjukkan kemandirian pangan rumah tangga yang lebih stabil.',
              },
            ],
          },
          {
            num: 4,
            segments: [
              {
                text: 'Secara jangka panjang, kegiatan berkebun di kawasan padat penduduk akan memengaruhi efisiensi pengeluaran belanja dapur, kebugaran jasmani, kekompakan antarwarga, dan ketangguhan psikologis penghuni kota.',
              },
            ],
          },
        ],
        [
          {
            num: 5,
            segments: [
              {
                text: 'Keterlibatan masyarakat dalam ruang hijau produktif juga berkorelasi positif dengan rendahnya risiko gangguan kecemasan.',
              },
            ],
          },
          {
            num: 6,
            segments: [
              {
                text: 'Perawatan tanaman secara konsisten tidak hanya berdampak pada ketenangan batin individu, melainkan juga kepekaan sosial terhadap lingkungan sekitar.',
              },
            ],
          },
          {
            num: 7,
            segments: [
              {
                text: 'Keluarga yang terbiasa memanfaatkan pekarangan untuk bercocok tanam cenderung memiliki gaya hidup yang lebih teratur dan ramah lingkungan.',
              },
            ],
          },
          {
            num: 8,
            segments: [
              {
                text: 'Selain itu, kebun perkotaan, secara tidak langsung, mendukung ketersediaan bahan pangan segar tanpa residu pestisida berbahaya.',
              },
            ],
          },
          {
            num: 9,
            segments: [
              {
                text: 'Seorang warga yang membagikan hasil panen berlebih kepada tetangga sekitar mendorong terbentuknya solidaritas sosial yang erat dan rasa saling percaya di lingkungan permukiman.',
              },
            ],
          },
        ],
        [
          {
            num: 10,
            segments: [
              {
                text: 'Kegiatan berkebun perkotaan ternyata juga memberikan keuntungan tersendiri bagi generasi muda di lingkungan tersebut.',
              },
            ],
          },
          {
            num: 11,
            segments: [
              {
                text: 'Anak-anak yang dilibatkan sejak dini dalam menyemai benih akan menjadi lebih sabar dan menghargai proses.',
              },
            ],
          },
          {
            num: 12,
            segments: [
              { text: 'Edukasi lingkungan pun berjalan lebih efektif karena anak akan ' },
              { text: '[...]', blank: true },
              {
                text: ' keterkaitan antara usaha merawat tanaman dan hasil panen, sehingga mereka ',
              },
              { text: '[...]', blank: true },
              { text: ' untuk menjaga kelestarian alam.' },
            ],
          },
          {
            num: 13,
            segments: [
              {
                text: 'Remaja yang aktif dalam komunitas hijau perkotaan juga memiliki keterampilan kerja tim yang lebih matang, lebih bijak mengelola waktu luang, terhindar dari kejenuhan gawai, serta lebih peduli terhadap isu krisis iklim.',
              },
            ],
          },
        ],
      ],
      sourceNote: 'Diadaptasi dari artikel edukasi pertanian perkotaan & lingkungan hidup (materi simulasi SNBT 2027)',
    },
  },
  {
    id: 'teks-2',
    code: 'Teks 2',
    label: 'Teknologi Jam Atom Optik (Optical Lattice Clock)',
    questionRangeLabel: 'Soal 06–10',
    questionIds: [6, 7, 8, 9, 10],
    headerMotivation: GROUP_MOTIVATIONS['teks-2'].header,
    footerMotivation: GROUP_MOTIVATIONS['teks-2'].footer,
    stimulus: {
      type: 'paragraphs',
      label: 'Teks 2',
      instruction: 'Bacalah tulisan di bawah ini untuk menjawab soal 06 s.d. 10!',
      paragraphs: [
        [
          {
            num: 1,
            segments: [
              { text: 'Jam atom optik (' },
              { text: 'optical lattice clock', italic: true },
              {
                text: ') merupakan salah satu terobosan paling mutakhir dalam bidang metrologi modern.',
              },
            ],
          },
          {
            num: 2,
            segments: [
              {
                text: 'Jam ini bekerja di mana ribuan atom stronsium dijebak oleh jaringan berkas laser pada kondisi yang sangat stabil.',
              },
            ],
          },
          {
            num: 3,
            segments: [
              {
                text: 'Atom-atom tersebut berosilasi pada frekuensi cahaya tampak yang jauh lebih tinggi dibandingkan gelombang mikro pada jam atom konvensional.',
              },
            ],
          },
          {
            num: 4,
            segments: [
              {
                text: 'Konsep dasar yang pertama kali dirintis oleh Hidetoshi Katori mendasar dari gagasan penggunaan laser panjang gelombang khusus pada tahun 2001--2003.',
              },
            ],
          },
          {
            num: 5,
            segments: [
              {
                text: 'Gagasan tersebut akhirnya berhasil diwujudkan secara eksperimental oleh tim peneliti di Universitas Tokyo dan dikembangkan lebih lanjut di lembaga NIST Amerika Serikat.',
              },
            ],
          },
          {
            num: 6,
            segments: [
              {
                text: 'Eksperimen tersebut berhasil mempertahankan akurasi penanda waktu sehingga hanya menyimpang sekitar 1 detik dalam rentang 15 miliar tahun.',
              },
            ],
          },
          {
            num: 7,
            segments: [
              {
                text: 'Para ilmuwan memanfaatkan kisi optik dan teknik pendinginan laser ultra-rendah untuk menekan gangguan getaran termal.',
              },
            ],
          },
          {
            num: 8,
            segments: [
              {
                text: 'Pengujian ini, membuktikan secara langsung keunggulan jam atom optik sebagai kandidat standar detik internasional generasi baru.',
              },
            ],
          },
          {
            num: 9,
            segments: [
              {
                text: 'Pencapaian luar biasa tersebut memperoleh pengakuan luas dari komunitas fisika dunia dan penghargaan bergengsi pada tahun 2020.',
              },
            ],
          },
        ],
        [
          {
            num: 10,
            segments: [
              {
                text: 'Melalui teknologi ini, para ilmuwan dapat mengukur aliran waktu dengan tingkat ketelitian tinggi, membuka peluang eksperimen relativitas umum, dan memperbarui standar navigasi global.',
              },
            ],
          },
          {
            num: 11,
            segments: [
              {
                text: 'Penelitian tentang jam atom optik telah membuka berbagai jalur baru dalam geofisika dan rekayasa antariksa.',
              },
            ],
          },
          {
            num: 12,
            segments: [
              {
                text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro.',
              },
            ],
          },
          {
            num: 13,
            segments: [
              {
                text: 'Anomali gravitasi mikro tersebut sulit diamati dengan peralatan ukur konvensional.',
              },
            ],
          },
          {
            num: 14,
            segments: [
              {
                text: 'Teknologi ini turut membantu pemetaan pergerakan lempeng bumi dan perubahan permukaan laut secara akurat.',
              },
            ],
          },
          {
            num: 15,
            segments: [
              {
                text: 'Jam atom optik juga dapat diintegrasikan ke dalam jaringan satelit yang membutuhkan sinkronisasi waktu dengan tingkat presisi tinggi.',
              },
            ],
          },
        ],
      ],
      sourceNote: 'Diadaptasi dari artikel sains populer metrologi kuantum & fisika optik (materi simulasi SNBT 2027)',
    },
  },
  {
    id: 'teks-3',
    code: 'Teks 3',
    label: 'Gim Daring Kompetitif & Konsentrasi Belajar Siswa',
    questionRangeLabel: 'Soal 11–15',
    questionIds: [11, 12, 13, 14, 15],
    headerMotivation: GROUP_MOTIVATIONS['teks-3'].header,
    footerMotivation: GROUP_MOTIVATIONS['teks-3'].footer,
    stimulus: {
      type: 'paragraphs',
      label: 'Teks 3',
      instruction: 'Bacalah tulisan di bawah ini untuk menjawab soal 11 s.d. 15!',
      paragraphs: [
        [
          {
            num: 1,
            segments: [
              {
                text: 'Gim daring kompetitif yang akhir-akhir ini semakin digemari kalangan remaja, bahkan siswa sekolah menengah, membawa dampak negatif terhadap kebiasaan belajar.',
              },
            ],
          },
          {
            num: 2,
            segments: [
              {
                text: 'Karena mayoritas pemain aktif berasal dari kelompok usia pelajar, tentu hal ini memberikan pengaruh yang signifikan.',
              },
            ],
          },
          {
            num: 3,
            segments: [
              {
                text: 'Salah satu dampak yang menonjol adalah menurunnya daya fokus atau konsentrasi belajar siswa di kelas.',
              },
            ],
          },
        ],
        [
          {
            num: 4,
            segments: [
              { text: 'Sebelum kecanduan gim daring kompetitif, ' },
              { text: '[...]', blank: true },
              { text: '.' },
            ],
          },
          {
            num: 5,
            segments: [
              {
                text: 'Sesudah rutin memainkan gim tersebut, durasi belajar mandiri yang semula sekitar 2 jam menurun menjadi 1 jam, bahkan pada sebagian siswa tersisa hanya 30 menit.',
              },
            ],
          },
          {
            num: 6,
            segments: [
              {
                text: 'Kondisi ini menunjukkan kemerosotan disiplin belajar yang sangat tajam.',
              },
            ],
          },
          {
            num: 7,
            segments: [
              {
                text: 'Penyusutan waktu belajar tersebut ditengarai akibat terlalu lamanya siswa menatap layar untuk mengejar peringkat dalam permainan.',
              },
            ],
          },
          {
            num: 8,
            segments: [
              {
                text: 'Hasil pengamatan mengetahui bahwa mereka memainkan gim daring dengan durasi yang terbilang cukup lama.',
              },
            ],
          },
          {
            num: 9,
            segments: [
              {
                text: 'Penyebabnya adalah mekanisme hadiah dan tantangan cepat yang dirancang algoritma permainan mampu memicu rasa puas secara instan apabila dimainkan terus-menerus.',
              },
            ],
          },
          {
            num: 10,
            segments: [
              { text: '[...]', blank: true },
              {
                text: ', ketertarikan siswa terhadap buku pelajaran dan materi analitis mulai memudar karena terasa kurang menantang dibandingkan fitur interaktif dalam gim.',
              },
            ],
          },
        ],
        [
          {
            num: 11,
            segments: [
              {
                text: 'Ketika pelajar sudah terbiasa mengabaikan jadwal belajar, hal tersebut pasti menimbulkan konsekuensi buruk.',
              },
            ],
          },
          {
            num: 12,
            segments: [
              {
                text: 'Menurut ahli psikologi pendidikan, konsentrasi adalah proses pemusatan perhatian secara sadar untuk mengolah dan memahami informasi yang sedang dipelajari.',
              },
            ],
          },
          {
            num: 13,
            segments: [
              {
                text: 'Fokus belajar merupakan modal utama dalam menguasai ilmu karena dengan berkonsentrasi, kita mampu menelaah persoalan rumit, memperkuat daya ingat, serta menjaga kestabilan emosi.',
              },
            ],
          },
          {
            num: 14,
            segments: [
              {
                text: 'Jika tidak melatih disiplin belajar sejak dini, hal ini akan berakibat sangat fatal.',
              },
            ],
          },
          {
            num: 15,
            segments: [
              {
                text: 'Salah satunya yaitu ketinggalan banyak materi pelajaran penting.',
              },
            ],
          },
        ],
      ],
      sourceNote: 'Diadaptasi dari kajian literasi digital & psikologi pendidikan remaja (materi simulasi SNBT 2027)',
    },
  },
  {
    id: 'teks-4',
    code: 'Teks 4',
    label: 'Literasi Digital & Etika Berinternet',
    questionRangeLabel: 'Soal 16–18',
    questionIds: [16, 17, 18],
    headerMotivation: GROUP_MOTIVATIONS['teks-4'].header,
    footerMotivation: GROUP_MOTIVATIONS['teks-4'].footer,
    stimulus: {
      type: 'paragraphs',
      label: 'Teks 4',
      instruction: 'Bacalah tulisan di bawah ini untuk menjawab soal 16 s.d. 18!',
      paragraphs: [
        [
          {
            num: 1,
            segments: [
              {
                text: 'Pendidikan nasional yang berorientasi pada abad ke-21 bertujuan membentuk generasi yang cakap teknologi, bernalar kritis, kreatif, kolaboratif, serta ',
              },
              { text: 'bertanggung jawab', bold: true },
              { text: '.' },
            ],
          },
          {
            num: 2,
            segments: [
              { text: 'Namun, pada kenyataannya, etika komunikasi ' },
              { text: 'di ruang digital', bold: true },
              { text: ' masih sering menimbulkan keprihatinan di kalangan pendidik.' },
            ],
          },
          {
            num: 3,
            segments: [
              {
                text: 'Masyarakat menghadapi derasnya arus informasi serta munculnya budaya instan yang kerap mendorong perilaku agresif dan cenderung destruktif.',
              },
            ],
          },
          {
            num: 4,
            segments: [
              {
                text: 'Untuk itu, literasi digital menjadi semakin mendesak untuk diterapkan di lingkungan sekolah, termasuk ',
              },
              { text: 'kerja sama', bold: true },
              { text: ' lintas mata pelajaran.' },
            ],
          },
        ],
        [
          {
            num: 5,
            segments: [
              {
                text: 'Sekolah merupakan suatu wadah yang sangat tepat sekali untuk menanamkan etika bermedia sosial bagi peserta didik.',
              },
            ],
          },
          {
            num: 6,
            segments: [
              { text: 'Belajar informatika, misalnya, tidak hanya sekadar ' },
              { text: 'super aktif', bold: true },
              {
                text: ' dalam merancang aplikasi, tetapi juga menumbuhkan sikap jujur, bijak, dan teliti dalam mengolah data.',
              },
            ],
          },
          {
            num: 7,
            segments: [
              {
                text: 'Sehubungan dengan hal tersebut, diperlukan strategi terpadu untuk mengintegrasikan etika digital ke dalam ',
              },
              { text: 'intrakurikuler', bold: true },
              { text: ' sekolah.' },
            ],
          },
        ],
      ],
      sourceNote: 'Diadaptasi dari naskah akademik pendidikan karakter dan literasi digital (materi simulasi SNBT 2027)',
    },
  },
  {
    id: 'teks-5',
    code: 'Teks 5',
    label: 'Akulturasi Musik Keroncong Nusantara',
    questionRangeLabel: 'Soal 19',
    questionIds: [19],
    headerMotivation: GROUP_MOTIVATIONS['teks-5'].header,
    footerMotivation: GROUP_MOTIVATIONS['teks-5'].footer,
    stimulus: {
      type: 'paragraphs',
      label: 'Bacaan Soal 19',
      instruction: 'Cermati paragraf singkat berikut untuk menjawab soal nomor 19!',
      paragraphs: [
        [
          {
            num: 1,
            segments: [
              {
                text: 'Kesenian keroncong merupakan salah satu warisan budaya yang memperkaya khazanah musik Nusantara.',
              },
            ],
          },
          {
            num: 2,
            segments: [
              {
                text: 'Bentuk awalnya diyakini dipengaruhi tradisi musik bangsa Portugis yang singgah di kawasan Tugu, Jakarta Utara.',
              },
            ],
          },
          {
            num: 3,
            segments: [
              {
                text: 'Irama khas tersebut kemudian menyebar dan berkembang pesat di berbagai daerah sepanjang pesisir Pulau Jawa.',
              },
            ],
          },
          {
            num: 4,
            segments: [
              {
                text: 'Pada perkembangannya, alat musik seperti ukulele dan selo dipadukan dengan gaya vokal daerah di sekitar sungai Bengawan Solo.',
              },
            ],
          },
          {
            num: 5,
            segments: [
              {
                text: 'Akulturasi budaya ini menghasilkan warna musik yang khas, lembut, dan tetap relevan dengan selera pendengar Indonesia modern.',
              },
            ],
          },
        ],
      ],
    },
  },
  {
    id: 'soal-20',
    code: 'Soal 20',
    label: 'Menyusun Kalimat Acak Menjadi Paragraf Padu',
    questionRangeLabel: 'Soal 20',
    questionIds: [20],
    headerMotivation: GROUP_MOTIVATIONS['soal-20'].header,
    footerMotivation: GROUP_MOTIVATIONS['soal-20'].footer,
    stimulus: {
      type: 'ordered_list',
      label: 'Perhatikan kalimat berikut!',
      instruction: 'Cermati lima kalimat acak di bawah ini untuk menjawab soal nomor 20!',
      listItems: [
        {
          num: 1,
          segments: [
            {
              text: 'UU PDP menjaga keamanan ruang digital nasional agar interaksi daring masyarakat berlangsung lebih aman dan bertanggung jawab.',
            },
          ],
        },
        {
          num: 2,
          segments: [
            {
              text: 'Berbagai ketentuan yang diatur dalam undang-undang tersebut ditujukan untuk membangun kepercayaan pengguna layanan digital.',
            },
          ],
        },
        {
          num: 3,
          segments: [
            {
              text: 'Adapun contoh pelanggaran data pribadi yang kerap terjadi meliputi peretasan akun, pencurian identitas, penipuan daring, dan penyalahgunaan nomor telepon.',
            },
          ],
        },
        {
          num: 4,
          segments: [
            {
              text: 'Manfaat utama UU PDP sebagai payung hukum digital adalah memberikan kepastian perlindungan bagi pemilik data.',
            },
          ],
        },
        {
          num: 5,
          segments: [
            {
              text: 'Pelanggaran terhadap ketentuan tersebut dapat merugikan masyarakat secara finansial maupun psikologis, sementara pelakunya terancam sanksi tegas.',
            },
          ],
        },
      ],
    },
  },
];

export const QUESTIONS: QuestionItem[] = [
  // ================= TEKS 1 (Soal 1 - 5) =================
  {
    id: 1,
    groupId: 'teks-1',
    format: 'multiple_choice',
    competency: 'Kepaduan & Gagasan Teks',
    difficultyB: 0.35,
    prompt: 'Kalimat berikut perlu dimasukkan dalam bacaan tersebut.',
    promptQuote:
      'Dukungan ketersediaan bibit unggul dari pemerintah daerah berkorelasi positif dengan meningkatnya produktivitas panen warga.',
    promptAfterQuote: 'Kalimat tersebut paling tepat ditempatkan setelah ....',
    options: [
      { label: 'A', text: 'kalimat (2).' },
      { label: 'B', text: 'kalimat (3).' },
      { label: 'C', text: 'kalimat (4).' },
      { label: 'D', text: 'kalimat (5).' },
      { label: 'E', text: 'kalimat (6).' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan posisi kalimat sisipan yang paling koheren dan logis di dalam Teks 1.',
        infoStimulus:
          'Kalimat (3) membahas kemandirian pangan rumah tangga dari pengelolaan kebun komunitas. Kalimat (4) menyimpulkan dampak jangka panjang kegiatan berkebun secara menyeluruh.',
        prosesBerpikir:
          'Kalimat sisipan menyoroti korelasi dukungan bibit unggul dengan produktivitas panen warga. Gagasan ini sangat berkaitan erat dengan topik pangan rumah tangga pada kalimat (3), sekaligus menjadi rincian penguat sebelum simpulan jangka panjang pada kalimat (4).',
        alasanBenar:
          'Menempatkan kalimat sisipan setelah kalimat (3) menjaga kepaduan makna (koherensi) karena kedua kalimat membahas aspek hasil panen dan ketahanan pangan warga.',
        analisisOpsi: [
          'A (setelah kalimat 2): Tidak padu karena kalimat (2) membahas keakraban dan komunikasi harmonis antarwarga.',
          'C (setelah kalimat 4): Kurang tepat karena kalimat (4) sudah menjadi kalimat penutup paragraf pertama yang merangkum dampak jangka panjang.',
          'D (setelah kalimat 5): Menyimpang karena paragraf kedua dimulai dengan topik kesehatan mental (risiko gangguan kecemasan).',
          'E (setelah kalimat 6): Tidak koheren karena kalimat (6) berfokus pada ketenangan batin dan kepekaan sosial.',
        ],
      },
      trikGacor: [
        'Tandai kata kunci kalimat sisipan: "bibit unggul" dan "produktivitas panen".',
        'Lakukan pemindaian cepat (scanning) ke kalimat (2) sampai (6) untuk mencari kata semedan makna: "pangan" ada di kalimat (3)!',
        'Uji sambung langsung kalimat (3) → sisipan → kalimat (4). Jika alur terasa mulus tanpa loncatan topik, itulah jawabannya.',
      ],
      kesimpulan: 'Kalimat sisipan wajib menempel pada kalimat yang memiliki kesamaan kata kunci dan medan makna.',
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    format: 'multiple_choice',
    competency: 'Kepaduan & Gagasan Teks',
    difficultyB: -0.25,
    prompt: 'Apa judul yang paling tepat untuk teks tersebut?',
    options: [
      { label: 'A', text: 'Peran Pemerintah dalam Berkebun Perkotaan' },
      { label: 'B', text: 'Dampak Positif Berkebun Perkotaan' },
      { label: 'C', text: 'Berkebun dan Krisis Iklim Dunia' },
      { label: 'D', text: 'Keuntungan Lain Berkebun bagi Anak Muda' },
      { label: 'E', text: 'Tanaman Perkotaan dan Belanja Dapur' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan judul yang mampu memayungi seluruh isi paragraf 1, 2, dan 3 secara tepat dan proporsional.',
        infoStimulus:
          'Paragraf 1 memaparkan manfaat fisik, mental, interaksi sosial, dan pangan; paragraf 2 membahas dampak psikologis, gaya hidup ramah lingkungan, dan solidaritas; paragraf 3 menjelaskan manfaat bagi generasi muda.',
        prosesBerpikir:
          'Judul yang baik bersifat singkat, menarik, serta tidak terlalu sempit (hanya mewakili satu paragraf) maupun terlalu luas (keluar dari bahasan teks).',
        alasanBenar:
          'Frasa "Dampak Positif Berkebun Perkotaan" mencakup keseluruhan gagasan ketiga paragraf, mulai dari aspek kesehatan, sosial, pangan, hingga karakter generasi muda.',
        analisisOpsi: [
          'A: Salah karena teks sama sekali tidak berfokus membahas peran pemerintah.',
          'C: Terlalu sempit dan melenceng; krisis iklim hanya disinggung sekilas di akhir kalimat (13).',
          'D: Terlalu sempit karena hanya mewakili isi paragraf ketiga.',
          'E: Terlalu sempit karena efisiensi belanja dapur hanya satu unsur di kalimat (4).',
        ],
      },
      trikGacor: [
        'Baca kalimat pertama tiap paragraf saja: (1) dampak signifikan, (5) berkorelasi positif, (10) memberikan keuntungan.',
        'Semua mengarah pada kata payung: dampak positif/manfaat berkebun perkotaan.',
        'Langsung coret opsi yang hanya menyebut detail satu kalimat kecil di tengah teks.',
      ],
      kesimpulan: 'Judul ideal harus merangkum gagasan seluruh paragraf—tidak terlalu sempit dan tidak keluar topik.',
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    format: 'multiple_choice',
    competency: 'Kalimat Efektif & Inti Kalimat',
    difficultyB: 0.55,
    prompt: 'Manakah yang merupakan kalimat efektif dari kalimat (6)?',
    options: [
      {
        label: 'A',
        text: 'Perawatan tanaman secara konsisten tidak berdampak pada ketenangan batin individu, tetapi kepekaan sosial juga berdampak.',
      },
      {
        label: 'B',
        text: 'Perawatan tanaman secara konsisten tidak hanya berdampak pada ketenangan batin individu, tetapi juga kepekaan sosial terhadap lingkungan sekitar.',
      },
      {
        label: 'C',
        text: 'Perawatan tanaman secara konsisten bukan hanya berdampak pada ketenangan batin individu, tetapi juga kepekaan sosial terhadap lingkungan sekitar.',
      },
      {
        label: 'D',
        text: 'Perawatan tanaman secara konsisten bukan hanya berdampak pada ketenangan batin individu, melainkan juga kepekaan sosial terhadap lingkungan sekitar.',
      },
      {
        label: 'E',
        text: 'Perawatan tanaman secara konsisten hanya berdampak pada ketenangan batin individu, dan juga kepekaan sosial terhadap lingkungan sekitar.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: {
        intiMasalah: 'Memperbaiki ketidakbakuan pasangan konjungsi korelatif pada kalimat (6) agar menjadi kalimat efektif.',
        infoStimulus:
          'Kalimat (6): "Perawatan tanaman secara konsisten tidak hanya berdampak pada ketenangan batin individu, melainkan juga kepekaan sosial terhadap lingkungan sekitar."',
        prosesBerpikir:
          'Dalam tata bahasa baku Indonesia (TBBI), pasangan konjungsi korelatif yang tepat untuk negasi verba ("tidak hanya berdampak") adalah "tetapi juga", bukan "melainkan juga". Sementara itu, "bukan hanya ... melainkan juga" dipakai untuk mengingkari nomina atau frasa nominal.',
        alasanBenar:
          'Pilihan B mempertahankan makna asli kalimat (6) dan memasangkan "tidak hanya" secara tepat dengan "tetapi juga".',
        analisisOpsi: [
          'A: Mengubah makna menjadi negatif ("tidak berdampak pada ketenangan batin").',
          'C: Mencampur pasangan yang tidak baku ("bukan hanya ... tetapi juga").',
          'D: Kurang tepat secara kaidah karena "bukan" mengingkari verba "berdampak".',
          'E: Maknanya janggal dan rancu karena kata "hanya" bertentangan dengan "dan juga".',
        ],
      },
      trikGacor: [
        'Hafalkan rumus sakti pasangan korelatif: TIDAK ... TETAPI ... (verba/adjektiva) dan BUKAN ... MELAINKAN ... (nomina).',
        'Cek kata setelah negasi pada kalimat (6): "berdampak" = verba → wajib pakai TIDAK HANYA ... TETAPI JUGA!',
        'Cek pula agar makna asli tidak berubah. Pilihan B langsung menang mutlak.',
      ],
      kesimpulan: 'Ingat pasangan baku: "tidak hanya ... tetapi juga ..." untuk predikat verba/adjektiva.',
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    format: 'multiple_choice',
    competency: 'Kalimat Efektif & Inti Kalimat',
    difficultyB: 0.45,
    prompt: 'Manakah yang paling tepat sebagai kalimat inti dari kalimat (2)?',
    options: [
      {
        label: 'A',
        text: 'Aktivitas warga di kebun perkotaan mengakibatkan komunikasi lebih harmonis.',
      },
      {
        label: 'B',
        text: 'Aktivitas warga di kebun perkotaan yang bersifat kolaboratif.',
      },
      {
        label: 'C',
        text: 'Aktivitas warga di kebun perkotaan mengakibatkan warga lebih akrab.',
      },
      {
        label: 'D',
        text: 'Warga di kebun perkotaan bersifat kolaboratif mengakibatkan interaksi lebih harmonis.',
      },
      {
        label: 'E',
        text: 'Aktivitas yang bersifat kolaboratif akan lebih akrab dengan interaksi lebih harmonis.',
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan inti kalimat (pola dasar S–P–O tanpa perluasan keterangan maupun pewatas anak kalimat).',
        infoStimulus:
          'Kalimat (2): "Aktivitas warga di kebun perkotaan [yang bersifat kolaboratif] mengakibatkan warga menjadi lebih akrab [dengan interaksi atau komunikasi yang lebih harmonis]."',
        prosesBerpikir:
          'Langkah pertama adalah memangkas klausa pewatas ("yang bersifat kolaboratif") dan frasa keterangan alat/penyerta ("dengan interaksi atau komunikasi yang lebih harmonis"). Sisanya adalah struktur inti S–P–O/Pel.',
        alasanBenar:
          'Subjek = "Aktivitas warga di kebun perkotaan", Predikat = "mengakibatkan", Objek/Isi akibat utama = "warga lebih akrab". Makna intinya utuh dan gramatis.',
        analisisOpsi: [
          'A: Membuang objek utama ("warga lebih akrab") dan malah menarik keterangan ("komunikasi lebih harmonis").',
          'B: Bukan kalimat utuh karena tidak memiliki predikat (hanya frasa nominal berpewatas).',
          'D: Menggeser subjek dari "aktivitas" menjadi "warga" sehingga struktur aslinya berubah.',
          'E: Tidak logis secara semantis karena "aktivitas" tidak bisa "lebih akrab".',
        ],
      },
      trikGacor: [
        'Coret semua bagian yang diawali kata "yang ...", "dengan ...", "di ... (jika keterangan)", atau "untuk ...".',
        'Yang tersisa langsung membentuk kerangka S–P–O: Aktivitas warga di kebun perkotaan (S) + mengakibatkan (P) + warga lebih akrab (O).',
        'Eliminasi opsi yang tidak memiliki predikat (seperti B) atau maknanya tidak masuk akal (seperti E).',
      ],
      kesimpulan: 'Kalimat inti adalah kerangka S–P–(O/Pel) setelah memangkas seluruh perluasan dan keterangan.',
    },
  },
  {
    id: 5,
    groupId: 'teks-1',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: -0.45,
    prompt: 'Kata yang paling tepat untuk melengkapi kalimat (12) adalah ....',
    options: [
      { label: 'A', text: 'dirasa; jauh' },
      { label: 'B', text: 'memahami; terdorong' },
      { label: 'C', text: 'menduga; enggan' },
      { label: 'D', text: 'lebih; bangga' },
      { label: 'E', text: 'dilihat; bahagia' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: {
        intiMasalah: 'Melengkapi dua bagian rumpang pada kalimat (12) agar gramatis, baku, dan bernalar logis.',
        infoStimulus:
          'Kalimat (12): "Edukasi lingkungan pun berjalan lebih efektif karena anak akan [...] keterkaitan antara usaha merawat tanaman dan hasil panen, sehingga mereka [...] untuk menjaga kelestarian alam."',
        prosesBerpikir:
          'Rumpang pertama didahului subjek aktif "anak" dan diikuti objek "keterkaitan...", sehingga membutuhkan verba transitif aktif. Rumpang kedua merupakan akibat positif dari edukasi yang efektif dan diikuti "untuk menjaga kelestarian alam".',
        alasanBenar:
          'Kata "memahami" (verba aktif) tepat dipasangkan dengan objek "keterkaitan", dan kata "terdorong" tepat menggambarkan motivasi positif menjaga kelestarian alam.',
        analisisOpsi: [
          'A ("dirasa; jauh"): Verba pasif tidak sesuai dengan objek langsung dan kata "jauh" merusak struktur kalimat.',
          'C ("menduga; enggan"): Kata "enggan" justru bertentangan dengan kalimat "edukasi berjalan efektif".',
          'D ("lebih; bangga"): "lebih" adalah adverbia, bukan verba pengisi predikat setelah "akan".',
          'E ("dilihat; bahagia"): "dilihat" pasif (tidak cocok setelah subjek pelaku "anak"), sehingga makna kalimat kacau.',
        ],
      },
      trikGacor: [
        'Cek jenis kata di rumpang 1: ada pola [Subjek] + akan + [___] + [Objek] → wajib verba aktif (awalan me-).',
        'Hanya opsi B ("memahami") dan C ("menduga") yang berawalan me-!',
        'Cek nuansa positif di rumpang 2: edukasi efektif → pasti "terdorong", bukan "enggan". Selesai dalam 10 detik!',
      ],
      kesimpulan: 'Perhatikan imbuhan aktif-pasif dan keselarasan makna positif-negatif pada kalimat rumpang ganda.',
    },
  },

  // ================= TEKS 2 (Soal 6 - 10) =================
  {
    id: 6,
    groupId: 'teks-2',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: 0.1,
    prompt: 'Kata *di mana* dalam kalimat (2) seharusnya ....',
    options: [
      { label: 'A', text: 'dibiarkan saja (sudah benar).' },
      { label: 'B', text: 'dihilangkan.' },
      { label: 'C', text: 'didahului kata yang.' },
      { label: 'D', text: 'diganti dengan kata ketika.' },
      { label: 'E', text: 'diikuti kata ada.' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: {
        intiMasalah: 'Mengevaluasi penggunaan frasa "di mana" sebagai penghubung intrakalimat dalam ragam ilmiah baku.',
        infoStimulus:
          'Kalimat (2): "Jam ini bekerja di mana ribuan atom stronsium dijebak oleh jaringan berkas laser pada kondisi yang sangat stabil."',
        prosesBerpikir:
          'Dalam bahasa Indonesia baku, "di mana" berfungsi sebagai kata tanya tempat, bukan kata sambung (terjemahan harfiah dari "where" dalam bahasa Inggris). Di sini, klausa berikutnya menerangkan kondisi/waktu saat jam tersebut bekerja.',
        alasanBenar:
          'Mengganti "di mana" dengan kata "ketika" membuat kalimat efektif, baku, dan menjelaskan hubungan waktu/keadaan secara tepat.',
        analisisOpsi: [
          'A: Tidak tepat karena "di mana" tidak boleh dipakai sebagai konjungsi dalam kalimat berita baku.',
          'B: Jika dihilangkan begitu saja, dua klausa berderet tanpa penghubung yang jelas ("bekerja ribuan atom...").',
          'C: "yang di mana" justru memperparah ketidakbakuan kalimat.',
          'E: "di mana ada" tidak menyelesaikan fungsi konjungsi yang keliru.',
        ],
      },
      trikGacor: [
        'Aturan emas UTBK: kata "di mana" dan "yang mana" hampir selalu salah jika muncul di tengah kalimat berita!',
        'Uji pengganti konjungsi paling alami: "Jam ini bekerja [ketika] ribuan atom stronsium dijebak..." → langsung terasa rapi!',
      ],
      kesimpulan: 'Hindari penggunaan "di mana" sebagai kata sambung; ganti dengan konjungsi baku seperti "ketika", "saat", atau "tempat".',
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    format: 'multiple_choice',
    competency: 'Kalimat Efektif & Inti Kalimat',
    difficultyB: 0.2,
    prompt: 'Kalimat manakah yang paling efektif sebagai hasil penggabungan kalimat (12) dan (13)?',
    options: [
      {
        label: 'A',
        text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro yang sulit diamati dengan peralatan ukur konvensional.',
      },
      {
        label: 'B',
        text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro sehingga sulit diamati dengan peralatan ukur konvensional.',
      },
      {
        label: 'C',
        text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro dan sulit diamati dengan peralatan ukur konvensional.',
      },
      {
        label: 'D',
        text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro karena sulit diamati dengan peralatan ukur konvensional.',
      },
      {
        label: 'E',
        text: 'Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro akibatnya sulit diamati dengan peralatan ukur konvensional.',
      },
    ],
    correctAnswer: 'A',
    explanation: {
      formal: {
        intiMasalah: 'Menggabungkan dua kalimat tunggal yang memiliki objek/subjek yang sama menjadi satu kalimat majemuk bertingkat yang efektif.',
        infoStimulus:
          'Kalimat (12): "Jam atom optik dapat digunakan untuk mendeteksi anomali gravitasi mikro." Kalimat (13): "Anomali gravitasi mikro tersebut sulit diamati dengan peralatan ukur konvensional."',
        prosesBerpikir:
          'Kalimat (13) memberikan keterangan pewatas (penjelas) terhadap frasa benda "anomali gravitasi mikro" pada kalimat (12), bukan menyatakan hubungan sebab-akibat maupun penambahan sejajar.',
        alasanBenar:
          'Penggunaan konjungsi perluasan "yang" menghilangkan pengulangan subjek dan menyatukan kedua informasi secara padat, jernih, dan baku.',
        analisisOpsi: [
          'B ("sehingga"): Salah logika karena alat canggih tidak membuat anomali menjadi sulit diamati.',
          'C ("dan"): Merancukan subjek; terkesan "jam atom optik" yang sulit diamati.',
          'D ("karena"): Kurang tepat karena sifat sulit diamati menjelaskan anomalinya, bukan alasan tunggal fungsi alat tersebut.',
          'E ("akibatnya"): Salah hubungan kausalitas dan bukan konjungsi intrakalimat yang tepat tanpa tanda baca.',
        ],
      },
      trikGacor: [
        'Lihat kata berulang di ujung kalimat (12) dan awal kalimat (13): "anomali gravitasi mikro".',
        'Ganti pengulangan kata di kalimat (13) dengan kata "yang".',
        'Cek apakah hubungan sebab-akibat (sehingga/karena/akibatnya) cocok. Tidak cocok → langsung pilih A!',
      ],
      kesimpulan: 'Dua kalimat dengan unsur nomina berulang paling efektif digabungkan menggunakan perluasan "yang".',
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    format: 'multiple_choice',
    competency: 'Ejaan & Tanda Baca (EYD V)',
    difficultyB: 0.7,
    prompt: 'Kalimat manakah yang merupakan perbaikan kalimat (4)?',
    options: [
      {
        label: 'A',
        text: 'Konsep dasar tersebut pertama kali dirintis oleh Hidetoshi Katori berdasarkan gagasan penggunaan laser panjang gelombang khusus pada tahun 2001–2003.',
      },
      {
        label: 'B',
        text: 'Konsep dasar yang pertama kali dirintis oleh Hidetoshi Katori mendasarkan dari gagasan penggunaan laser panjang gelombang khusus pada tahun 2001–2003.',
      },
      {
        label: 'C',
        text: 'Konsep dasar yang pertama kali dirintis oleh Hidetoshi Katori mendasar dari gagasan penggunaan laser panjang gelombang khusus pada tahun 2001--2003.',
      },
      {
        label: 'D',
        text: 'Konsep dasar tersebut pertama kali dirintis oleh Hidetoshi Katori mendasarkan gagasan penggunaan laser panjang gelombang khusus pada tahun 2001--2003.',
      },
      {
        label: 'E',
        text: 'Konsep dasar tersebut pertama kali terintis oleh Hidetoshi Katori berdasar pada gagasan penggunaan laser panjang gelombang khusus pada tahun 2001–2003.',
      },
    ],
    correctAnswer: 'A',
    explanation: {
      formal: {
        intiMasalah: 'Memperbaiki kesalahan struktur kalimat, bentuk verba baku, dan tanda baca rentang tahun pada kalimat (4).',
        infoStimulus:
          'Kalimat (4) asli: "Konsep dasar yang pertama kali dirintis oleh Hidetoshi Katori mendasar dari gagasan penggunaan laser panjang gelombang khusus pada tahun 2001--2003."',
        prosesBerpikir:
          'Terdapat tiga cacat utama: (1) kata "yang" memperluas subjek sehingga "dirintis" bukan predikat utama, (2) bentukan "mendasar dari" tidak baku untuk menyatakan landasan (seharusnya "berdasarkan"), (3) penggunaan tanda hubung ganda (--) tidak baku dalam EYD V (seharusnya tanda pisah en-dash "–").',
        alasanBenar:
          'Pilihan A mengganti "yang" dengan "tersebut" agar predikat "dirintis" jelas, memperbaiki "mendasar dari" menjadi "berdasarkan", serta memakai tanda pisah baku "2001–2003".',
        analisisOpsi: [
          'B: Masih memakai kata "yang" (kalimat bertele-tele) dan bentukan tidak baku "mendasarkan dari".',
          'C: Tidak memperbaiki kesalahan sama sekali (masih ada "mendasar dari" dan "--").',
          'D: Menggabungkan dua predikat ("dirintis ... mendasarkan") tanpa konjungsi serta masih memakai "--".',
          'E: Kata "terintis" bermakna ketidaksengajaan (tidak pas dengan pelaku ilmuwan); "berdasarkan" jauh lebih lugas dan baku.',
        ],
      },
      trikGacor: [
        'Cek tanda baca tahun lebih dulu! Rentang tahun "2001--2003" salah → wajib en-dash "2001–2003". Coret C dan D!',
        'Cek diksi landasan: bentuk baku adalah "berdasarkan" (bukan "mendasar dari" / "mendasarkan dari"). Coret B!',
        'Bandingkan A vs E: "dirintis" (sengaja dilakukan ilmuwan) lebih tepat daripada "terintis" (tidak sengaja). Pilih A!',
      ],
      kesimpulan: 'Pada soal perbaikan kalimat, periksa sekaligus tiga lapis: struktur S–P, kebakuan verba, dan tanda baca EYD V.',
    },
  },
  {
    id: 9,
    groupId: 'teks-2',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: -0.35,
    prompt: 'Kata yang paling tepat menggantikan kata *presisi* dalam kalimat (15) adalah ....',
    options: [
      { label: 'A', text: 'adaptasi' },
      { label: 'B', text: 'ketepatan' },
      { label: 'C', text: 'posisi' },
      { label: 'D', text: 'kecepatan' },
      { label: 'E', text: 'dampak' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan padanan kata (sinonim) yang tepat bagi istilah "presisi" sesuai konteks kalimat (15).',
        infoStimulus:
          'Kalimat (15): "Jam atom optik juga dapat diintegrasikan ke dalam jaringan satelit yang membutuhkan sinkronisasi waktu dengan tingkat presisi tinggi."',
        prosesBerpikir:
          'Menurut KBBI, kata "presisi" bermakna ketepatan atau ketelitian (khususnya dalam pengukuran ilmiah). Dalam konteks sinkronisasi jam atom satelit, makna yang dicari adalah tingkat ketepatan waktu.',
        alasanBenar:
          'Kata "ketepatan" secara tepat menggantikan "presisi" tanpa mengubah makna kalimat ilmiah maupun struktur frasa "tingkat ... tinggi".',
        analisisOpsi: [
          'A ("adaptasi"): Bermakna penyesuaian diri terhadap lingkungan.',
          'C ("posisi"): Bermakna letak atau kedudukan.',
          'D ("kecepatan"): Mengacu pada laju gerak, bukan ketelitian waktu.',
          'E ("dampak"): Bermakna pengaruh atau akibat.',
        ],
      },
      trikGacor: [
        'Substitusi langsung tiap opsi ke kalimat (15): "sinkronisasi waktu dengan tingkat [___] tinggi".',
        'Opsi yang paling ilmiah dan setara dengan "presisi" (precision) hanya "ketepatan".',
      ],
      kesimpulan: 'Selalu uji substitusi kata langsung ke dalam konteks kalimat untuk memilih sinonim paling akurat.',
    },
  },
  {
    id: 10,
    groupId: 'teks-2',
    format: 'short_answer',
    competency: 'Ejaan & Tanda Baca (EYD V)',
    difficultyB: 0.9,
    prompt: 'Penggunaan tanda koma yang salah terdapat pada kalimat nomor ....',
    inputHint: 'Tulislah jawaban Anda dengan angka (contoh: 5)!',
    correctAnswer: '8',
    explanation: {
      formal: {
        intiMasalah: 'Mengidentifikasi kesalahan penempatan tanda koma di seluruh kalimat pada Teks 2 berdasarkan kaidah EYD V.',
        infoStimulus:
          'Perhatikan kalimat (8): "Pengujian ini, membuktikan secara langsung keunggulan jam atom optik sebagai kandidat standar detik internasional generasi baru."',
        prosesBerpikir:
          'Dalam kaidah EYD V, tanda koma tidak boleh digunakan untuk memisahkan subjek dan predikat dalam satu klausa, kecuali jika ada keterangan sisipan yang diapit sepasang koma. Pada kalimat (8), "Pengujian ini" adalah Subjek dan "membuktikan" adalah Predikat yang langsung dipisahkan oleh satu tanda koma.',
        alasanBenar:
          'Kalimat (8) secara tegas melanggar aturan pemisahan S–P dengan tanda koma. Sementara kalimat (10) menggunakan tanda koma dengan benar setelah keterangan pembuka ("Melalui teknologi ini,") dan dalam perincian tiga unsur sebelum konjungsi "dan".',
        analisisOpsi: [
          'Kalimat (10) sudah benar: tanda koma dipakai setelah keterangan di awal kalimat serta untuk memisahkan unsur perincian lebih dari dua hal.',
          'Kalimat-kalimat lain (1–7, 9, 11–15) tidak mengandung kesalahan pemakaian tanda koma.',
        ],
      },
      trikGacor: [
        'Khusus soal isian tanda koma, langsung scan seluruh teks hanya mencari simbol koma (,).',
        'Dalam Teks 2 hanya ada DUA kalimat berkoma: kalimat (8) dan kalimat (10)!',
        'Cek kalimat (8): "Pengujian ini, membuktikan..." → Subjek koma Predikat = HARAM dalam EYD V! Tulis angka 8.',
      ],
      kesimpulan: 'Jangan pernah menyelipkan satu tanda koma di antara subjek dan predikat.',
    },
  },

  // ================= TEKS 3 (Soal 11 - 15) =================
  {
    id: 11,
    groupId: 'teks-3',
    format: 'multiple_choice',
    competency: 'Kalimat Efektif & Inti Kalimat',
    difficultyB: 0.65,
    prompt: 'Kalimat (8) perlu disempurnakan dengan cara-cara berikut, *kecuali* ....',
    options: [
      { label: 'A', text: 'menambah kata dari pada awal kalimat.' },
      { label: 'B', text: 'mengganti kata mengetahui dengan diketahui.' },
      { label: 'C', text: 'mengganti kata bahwa dengan jika.' },
      { label: 'D', text: 'mengganti kata dengan menjadi dalam.' },
      { label: 'E', text: 'menghilangkan kata terbilang.' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: {
        intiMasalah: 'Menemukan satu langkah suntingan yang TIDAK tepat (bahkan merusak makna) untuk kalimat (8).',
        infoStimulus:
          'Kalimat (8): "Hasil pengamatan mengetahui bahwa mereka memainkan gim daring dengan durasi yang terbilang cukup lama."',
        prosesBerpikir:
          'Kata "Hasil pengamatan" adalah benda mati (abstrak), sehingga tidak logis melakukan tindakan aktif "mengetahui". Perbaikan efektifnya menjadi: "Dari hasil pengamatan diketahui bahwa mereka memainkan gim daring dalam durasi yang cukup lama."',
        alasanBenar:
          'Mengganti konjungsi "bahwa" (penanda isi pernyataan/fakta) menjadi "jika" (penanda pengandaian/syarat) merusak makna kalimat karena hasil pengamatan merupakan fakta nyata, bukan syarat.',
        analisisOpsi: [
          'A: Benar perlu dilakukan untuk membentuk keterangan sumber ("Dari hasil pengamatan...").',
          'B: Benar perlu dilakukan agar logis secara aktif-pasif ("...diketahui bahwa...").',
          'D: Tepat untuk menghaluskan preposisi rentang waktu ("dalam durasi yang cukup lama").',
          'E: Tepat karena "terbilang cukup" bersifat mubazir; cukup ditulis "cukup lama".',
        ],
      },
      trikGacor: [
        'Waspadai kata "kecuali"! Cari opsi yang mengubah MAKNA inti kalimat.',
        '"bahwa" = fakta pasti, sedangkan "jika" = pengandaian. Mengubah fakta menjadi pengandaian jelas salah kaprah!',
        'Uji cepat hasil penyempurnaan A+B+D+E: "Dari hasil pengamatan diketahui bahwa mereka memainkan gim daring dalam durasi yang cukup lama." Sangat mulus!',
      ],
      kesimpulan: 'Pada soal penyuntingan berkecuali, curigai penggantian konjungsi yang membelokkan makna faktual.',
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: 0.6,
    prompt: 'Diksi atau pilihan kata yang kurang tepat pada paragraf ketiga terdapat pada kalimat ....',
    options: [
      { label: 'A', text: '(11)' },
      { label: 'B', text: '(12)' },
      { label: 'C', text: '(13)' },
      { label: 'D', text: '(14)' },
      { label: 'E', text: '(15)' },
    ],
    correctAnswer: 'E',
    explanation: {
      formal: {
        intiMasalah: 'Mengidentifikasi pilihan kata (diksi) nonbaku atau tidak tepat dalam konteks ragam ilmiah pada paragraf ketiga.',
        infoStimulus:
          'Kalimat (15): "Salah satunya yaitu ketinggalan banyak materi pelajaran penting."',
        prosesBerpikir:
          'Paragraf ketiga menggunakan ragam tulis akademik/formal. Pada kalimat (15), kata "ketinggalan" merupakan bentuk ragam cakapan/informal yang kurang tepat untuk menjelaskan dampak akademik.',
        alasanBenar:
          'Bentuk yang tepat dan baku secara diksi dalam ragam formal adalah "tertinggal dalam memahami banyak materi pelajaran penting" atau "ketertinggalan dalam penguasaan materi". Selain itu, kata "yaitu" pada pola pendefinisian tunggal lebih tepat diganti "adalah" atau tanda koma/titik dua.',
        analisisOpsi: [
          'A (11): Diksi sudah lugas dan sesuai kaidah kalimat efektif.',
          'B (12): Kalimat definisi ahli psikologi menggunakan pilihan kata formal yang tepat.',
          'C (13): Pilihan kata "menelaah", "memperkuat", dan "kestabilan" sudah baku dan selaras.',
          'D (14): Kalimat syarat-akibat disusun dengan diksi yang jelas.',
        ],
      },
      trikGacor: [
        'Fokus hanya pada paragraf KETIGA (kalimat 11–15). Jangan membuang waktu membaca paragraf 1 dan 2.',
        'Deteksi kata bernuansa "obrolan sehari-hari" (ragam cakapan): kata "ketinggalan" di kalimat (15) langsung menyala!',
      ],
      kesimpulan: 'Bedakan ketat antara kata ragam cakapan (mis. ketinggalan) dan ragam ilmiah baku (tertinggal/ketertinggalan).',
    },
  },
  {
    id: 13,
    groupId: 'teks-3',
    format: 'multiple_choice',
    competency: 'Kepaduan & Gagasan Teks',
    difficultyB: 0.15,
    prompt: 'Kalimat manakah yang isinya sama dengan paragraf 1?',
    options: [
      {
        label: 'A',
        text: 'Gim daring kompetitif hanya digemari siswa sekolah menengah sehingga menghilangkan minat belajar.',
      },
      {
        label: 'B',
        text: 'Sebagai permainan modern yang populer, gim daring hanya berdampak buruk bagi siswa di luar sekolah.',
      },
      {
        label: 'C',
        text: 'Akhir-akhir ini, gim daring kurang diminati pelajar namun tetap menurunkan fokus belajar.',
      },
      {
        label: 'D',
        text: 'Gim daring kompetitif yang mayoritas pemainnya berasal dari kalangan pelajar membawa dampak negatif, salah satunya menurunnya konsentrasi belajar siswa.',
      },
      {
        label: 'E',
        text: 'Karena makin populer, seluruh siswa sekolah menengah dipastikan kehilangan konsentrasi saat belajar di kelas.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan kalimat parafrasa yang merangkum secara setia seluruh proposisi utama pada paragraf pertama.',
        infoStimulus:
          'Paragraf 1 memuat tiga unsur inti: (1) gim daring kompetitif populer dan berdampak negatif bagi kebiasaan belajar, (2) mayoritas pemain aktifnya adalah pelajar, (3) salah satu dampaknya adalah menurunnya konsentrasi belajar siswa.',
        prosesBerpikir:
          'Kalimat yang setara isinya tidak boleh menambah klaim mutlak ("hanya", "seluruh", "dipastikan") atau membalikkan fakta teks.',
        alasanBenar:
          'Pilihan D merangkum secara lengkap ketiga poin inti paragraf 1 tanpa menambah distorsi maupun generalisasi berlebihan.',
        analisisOpsi: [
          'A: Kata "hanya" dan "menghilangkan" merupakan klaim ekstrem yang tidak ada di paragraf 1.',
          'B: Mengubah konteks menjadi "di luar sekolah", padahal teks menyebut konsentrasi belajar di kelas.',
          'C: Bertentangan langsung dengan teks ("semakin digemari" ≠ "kurang diminati").',
          'E: Overgeneralisasi dengan kata "seluruh" dan "dipastikan".',
        ],
      },
      trikGacor: [
        'Tandai kata ekstrem pengecoh di opsi: "hanya" (A, B), "kurang diminati" (C), "seluruh/dipastikan" (E).',
        'Kalimat parafrasa yang benar selalu memakai bahasa proporsional seperti "mayoritas" dan "salah satunya".',
      ],
      kesimpulan: 'Dalam soal kesamaan isi, waspadai dan eliminasi opsi dengan kata pemutlak (hanya, selalu, seluruh, pasti).',
    },
  },
  {
    id: 14,
    groupId: 'teks-3',
    format: 'multiple_choice',
    competency: 'Koherensi & Paragraf Padu',
    difficultyB: -0.1,
    prompt: 'Kata penghubung yang paling tepat untuk melengkapi kalimat (10) adalah ....',
    options: [
      { label: 'A', text: 'Sebab' },
      { label: 'B', text: 'Selain itu' },
      { label: 'C', text: 'Oleh karena itu' },
      { label: 'D', text: 'Akan tetapi' },
      { label: 'E', text: 'Bahkan' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: {
        intiMasalah: 'Menentukan konjungsi antarkalimat yang tepat berdasarkan hubungan logis antara kalimat (9) dan kalimat (10).',
        infoStimulus:
          'Kalimat (9): mekanisme hadiah dan tantangan cepat memicu rasa puas instan. Kalimat (10): "[...], ketertarikan siswa terhadap buku pelajaran mulai memudar karena terasa kurang menantang..."',
        prosesBerpikir:
          'Kalimat (9) menyebutkan penyebab (rasa puas instan dari algoritma gim). Kalimat (10) menyajikan dampak logis yang muncul sesudahnya (minat baca buku menurun). Hubungan logis tersebut adalah sebab → akibat.',
        alasanBenar:
          'Konjungsi antarkalimat "Oleh karena itu" secara baku menyatakan hubungan akibat atau simpulan kausalitas dan wajib diikuti tanda koma.',
        analisisOpsi: [
          'A ("Sebab"): Konjungsi intrakalimat untuk menyatakan alasan, bukan akibat antarkalimat.',
          'B ("Selain itu"): Menunjukkan penambahan gagasan setara, bukan hubungan akibat.',
          'D ("Akan tetapi"): Menunjukkan pertentangan, padahal kedua kalimat berjalan searah.',
          'E ("Bahkan"): Menyatakan penguatan tingkatan, kurang tepat untuk menandai simpulan sebab-akibat.',
        ],
      },
      trikGacor: [
        'Tentukan arah logika dua kalimat yang mengapit rumpang: Kalimat (9) = SEBAB, Kalimat (10) = AKIBAT.',
        'Pasangan konjungsi antarkalimat untuk AKIBAT paling kuat: "Oleh karena itu," atau "Oleh sebab itu,".',
      ],
      kesimpulan: 'Selalu cek hubungan kalimat sebelum dan sesudah rumpang: tambah, lawan, atau sebab-akibat.',
    },
  },
  {
    id: 15,
    groupId: 'teks-3',
    format: 'multiple_choice',
    competency: 'Koherensi & Paragraf Padu',
    difficultyB: -0.5,
    prompt: 'Pernyataan yang paling tepat untuk melengkapi kalimat (4) adalah ....',
    options: [
      { label: 'A', text: 'waktu belajar mandiri siswa relatif panjang' },
      { label: 'B', text: 'siswa tidak pernah membuka gawai di rumah' },
      { label: 'C', text: 'durasi belajar siswa sangat singkat setiap malam' },
      { label: 'D', text: 'siswa hanya fokus menghafal rumus tanpa buku' },
      { label: 'E', text: 'mata pelajaran sekolah tidak memerlukan konsentrasi' },
    ],
    correctAnswer: 'A',
    explanation: {
      formal: {
        intiMasalah: 'Melengkapi klausa utama pada kalimat (4) agar selaras dengan konteks perbandingan pada kalimat (5).',
        infoStimulus:
          'Kalimat (4): "Sebelum kecanduan gim daring kompetitif, [...]." Kalimat (5): "Sesudah rutin memainkan gim tersebut, durasi belajar mandiri yang semula sekitar 2 jam menurun menjadi 1 jam, bahkan pada sebagian siswa tersisa hanya 30 menit."',
        prosesBerpikir:
          'Dua kalimat ini membentuk perbandingan "Sebelum ..." dan "Sesudah ...". Kalimat (5) menjelaskan adanya penurunan tajam dari semula 2 jam menjadi 1 jam/30 menit, sehingga kalimat (4) harus menggambarkan durasi awal yang masih cukup panjang.',
        alasanBenar:
          'Pernyataan "waktu belajar mandiri siswa relatif panjang" menjadi pijakan perbandingan yang paling logis dan tepat terhadap penurunan tajam di kalimat (5).',
        analisisOpsi: [
          'B: Terlalu mutlak ("tidak pernah") dan tidak langsung membahas durasi belajar.',
          'C: Bertentangan dengan fakta kalimat (5) yang menyatakan semula sekitar 2 jam lalu menurun.',
          'D: Tidak relevan karena tidak ada bahasan menghafal rumus tanpa buku.',
          'E: Bertentangan dengan keseluruhan isi paragraf 1 dan 3.',
        ],
      },
      trikGacor: [
        'Pasangkan penanda waktu: "Sebelum" di kalimat (4) berlawanan dengan "Sesudah" di kalimat (5).',
        'Kalimat (5) bilang "menurun menjadi 1 jam / 30 menit" → kebalikannya di kalimat (4) pasti "relatif panjang"!',
      ],
      kesimpulan: 'Kalimat pembuka perbandingan harus mencerminkan kondisi kebalikan dari perubahan pada kalimat sesudahnya.',
    },
  },

  // ================= TEKS 4 (Soal 16 - 18) =================
  {
    id: 16,
    groupId: 'teks-4',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: -0.55,
    prompt: 'Kata yang harus dihilangkan pada kalimat (5) adalah ....',
    options: [
      { label: 'A', text: 'merupakan' },
      { label: 'B', text: 'suatu' },
      { label: 'C', text: 'sekali' },
      { label: 'D', text: 'untuk' },
      { label: 'E', text: 'bagi' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: {
        intiMasalah: 'Menemukan kata mubazir (pleonasme) pada kalimat (5) agar menjadi kalimat efektif.',
        infoStimulus:
          'Kalimat (5): "Sekolah merupakan suatu wadah yang sangat tepat sekali untuk menanamkan etika bermedia sosial bagi peserta didik."',
        prosesBerpikir:
          'Frasa "sangat tepat sekali" menggunakan dua kata penguat derajat (adverbia tingkat) secara bersamaan untuk kata sifat "tepat", sehingga terjadi pemborosan kata.',
        alasanBenar:
          'Menghilangkan kata "sekali" menghasilkan frasa efektif "sangat tepat" tanpa mengurangi makna sedikit pun.',
        analisisOpsi: [
          'A ("merupakan"): Diperlukan sebagai predikat penghubung dalam kalimat definisi.',
          'B ("suatu"): Masih wajar digunakan sebagai penentu takrif nomina "wadah".',
          'D ("untuk"): Diperlukan sebagai penanda tujuan ("untuk menanamkan").',
          'E ("bagi"): Diperlukan sebagai preposisi sasaran ("bagi peserta didik").',
        ],
      },
      trikGacor: [
        'Radar pleonasme UTBK: begitu mata melihat "sangat ... sekali", "amat ... sekali", atau "paling ... sekali" → langsung tebas kata "sekali"!',
      ],
      kesimpulan: 'Jangan menggandakan kata penguat sifat; cukup gunakan "sangat tepat" atau "tepat sekali".',
    },
  },
  {
    id: 17,
    groupId: 'teks-4',
    format: 'multiple_choice',
    competency: 'Diksi & Kosakata Baku',
    difficultyB: 0.75,
    prompt: 'Penggunaan kata yang salah terdapat pada ....',
    options: [
      { label: 'A', text: 'kata sekadar dalam kalimat (6).' },
      { label: 'B', text: 'kata mengintegrasikan dalam kalimat (7).' },
      { label: 'C', text: 'kata bertujuan dalam kalimat (1).' },
      { label: 'D', text: 'kata keprihatinan dalam kalimat (2).' },
      { label: 'E', text: 'kata menghadapi dalam kalimat (3).' },
    ],
    correctAnswer: 'A',
    explanation: {
      formal: {
        intiMasalah: 'Mendeteksi penggunaan kata yang tidak efektif atau berlebihan di antara lima kata terpilih dalam Teks 4.',
        infoStimulus:
          'Kalimat (6): "Belajar informatika, misalnya, tidak hanya sekadar super aktif dalam merancang aplikasi, tetapi juga menumbuhkan sikap jujur, bijak, dan teliti dalam mengolah data."',
        prosesBerpikir:
          'Kata "hanya" dan "sekadar" memiliki makna pembatas yang identik (cuma/sebatas). Memakai keduanya secara berurutan ("tidak hanya sekadar") merupakan pemborosan kata (pleonasme).',
        alasanBenar:
          'Cukup menuliskan "tidak hanya ..." atau "bukan sekadar ...", sehingga penggunaan kata "sekadar" setelah "hanya" pada kalimat (6) menjadi salah/mubazir.',
        analisisOpsi: [
          'B ("mengintegrasikan"): Bentuk baku serapan yang berarti menyatukan/memadukan.',
          'C ("bertujuan"): Verba baku yang tepat mendahului objek "membentuk generasi...".',
          'D ("keprihatinan"): Nomina baku turunan dari kata "prihatin".',
          'E ("menghadapi"): Verba transitif aktif yang tepat dengan objek "derasnya arus informasi".',
        ],
      },
      trikGacor: [
        'Cek pasangan kata mubazir klasik SNBT: "agar supaya", "demi untuk", "hanya sekadar", "saling ... -men-".',
        'Kata "sekadar" sudah diapit kata "hanya" → langsung pilih A!',
      ],
      kesimpulan: 'Kata "hanya" dan "sekadar" bermakna sama; gunakan salah satu saja agar kalimat hemat dan efektif.',
    },
  },
  {
    id: 18,
    groupId: 'teks-4',
    format: 'short_answer',
    competency: 'Ejaan & Tanda Baca (EYD V)',
    difficultyB: 0.8,
    prompt: 'Penulisan kata bercetak tebal yang salah pada teks tersebut terdapat pada kalimat nomor ....',
    inputHint: 'Tulislah jawaban Anda dengan angka (contoh: 4)!',
    correctAnswer: '6',
    explanation: {
      formal: {
        intiMasalah: 'Mengevaluasi ketepatan penulisan serangkai vs terpisah pada seluruh frasa/kata bercetak tebal sesuai EYD V.',
        infoStimulus:
          'Daftar kata bercetak tebal: (1) "bertanggung jawab", (2) "di ruang digital", (4) "kerja sama", (6) "super aktif", (7) "intrakurikuler".',
        prosesBerpikir:
          'Menurut EYD V, bentuk terikat (seperti super-, intra-, antar-, pasca-, non-, sub-) harus ditulis serangkai dengan kata dasar yang mengikutinya (kecuali jika diikuti huruf kapital atau singkatan yang diberi tanda hubung).',
        alasanBenar:
          'Penulisan "super aktif" pada kalimat (6) salah karena bentuk terikat "super-" wajib ditulis serangkai menjadi "superaktif".',
        analisisOpsi: [
          'Kalimat (1) "bertanggung jawab": Benar ditulis terpisah karena mendapat satu imbuhan awal (ber-).',
          'Kalimat (2) "di ruang digital": Benar ditulis terpisah karena "di" adalah kata depan penunjuk tempat.',
          'Kalimat (4) "kerja sama": Benar ditulis terpisah karena gabungan kata dasar tanpa imbuhan pengapit.',
          'Kalimat (7) "intrakurikuler": Benar ditulis serangkai karena "intra-" adalah bentuk terikat.',
        ],
      },
      trikGacor: [
        'Cuma ada 5 kata bercetak tebal—cek satu-satu dalam hitungan detik!',
        'Ingat prinsip: "super-", "intra-", "multi-", "semi-", "pasca-" WAJIB NEMPEL (serangkai) dengan kata kecil sesudahnya.',
        '"super aktif" terpisah → ketangkap basah di kalimat nomor 6!',
      ],
      kesimpulan: 'Bentuk terikat seperti "super-" dan "intra-" selalu ditulis serangkai dengan kata dasar berhuruf kecil.',
    },
  },

  // ================= TEKS 5 / SOAL 19 =================
  {
    id: 19,
    groupId: 'teks-5',
    format: 'multiple_choice',
    competency: 'Ejaan & Tanda Baca (EYD V)',
    difficultyB: 0.4,
    prompt: 'Penulisan huruf kapital yang salah terdapat pada kalimat nomor ....',
    options: [
      { label: 'A', text: '(1)' },
      { label: 'B', text: '(2)' },
      { label: 'C', text: '(3)' },
      { label: 'D', text: '(4)' },
      { label: 'E', text: '(5)' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: {
        intiMasalah: 'Memeriksa ketepatan pemakaian huruf kapital pada setiap kalimat paragraf singkat sesuai EYD V.',
        infoStimulus:
          'Kalimat (4): "Pada perkembangannya, alat musik seperti ukulele dan selo dipadukan dengan gaya vokal daerah di sekitar sungai Bengawan Solo."',
        prosesBerpikir:
          'Menurut EYD V, unsur geografi (seperti sungai, gunung, pulau, laut, danau, teluk) yang diikuti nama diri geografi wajib ditulis dengan huruf kapital.',
        alasanBenar:
          'Kata "sungai" dalam frasa "sungai Bengawan Solo" pada kalimat (4) seharusnya diawali huruf kapital menjadi "Sungai Bengawan Solo".',
        analisisOpsi: [
          'A (1): "Nusantara" benar kapital karena merupakan nama diri geografis kepulauan Indonesia.',
          'B (2): "Portugis" (nama bangsa), "Tugu", dan "Jakarta Utara" (nama wilayah) sudah benar kapital.',
          'C (3): "Pulau Jawa" sudah benar kapital karena diikuti nama diri geografi.',
          'E (5): "Indonesia" (nama negara/bangsa) sudah benar kapital; "modern" benar huruf kecil.',
        ],
      },
      trikGacor: [
        'Pindai kata penanda geografis (pulau, sungai, gunung, danau, pantai, laut).',
        'Begitu melihat nama diri geografis di belakangnya (Bengawan Solo), cek huruf pertama kata depannya: "sungai" kecil → SALAH!',
      ],
      kesimpulan: 'Unsur jenis geografis (sungai, pulau, gunung) yang diikuti nama diri geografis wajib berhuruf kapital.',
    },
  },

  // ================= SOAL 20 =================
  {
    id: 20,
    groupId: 'soal-20',
    format: 'multiple_choice',
    competency: 'Koherensi & Paragraf Padu',
    difficultyB: 0.5,
    prompt: 'Jika lima kalimat tersebut disusun menjadi paragraf, urutan kalimat yang tepat adalah ....',
    options: [
      { label: 'A', text: '(4), (1), (2), (5), (3)' },
      { label: 'B', text: '(4), (2), (3), (1), (5)' },
      { label: 'C', text: '(4), (5), (1), (2), (3)' },
      { label: 'D', text: '(4), (2), (1), (3), (5)' },
      { label: 'E', text: '(4), (3), (2), (1), (5)' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: {
        intiMasalah: 'Menyusun lima kalimat acak tentang UU PDP menjadi paragraf eksposisi yang runtut dan padu.',
        infoStimulus:
          'Kelima opsi dimulai dari kalimat (4) sebagai gagasan utama tentang manfaat UU PDP sebagai payung hukum perlindungan data.',
        prosesBerpikir:
          'Perhatikan pengait antarkalimat (kata rujukan dan pola umum → khusus): kalimat (4) memperkenalkan UU PDP → kalimat (2) merujuk "undang-undang tersebut" beserta ketentuannya untuk membangun kepercayaan → kalimat (1) menegaskan fungsi keamanan ruang digital secara umum → kalimat (3) memberi contoh pelanggaran ("Adapun contoh pelanggaran...") → kalimat (5) menutup dengan dampak dan sanksi pelanggaran ("Pelanggaran terhadap ketentuan tersebut...").',
        alasanBenar:
          'Urutan (4)–(2)–(1)–(3)–(5) membentuk alur deduktif yang sangat mulus dari definisi manfaat, ketentuan, tujuan keamanan, contoh pelanggaran, hingga akibat hukum.',
        analisisOpsi: [
          'A: Menempatkan contoh pelanggaran (3) setelah sanksi (5) sehingga alur menjadi terbalik.',
          'B: Memotong pembahasan tujuan kepercayaan (2) langsung ke contoh pelanggaran (3) sebelum menjabarkan fungsi keamanan (1).',
          'C: Terlalu dini menyebut dampak pelanggaran (5) tepat setelah kalimat manfaat umum (4).',
          'E: Langsung meloncat dari manfaat utama (4) ke contoh kasus pelanggaran (3) tanpa menjelaskan ketentuannya dahulu.',
        ],
      },
      trikGacor: [
        'Kunci kalimat penutup! Lihat kalimat (3) ("Adapun contoh pelanggaran...") dan kalimat (5) ("Pelanggaran terhadap ketentuan tersebut...").',
        'Secara alami, contoh (3) harus datang SEBELUM dampak/sanksi pelanggaran (5). Coret opsi A dan C!',
        'Cek kalimat kedua setelah (4): kalimat (2) langsung menyambut dengan frasa rujukan "undang-undang tersebut", lalu diperkuat kalimat (1). Urutan (4)–(2)–(1)–(3)–(5) langsung terkunci!',
      ],
      kesimpulan: 'Susun kalimat acak dengan mengunci kata rujukan ("tersebut") serta alur umum → rincian → contoh → akibat.',
    },
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

export function getQuestionById(id: number): QuestionItem | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function getQuestionsByGroupId(groupId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.groupId === groupId);
}
