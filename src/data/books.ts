export interface BookChapter {
  title: string;
  summary: string;
  takeaway: string;
}

export interface BookEntry {
  id: number;
  title: string;
  author: string;
  category: string;
  cover: string;
  summary: string;
  chapters: BookChapter[];
}

export const BOOKS: BookEntry[] = [
  {
    id: 1,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780547928227-M.jpg",
    summary: "Bilbo Baggins, seorang hobbit yang mencintai ketenangan di Shire, tiba-tiba diajak penyihir Gandalf dan tiga belas kurcaci untuk merebut kembali Gunung Sunyi dari cengkeraman naga Smaug. Dari perjalanan penuh troll, goblin, dan teka-teki di gua gelap, Bilbo menemukan keberanian serta kecerdikan yang tidak pernah ia duga ada di dalam dirinya.",
    chapters: [
      {
        title: "Pesta Tak Terduga di Bag End",
        summary: "Tiga belas kurcaci dipimpin Thorin Oakenshield datang ke rumah nyaman Bilbo atas undangan Gandalf. Mereka membutuhkan seorang pencuri ulung untuk menyusup ke sarang naga Smaug di Erebor.",
        takeaway: "Panggilan petualangan sering datang justru saat hidup terasa paling nyaman."
      },
      {
        title: "Troll Batu dan Pedang Peri",
        summary: "Di hutan basah, para kurcaci tertangkap tiga troll raksasa yang hendak memasak mereka. Gandalf menipu para troll hingga fajar menyingsing dan mengubah mereka menjadi batu, lalu rombongan menemukan pedang kuno termasuk Sting.",
        takeaway: "Kecerdikan dan kesabaran mampu menaklukkan kekuatan fisik yang jauh lebih besar."
      },
      {
        title: "Teka-Teki di Dalam Gelap",
        summary: "Tersesat di terowongan Pegunungan Berkabut, Bilbo menemukan cincin emas misterius dan berhadapan dengan Gollum. Ia memenangkan duel teka-teki untuk keluar dari kegelapan dengan bantuan kekuatan tak kasatmata cincin itu.",
        takeaway: "Ketenangan berpikir di saat genting adalah senjata paling berharga."
      },
      {
        title: "Laba-Laba Hutan Mirkwood",
        summary: "Tanpa Gandalf, rombongan terperangkap jaring laba-laba raksasa dan kemudian ditawan Peri Hutan. Bilbo mengambil peran pemimpin sejati dengan menyelamatkan rekan-rekannya memakai tong anggur yang mengalir di sungai.",
        takeaway: "Kepemimpinan lahir ketika seseorang memilih bertindak saat yang lain putus asa."
      },
      {
        title: "Percakapan dengan Naga Smaug",
        summary: "Bilbo menyelinap ke gunung emas dan berbicara dengan naga Smaug yang sombong. Dengan pujian cerdik, ia melihat celah kosong di zirah permata dada sang naga yang kelak menjadi titik lemahnya.",
        takeaway: "Kesombongan selalu menyisakan celah yang bisa dibaca oleh pengamat yang tenang."
      },
      {
        title: "Pertempuran Lima Pasukan dan Pulang",
        summary: "Setelah Smaug tumbang, keserakahan atas emas memicu perang besar antara kurcaci, manusia, peri, dan goblin. Bilbo menukar permata Arkenstone demi perdamaian sebelum akhirnya pulang ke Shire sebagai pribadi yang jauh lebih bijaksana.",
        takeaway: "Harta sejati bukanlah tumpukan emas, melainkan kedamaian, persahabatan, dan rumah yang hangat."
      }
    ]
  },
  {
    id: 2,
    title: "The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780547928210-M.jpg",
    summary: "Frodo Baggins mewarisi Cincin Utama milik Pangeran Kegelapan Sauron yang mampu menaklukkan seluruh Dunia Tengah. Bersama delapan sahabat dari berbagai bangsa—hobbit, manusia, peri, kurcaci, dan penyihir—ia memulai perjalanan penuh marabahaya menuju Gunung Api untuk menghancurkan cincin tersebut.",
    chapters: [
      {
        title: "Bayangan Masa Lalu",
        summary: "Gandalf mengungkap jati diri cincin peninggalan Bilbo melalui tulisan api yang muncul saat dipanaskan. Frodo sadar Shire tidak akan pernah aman selama Cincin Utama masih utuh.",
        takeaway: "Warisan masa lalu menuntut keberanian generasi baru untuk menuntaskannya."
      },
      {
        title: "Pelarian dari Penunggang Hitam",
        summary: "Bersama Sam, Merry, dan Pippin, Frodo melarikan diri dari kejaran sembilan Nazgul yang haus darah. Di penginapan Bree, mereka bertemu pengembara misterius bernama Strider yang ternyata adalah Aragorn.",
        takeaway: "Pertolongan paling dapat dipercaya kadang datang dalam rupa yang sederhana dan penuh luka."
      },
      {
        title: "Dewan Elrond di Rivendell",
        summary: "Perwakilan berbagai bangsa berkumpul di lembah peri untuk menentukan nasib Cincin. Ketika semua saling berdebat, Frodo yang bertubuh kecil justru mengajukan diri memikul beban terberat itu.",
        takeaway: "Ukuran tubuh tidak pernah menentukan besarnya tekad dan tanggung jawab seseorang."
      },
      {
        title: "Kegelapan Tambang Moria",
        summary: "Terhalang badai salju di gunung, rombongan terpaksa melewati bekas kerajaan kurcaci yang kini dikuasai orc dan Balrog purba. Gandalf mengorbankan dirinya di Jembatan Khazad-dum agar sahabat-sahabatnya bisa lolos.",
        takeaway: "Pengorbanan seorang mentor memberi waktu bagi murid-muridnya untuk terus melangkah."
      },
      {
        title: "Cermin Galadriel di Lothlorien",
        summary: "Di hutan emas para peri, Ratu Galadriel menguji hati setiap anggota rombongan dan memperlihatkan bayangan masa depan. Ia menolak godaan memiliki Cincin dan membekali mereka cahaya serta jubah peri.",
        takeaway: "Menolak kekuasaan absolut saat berada di genggaman adalah kemenangan batin tertinggi."
      },
      {
        title: "Terpecahnya Persaudaraan",
        summary: "Godaan Cincin membuat Boromir goyah sejenak sebelum ia gugur membela Merry dan Pippin. Frodo memilih melangkah sendiri ke Mordor agar tak merusak sahabatnya, namun Sam bersikeras menemani hingga akhir.",
        takeaway: "Kesetiaan sejati tetap tinggal bahkan ketika jalan di depan tampak tanpa harapan."
      }
    ]
  },
  {
    id: 3,
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780756404741-M.jpg",
    summary: "Di sebuah penginapan sunyi, pria berambut merah bernama Kote mulai menuturkan kisah hidup aslinya sebagai Kvothe—musisi jenius, penyihir berbakat, dan legenda hidup yang dicari dunia. Dari tragedi masa kecilnya bersama kelompok seniman keliling hingga perjuangannya menuntut ilmu di Universitas sihir, kisah ini menyingkap harga dari ambisi dan kehilangan.",
    chapters: [
      {
        title: "Keheningan Tiga Bagian",
        summary: "Di penginapan Waystone, seorang juru tulis bernama Chronicler menemukan Kvothe yang bersembunyi dari ketenarannya sendiri. Kvothe sepakat menceritakan kebenaran di balik semua mitos tentang dirinya selama tiga hari.",
        takeaway: "Di balik legenda yang megah, selalu ada manusia biasa yang memikul penyesalan."
      },
      {
        title: "Tragedi Kelompok Edema Ruh",
        summary: "Masa kecil Kvothe yang hangat bersama keluarga musisi keliling hancur dalam semalam oleh kelompok misterius Chandrian. Hanya Kvothe yang selamat, membawa luka mendalam dan tekad mencari kebenaran.",
        takeaway: "Kehilangan yang tak terbayangkan bisa membentuk tekad yang membakar seumur hidup."
      },
      {
        title: "Bertahan Hidup di Kota Tarbean",
        summary: "Selama tiga tahun Kvothe hidup sebagai anak jalanan yang lapar dan hampir melupakan musiknya. Kisah seorang pendongeng tua di kedai akhirnya membangunkan kembali jiwanya untuk mengejar ilmu.",
        takeaway: "Satu percikan cerita dan harapan mampu membangunkan jiwa yang lama membeku."
      },
      {
        title: "Gerbang Universitas dan Ilmu Simpati",
        summary: "Dengan kecerdasan luar biasa namun kantong kosong, Kvothe berhasil diterima di Universitas sihir. Ia mempelajari hukum fisika sihir yang disebut Simpati sekaligus menghadapi persaingan keras dengan bangsawan Ambrose.",
        takeaway: "Kecerdasan tanpa kerendahan hati mudah mengundang musuh yang tak perlu."
      },
      {
        title: "Lute Perak di Eolian",
        summary: "Demi membayar uang kuliah, Kvothe tampil di aula musik bergengsi Eolian dan berhasil memukau penonton meski senar kecapinya putus di tengah lagu. Di sana pula ikatannya dengan Denna yang misterius semakin dalam.",
        takeaway: "Keahlian sejati terlihat paling terang justru ketika alat kita mulai patah."
      },
      {
        title: "Memanggil Nama Angin",
        summary: "Dalam puncak ketegangan melawan Ambrose dan monster naga pemakan batu di Trebon, pikiran tidur Kvothe bangkit dan memanggil nama sejati angin. Pengalaman itu membuka pintu menuju sihir tertua di dunia.",
        takeaway: "Memahami hakikat sesuatu secara utuh jauh lebih kuat daripada sekadar mengendalikannya."
      }
    ]
  },
  {
    id: 4,
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780765350381-M.jpg",
    summary: "Selama seribu tahun, abu terus jatuh dari langit dan Kekaisaran Akhir diperintah oleh Penguasa Abadi yang kejam. Kelsier, seorang pencuri karismatik dengan kekuatan sihir logam Allomancy, merekrut gadis jalanan bernama Vin untuk merancang pencurian terbesar sepanjang sejarah: menggulingkan seorang dewa tiran.",
    chapters: [
      {
        title: "Gadis Jalanan dan Kabut Malam",
        summary: "Vin tumbuh di geng pencuri kota Luthadel dengan keyakinan bahwa semua orang pasti akan mengkhianatinya. Kemampuan halusnya memengaruhi emosi orang lain ternyata merupakan bakat langka seorang Mistborn.",
        takeaway: "Bakat luar biasa sering tersembunyi di balik mekanisme bertahan hidup masa kecil."
      },
      {
        title: "Rencana Gila Kelsier",
        summary: "Kelsier, yang lolos dari penjara maut Pits of Hathsin, mengumpulkan kru pencuri terbaik untuk meruntuhkan kekaisaran. Ia percaya bahwa harapan harus dinyalakan kembali di hati kaum Skaa yang tertindas.",
        takeaway: "Revolusi dimulai bukan dari senjata, melainkan dari keyakinan bahwa perubahan itu mungkin."
      },
      {
        title: "Delapan Logam Allomancy",
        summary: "Kelsier melatih Vin menelan dan membakar berbagai logam seperti besi, baja, timah, dan tembaga untuk melompat di udara serta bertarung di tengah kabut. Vin belajar disiplin sekaligus mulai merasakan arti keluarga.",
        takeaway: "Kekuatan besar memerlukan latihan teratur dan kepercayaan pada rekan seperjuangan."
      },
      {
        title: "Penyamaran di Pesta Bangsawan",
        summary: "Vin menyamar sebagai bangsawan muda bernama Valette untuk memata-matai politik istana. Di sana ia bertemu Elend Venture, bangsawan idealis yang diam-diam memimpikan keadilan bagi rakyat jelata.",
        takeaway: "Tidak semua orang di kubu seberang memiliki hati yang sama gelapnya dengan sistem mereka."
      },
      {
        title: "Pengorbanan sang Penyintas",
        summary: "Ketika rencana pemberontakan terancam gagal, Kelsier menantang Inquisitor dan Penguasa Abadi di alun-alun kota. Gugurnya Kelsier justru mengubah dirinya menjadi simbol harapan abadi yang mengobarkan perlawanan rakyat.",
        takeaway: "Gagasan dan keteladanan yang tulus mampu hidup jauh melampaui usia pemiliknya."
      },
      {
        title: "Rahasia Logam Kesebelas",
        summary: "Vin menyusup ke istana Kredik Shaw dan mengungkap rahasia keabadian Penguasa Abadi yang menggabungkan dua sistem sihir kuno. Dengan tekad bulat, ia meruntuhkan tirani seribu tahun dan membuka fajar baru.",
        takeaway: "Setiap sistem yang tampak tak tergoyahkan selalu memiliki fondasi tersembunyi yang dapat dipecahkan."
      }
    ]
  },
  {
    id: 5,
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780765326355-M.jpg",
    summary: "Di dunia Roshar yang terus-menerus dihantam badai raksasa, perang berkepanjangan berlangsung di Dataran Retak. Kaladin, mantan tabib yang dijadikan budak pembawa jembatan, berusaha menyelamatkan regunya dari kematian pasti, sementara Jenderal Dalinar dihantui penglihatan misterius tentang kembalinya kehancuran purba.",
    chapters: [
      {
        title: "Pembawa Jembatan Empat",
        summary: "Kaladin dijebloskan ke pasukan budak pembawa jembatan kayu yang dijadikan tameng panah di garis depan. Alih-alih menyerah pada keputusasaan, ia memutuskan melindungi para buangan di regunya.",
        takeaway: "Ketika segalanya dirampas, kita masih bisa memilih siapa yang ingin kita lindungi."
      },
      {
        title: "Roh Angin Bernama Syl",
        summary: "Sesosok roh kecil bernama Syl tertarik pada kehormatan Kaladin dan selalu menemaninya di masa tergelap. Kehadiran Syl perlahan membangkitkan kembali kekuatan kuno Pengikat Badai di dalam diri Kaladin.",
        takeaway: "Integritas yang dijaga saat tak ada yang melihat akan menarik cahaya tersendiri."
      },
      {
        title: "Penglihatan Jenderal Dalinar",
        summary: "Setiap kali badai besar datang, Dalinar Kholin mendapat penglihatan tentang masa lalu dan perintah untuk menyatukan para bangsawan yang terpecah. Ia dituduh gila namun tetap berpegang teguh pada kitab kode etik kuno.",
        takeaway: "Menjaga prinsip moral di tengah budaya yang sinis membutuhkan keteguhan hati luar biasa."
      },
      {
        title: "Pencarian Ilmu Shallan di Kharbranth",
        summary: "Shallan Davar datang kepada cendekiawan Jasnah Kholin dengan rencana rahasia mencuri alat sihir Soulcaster demi menyelamatkan keluarganya. Namun pembelajaran yang ia terima justru membuka misteri besar tentang sejarah dunia.",
        takeaway: "Mencari ilmu dengan sungguh-sungguh sering mengubah tujuan awal kita menjadi lebih mulia."
      },
      {
        title: "Menara dan Pengkhianatan",
        summary: "Di medan perang Menara, pasukan Dalinar dijebak dan ditinggalkan sekutunya sendiri hingga nyaris musnah. Kaladin menghadapi dilema besar antara melarikan diri demi kebebasan atau kembali menyelamatkan orang-orang yang terhormat.",
        takeaway: "Kebebasan sejati adalah keberanian untuk tetap berbuat benar meski tak ada imbalan."
      },
      {
        title: "Sumpah Pertama Ksatria Cahaya",
        summary: "Kaladin mengucapkan sumpah purba 'Hidup sebelum mati, kekuatan sebelum kelemahan, perjalanan sebelum tujuan' dan memimpin Jembatan Empat menyelamatkan Dalinar. Sebagai balasannya, Dalinar menukar pedang pusakanya demi membebaskan seluruh budak jembatan.",
        takeaway: "Nilai nyawa dan kehormatan manusia jauh lebih mahal daripada pusaka termegah sekalipun."
      }
    ]
  },
  {
    id: 6,
    title: "The Lightning Thief",
    author: "Rick Riordan",
    category: "Mitologi Modern",
    cover: "https://covers.openlibrary.org/b/isbn/9780786838653-M.jpg",
    summary: "Percy Jackson mengira dirinya hanyalah remaja bermasalah dengan disleksia, sampai guru matematikanya berubah menjadi monster bersayap dan ia mengetahui bahwa dirinya adalah putra dewa laut Poseidon. Dituduh mencuri Petir Utama milik Zeus, Percy bersama Annabeth dan Grover harus melintasi Amerika dalam sepuluh hari demi mencegah perang para dewa.",
    chapters: [
      {
        title: "Serangan di Museum dan Perkemahan Blasteran",
        summary: "Setelah diserang Fury dan Minotaur, Percy tiba di Perkemahan Blasteran tempat anak-anak dewa Yunani berlatih. Di sana ia menemukan bahwa kelemahannya di sekolah sebenarnya adalah refleks tempur keturunan Olympus.",
        takeaway: "Hal yang dianggap kekurangan di satu tempat bisa menjadi kekuatan unik di tempat lain."
      },
      {
        title: "Ramalan dari Oracle",
        summary: "Poseidon mengakui Percy sebagai putranya, namun Zeus menuduhnya mencuri Petir Utama. Percy menerima misi menuju Dunia Bawah bersama Annabeth yang cerdas dan Grover sang satir setia.",
        takeaway: "Tuduhan yang tidak adil paling baik dijawab dengan pembuktian nyata melalui tindakan."
      },
      {
        title: "Taman Patung Medusa",
        summary: "Dalam perjalanan lintas kota, ketiganya nyaris terjebak di toko patung batu milik Medusa yang menyamar ramah. Percy menggunakan pantulan cermin dan kerja sama tim untuk mengalahkan monster kuno itu.",
        takeaway: "Menghadapi bahaya tidak selalu dengan menatapnya langsung, tetapi dengan mengubah sudut pandang."
      },
      {
        title: "Jebakan Kasino Lotus",
        summary: "Di Las Vegas, mereka terbuai permainan tanpa akhir di Hotel Lotus yang membuat waktu berjalan jauh lebih cepat di dunia luar. Percy menyadari jebakan itu tepat waktu sebelum batas hari misi habis.",
        takeaway: "Kesenangan yang membuat lupa waktu adalah pengalih perhatian paling berbahaya bagi sebuah misi."
      },
      {
        title: "Menghadap Hades di Dunia Bawah",
        summary: "Di istana gelap Hades, Percy menemukan bahwa Petir Utama ternyata diam-diam disusupkan ke dalam ranselnya oleh dewa perang Ares. Ia berhasil lolos dari Dunia Bawah untuk menantang dalang sebenarnya.",
        takeaway: "Pelaku kekacauan sering kali adalah pihak yang paling diuntungkan jika perang terjadi."
      },
      {
        title: "Duel di Pantai dan Pengkhianatan",
        summary: "Percy mengalahkan Ares dalam duel sengit di tepi laut dan mengembalikan Petir Utama ke puncak Olympus tepat waktu. Namun kembalinya ke perkemahan mengungkap pengkhianatan Luke yang mengabdi pada bangkitnya Kronos.",
        takeaway: "Kemenangan pertama sering kali hanyalah pembuka dari tantangan yang jauh lebih besar."
      }
    ]
  },
  {
    id: 7,
    title: "Norse Mythology",
    author: "Neil Gaiman",
    category: "Mitologi Dunia",
    cover: "https://covers.openlibrary.org/b/isbn/9780393609097-M.jpg",
    summary: "Neil Gaiman merangkai ulang mitologi Nordik klasik dari penciptaan sembilan dunia hingga senjakala para dewa Ragnarok dengan bahasa yang tajam dan hidup. Kisah-kisah Odin sang pencari kebijaksanaan, Thor pemilik palu Mjolnir, dan Loki sang penipu ulung menggambarkan keberanian, kecerdikan, serta takdir yang tak terelakkan.",
    chapters: [
      {
        title: "Api, Es, dan Pohon Dunia Yggdrasil",
        summary: "Dari pertemuan panas Muspell dan dingin Niflheim lahirlah raksasa Ymir serta sembilan dunia yang terhubung oleh pohon raksasa Yggdrasil. Odin dan saudara-saudaranya membentuk bumi tempat manusia hidup.",
        takeaway: "Segala penciptaan besar lahir dari pertemuan dua kekuatan yang saling berlawanan."
      },
      {
        title: "Harta Karun para Kurcaci dan Palu Mjolnir",
        summary: "Setelah ulah iseng Loki memotong rambut emas Sif, ia memicu pertaruhan para pandai besi kurcaci terbaik. Dari persaingan itu terciptalah palu Mjolnir yang perkasa meski gagangnya sedikit terlalu pendek.",
        takeaway: "Karya yang luar biasa pun tetap dapat lahir dari kesalahan dan ketidaksempurnaan."
      },
      {
        title: "Harga Kebijaksanaan Odin",
        summary: "Odin rela menukar satu matanya di sumur Mimir dan menggantung diri di pohon Yggdrasil demi memahami rahasia rune. Ia percaya pengetahuan tertinggi selalu menuntut pengorbanan pribadi.",
        takeaway: "Kebijaksanaan sejati tidak datang gratis; ia dibayar dengan kesediaan melepas kenyamanan."
      },
      {
        title: "Anak-Anak Loki dan Serigala Fenrir",
        summary: "Tiga anak Loki—Fenrir, Jormungandr, dan Hel—ditakuti para dewa karena ramalan kehancuran. Tyr mengorbankan tangan kanannya demi mengikat Fenrir dengan rantai ajaib Gleipnir yang terbuat dari hal-hal mustahil.",
        takeaway: "Rasa takut yang mendorong pengkhianatan sering justru mempercepat ramalan yang ditakutkan."
      },
      {
        title: "Pernikahan Palsu Thor di Negeri Raksasa",
        summary: "Ketika palu Mjolnir dicuri raksasa Thrym yang meminta dewi Freya sebagai tebusan, Thor terpaksa menyamar menjadi pengantin wanita dengan Loki sebagai dayangnya. Begitu palu diletakkan di pangkuannya, Thor merebutnya kembali.",
        takeaway: "Harga diri kadang perlu diturunkan sejenak demi menyelamatkan hal yang jauh lebih penting."
      },
      {
        title: "Kematian Balder dan Fajar Setelah Ragnarok",
        summary: "Tipu daya Loki berujung pada gugurnya Balder yang dicintai semua makhluk, memicu perang akhir Ragnarok yang menghancurkan Asgard. Namun dari abu kehancuran, dunia hijau yang baru perlahan bangkit kembali.",
        takeaway: "Setiap akhir yang gelap dalam siklus kehidupan selalu menyimpan benih awal yang baru."
      }
    ]
  },
  {
    id: 8,
    title: "Circe",
    author: "Madeline Miller",
    category: "Mitologi & Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780316556347-M.jpg",
    summary: "Terlahir di istana dewa matahari Helios tanpa kecantikan menawan maupun suara menggelegar, Circe diremehkan oleh keluarganya sendiri. Ketika ia menemukan seni sihir pharmakeia dan diasingkan ke pulau sunyi Aiaia, Circe menempa dirinya menjadi penyihir mandiri yang takdirnya bersinggungan dengan Minotaur, Daedalus, dan Odysseus.",
    chapters: [
      {
        title: "Putri Matahari yang Diremehkan",
        summary: "Di istana berkilau para Titan, Circe merasa asing karena suaranya mirip manusia biasa. Pertemuannya dengan Prometheus yang dihukum menanamkan benih empati dan keberanian menentang kekejaman para dewa.",
        takeaway: "Merasa berbeda dari lingkungan yang dingin bukanlah kelemahan, melainkan tanda nurani yang hidup."
      },
      {
        title: "Bunga Sihir dan Pengasingan ke Aiaia",
        summary: "Rasa cemburu membuat Circe menggunakan getah bunga ajaib yang mengubah Scylla menjadi monster laut. Zeus dan Helios menghukumnya dengan pengasingan abadi ke pulau terpencil Aiaia.",
        takeaway: "Keputusan yang lahir dari luka dan kecemburuan membawa konsekuensi panjang yang harus ditanggung."
      },
      {
        title: "Menempa Keahlian di Kesunyian",
        summary: "Alih-alih meratapi pengasingannya, Circe mempelajari setiap tumbuhan, ramuan, dan mantra di pulaunya dengan tekun. Ia menjinakkan singa dan membangun kehidupan mandiri yang tidak bergantung pada istana ayahnya.",
        takeaway: "Kesendirian yang diisi dengan disiplin dan karya berubah menjadi ruang kemerdekaan."
      },
      {
        title: "Pelaut yang Berubah Menjadi Babi",
        summary: "Setelah dikhianati serombongan pelaut yang menyalahgunakan keramahan pulaunya, Circe mulai mengubah para penyusup serakah menjadi babi. Ia sadar bahwa kebaikan tanpa batas yang tegas mudah dimanfaatkan.",
        takeaway: "Menetapkan batas diri yang kuat adalah bentuk perlindungan, bukan kekejaman."
      },
      {
        title: "Kunjungan Odysseus yang Cerdik",
        summary: "Raja Ithaca, Odysseus, datang dengan perlindungan ramuan Hermes dan berhasil memikat Circe lewat kecerdasan serta keterbukaannya. Hubungan singkat mereka meninggalkan pelajaran mendalam sekaligus seorang putra, Telegonus.",
        takeaway: "Pertemuan dua jiwa yang setara mampu mengubah arah hidup meski tidak ditakdirkan bersama selamanya."
      },
      {
        title: "Memilih Kehidupan Fana",
        summary: "Demi melindungi putranya dari amarah dewi Athena, Circe berani menantang ayahnya sendiri dan menebus kesalahan lamanya terhadap Scylla. Pada akhirnya, ia memilih melepaskan keabadian demi merasakan makna hidup fana yang utuh.",
        takeaway: "Hidup menjadi berharga justru karena waktunya terbatas dan setiap pilihan memiliki arti."
      }
    ]
  },
  {
    id: 9,
    title: "The Song of Achilles",
    author: "Madeline Miller",
    category: "Mitologi Klasik",
    cover: "https://covers.openlibrary.org/b/isbn/9780062060624-M.jpg",
    summary: "Dituturkan melalui mata Patroclus, pangeran pengasingan yang pemalu, novel ini menghidupkan kembali kisah persahabatan dan cinta mendalamnya dengan Achilles—prajurit Yunani paling gemilang. Di tengah ramalan kejayaan dan kematian muda di Perang Troya, keduanya harus memilih antara kemasyhuran abadi atau kebahagiaan yang fana.",
    chapters: [
      {
        title: "Pangeran Buangan di Istana Phthia",
        summary: "Setelah kecelakaan tragis di masa kecil, Patroclus diasingkan ke kerajaan Raja Peleus. Di sana ia dipilih secara tak terduga oleh Achilles yang brilian menjadi sahabat terdekatnya.",
        takeaway: "Persahabatan sejati melihat hati seseorang, bukan status atau masa lalunya."
      },
      {
        title: "Masa Belajar di Gunung Pelion",
        summary: "Di bawah bimbingan kentaur bijaksana Chiron, keduanya belajar musik, pengobatan, dan seni bertarung jauh dari ambisi politik. Tahun-tahun di gunung itu menjadi kenangan paling damai dalam hidup mereka.",
        takeaway: "Masa tenang sebelum badai kehidupan adalah bekal batin yang paling berharga."
      },
      {
        title: "Panggilan Perang Troya",
        summary: "Ketika Helen diculik ke Troya, ramalan menyatakan bahwa kota itu tidak akan jatuh tanpa Achilles, namun ia akan gugur muda jika berangkat. Terpikat janji nama yang dikenang sepanjang masa, Achilles memilih berlayar bersama Patroclus.",
        takeaway: "Ambisi mengejar ketenaran sering meminta bayaran yang baru terasa berat setelah terlambat."
      },
      {
        title: "Kesombongan di Pantai Troya",
        summary: "Sembilan tahun pengepungan membuat ketegangan antara Achilles dan Raja Agamemnon memuncak. Merasa kehormatannya direndahkan, Achilles menarik diri dari medan perang dan membiarkan pasukan Yunani terdesak.",
        takeaway: "Ego yang terluka dapat membutakan seorang pahlawan terhadap penderitaan orang di sekitarnya."
      },
      {
        title: "Zirah Emas di Medan Tempur",
        summary: "Tak tega melihat rekan-rekannya gugur, Patroclus memohon izin mengenakan zirah Achilles demi membangkitkan semangat pasukan Yunani. Di puncak pertempuran, ia berhadapan dengan Hector dan gugur dengan gagah berani.",
        takeaway: "Keberanian tertinggi adalah melangkah maju demi orang lain meski tahu risikonya fatal."
      },
      {
        title: "Duka Achilles dan Kenangan Abadi",
        summary: "Kehilangan Patroclus menghancurkan Achilles hingga ia kembali bertempur hanya demi menuntaskan takdirnya sendiri. Pada akhirnya, batu nisan keduanya disatukan agar kisah mereka dikenang bukan sekadar perang, melainkan kasih sayang.",
        takeaway: "Yang paling lama bertahan dalam ingatan manusia bukanlah kejayaan perang, melainkan ketulusan."
      }
    ]
  },
  {
    id: 10,
    title: "A Wizard of Earthsea",
    author: "Ursula K. Le Guin",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780547773742-M.jpg",
    summary: "Ged adalah anak gembala kambing dari pulau Gont yang memiliki bakat sihir luar biasa dan ambisi meluap-luap. Di sekolah penyihir Pulau Roke, kesombongannya membuatnya tanpa sengaja melepaskan bayangan gelap dari alam kematian ke dunia, memaksanya berlayar melintasi kepulauan Earthsea untuk menghadapi ciptaannya sendiri.",
    chapters: [
      {
        title: "Prajurit Kabut dari Pulau Gont",
        summary: "Ged kecil menyelamatkan desanya dari serbuan perompak dengan memanggil kabut tebal secara naluriah. Penyihir bijak Ogion memberinya nama sejati dan mulai mengajarinya mendengarkan keseimbangan alam.",
        takeaway: "Bakat yang besar sejak dini perlu dibimbing kesabaran agar tidak berubah menjadi bahaya."
      },
      {
        title: "Sekolah Penyihir di Pulau Roke",
        summary: "Merasa pelajaran Ogion terlalu lambat, Ged memilih berlayar ke sekolah tinggi sihir di Roke. Ia belajar bahasa kuno penciptaan, di mana mengetahui nama sejati sesuatu berarti memahami kuasanya.",
        takeaway: "Keinginan cepat hebat sering membuat seseorang melompati fondasi kebijaksanaan."
      },
      {
        title: "Mantra Terlarang di Bukit Roke",
        summary: "Terpancing ejekan rekan sesama murid, Ged nekat merapal mantra pemanggil arwah demi membuktikan kehebatannya. Bukannya kemenangan, celah gelap terbuka dan sesosok bayangan mengerikan melukai wajahnya lalu kabur ke dunia.",
        takeaway: "Membuktikan diri demi gengsi bisa melahirkan luka yang jauh lebih lama sembuhnya."
      },
      {
        title: "Naga dari Pulau Pendor",
        summary: "Menjadi penyihir pelindung desa nelayan, Ged menghadapi naga tua Yevaud yang mengancam warga. Ia berhasil menaklukkan naga itu lewat nama sejatinya, sekaligus menolak tawaran mengetahui nama sang bayangan demi melindungi penduduk.",
        takeaway: "Penyihir sejati mendahulukan keselamatan orang lain di atas rasa takut pribadinya."
      },
      {
        title: "Dari yang Diburu Menjadi Pemburu",
        summary: "Lelah terus berlari dari bayangan yang mengejarnya, Ged kembali kepada gurunya Ogion yang memberi nasihat tegas: berbaliklah dan buru bayangan itu. Untuk pertama kalinya, Ged berlayar ke ujung samudra menantang ketakutannya.",
        takeaway: "Ketakutan akan terus membesar selama kita lari, dan mulai menyusut begitu kita menghadapinya."
      },
      {
        title: "Menyebut Nama Sang Bayangan",
        summary: "Di lautan paling sunyi di ujung dunia, Ged berhadapan langsung dengan bayangan hitam itu dan memanggilnya dengan namanya sendiri: 'Ged'. Dengan merangkul sisi gelap dirinya, ia menjadi penyihir yang utuh.",
        takeaway: "Keutuhan diri tercapai saat kita berani mengakui dan merangkul sisi gelap kita sendiri."
      }
    ]
  },
  {
    id: 11,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Petualangan Filosofis",
    cover: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg",
    summary: "Santiago, seorang gembala muda dari Andalusia, bermimpi berulang kali tentang harta karun tersembunyi di dekat Piramida Mesir. Ia menjual domba-dombanya dan menyeberangi lautan serta gurun Sahara, belajar membaca pertanda alam, menempa ketabahan, dan menemukan makna sejati dari Legenda Pribadi.",
    chapters: [
      {
        title: "Mimpi di Gereja Tua",
        summary: "Santiago menikmati hidup sederhana bersama kawanan dombanya hingga mimpi berulang tentang piramida mengusik hatinya. Pertemuan dengan raja tua Melchizedek meyakinkannya untuk mengejar Legenda Pribadinya.",
        takeaway: "Setiap orang memiliki panggilan hidup yang menuntut keberanian meninggalkan zona nyaman."
      },
      {
        title: "Tercuri di Kota Tangier",
        summary: "Baru menginjakkan kaki di Afrika, seluruh uang Santiago dirampok oleh kenalan yang ia percaya. Alih-alih pulang dengan putus asa, ia bekerja di toko kristal seorang pedagang tua untuk bangkit kembali.",
        takeaway: "Kegagalan di langkah pertama adalah ujian apakah tekad kita sungguh-sungguh atau sekadar angan."
      },
      {
        title: "Pelajaran dari Pedagang Kristal",
        summary: "Lewat gagasan kreatif seperti menjual teh dalam gelas kristal, Santiago membuat toko itu ramai kembali dan mengumpulkan modal perjalanan. Ia belajar dari tuannya yang takut mewujudkan impiannya sendiri.",
        takeaway: "Menunda impian terlalu lama membuat seseorang takut justru ketika impian itu mulai dekat."
      },
      {
        title: "Kafilah Menyeberangi Gurun",
        summary: "Santiago bergabung dengan kafilah menuju Mesir dan bertemu pria Inggris yang mencari rahasia alkimia dari buku. Sementara itu, Santiago belajar membaca bahasa gurun melalui pengamatan hening.",
        takeaway: "Pengetahuan dari buku perlu dipadukan dengan kepekaan membaca realitas kehidupan."
      },
      {
        title: "Oasis Al-Fayoum dan Sang Alkemis",
        summary: "Di oasis hijau, Santiago jatuh cinta pada Fatima dan berhasil menyelamatkan penduduk dari serangan suku lewat pertanda elang. Sang Alkemis kemudian membimbingnya menuntaskan perjalanan ke piramida.",
        takeaway: "Cinta sejati tidak pernah menahan seseorang untuk bertumbuh, melainkan mendukung langkahnya."
      },
      {
        title: "Harta Karun di Tempat Awal",
        summary: "Setibanya di Piramida, Santiago justru dipukuli perampok yang bercerita tentang mimpi harta karun di sebuah gereja tua di Spanyol. Ia tersenyum sadar bahwa harta fisiknya ada di tempat awal, namun kekayaan sejatinya adalah perjalanan itu sendiri.",
        takeaway: "Terkadang kita harus berjalan sangat jauh hanya untuk melihat nilai sejati dari apa yang ada di rumah."
      }
    ]
  },
  {
    id: 12,
    title: "Dune",
    author: "Frank Herbert",
    category: "Epik Fiksi Ilmiah",
    cover: "https://covers.openlibrary.org/b/isbn/9780441172719-M.jpg",
    summary: "Di planet gurun Arrakis—satu-satunya sumber rempah melange yang paling berharga di alam semesta—Wangsa Atreides dijebak oleh pengkhianatan politik Kekaisaran dan Wangsa Harkonnen. Paul Atreides yang masih muda terpaksa melarikan diri ke padang pasir mematikan bersama bangsa Fremen, lalu bangkit menjadi pemimpin legendaris Muad'Dib.",
    chapters: [
      {
        title: "Ujian Kotak Rasa Sakit",
        summary: "Sebelum pindah ke Arrakis, Paul diuji oleh Ibu Suri Bene Gesserit dengan kotak penderitaan untuk melihat apakah ia mampu menaklukkan naluri panik. Paul lolos dengan mengulang litani melawan rasa takut.",
        takeaway: "Rasa takut adalah pembunuh akal; menguasainya adalah langkah awal kepemimpinan."
      },
      {
        title: "Tiba di Planet Pasir Arrakis",
        summary: "Duke Leto menyadari bahwa penunjukan keluarganya sebagai penguasa Arrakis adalah perangkap mematikan. Namun ia melihat potensi besar dalam ketangguhan bangsa gurun Fremen yang diremehkan Kekaisaran.",
        takeaway: "Pemimpin bijak mencari kekuatan pada rakyat yang diabaikan oleh para penguasa sombong."
      },
      {
        title: "Malam Pengkhianatan Harkonnen",
        summary: "Dokter keluarga yang diperas membuka perisai istana sehingga pasukan Harkonnen dan Sardaukar menghancurkan Wangsa Atreides. Paul dan ibunya Jessica nyaris tewas sebelum lolos ke tengah badai gurun.",
        takeaway: "Kepercayaan yang retak dari dalam jauh lebih berbahaya daripada serbuan musuh dari luar."
      },
      {
        title: "Menjadi Bagian dari Bangsa Fremen",
        summary: "Di kedalaman gurun tempat cacing pasir raksasa berkuasa, Paul dan Jessica diterima suku Stilgar setelah membuktikan ketangguhan mereka. Paul mempelajari budaya hemat air dan taktik perang gerilya gurun.",
        takeaway: "Bertahan di lingkungan keras menuntut kerendahan hati untuk belajar dari penduduk aslinya."
      },
      {
        title: "Menunggangi Cacing Pasir Raksasa",
        summary: "Sebagai ujian kedewasaan Fremen, Paul berhasil memanggil dan menunggangi cacing pasir Shai-Hulud yang kolosal. Penglihatan masa depannya semakin tajam, namun ia mulai takut akan perang suci yang mengatasnamakan dirinya.",
        takeaway: "Kekuatan karismatik yang tak terkendali bisa memicu badai sejarah yang sulit dihentikan."
      },
      {
        title: "Badai Pasir di Arrakeen",
        summary: "Memanfaatkan badai besar untuk melumpuhkan perisai musuh, pasukan Fremen menunggangi cacing pasir menyerbu ibu kota dan menaklukkan Kaisar. Paul naik takhta sebagai penguasa baru yang mengendalikan rempah alam semesta.",
        takeaway: "Menguasai sumber daya dan menyatu dengan alam mengalahkan pasukan tercanggih sekalipun."
      }
    ]
  },
  {
    id: 13,
    title: "The Lies of Locke Lamora",
    author: "Scott Lynch",
    category: "Fantasi Petualangan",
    cover: "https://covers.openlibrary.org/b/isbn/9780553588941-M.jpg",
    summary: "Di kota kanal megah Camorr yang penuh intrik, Locke Lamora memimpin geng penipu elit bernama Gentleman Bastards. Mereka tidak mencopet rakyat miskin, melainkan merancang sandiwara rumit untuk menguras harta para bangsawan korup—sampai sosok misterius Raja Kelabu muncul mengancam seluruh dunia bawah tanah kota itu.",
    chapters: [
      {
        title: "Anak Yatim yang Terlalu Cerdik",
        summary: "Locke kecil dijual kepada pendeta buta Father Chains yang ternyata melatih sekelompok anak yatim menjadi seniman penipuan tingkat tinggi. Di sana Locke menjalin persahabatan sehidup semati dengan Jean Tannen.",
        takeaway: "Keluarga sejati kadang dibentuk oleh kesetiaan, bukan ikatan darah."
      },
      {
        title: "Sandiwara Pedagang Anggur",
        summary: "Locke dan timnya menyamar sebagai saudagar kaya untuk menipu bangsawan serakah Don Salvara dalam skema investasi palsu. Setiap detail kostum, aksen, dan jadwal disusun seperti pertunjukan teater sempurna.",
        takeaway: "Keserakahan target adalah sekutu paling efektif bagi sebuah rencana cerdik."
      },
      {
        title: "Bayangan Raja Kelabu",
        summary: "Kedamaian tak tertulis antara para bangsawan dan geng kriminal pecah ketika pembunuh misterius bernama Raja Kelabu membantai para bos kejahatan kota. Ia memaksa Locke membantunya menjatuhkan penguasa Camorr.",
        takeaway: "Permainan yang tampak terkendali bisa berubah mematikan ketika pemain baru melanggar semua aturan."
      },
      {
        title: "Tragedi di Sarang Bawah Tanah",
        summary: "Ketika rencana Raja Kelabu makin kejam, markas rahasia Gentleman Bastards diserbu dan merenggut sahabat-sahabat terdekat Locke. Untuk pertama kalinya, Locke yang selalu santai diliputi duka dan amarah membara.",
        takeaway: "Kemenangan materi tidak ada artinya jika kita kehilangan orang-orang yang kita cintai."
      },
      {
        title: "Penyihir Ikatan dan Kecerdikan Putus Asa",
        summary: "Berhadapan dengan penyihir bayaran Bondsmage yang nyaris mustahil dikalahkan, Locke dan Jean tidak mengandalkan kekuatan otot, melainkan jebakan logika dan pengalihan perhatian yang berani.",
        takeaway: "Saat lawan jauh lebih kuat, kelincahan berpikir dan keberanian improvisasi menjadi penentu."
      },
      {
        title: "Pelarian Menuju Lautan Luas",
        summary: "Locke berhasil menggagalkan rencana pemusnahan bangsawan Camorr dan menuntaskan dendamnya kepada Raja Kelabu. Meski harus meninggalkan kota penuh kenangan itu, Locke dan Jean berlayar menatap petualangan baru.",
        takeaway: "Selama sahabat sejati masih berdiri di samping kita, selalu ada pelabuhan baru untuk dituju."
      }
    ]
  },
  {
    id: 14,
    title: "The Eye of the World",
    author: "Robert Jordan",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780812511819-M.jpg",
    summary: "Malam festival tenang di desa terpencil Emond's Field berubah menjadi mimpi buruk ketika monster Trolloc menyerang untuk memburu tiga pemuda desa. Penyihir Moiraine dan pengawalnya Lan membawa Rand al'Thor bersama sahabat-sahabatnya melarikan diri menuju kota kuno, memicu perjalanan epik yang akan menentukan nasib Roda Waktu.",
    chapters: [
      {
        title: "Malam Musim Dingin di Dua Sungai",
        summary: "Serangan mendadak makhluk bayangan menghancurkan ketenangan desa Rand, Mat, dan Perrin. Moiraine mengungkapkan bahwa Sang Gelap sedang memburu salah satu dari mereka bertiga.",
        takeaway: "Ketenangan yang kita anggap abadi bisa berubah dalam satu malam ketika takdir mengetuk."
      },
      {
        title: "Kota Terkutuk Shadar Logoth",
        summary: "Terdesak pasukan monster, rombongan berlindung di reruntuhan kota mati yang dipenuhi kabut pemakan jiwa. Kesalahan Mat mengambil belati emas berhias rubi membawa kutukan berbahaya bagi dirinya.",
        takeaway: "Rasa ingin tahu tanpa mengindahkan peringatan bisa membawa beban gelap yang panjang."
      },
      {
        title: "Terpisah di Jalan Menuju Caemlyn",
        summary: "Rombongan tercerai-berai ke berbagai arah; Perrin menemukan ikatan batin misterius dengan kawanan serigala, sementara Rand dan Mat mengembara mengandalkan musik serta keberanian demi bertahan hidup.",
        takeaway: "Ketika terpisah dari pelindung, potensi tersembunyi setiap orang dipaksa tumbuh lebih cepat."
      },
      {
        title: "Pertemuan di Taman Istana",
        summary: "Setibanya di ibu kota Caemlyn, Rand tanpa sengaja jatuh ke taman istana dan bertemu Putri Elayne. Pertemuan singkat itu sekaligus menjadi awal persinggungannya dengan politik kerajaan besar.",
        takeaway: "Kebetulan kecil dalam perjalanan sering kali menjadi benang pertama dari takdir besar."
      },
      {
        title: "Lorong Gelap The Ways",
        summary: "Demi mencapai wilayah utara tepat waktu, rombongan menempuh jalur dimensi kuno The Ways yang kini dihuni angin pemangsa jiwa. Kekompakan mereka diuji di kegelapan tanpa batas.",
        takeaway: "Jalan pintas menuju tujuan besar hampir selalu menyimpan risiko yang tidak ringan."
      },
      {
        title: "Pertarungan di Mata Dunia",
        summary: "Di tanah suci Mata Dunia, Rand berhadapan dengan dua pengikut purba Sang Gelap dan menyadari dirinya mampu menyalurkan Sumber Sejati. Ia mengerti bahwa dirinya adalah Naga yang Terlahir Kembali.",
        takeaway: "Menerima jati diri yang menakutkan adalah langkah pertama untuk melindungi dunia."
      }
    ]
  },
  {
    id: 15,
    title: "Eragon",
    author: "Christopher Paolini",
    category: "Epik Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780375826696-M.jpg",
    summary: "Saat berburu di pegunungan berkabut, pemuda desa bernama Eragon menemukan batu biru berkilau yang ternyata adalah telur naga terakhir yang selamat dari kekuasaan Raja tiran Galbatorix. Dari telur itu menetas naga biru Saphira, mengikat Eragon dalam takdir kuno Penunggang Naga demi membebaskan negeri Alagaesia.",
    chapters: [
      {
        title: "Batu Biru dari Pegunungan Spine",
        summary: "Eragon membawa pulang batu misterius yang ternyata menetas menjadi anak naga biru cerdas bernama Saphira. Sentuhan pertama meninggalkan tanda perak di telapak tangannya yang menyatukan pikiran mereka berdua.",
        takeaway: "Ikatan kepercayaan sejati mampu mengubah hidup orang biasa menjadi luar biasa."
      },
      {
        title: "Kepergian dari Lembah Palancar",
        summary: "Utusan kejam raja, Ra'zac, membakar ladang dan merenggut nyawa paman Eragon demi memburu telur naga. Bersama pendongeng tua Brom, Eragon memulai perjalanan panjang penuh tekad.",
        takeaway: "Duka mendalam dapat ditempa menjadi disiplin jika dibimbing oleh guru yang tepat."
      },
      {
        title: "Pedang Zar'roc dan Bahasa Kuno",
        summary: "Sepanjang perjalanan, Brom melatih Eragon bertarung pedang dan merapal sihir dalam bahasa kuno yang tidak mengenal kebohongan. Eragon belajar bahwa sihir menyedot tenaga fisik sesuai besarnya keajaiban.",
        takeaway: "Setiap kekuatan memiliki hukum keseimbangan dan menuntut tanggung jawab."
      },
      {
        title: "Pengorbanan Brom dan Sekutu Murtagh",
        summary: "Dalam penyergapan Ra'zac, Brom mengorbankan nyawanya untuk melindungi Eragon setelah mengungkap masa lalunya sebagai mantan Penunggang Naga. Pemuda misterius Murtagh menyelamatkan Eragon dan menemani langkahnya.",
        takeaway: "Pertolongan sering hadir dari orang asing yang sama-sama memikul masa lalu kelam."
      },
      {
        title: "Penyelamatan Peri Arya di Gil'ead",
        summary: "Eragon nekat menyusup ke benteng penjara demi menyelamatkan seorang peri wanita yang terus muncul dalam mimpinya. Pelarian dramatis dengan punggung Saphira membawa mereka menuju markas pemberontak Varden.",
        takeaway: "Keberanian mengikuti kata hati membuka jalan menuju sekutu yang tak terduga."
      },
      {
        title: "Pertempuran di Gunung Farthen Dur",
        summary: "Di kota raksasa para kurcaci, pasukan bayangan Urgal dan penyihir jahat Durza menyerang benteng Varden. Bekerja sama erat dengan Saphira, Eragon menumbangkan Durza meski punggungnya menyisakan luka panjang.",
        takeaway: "Kemenangan sejati adalah buah kerja sama, bukan kepahlawanan tunggal."
      }
    ]
  },
  {
    id: 16,
    title: "The Golden Compass",
    author: "Philip Pullman",
    category: "Fantasi Petualangan",
    cover: "https://covers.openlibrary.org/b/isbn/9780440418320-M.jpg",
    summary: "Di dunia paralel di mana setiap jiwa manusia hidup di luar tubuh sebagai pendamping hewan bernama daemon, gadis pemberani Lyra Belacqua berpetualang ke Kutub Utara untuk menyelamatkan sahabatnya yang diculik. Berbekal kompas emas alethiometer yang selalu berkata jujur, ia bersekutu dengan kaum Gyptian, penyihir langit, dan beruang kutub berbaju zirah.",
    chapters: [
      {
        title: "Rahasia di Jordan College Oxford",
        summary: "Lyra yang lincah secara diam-diam mendengar pembicaraan Lord Asriel tentang partikel misterius bernama Debu dan dunia paralel di balik cahaya utara. Sebelum pergi, sang rektor memberinya kompas emas langka.",
        takeaway: "Rasa ingin tahu anak-anak sering menyingkap kebenaran yang disembunyikan orang dewasa."
      },
      {
        title: "Kebaikan Palsu Nyonya Coulter",
        summary: "Lyra terpesona oleh pesona Nyonya Coulter hingga ia menyadari bahwa wanita itu memimpin organisasi rahasia penculik anak-anak. Lyra melarikan diri di tengah malam bersama daemonnya, Pantalaimon.",
        takeaway: "Kemewahan dan tutur kata manis bisa menutupi niat yang sangat berbahaya."
      },
      {
        title: "Pelayaran ke Utara Bersama Kaum Gyptian",
        summary: "Kaum pelayar sungai Gyptian menerima Lyra dan berlayar menuju salju abadi demi menemukan anak-anak mereka yang hilang. Di kapal, Lyra secara alami mulai memahami cara membaca simbol-simbol kompas emas.",
        takeaway: "Kebenaran dapat dibaca oleh hati yang jernih dan mau bersabar mendengar."
      },
      {
        title: "Iorek Byrnison, Beruang Berzirah",
        summary: "Di pelabuhan bersalju Trollesund, Lyra bertemu beruang kutub perkasa Iorek yang kehilangan zirah besi langitnya karena tipu daya manusia. Dengan bantuan kompas emas, Lyra mengembalikan zirah sekaligus kehormatan Iorek.",
        takeaway: "Mengembalikan martabat seseorang menciptakan persahabatan yang tak tergoyahkan."
      },
      {
        title: "Stasiun Percobaan Bolvangar",
        summary: "Lyra menyusup ke laboratorium es Bolvangar yang memisahkan anak-anak dari daemon mereka. Bersama bantuan penyihir utara dan Iorek, ia memicu pemberontakan dan membebaskan semua anak yang ditawan.",
        takeaway: "Mengambil kebebasan batin seseorang adalah kejahatan yang harus dilawan dengan berani."
      },
      {
        title: "Jembatan Menuju Dunia di Balik Langit",
        summary: "Di kerajaan beruang Svalbard, Iorek merebut kembali takhtanya, sementara Lord Asriel membuka celah menuju dunia lain di langit Aurora. Meski berduka atas kehilangan sahabatnya, Lyra melangkah berani melewati gerbang langit itu.",
        takeaway: "Ketika satu pintu dunia terbuka, keberanian untuk melangkah menentukan masa depan."
      }
    ]
  },
  {
    id: 17,
    title: "The Princess Bride",
    author: "William Goldman",
    category: "Petualangan Klasik",
    cover: "https://covers.openlibrary.org/b/isbn/9780156035217-M.jpg",
    summary: "Sebuah dongeng petualangan penuh humor, duel pedang memukau, raksasa berhati lembut, dan cinta sejati antara Buttercup dan Westley. Ketika Buttercup diculik menjelang pernikahan paksanya dengan Pangeran Humperdinck yang licik, pria bertopeng hitam muncul menantang semua rintangan demi menyelamatkannya.",
    chapters: [
      {
        title: "Sesuai Keinginanmu",
        summary: "Di sebuah ladang tenang, Buttercup menyadari bahwa setiap jawaban 'Sesuai keinginanmu' dari pekerja ladang Westley sebenarnya berarti 'Aku mencintaimu'. Namun kabar bahwa kapal Westley diserang bajak laut mematahkan hatinya.",
        takeaway: "Kasih sayang paling tulus sering terucap melalui tindakan sederhana yang konsisten."
      },
      {
        title: "Penculikan di Tebing Kegilaan",
        summary: "Tiga sekawan unik—Vizzini yang licik, pendekar pedang Inigo Montoya, dan raksasa lembut Fezzik—menculik Buttercup demi memicu perang antar kerajaan. Namun sebuah kapal misterius terus mengejar mereka tanpa henti.",
        takeaway: "Rencana paling rumit sekalipun bisa kacau oleh tekad satu orang yang pantang menyerah."
      },
      {
        title: "Duel Pedang Paling Santun",
        summary: "Pria bertopeng hitam berduel pedang melawan Inigo Montoya di puncak tebing dengan saling menghormati keahlian lawan. Setelah menang, ia memilih tidak membunuh Inigo karena menghargai jiwa pendekarnya.",
        takeaway: "Kehormatan sejati tetap menghargai lawan bahkan di tengah pertarungan sengit."
      },
      {
        title: "Pertarungan Akal Melawan Racun",
        summary: "Setelah mengalahkan Fezzik dengan kelincahan, pria bertopeng menantang Vizzini dalam permainan logika dua cangkir anggur beracun. Vizzini jatuh oleh kesombongan akalnya sendiri, sementara pria bertopeng membuka jati dirinya sebagai Westley.",
        takeaway: "Terlalu yakin bahwa diri paling pintar sering menjadi pintu masuk kekalahan."
      },
      {
        title: "Rawa Api dan Lubang Keputusasaan",
        summary: "Westley dan Buttercup berhasil melewati Rawa Api yang berbahaya, namun akhirnya tertangkap pasukan Pangeran Humperdinck. Westley disiksa hingga nyaris tak bernyawa sebelum diselamatkan Inigo dan Fezzik.",
        takeaway: "Kebaikan yang pernah kita tanam kepada mantan lawan bisa kembali menyelamatkan hidup kita."
      },
      {
        title: "Penyerbuan Istana dan Keadilan",
        summary: "Dengan bantuan ramuan ajaib Miracle Max, trio Westley, Inigo, dan Fezzik menyerbu istana di hari pernikahan. Inigo menuntaskan pencarian panjangnya demi ayahnya, sementara Westley dan Buttercup berkuda menuju kebebasan.",
        takeaway: "Persahabatan, humor, dan cinta sejati mampu menaklukkan tirani paling sombong sekalipun."
      }
    ]
  },
  {
    id: 18,
    title: "American Gods",
    author: "Neil Gaiman",
    category: "Mitologi Urban",
    cover: "https://covers.openlibrary.org/b/isbn/9780060558123-M.jpg",
    summary: "Baru saja bebas dari penjara dan berduka atas kematian istrinya, Shadow Moon menerima pekerjaan sebagai pengawal pria misterius bernama Mr. Wednesday. Dalam perjalanan lintas Amerika, Shadow terseret ke dalam konflik tersembunyi antara para dewa kuno dari berbagai bangsa dan para dewa baru dari teknologi serta media modern.",
    chapters: [
      {
        title: "Koin Emas dan Mr. Wednesday",
        summary: "Shadow bertemu pria bermata satu bernama Wednesday di pesawat dan menerima tawaran kerja yang penuh teka-teki. Sebuah koin emas ajaib yang ia dapat dari leprechaun secara misterius menghidupkan kembali bayangan istrinya.",
        takeaway: "Ketika hidup terasa kosong, pintu perjalanan paling aneh sering terbuka di hadapan kita."
      },
      {
        title: "Pertemuan di House on the Rock",
        summary: "Wednesday membawa Shadow mengumpulkan para dewa lama yang kini hidup terpinggirkan di pinggiran kota. Mereka menyadari bahwa pemujaan manusia telah bergeser menuju layar televisi, jalan tol, dan internet.",
        takeaway: "Apa yang kita beri perhatian dan waktu setiap hari diam-diam menjadi hal yang kita puja."
      },
      {
        title: "Kota Kecil Lakeside yang Tenang",
        summary: "Untuk bersembunyi dari incaran para dewa baru, Shadow tinggal sementara di kota bersalju Lakeside yang ramah. Di balik ketenangan penduduknya, Shadow perlahan merasakan ada misteri lama yang terkubur di danau beku.",
        takeaway: "Ketenangan yang terlalu sempurna kadang menyimpan rahasia yang dibayar diam-diam."
      },
      {
        title: "Pohon Abu dan Pengorbanan",
        summary: "Setelah Wednesday gugur dalam penyergapan, Shadow menepati janjinya untuk berjaga sambil terikat di pohon raksasa selama sembilan hari. Di batas hidup dan mati, ia memperoleh pencerahan tentang kebenaran perang ini.",
        takeaway: "Menepati janji bahkan ketika pihak lain sudah tiada menunjukkan kekuatan karakter sejati."
      },
      {
        title: "Tipu Daya di Balik Perang Besar",
        summary: "Di puncak medan pertempuran Lookout Mountain, Shadow mengungkap bahwa perang antara dewa lama dan dewa baru sebenarnya adalah sandiwara dua pihak untuk meraup tumbal kekuatan. Keberaniannya berbicara menghentikan pertumpahan darah.",
        takeaway: "Sebelum ikut berperang, selalu tanyakan siapa yang sebenarnya diuntungkan dari konflik itu."
      },
      {
        title: "Mengungkap Rahasia Lakeside",
        summary: "Kembali ke Lakeside, Shadow menuntaskan misteri hilangnya anak-anak kota itu dan membebaskan warga dari kutukan dewa musim dingin tua. Ia akhirnya melangkah pergi dengan jati diri yang baru dan merdeka.",
        takeaway: "Keadilan kecil di satu tempat nyata sama pentingnya dengan pertempuran besar para raksasa."
      }
    ]
  },
  {
    id: 19,
    title: "Stardust",
    author: "Neil Gaiman",
    category: "Dongeng Fantasi",
    cover: "https://covers.openlibrary.org/b/isbn/9780061689246-M.jpg",
    summary: "Demi memenangkan hati gadis pujaannya di desa Wall, pemuda bernama Tristran Thorn melintasi tembok batu terlarang menuju negeri sihir Faerie untuk mengambil bintang jatuh. Ia terkejut saat menemukan bahwa bintang itu ternyata seorang wanita muda bernama Yvaine yang juga sedang diburu para penyihir jahat dan pangeran serakah.",
    chapters: [
      {
        title: "Desa di Tepi Tembok Sihir",
        summary: "Desa Wall berdiri tepat di perbatasan dunia nyata dan negeri ajaib Faerie yang dijaga ketat setiap hari. Suatu malam, Tristran melihat bintang jatuh dan bersumpah akan membawanya pulang demi Victoria.",
        takeaway: "Janji yang diucapkan karena cinta pertama sering membawa kita ke perjalanan yang tak terduga."
      },
      {
        title: "Bintang yang Ternyata Bernyawa",
        summary: "Dengan lilin ajaib peninggalan ayahnya, Tristran tiba di kawah jatuhnya bintang dan menemukan Yvaine yang galak namun bercahaya. Ia sadar tidak mungkin memperlakukan seorang bintang seperti barang hadiah.",
        takeaway: "Apa yang kita kejar sebagai impian kadang memiliki kehendak dan kehidupannya sendiri."
      },
      {
        title: "Perburuan Tiga Ratu Penyihir",
        summary: "Para penyihir Lilim mengincar jantung bintang demi mengembalikan masa muda abadi mereka. Sementara itu, para pangeran Stormhold juga mengejar kalung rubi yang melekat pada Yvaine demi hak takhta.",
        takeaway: "Keserakahan membuat banyak pihak melihat cahaya hanya sebagai sesuatu untuk dimiliki dan dirampas."
      },
      {
        title: "Kapal Langit Kapten Shakespeare",
        summary: "Dalam pelarian, Tristran dan Yvaine diselamatkan oleh kapal bajak laut terbang pemburu petir pimpinan Kapten Shakespeare. Di atas awan, Tristran belajar bertarung pedang dan mulai jatuh cinta sungguhan pada Yvaine.",
        takeaway: "Di balik penampilan sangar, sering tersimpan kebaikan hati yang tulus."
      },
      {
        title: "Jebakan Penginapan dan Pembebasan",
        summary: "Ratu penyihir menyergap mereka di penginapan sihir, namun kecerdikan dan kasih sayang tulus Yvaine justru membuat kekuatannya meluruh. Tristran juga mengetahui rahasia kelahirannya sebagai pewaris sejati Stormhold.",
        takeaway: "Hati yang diberikan secara sukarela tak bisa dirampas oleh mantra tergelap sekalipun."
      },
      {
        title: "Kembali ke Tembok dan Takhta Stormhold",
        summary: "Kembali ke desa Wall, Tristran sadar bahwa cintanya pada Victoria hanyalah angan masa muda, sementara cintanya pada Yvaine adalah nyata. Keduanya kembali ke Faerie untuk memerintah dengan bijaksana dan penuh cahaya.",
        takeaway: "Sering kali kita berangkat mengejar satu hal, lalu menemukan sesuatu yang jauh lebih indah di perjalanan."
      }
    ]
  },
  {
    id: 20,
    title: "The Odyssey",
    author: "Homer",
    category: "Epik Mitologi",
    cover: "https://covers.openlibrary.org/b/isbn/9780140268867-M.jpg",
    summary: "Setelah sepuluh tahun berperang di Troya, Raja Odysseus yang terkenal cerdik harus menempuh sepuluh tahun lagi perjalanan laut penuh rintangan demi pulang ke tanah airnya, Ithaca. Menghadapi raksasa Cyclops, nyanyian maut Siren, murka Poseidon, hingga para pelamar serakah yang menguasai istananya, kisah ini adalah induk segala epik petualangan dunia.",
    chapters: [
      {
        title: "Rindu Pulang dari Pulau Calypso",
        summary: "Tujuh tahun ditahan dewi Calypso yang menawarkan keabadian, Odysseus tetap menangis di tepi pantai merindukan istrinya Penelope dan kampung halamannya. Atas desakan Athena, para dewa mengizinkannya membangun rakit untuk pulang.",
        takeaway: "Kemewahan abadi tidak akan pernah menggantikan rasa memiliki terhadap rumah dan keluarga."
      },
      {
        title: "Kecerdikan di Gua Cyclops Polyphemus",
        summary: "Terjebak di gua raksasa bermata satu pemakan manusia, Odysseus mengaku bernama 'Bukan Siapa-Siapa' lalu membutakan raksasa itu agar pasukannya lolos. Namun teriakan sombongnya menyebut nama asli mengundang kutukan Poseidon.",
        takeaway: "Kecerdikan menyelamatkan nyawa, tetapi kesombongan di saat menang bisa mengundang bencana baru."
      },
      {
        title: "Nyanyian Siren dan Selat Scylla",
        summary: "Odysseus menyumbat telinga anak buahnya dengan lilin dan meminta dirinya diikat di tiang kapal agar bisa mendengar nyanyian Siren tanpa terjun ke laut. Setelahnya, ia harus mengambil keputusan berat melintasi selat dua monster.",
        takeaway: "Mengenali kelemahan diri sendiri dan memasang pengaman lebih bijak daripada merasa kebal godaan."
      },
      {
        title: "Perjalanan ke Tepi Dunia Arwah",
        summary: "Demi mencari petunjuk jalan pulang, Odysseus berlayar hingga ke tepi alam kematian untuk bertanya kepada peramal buta Tiresias. Ia diingatkan untuk menjaga disiplin anak buahnya agar tidak menyentuh ternak suci dewa matahari.",
        takeaway: "Nasihat terbaik pun tidak berguna jika disiplin tim runtuh saat menghadapi godaan sesaat."
      },
      {
        title: "Penyamaran Pengemis di Ithaca",
        summary: "Setibanya seorang diri di Ithaca, Odysseus menyamar sebagai pengemis tua untuk mengamati siapa yang masih setia. Hanya anjing tuanya Argos dan putranya Telemachus yang menyambut kepulangannya dengan tulus.",
        takeaway: "Mengamati dalam diam sebelum bertindak menyingkap siapa sahabat sejati dan siapa pengkhianat."
      },
      {
        title: "Ujian Busur Besar dan Kembalinya Raja",
        summary: "Penelope yang cerdik mengadakan sayembara merentangkan busur berat milik Odysseus yang gagal dilakukan semua pelamar serakah. Pengemis tua itu mengangkat busur dengan mudah, merebut kembali istananya, dan memulihkan kedamaian Ithaca.",
        takeaway: "Kesabaran, kesetiaan, dan ketepatan waktu pada akhirnya selalu mengembalikan hak kepada pemiliknya."
      }
    ]
  }
];
