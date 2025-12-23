const questions = [
    // Bilişim Teknolojilerinin Temelleri
    { level: 1, category: "Temeller", q: "Bilgisayarın gözle görülebilen fiziksel parçalarına ne denir?", options: ["Donanım", "Yazılım", "Program", "Veri"], correct: 0 },
    { level: 1, category: "Temeller", q: "Aşağıdakilerden hangisi bir giriş birimidir?", options: ["Yazıcı", "Ekran", "Fare", "Hoparlör"], correct: 2 },
    { level: 1, category: "Temeller", q: "Bilgisayarda 'Merkezi İşlem Birimi'nin kısaltması nedir?", options: ["GPU", "RAM", "CPU", "HDD"], correct: 2 },
    { level: 1, category: "Temeller", q: "Aşağıdakilerden hangisi bir işletim sistemidir?", options: ["Chrome", "Windows", "Office", "Photoshop"], correct: 1 },
    { level: 2, category: "Temeller", q: "Bilgisayarda verilerin kalıcı olarak saklandığı birim hangisidir?", options: ["RAM", "Sabit Disk (HDD/SSD)", "İşlemci", "Ekran Kartı"], correct: 1 },
    { level: 2, category: "Temeller", q: "Geçici depolama birimi olarak bilinen bellek hangisidir?", options: ["ROM", "RAM", "Flash", "Disk"], correct: 1 },
    { level: 2, category: "Temeller", q: "Bir gigabayt (GB) kaç megabayttır (MB)?", options: ["512", "1000", "1024", "2048"], correct: 2 },

    // Programlama Mantığı
    { level: 1, category: "Programlama", q: "Belirli bir işi yapmak için tasarlanmış komutlar dizisine ne denir?", options: ["Algoritma", "Donanım", "Ram", "Kasa"], correct: 0 },
    { level: 1, category: "Programlama", q: "Hangisi bir programlama dilidir?", options: ["HTML", "Python", "DOCX", "JPEG"], correct: 1 },
    { level: 2, category: "Programlama", q: "Python dilinde ekrana yazı yazdırmak için hangi komut kullanılır?", options: ["write()", "output()", "print()", "show()"], correct: 2 },
    { level: 2, category: "Programlama", q: "Programlamada mantıksal 'VE' operatörü genellikle hangisidir?", options: ["||", "&&", "!", "=="], correct: 1 },
    { level: 2, category: "Programlama", q: "Bir döngüyü tamamen sonlandırmak için hangisi kullanılır?", options: ["next", "stop", "end", "break"], correct: 3 },
    { level: 3, category: "Programlama", q: "Döngü içerisinde belirli bir şart sağlandığında döngüden çıkmak için hangi komut kullanılır?", options: ["continue", "break", "return", "exit"], correct: 1 },
    { level: 3, category: "Programlama", q: "Kendi kendini çağıran fonksiyonlara ne ad verilir?", options: ["Recursive", "Static", "Void", "Export"], correct: 0 },

    // Web Programcılığı
    { level: 1, category: "Web", q: "Bir web sayfasının temel yapısını oluşturan dil hangisidir?", options: ["CSS", "HTML", "JS", "PHP"], correct: 1 },
    { level: 1, category: "Web", q: "Hangisi bir internet tarayıcısıdır?", options: ["Google", "Excel", "Opera", "Azure"], correct: 2 },
    { level: 2, category: "Web", q: "Bir web sitesine stil ve görünüm kazandırmak için hangisi kullanılır?", options: ["HTML", "XML", "CSS", "SQL"], correct: 2 },
    { level: 2, category: "Web", q: "HTML'de bir link (bağlantı) oluşturmak için hangi etiket kullanılır?", options: ["<p>", "<li>", "<a>", "<img>"], correct: 2 },
    { level: 3, category: "Web", q: "JavaScript'te bir değişken tanımlamak için hangisi kullanılmaz?", options: ["var", "let", "const", "define"], correct: 3 },
    { level: 3, category: "Web", q: "Hangisi bir CSS framework'üdür?", options: ["React", "Bootstrap", "NodeJS", "MySQL"], correct: 1 },

    // Mobil Uygulamalar
    { level: 1, category: "Mobil", q: "Android işletim sistemi hangi şirkete aittir?", options: ["Apple", "Microsoft", "Google", "Samsung"], correct: 2 },
    { level: 1, category: "Mobil", q: "Apple ürünlerinin kullandığı işletim sistemi nedir?", options: ["Android", "Windows", "iOS", "Linux"], correct: 2 },
    { level: 2, category: "Mobil", q: "iOS platformu için uygulama geliştirmek için kullanılan temel dil hangisidir?", options: ["Java", "Swift", "C#", "Kotlin"], correct: 1 },
    { level: 3, category: "Mobil", q: "Hibrit mobil uygulama geliştirmek için kullanılan teknolojilerden biri hangisidir?", options: ["Flutter", "Excel", "Notepad", "PowerPoint"], correct: 0 },

    // Grafik & Canlandırma
    { level: 1, category: "Grafik", q: "Aşağıdakilerden hangisi bir resim dosyası biçimidir?", options: ["JPEG", "MP3", "EXE", "TXT"], correct: 0 },
    { level: 1, category: "Grafik", q: "Hangisi bir grafik düzenleme yazılımıdır?", options: ["Word", "Photoshop", "Outlook", "FileZilla"], correct: 1 },
    { level: 2, category: "Grafik", q: "Vektörel grafiklerin en büyük özelliği nedir?", options: ["Boyutu büyürse bozulur", "Piksellerden oluşur", "Kalite kaybı olmadan büyütülebilir", "Sadece siyah beyazdır"], correct: 2 },
    { level: 3, category: "Grafik", q: "3D modelleme ve animasyon için kullanılan popüler uygulama hangisidir?", options: ["Blender", "VS Code", "VLC", "Slack"], correct: 0 },

    // Robotik Kodlama
    { level: 1, category: "Robotik", q: "Arduino projelerinde en sık kullanılan mesafe sensörü hangisidir?", options: ["HC-SR04", "LDR", "DHT11", "MQ-2"], correct: 0 },
    { level: 1, category: "Robotik", q: "Bir robotun hareket etmesini sağlayan parça hangisidir?", options: ["Klavye", "Motor", "Ekran", "Fare"], correct: 1 },
    { level: 2, category: "Robotik", q: "Arduino'da kodu karta yüklemek için hangisi kullanılır?", options: ["IDE", "Office", "Paint", "Chrome"], correct: 0 },
    { level: 3, category: "Robotik", q: "Bir robotun çevresindeki engelleri algılaması için hangi birime ihtiyacı vardır?", options: ["Motor", "Sensör", "Batarya", "Şasi"], correct: 1 }
];

window.questionsSchema = questions;
