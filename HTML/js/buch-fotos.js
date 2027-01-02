/* buch-fotos.js — the photos of the textbooks: one list for every book and every language (loaded by js/buch.js)
 * Doc, 24.10.2026, with the KDP proof in hand: "Wir haben in den Büchern praktisch überhaupt keine Bilder aus der
 * Lebensrealität … Das wünsche ich mir wirklich sehr." 25.10.: one list, so the translations get the photos as well.
 *
 *   fotos:  name → the photo <name>.jpg in Cloudflare R2, bucket "media", folder buch/fotos/ (js/buch.js FOTO_DIR; never in git):
 *           1200 px on the long side for a photo in a box, 2000 px for a banner, JPEG q ~80 re-saved without metadata;
 *           upload with  node tools/media_publish.mjs <file> buch/fotos/<name>.jpg  (it reads the file back);
 *           who took it ('' when unknown - the credit line then names only licence and source), its licence and its page on Wikimedia Commons. Only free licences, never "NC" (the books
 *           are sold through KDP). alt: what it shows, per language (missing languages fall back to German; zh: the photos
 *           of BGY 11, 12, 13, LK 12, LK 13, FOS 11, FOS 12 and the exam book, packages ZH0, zh-2 … zh-24).
 *   books:  book (without -en/-es/-it/-fr/-sw) → chapter file → where each photo goes:
 *           at     a selector inside the chapter (ids as in the chapter file, also in the print edition)
 *           put    'after' (a wide photo below the element) or 'in' (floated right at the start of the element)
 *           wide   true: across the whole column, cropped to a banner
 *           w      width of a floated photo in % of its box (default 40); floated photos are cut to 3 : 2
 *           pos    which part of the photo stays in the cut (CSS object-position, default the middle)
 *   luecken: print only - white space at the foot of a page (js/buch-druck.js fillGaps): book → chapter file → section id
 *           (as in the chapter file; 'kapitel' for any section, 'mehr' after "Mehr üben online") → photos to choose from,
 *           each one at most once per book; an inner array stands side by side. Gaps without a photo get squared paper.
 *   vorn:   print only, every book: the foot of the foreword (gruss) and of the how-to page (sogehts), as in luecken: the first
 *           entry that fits the gap. The alt text is the caption.
 */
window.BUCH_FOTOS = {
    fotos: {
        'wuerfel-spieltisch': { artist: 'Donald Olszewski', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Backgammon_Board,_Close-up.jpg',
            alt: { de: 'Weiße und rote Würfel auf einem grünen Spielbrett', en: 'White and red dice on a green game board', es: 'Dados blancos y rojos sobre un tablero de juego verde', fr: 'Des dés blancs et rouges sur un plateau de jeu vert', it: 'Dadi bianchi e rossi su un tavolo da gioco verde', sw: 'Dadu nyeupe na nyekundu kwenye ubao wa mchezo wa kijani', nl: 'Witte en rode dobbelstenen op een groen speelbord', pt: 'Dados brancos e vermelhos sobre um tabuleiro de jogo verde', tr: 'Yeşil bir oyun tahtası üzerinde beyaz ve kırmızı zarlar', uk: 'Білі й червоні гральні кубики на зеленому ігровому полі', prs: 'دانه‌های تاس سفید و سرخ روی یک تختهٔ بازی سبز', ar: 'أحجار نرد بيضاء وحمراء على لوح لعب أخضر', zh: '绿色棋盘上的白色和红色骰子' } },
        'gluecksrad-kind': { artist: 'Bernd Schwabe in Hannover', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:2024-04-13_Aufhof_Transplant-Kid_e.V..jpg',
            alt: { de: 'Ein Kind vor einem bunten Glücksrad', en: 'A child in front of a colourful prize wheel', es: 'Un niño delante de una ruleta de colores', fr: 'Un enfant devant une roue de loterie colorée', it: 'Un bambino davanti a una ruota della fortuna colorata', sw: 'Mtoto mbele ya gurudumu la bahati lenye rangi nyingi', nl: 'Een kind voor een kleurig rad van fortuin', pt: 'Uma criança diante de uma roda da sorte colorida', tr: 'Rengârenk bir şans çarkının önünde bir çocuk', uk: 'Дитина перед барвистим колесом фортуни', prs: 'یک کودک پیش روی یک چرخ بخت رنگارنگ', ar: 'طفل أمام عجلة حظ ملوّنة', zh: '站在彩色幸运转盘前的孩子' } },
        'fahrraeder-schule': { artist: 'WrS.tm.pl', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Bicycle_parking_at_the_school_and_kindergarten_complex_in_the_village_of_Smardzewice._Gmina_Tomasz%C3%B3w_Mazowiecki,_Tomaszowski_Poviat,_%C5%81%C3%B3d%C5%BA_Voivodeship,_Poland.jpg',
            alt: { de: 'Fahrräder vor einem Schulgebäude', en: 'Bicycles in front of a school building', es: 'Bicicletas delante de un colegio', it: 'Biciclette davanti a un edificio scolastico', fr: 'Des vélos devant un bâtiment scolaire', sw: 'Baiskeli mbele ya jengo la shule', nl: 'Fietsen voor een schoolgebouw', pt: 'Bicicletas em frente a um edifício escolar', tr: 'Bir okul binasının önünde bisikletler', uk: 'Велосипеди перед будівлею школи', prs: 'بایسکل‌ها پیش روی ساختمان یک مکتب', ar: 'دراجات هوائية أمام مبنى مدرسة', zh: '校舍前的自行车' } },
        'schnelltest': { artist: 'Burkhard Mücke', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Antigen-Schnelltest_1.jpg',
            alt: { de: 'Ein Antigen-Schnelltest', en: 'A rapid antigen test', es: 'Un test rápido de antígenos', fr: 'Un test antigénique rapide', it: 'Un test rapido antigenico', sw: 'Kipimo cha haraka cha antijeni', nl: 'Een antigeensneltest', pt: 'Um teste rápido de antigénio', tr: 'Bir antijen hızlı testi', uk: 'Експрес-тест на антиген', prs: 'یک تست سریع انتی‌جن', ar: 'اختبار مستضدّ سريع', zh: '一个抗原快速检测试剂' } },
        'zwei-rote-wuerfel': { artist: 'srgpicker from Spain', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Two_red_dice_(2513762373).jpg',
            alt: { de: 'Zwei rote Würfel', en: 'Two red dice', es: 'Dos dados rojos', it: 'Due dadi rossi', fr: 'Deux dés rouges', sw: 'Dadu mbili nyekundu', nl: 'Twee rode dobbelstenen', pt: 'Dois dados vermelhos', tr: 'İki kırmızı zar', uk: 'Два червоні гральні кубики', prs: 'دو دانهٔ تاس سرخ', ar: 'حجرا نرد أحمران', zh: '两颗红色骰子' } },
        'zicklein': { artist: 'Béria Lima de Rodríguez', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Baby_Goat_in_Margarita_Island,_Venezuela.jpg',
            alt: { de: 'Ein junges Zicklein im Profil', en: 'A young goat in profile', es: 'Un cabrito de perfil', fr: 'Un jeune chevreau de profil', it: 'Un capretto di profilo', sw: 'Mwanambuzi mchanga akionekana kwa upande', nl: 'Een jong geitje van opzij', pt: 'Um cabritinho de perfil', tr: 'Profilden görünen genç bir oğlak', uk: 'Молоде козеня в профіль', prs: 'یک بزغالهٔ جوان از پهلو', ar: 'جدي صغير من الجانب', zh: '一只小山羊的侧影' } },
        // Mathe 11, chapters 2 … (25.10.2026)
        'taxi-koeln': { artist: 'CEphoto, Uwe Aranas', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Cologne_Germany_Taxi-waiting-at-Central_Station-01.jpg',
            alt: { de: 'Taxis in einer Reihe in Köln', en: 'Taxis in a row in Cologne', es: 'Taxis en fila en Colonia', fr: 'Des taxis alignés à Cologne', it: 'Taxi in fila a Colonia', sw: 'Teksi zilizopangwa mstari mjini Cologne', nl: 'Taxi’s op een rij in Keulen', pt: 'Táxis em fila em Colónia', tr: 'Köln\'de sıra hâlinde taksiler', uk: 'Таксі в ряд у Кельні', prs: 'تکسی‌ها در یک قطار در شهر کلن', ar: 'سيارات أجرة مصطفّة في مدينة كولونيا', zh: '科隆街头排成一行的出租车' } },
        'diophantos': { artist: 'Leonid', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Diophantus_VI_338_339.jpg',
            alt: { de: 'Eine aufgeschlagene Ausgabe der „Arithmetica“ des Diophantos', en: 'An open edition of the Arithmetica of Diophantus', es: 'Una edición abierta de la «Arithmetica» de Diofanto', fr: 'Une édition ouverte de l’« Arithmetica » de Diophante', it: 'Un’edizione aperta dell’«Arithmetica» di Diofanto', sw: 'Toleo lililofunguliwa la Arithmetica ya Diophantos', nl: 'Een opengeslagen uitgave van de „Arithmetica” van Diophantus', pt: 'Uma edição aberta da «Arithmetica» de Diofanto', tr: 'Diophantos\'un “Arithmetica” adlı eserinin açık duran bir baskısı', uk: 'Розгорнуте видання «Арифметики» Діофанта', prs: 'یک نسخهٔ باز شدهٔ کتاب «آریتمتیکا»ی دیوفانت', ar: 'نسخة مفتوحة من كتاب «الأرثماطيقا» لديوفانتوس', zh: '一本翻开的丢番图《算术》' } },
        'thermometer': { artist: 'Abraham', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:20250827_thermometer_Panewniki_Franciscan_monastery.jpg',
            alt: { de: 'Ein Thermometer im Garten', en: 'A thermometer in a garden', es: 'Un termómetro en un jardín', fr: 'Un thermomètre dans un jardin', it: 'Un termometro in giardino', sw: 'Kipimajoto bustanini', nl: 'Een thermometer in de tuin', pt: 'Um termómetro no jardim', tr: 'Bahçede bir termometre', uk: 'Термометр у саду', prs: 'یک ترمامتر در باغ', ar: 'ميزان حرارة في حديقة', zh: '花园里的温度计' } },
        'kerze': { artist: 'Donald Olszewski', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Burning_candle_marco.jpg',
            alt: { de: 'Eine brennende rote Kerze', en: 'A burning red candle', fr: 'Une bougie rouge allumée', es: 'Una vela roja encendida', it: 'Una candela rossa accesa', sw: 'Mshumaa mwekundu unaowaka', nl: 'Een brandende rode kaars', pt: 'Uma vela vermelha acesa', tr: 'Yanan kırmızı bir mum', uk: 'Червона свічка, що горить', prs: 'یک شمع سرخ روشن', ar: 'شمعة حمراء مشتعلة', zh: '一支燃烧的红蜡烛' } },
        'sparglas': { artist: 'stevepb', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Piggy-bank-968302.jpg',
            alt: { de: 'Ein Glas mit Münzen und einem Geldschein', en: 'A jar with coins and a banknote', es: 'Un tarro con monedas y un billete', fr: 'Un bocal avec des pièces et un billet', it: 'Un barattolo con monete e una banconota', sw: 'Chupa yenye sarafu na noti', nl: 'Een pot met munten en een bankbiljet', pt: 'Um frasco com moedas e uma nota', tr: 'Madeni paralar ve bir banknot bulunan bir kavanoz', uk: 'Банка з монетами й банкнотою', prs: 'یک بوتل شیشه‌ای با سکه‌ها و یک نوت پول', ar: 'برطمان فيه قطع نقدية وورقة نقدية', zh: '装着硬币和一张纸币的玻璃罐' } },
        'sonnenblume': { artist: 'Anna Benczur', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Fibonacci_spiral.jpg',
            alt: { de: 'Die Kerne einer Sonnenblume in Spiralen', en: 'The seeds of a sunflower in spirals', es: 'Las semillas de un girasol en espirales', fr: 'Les graines d’un tournesol disposées en spirales', it: 'I semi di un girasole disposti a spirale', sw: 'Mbegu za alizeti zilizopangwa kwa mizunguko', nl: 'De pitten van een zonnebloem in spiralen', pt: 'As sementes de um girassol dispostas em espirais', tr: 'Bir ayçiçeğinin sarmallar hâlinde dizilmiş çekirdekleri', uk: 'Насіння соняшника, розташоване спіралями', prs: 'دانه‌های یک گل آفتاب‌پرست در مارپیچ‌ها', ar: 'بذور زهرة عبّاد الشمس في حلزونات', zh: '向日葵呈螺旋排列的种子' } },
        'muengstener-bruecke': { artist: 'InterCityImpress', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Solingen_--_M%C3%BCngstener_Br%C3%BCcke_(10403938084).jpg',
            alt: { de: 'Die Müngstener Brücke mit ihrem großen Bogen', en: 'The Müngsten Bridge with its great arch', es: 'El puente de Müngsten con su gran arco', fr: 'Le pont de Müngsten et sa grande arche', it: 'Il ponte di Müngsten con il suo grande arco', sw: 'Daraja la Müngsten lenye tao lake kubwa', nl: 'De Müngstener brug met haar grote boog', pt: 'A ponte de Müngsten com o seu grande arco', tr: 'Büyük kemeriyle Müngsten Köprüsü', uk: 'Мюнгстенський міст із великою аркою', prs: 'پل مونگستن با کمان بزرگ آن', ar: 'جسر مونغستن بقوسه الكبير', zh: '有着巨大拱形的明斯滕桥' } },
        'basketball-wurf': { artist: 'Jeff Egnaczyk', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Jason_Kapono_jump_shot_2006.jpg',
            alt: { de: 'Ein Basketball im Flug zum Korb', en: 'A basketball flying towards the hoop', es: 'Un balón de baloncesto volando hacia la canasta', fr: 'Un ballon de basket en vol vers le panier', it: 'Un pallone da basket in volo verso il canestro', sw: 'Mpira wa kikapu ukielekea kwenye kikapu', nl: 'Een basketbal in de lucht op weg naar de basket', pt: 'Uma bola de basquetebol a voar em direção ao cesto', tr: 'Potaya doğru uçan bir basketbol topu', uk: 'Баскетбольний м’яч летить до кошика', prs: 'یک توپ باسکتبال در حال پرواز به سوی سبد', ar: 'كرة سلة تطير نحو السلة', zh: '飞向篮筐的篮球' } },
        'galilei-fallrinne': { artist: 'Zde', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Piano_inclinato,_Museo_Galileo,_Florence,_Inv._104,_224108.jpg',
            alt: { de: 'Galileis schiefe Ebene im Museo Galileo in Florenz', en: 'Galileo’s inclined plane in the Museo Galileo, Florence', es: 'El plano inclinado de Galileo en el Museo Galileo de Florencia', fr: 'Le plan incliné de Galilée au Museo Galileo de Florence', it: 'Il piano inclinato di Galileo al Museo Galileo di Firenze', sw: 'Mfereji ulioinama wa Galileo katika Museo Galileo, Florence', nl: 'Galileo’s hellend vlak in het Museo Galileo in Florence', pt: 'O plano inclinado de Galileu no Museo Galileo, em Florença', tr: 'Floransa\'daki Museo Galileo\'da Galilei\'nin eğik düzlemi', uk: 'Похила площина Галілея в Музеї Галілея у Флоренції', prs: 'سطح مایل گالیله در موزیم گالیله در فلورانس', ar: 'المستوى المائل لغاليليو في متحف غاليليو في فلورنسا', zh: '佛罗伦萨伽利略博物馆里伽利略的斜面' } },
        'riesenrad-wien': { artist: 'Dietmar Rabich', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Wien,_Prater,_Riesenrad_--_2018_--_3161.jpg',
            alt: { de: 'Das Riesenrad im Wiener Prater', en: 'The giant Ferris wheel in the Vienna Prater', es: 'La noria gigante del Prater de Viena', fr: 'La grande roue du Prater de Vienne', it: 'La ruota panoramica del Prater di Vienna', sw: 'Gurudumu kubwa la burudani katika Prater, Vienna', nl: 'Het reuzenrad in het Weense Prater', pt: 'A roda gigante do Prater de Viena', tr: 'Viyana\'daki Prater\'in dönme dolabı', uk: 'Оглядове колесо у віденському парку Пратер', prs: 'چرخ فلک بزرگ در پارک پراتر ویانا', ar: 'دولاب الهواء في حديقة براتر في فيينا', zh: '维也纳普拉特公园的摩天轮' } },
        'stimmgabel-kurven': { artist: 'Klaus-Dieter Keller', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Tuning_fork_on_carbon_black.jpg',
            alt: { de: 'Aufgezeichnete Schwingungen von Stimmgabeln', en: 'Recorded vibrations of tuning forks', es: 'Oscilaciones registradas de diapasones', fr: 'Vibrations enregistrées de diapasons', it: 'Oscillazioni di diapason registrate', sw: 'Mitetemo iliyorekodiwa ya uma za kurekebisha sauti', nl: 'Opgenomen trillingen van stemvorken', pt: 'Oscilações de diapasões registadas', tr: 'Diyapazonların kaydedilmiş titreşimleri', uk: 'Записані коливання камертонів', prs: 'نوسان‌های ثبت‌شدهٔ دیاپازون‌ها', ar: 'اهتزازات شوكات رنّانة مسجّلة', zh: '记录下来的音叉振动曲线' } },
        'tee': { artist: 'terri_bateman', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Tea_seemed_especially_steamy_this_morning_(23553842543).jpg',
            alt: { de: 'Eine dampfende Tasse Tee', en: 'A steaming cup of tea', es: 'Una taza de té humeante', fr: 'Une tasse de thé fumante', it: 'Una tazza di tè fumante', sw: 'Kikombe cha chai kinachotoa mvuke', nl: 'Een dampende kop thee', pt: 'Uma chávena de chá a fumegar', tr: 'Dumanı tüten bir fincan çay', uk: 'Чашка гарячого чаю, що парує', prs: 'یک پیالهٔ چای داغ که از آن بخار بلند می‌شود', ar: 'كوب شاي يتصاعد منه البخار', zh: '一杯冒着热气的茶' } },
        'rechenschieber': { artist: 'Jacek Halicki', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:2023_Suwak_logarytmiczny_(1).jpg',
            alt: { de: 'Ein Rechenschieber', en: 'A slide rule', es: 'Una regla de cálculo', fr: 'Une règle à calcul', it: 'Un regolo calcolatore', sw: 'Rula ya kukokotoa (slide rule)', nl: 'Een rekenliniaal', pt: 'Uma régua de cálculo', tr: 'Bir sürgülü hesap cetveli', uk: 'Логарифмічна лінійка', prs: 'یک خط‌کش محاسبه', ar: 'مسطرة حاسبة', zh: '一把计算尺' } },
        'fliesen': { artist: 'Sisters.seamless', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Grey_worn_speckled_seamless_square_tiled_floor_paving_texture.jpg',
            alt: { de: 'Quadratische Fliesen', en: 'Square tiles', es: 'Baldosas cuadradas', fr: 'Des carreaux carrés', it: 'Piastrelle quadrate', sw: 'Vigae vya mraba', nl: 'Vierkante tegels', pt: 'Azulejos quadrados', tr: 'Kare fayanslar', uk: 'Квадратна плитка', prs: 'کاشی‌های مربعی', ar: 'بلاط مربع', zh: '正方形瓷砖' } },
        'achterbahn': { artist: 'Jeremy Thompson', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg',
            alt: { de: 'Eine Achterbahn mit Looping', en: 'A roller coaster with a loop', es: 'Una montaña rusa con un looping', fr: 'Des montagnes russes avec un looping', it: 'Le montagne russe con un giro della morte', sw: 'Reli ya burudani yenye kitanzi', nl: 'Een achtbaan met een looping', pt: 'Uma montanha-russa com looping', tr: 'Çember dönüşlü bir hız treni', uk: 'Американські гірки з мертвою петлею', prs: 'یک قطار شهربازی (رولر کوستر) با یک حلقه', ar: 'قطار الملاهي بحلقة دائرية', zh: '带回环的过山车' } },
        'kinosaal': { artist: 'Joe Mabel', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Columbia_City_Cinema_main_hall.jpg',
            alt: { de: 'Ein Kinosaal mit roten Sitzen', en: 'A cinema with red seats', es: 'Una sala de cine con butacas rojas', it: 'Una sala cinematografica con poltrone rosse', fr: 'Une salle de cinéma aux fauteuils rouges', sw: 'Ukumbi wa sinema wenye viti vyekundu', nl: 'Een bioscoopzaal met rode stoelen', pt: 'Uma sala de cinema com cadeiras vermelhas', tr: 'Kırmızı koltuklu bir sinema salonu', uk: 'Кінозал із червоними кріслами', prs: 'یک سالون سینما با چوکی‌های سرخ', ar: 'قاعة سينما بمقاعد حمراء', zh: '有红色座椅的电影院放映厅' } },
        'fachwerkbruecke': { artist: 'Aliva Sahoo', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Steel_Truss_Bridge_at_Sambalpur.jpg',
            alt: { de: 'Eine Fachwerkbrücke aus Stahl', en: 'A steel truss bridge', es: 'Un puente de celosía de acero', fr: 'Un pont en treillis d’acier', it: 'Un ponte a travatura reticolare in acciaio', sw: 'Daraja la chuma la fremu', nl: 'Een stalen vakwerkbrug', pt: 'Uma ponte de treliça em aço', tr: 'Çelikten bir kafes köprü', uk: 'Сталевий ферменний міст', prs: 'یک پل خرپایی از فولاد', ar: 'جسر جملوني من الفولاذ', zh: '一座钢桁架桥' } },
        'monte-carlo': { artist: 'sam garza from Los Angeles, USA', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Real_Monte_Carlo_Casino.jpg',
            alt: { de: 'Das Casino von Monte Carlo bei Nacht', en: 'The Casino of Monte Carlo at night', es: 'El casino de Montecarlo de noche', fr: 'Le casino de Monte-Carlo la nuit', it: 'Il casinò di Monte Carlo di notte', sw: 'Kasino ya Monte Carlo usiku', nl: 'Het casino van Monte Carlo bij nacht', pt: 'O casino de Monte Carlo à noite', tr: 'Gece Monte Carlo Kumarhanesi', uk: 'Казино Монте-Карло вночі', prs: 'کازینوی مونت کارلو در شب', ar: 'كازينو مونت كارلو ليلًا', zh: '夜色中的蒙特卡洛赌场' } },
        'hotelflur': { artist: 'Adrian Grycuk', license: 'CC BY-SA 3.0 pl', page: 'https://commons.wikimedia.org/wiki/File:Hotel_Grand_w_%C5%81odzi_012.JPG',
            alt: { de: 'Ein langer Hotelflur mit vielen Türen', en: 'A long hotel corridor with many doors', es: 'Un largo pasillo de hotel con muchas puertas', fr: 'Un long couloir d’hôtel avec de nombreuses portes', it: 'Un lungo corridoio d’albergo con molte porte', sw: 'Ushoroba mrefu wa hoteli wenye milango mingi', nl: 'Een lange hotelgang met veel deuren', pt: 'Um longo corredor de hotel com muitas portas', tr: 'Çok kapılı uzun bir otel koridoru', uk: 'Довгий готельний коридор із багатьма дверима', prs: 'یک دهلیز دراز هوتل با دروازه‌های بسیار', ar: 'ممرّ طويل في فندق فيه أبواب كثيرة', zh: '一条有许多房门的长长的酒店走廊' } },
        'wasserbogen': { artist: 'Pacific Southwest Region 5 (US Forest Service)', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:2016_water_fountain_(34210072876).jpg',
            alt: { de: 'Ein Wasserstrahl fliegt im Bogen durch die Luft', en: 'A water jet flying through the air in an arc', es: 'Un chorro de agua describe un arco en el aire', fr: 'Un jet d’eau décrit un arc dans l’air', it: 'Un getto d’acqua che vola ad arco nell’aria', sw: 'Mtiririko wa maji ukipita hewani kwa umbo la tao', nl: 'Een waterstraal vliegt in een boog door de lucht', pt: 'Um jato de água descreve um arco no ar', tr: 'Havada yay çizerek uçan bir su fışkırması', uk: 'Струмінь води летить дугою в повітрі', prs: 'یک فوارهٔ آب به شکل کمان در هوا پرواز می‌کند', ar: 'نافورة ماء تطير في قوس عبر الهواء', zh: '在空中划出弧线的水柱' } },
        // mathe12 (2026-10-25)
        'schulbus': { artist: 'Simon_sees', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Stuttgart_school_bus_(15363613767).jpg',
            alt: { de: 'Ein Schulbus an der Haltestelle', en: 'A school bus at the stop', es: 'Un autobús escolar en la parada', fr: 'Un bus scolaire à l’arrêt', it: 'Uno scuolabus alla fermata', sw: 'Basi la shule kwenye kituo', nl: 'Een schoolbus bij de bushalte', pt: 'Um autocarro escolar na paragem', tr: 'Durakta bir okul otobüsü', uk: 'Шкільний автобус на зупинці', prs: 'یک بس مکتب در ایستگاه', ar: 'حافلة مدرسية عند الموقف', zh: '停在车站的校车' } },
        'justitia': { artist: 'Paul Colin Hennig firstdorsal.eu', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Fountain_of_Justice_(Gerechtigkeitsbrunnen)_on_the_Roemerberg,_Frankfurt_(2025).jpg',
            alt: { de: 'Die Justitia auf dem Gerechtigkeitsbrunnen in Frankfurt', en: 'Justitia on the Fountain of Justice in Frankfurt', es: 'La Justicia en la Fuente de la Justicia de Fráncfort', fr: 'La Justice sur la fontaine de la Justice à Francfort', it: 'La Giustizia sulla Fontana della Giustizia a Francoforte', sw: 'Sanamu ya Justitia juu ya chemchemi ya haki mjini Frankfurt', nl: 'Vrouwe Justitia op de Gerechtigkeitsbrunnen in Frankfurt', pt: 'A Justiça na Fonte da Justiça, em Frankfurt', tr: 'Frankfurt\'taki Adalet Çeşmesi\'nin üzerinde Justitia heykeli', uk: 'Юстиція на Фонтані справедливості у Франкфурті-на-Майні', prs: 'مجسمهٔ عدالت (Justitia) بالای فوارهٔ عدالت در فرانکفورت', ar: 'تمثال العدالة (Justitia) على نافورة العدالة في فرانكفورت', zh: '法兰克福正义喷泉上的正义女神像' } },
        'winterpalast': { artist: 'Matthias Süßen', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Winter_Palace-2025-09-msu---2707.jpg',
            alt: { de: 'Der Winterpalast in Sankt Petersburg', en: 'The Winter Palace in Saint Petersburg', es: 'El Palacio de Invierno de San Petersburgo', fr: 'Le palais d’Hiver à Saint-Pétersbourg', it: 'Il Palazzo d’Inverno a San Pietroburgo', sw: 'Kasri la Majira ya Baridi mjini Saint Petersburg', nl: 'Het Winterpaleis in Sint-Petersburg', pt: 'O Palácio de Inverno, em São Petersburgo', tr: 'Sankt Petersburg\'daki Kışlık Saray', uk: 'Зимовий палац у Санкт-Петербурзі', prs: 'قصر زمستانی در سنت پترزبورگ', ar: 'القصر الشتوي في سانت بطرسبرغ', zh: '圣彼得堡的冬宫' } },
        'widerstaende': { artist: 'Evan-Amos', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg',
            alt: { de: 'Elektrische Widerstände', en: 'Electrical resistors', es: 'Resistencias eléctricas', fr: 'Des résistances électriques', it: 'Resistori elettrici', sw: 'Vipingamkondo vya umeme', nl: 'Elektrische weerstanden', pt: 'Resistências elétricas', tr: 'Elektrik dirençleri', uk: 'Електричні резистори', prs: 'مقاومت‌های برقی', ar: 'مقاومات كهربائية', zh: '电阻器' } },
        'galtonbrett': { artist: 'Exhibit made by Estes Objethos Atelier, photo by Rodrigo Tetsuo Argenton', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tabuleiros_de_Galton_(antes_e_depois).jpg',
            alt: { de: 'Zwei Galtonbretter vor und nach dem Durchlauf der Kugeln', en: 'Two Galton boards before and after the balls run through', es: 'Dos tableros de Galton antes y después de la caída de las bolas', fr: 'Deux planches de Galton avant et après le passage des billes', it: 'Due macchine di Galton prima e dopo la caduta delle palline', sw: 'Mbao mbili za Galton kabla na baada ya mipira kupita', nl: 'Twee borden van Galton voor en na het vallen van de knikkers', pt: 'Duas tábuas de Galton antes e depois da passagem das bolas', tr: 'Topların geçişinden önce ve sonra iki Galton tahtası', uk: 'Дві дошки Гальтона до й після того, як крізь них прокотилися кульки', prs: 'دو تختهٔ گالتن، پیش و پس از افتادن مهره‌ها', ar: 'لوحا غالتون قبل مرور الكرات وبعده', zh: '小球落下前后的两块高尔顿板' } },
        'kaffee': { artist: 'Jon-Isac Lindberg', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:White_cup_of_black_coffee.jpg',
            alt: { de: 'Eine Tasse schwarzer Kaffee', en: 'A cup of black coffee', es: 'Una taza de café solo', fr: 'Une tasse de café noir', it: 'Una tazza di caffè nero', sw: 'Kikombe cha kahawa nyeusi', nl: 'Een kop zwarte koffie', pt: 'Uma chávena de café preto', tr: 'Bir fincan siyah kahve', uk: 'Чашка чорної кави', prs: 'یک پیاله قهوهٔ سیاه', ar: 'فنجان من القهوة السوداء', zh: '一杯黑咖啡' } },
        'schildkroete': { artist: 'Joshua Tree National Park', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Desert_tortoise_walking_in_the_Pinto_Basin_(29803471006).jpg',
            alt: { de: 'Eine Schildkröte', en: 'A tortoise', es: 'Una tortuga', fr: 'Une tortue', it: 'Una tartaruga', sw: 'Kobe', nl: 'Een schildpad', pt: 'Uma tartaruga', tr: 'Bir kaplumbağa', uk: 'Черепаха', prs: 'یک سنگ‌پشت', ar: 'سلحفاة', zh: '一只乌龟' } },
        'tacho': { artist: 'Anibal Clavel', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Speedometer_showing_0_km-h_(50376706).jpg',
            alt: { de: 'Ein Tachometer bei Nacht', en: 'A speedometer at night', es: 'Un velocímetro de noche', fr: 'Un compteur de vitesse la nuit', it: 'Un tachimetro di notte', sw: 'Kipima mwendo usiku', nl: 'Een snelheidsmeter bij nacht', pt: 'Um velocímetro à noite', tr: 'Gece bir hız göstergesi', uk: 'Спідометр уночі', prs: 'سرعت‌سنج یک موتر در شب', ar: 'عدّاد سرعة في الليل', zh: '夜间的车速表' } },
        'newton': { artist: 'Godfrey Kneller', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton,_1689_(head_shot_crop).jpg',
            alt: { de: 'Isaac Newton, Gemälde von Godfrey Kneller (1689)', en: 'Isaac Newton, painted by Godfrey Kneller (1689)', es: 'Isaac Newton, retrato de Godfrey Kneller (1689)', fr: 'Isaac Newton, portrait par Godfrey Kneller (1689)', it: 'Isaac Newton, dipinto di Godfrey Kneller (1689)', sw: 'Isaac Newton, mchoro wa Godfrey Kneller (1689)', nl: 'Isaac Newton, schilderij van Godfrey Kneller (1689)', pt: 'Isaac Newton, retrato de Godfrey Kneller (1689)', tr: 'Isaac Newton, Godfrey Kneller\'in tablosu (1689)', uk: 'Ісаак Ньютон, картина Годфрі Неллера (1689)', prs: 'آیزاک نیوتن، نقاشی از گادفری نلر (1689)', ar: 'إسحاق نيوتن، لوحة للرسّام غودفري نيلر (1689)', zh: '艾萨克·牛顿，戈弗雷·内勒绘（1689 年）' } },
        'euler': { artist: 'Jakob Emanuel Handmann', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Leonhard_Euler_-_Jakob_Emanuel_Handmann_(Kunstmuseum_Basel).jpg',
            alt: { de: 'Leonhard Euler, Gemälde von Jakob Emanuel Handmann (1753)', en: 'Leonhard Euler, painted by Jakob Emanuel Handmann (1753)', fr: 'Leonhard Euler, portrait peint par Jakob Emanuel Handmann (1753)', es: 'Leonhard Euler, retrato de Jakob Emanuel Handmann (1753)', it: 'Leonhard Euler, dipinto di Jakob Emanuel Handmann (1753)', sw: 'Leonhard Euler, mchoro wa Jakob Emanuel Handmann (1753)', nl: 'Leonhard Euler, schilderij van Jakob Emanuel Handmann (1753)', pt: 'Leonhard Euler, retrato de Jakob Emanuel Handmann (1753)', tr: 'Leonhard Euler, Jakob Emanuel Handmann\'ın tablosu (1753)', uk: 'Леонард Ейлер, портрет роботи Якоба Емануеля Гандмана (1753)', prs: 'لئونارد اویلر، نقاشی از یاکوب امانوئل هندمن (1753)', ar: 'ليونهارد أويلر، لوحة رسمها ياكوب إيمانويل هاندمان (1753)', zh: '莱昂哈德·欧拉，雅各布·伊曼纽尔·汉德曼绘（1753 年）' } },
        'alpenpanorama': { artist: 'Bernie', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:AD2008July01_Oetztal_Alps_main_chain_-_Fineil_ridge_-_panoramic_view_from_north.jpg',
            alt: { de: 'Ein Alpenpanorama mit Gipfeln und Tälern', en: 'An Alpine panorama with peaks and valleys', es: 'Un panorama de los Alpes con cumbres y valles', fr: 'Un panorama des Alpes avec des sommets et des vallées', it: 'Un panorama alpino con vette e valli', sw: 'Mandhari ya milima ya Alps yenye vilele na mabonde', nl: 'Een panorama van de Alpen met toppen en dalen', pt: 'Um panorama dos Alpes com cumes e vales', tr: 'Zirveleri ve vadileriyle bir Alp manzarası', uk: 'Альпійська панорама з вершинами й долинами', prs: 'منظرهٔ کوه‌های آلپ با قله‌ها و دره‌ها', ar: 'منظر بانورامي لجبال الألب بقممها ووديانها', zh: '有山峰和山谷的阿尔卑斯山全景' } },
        'fermat': { artist: 'François de Poilly', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Pierre_de_Fermat_par_Fran%C3%A7ois_de_Poilly.png',
            alt: { de: 'Pierre de Fermat, Kupferstich', en: 'Pierre de Fermat, engraving', es: 'Pierre de Fermat, grabado en cobre', fr: 'Pierre de Fermat, gravure sur cuivre', it: 'Pierre de Fermat, incisione su rame', sw: 'Pierre de Fermat, mchoro uliochongwa kwenye shaba', nl: 'Pierre de Fermat, kopergravure', pt: 'Pierre de Fermat, gravura em cobre', tr: 'Pierre de Fermat, bakır gravür', uk: 'П’єр Ферма, гравюра', prs: 'پیر دو فرما، کنده‌کاری روی مس', ar: 'بيير دي فيرما، نقش على النحاس', zh: '皮埃尔·德·费马，铜版画' } },
        'rad-am-pass': { artist: 'will_cyclist', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Col_de_Champlaurent.jpg',
            alt: { de: 'Ein Fahrrad am Passschild auf dem Berg', en: 'A bicycle at a mountain pass sign', es: 'Una bicicleta junto al letrero de un puerto de montaña', fr: 'Un vélo devant le panneau d’un col en montagne', it: 'Una bicicletta accanto al cartello di un passo di montagna', sw: 'Baiskeli kando ya kibao cha njia ya mlimani', nl: 'Een fiets bij het bord op een bergpas', pt: 'Uma bicicleta junto à placa de um passo de montanha', tr: 'Dağda geçit tabelasının yanında bir bisiklet', uk: 'Велосипед біля знака гірського перевалу', prs: 'یک بایسکل کنار لوحهٔ کوتل در کوه', ar: 'دراجة بجانب لافتة ممرّ جبلي على قمة الجبل', zh: '山口路牌旁的一辆自行车' } },
        'karton': { artist: 'HireAHelper', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Open_Cardboard_Moving_Box_(32067347137).jpg',
            alt: { de: 'Ein offener Karton', en: 'An open cardboard box', fr: 'Un carton ouvert', es: 'Una caja de cartón abierta', it: 'Una scatola di cartone aperta', sw: 'Boksi la karatasi ngumu lililo wazi', nl: 'Een open kartonnen doos', pt: 'Uma caixa de cartão aberta', tr: 'Açık bir karton kutu', uk: 'Відкрита картонна коробка', prs: 'یک کارتن باز', ar: 'علبة كرتون مفتوحة', zh: '一个打开的纸箱' } },
        'dido-karthago': { artist: 'J. M. W. Turner', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Turner_-_Dido.jpg',
            alt: { de: 'William Turner: Dido baut Karthago (1815)', en: 'William Turner: Dido building Carthage (1815)', es: 'William Turner: Dido construyendo Cartago (1815)', fr: 'William Turner : Didon construisant Carthage (1815)', it: 'William Turner: Didone costruisce Cartagine (1815)', sw: 'William Turner: Dido anajenga Carthage (1815)', nl: 'William Turner: Dido bouwt Carthago (1815)', pt: 'William Turner: Dido a construir Cartago (1815)', tr: 'William Turner: Dido Kartaca\'yı kuruyor (1815)', uk: 'Вільям Тернер: «Дідона будує Карфаген» (1815)', prs: 'ویلیام ترنر: دیدو کارتاژ را می‌سازد (1815)', ar: 'وليام تيرنر: ديدو تبني قرطاج (1815)', zh: '威廉·透纳：《狄多建设迦太基》（1815 年）' } },
        'drohne': { artist: 'Josh Sorenson', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg',
            alt: { de: 'Eine Drohne im Flug', en: 'A drone in flight', es: 'Un dron en vuelo', fr: 'Un drone en vol', it: 'Un drone in volo', sw: 'Droni ikiruka', nl: 'Een drone in de lucht', pt: 'Um drone em voo', tr: 'Uçan bir dron', uk: 'Дрон у польоті', prs: 'یک درون در حال پرواز', ar: 'طائرة مسيّرة في أثناء الطيران', zh: '飞行中的无人机' } },
        'rechenzentrum': { artist: 'PiDatacenters', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Racks_Amravati_Data_Center.jpg',
            alt: { de: 'Serverschränke in einem Rechenzentrum', en: 'Server racks in a data centre', es: 'Armarios de servidores en un centro de datos', fr: 'Des baies de serveurs dans un centre de données', it: 'Armadi di server in un centro di calcolo', sw: 'Makabati ya seva katika kituo cha data', nl: 'Serverkasten in een datacenter', pt: 'Armários de servidores num centro de dados', tr: 'Bir veri merkezinde sunucu dolapları', uk: 'Серверні шафи в центрі обробки даних', prs: 'الماری‌های سرور در یک مرکز معلومات', ar: 'خزائن الخوادم في مركز بيانات', zh: '数据中心里的一排排服务器机柜' } },
        // mathe13 (2026-10-25)
        'leibniz': { artist: 'Christoph Bernhard Francke', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Gottfried_Wilhelm_Leibniz,_Bernhard_Christoph_Francke.jpg',
            alt: { de: 'Gottfried Wilhelm Leibniz, Gemälde von Christoph Bernhard Francke', en: 'Gottfried Wilhelm Leibniz, painted by Christoph Bernhard Francke', es: 'Gottfried Wilhelm Leibniz, retrato de Christoph Bernhard Francke', fr: 'Gottfried Wilhelm Leibniz, portrait par Christoph Bernhard Francke', it: 'Gottfried Wilhelm Leibniz, dipinto di Christoph Bernhard Francke', sw: 'Gottfried Wilhelm Leibniz, mchoro wa Christoph Bernhard Francke', nl: 'Gottfried Wilhelm Leibniz, schilderij van Christoph Bernhard Francke', pt: 'Gottfried Wilhelm Leibniz, retrato de Christoph Bernhard Francke', tr: 'Gottfried Wilhelm Leibniz, Christoph Bernhard Francke\'nin tablosu', uk: 'Готфрід Вільгельм Лейбніц, картина Крістофа Бернгарда Франке', prs: 'گوتفرید ویلهلم لایبنیتس، نقاشی از کریستوف برنهارد فرانکه', ar: 'غوتفريد فيلهلم لايبنتس، لوحة للرسام كريستوف برنهارد فرانكه', zh: '戈特弗里德·威廉·莱布尼茨，克里斯托夫·伯恩哈德·弗兰克绘' } },
        'barrow': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Unknown_man,_formerly_known_as_Isaac_Barrow_from_NPG.jpg',
            alt: { de: 'Isaac Barrow, Newtons Lehrer in Cambridge', en: 'Isaac Barrow, Newton’s teacher at Cambridge', es: 'Isaac Barrow, el profesor de Newton en Cambridge', fr: 'Isaac Barrow, le professeur de Newton à Cambridge', it: 'Isaac Barrow, il maestro di Newton a Cambridge', sw: 'Isaac Barrow, mwalimu wa Newton huko Cambridge', nl: 'Isaac Barrow, de leraar van Newton in Cambridge', pt: 'Isaac Barrow, o professor de Newton em Cambridge', tr: 'Isaac Barrow, Newton\'un Cambridge\'daki hocası', uk: 'Айзек Барроу, учитель Ньютона в Кембриджі', prs: 'آیزک بارو، استاد نیوتن در کمبریج', ar: 'إسحاق بارو، معلّم نيوتن في كامبريدج', zh: '艾萨克·巴罗，牛顿在剑桥的老师' } },
        'feldermosaik': { artist: 'Bhullargraphic', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_agricultural_fields_in_Punjab,_India.jpg',
            alt: { de: 'Felder von oben: ein Mosaik aus Flächen', en: 'Fields from above: a mosaic of areas', es: 'Campos vistos desde arriba: un mosaico de superficies', fr: 'Des champs vus d’en haut : une mosaïque de surfaces', it: 'Campi visti dall’alto: un mosaico di superfici', sw: 'Mashamba yakionekana kutoka juu: mchoro wa vipande vya maeneo', nl: 'Akkers van bovenaf: een mozaïek van vlakken', pt: 'Campos vistos de cima: um mosaico de áreas', tr: 'Yukarıdan tarlalar: alanlardan bir mozaik', uk: 'Поля згори: мозаїка з ділянок', prs: 'کشتزارها از بالا: موزاییکی از مساحت‌ها', ar: 'حقول من الأعلى: فسيفساء من المساحات', zh: '从空中俯瞰田野：由一块块面积组成的马赛克' } },
        'archimedes-fetti': { artist: 'Dguendel', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Dresden,_Gem%C3%A4ldegalerie_Alte_Meister,_Domenico_Fetti,_Bildnis_eines_Gelehrten.jpg',
            alt: { de: 'Domenico Fetti: Archimedes (1620), Gemäldegalerie Alte Meister Dresden', en: 'Domenico Fetti: Archimedes (1620), Old Masters Picture Gallery, Dresden', es: 'Domenico Fetti: Arquímedes (1620), Gemäldegalerie Alte Meister de Dresde', fr: 'Domenico Fetti : Archimède (1620), Gemäldegalerie Alte Meister, Dresde', it: 'Domenico Fetti: Archimede (1620), Gemäldegalerie Alte Meister, Dresda', sw: 'Domenico Fetti: Archimedes (1620), jumba la picha za wachoraji wa kale, Dresden', nl: 'Domenico Fetti: Archimedes (1620), Galerie Oude Meesters, Dresden', pt: 'Domenico Fetti: Arquimedes (1620), Galeria de Pintura dos Mestres Antigos, Dresden', tr: 'Domenico Fetti: Arşimet (1620), Gemäldegalerie Alte Meister, Dresden', uk: 'Доменіко Фетті: «Архімед» (1620), Галерея старих майстрів у Дрездені', prs: 'دومنیکو فتی: ارشمیدس (1620)، گالری نقاشی‌های استادان قدیم در درسدن', ar: 'دومينيكو فيتي: أرخميدس (1620)، معرض الرسامين القدامى في دريسدن', zh: '多梅尼科·费蒂：《阿基米德》（1620 年），德累斯顿历代大师画廊' } },
        'weinfaesser': { artist: 'Vyacheslav Argenberg', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Yerevan,_Brandy_barrels,_Armenia.jpg',
            alt: { de: 'Weinfässer im Keller', en: 'Wine barrels in a cellar', es: 'Barriles de vino en una bodega', fr: 'Des tonneaux de vin dans une cave', it: 'Botti di vino in cantina', sw: 'Mapipa ya divai katika ghala la chini', nl: 'Wijnvaten in de kelder', pt: 'Tonéis de vinho numa adega', tr: 'Bir mahzende şarap fıçıları', uk: 'Винні бочки в погребі', prs: 'بشکه‌های چوبی در یک زیرزمین', ar: 'براميل نبيذ في قبو', zh: '地窖里的葡萄酒桶' } },
        'wahlurne': { artist: 'W.carter', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ballot_dropped_into_ballot_box_2024_Swedish_EU_election_at_St%C3%A5ngen%C3%A4sskolan,_Brastad_2.jpg',
            alt: { de: 'Ein Stimmzettel fällt in die Wahlurne', en: 'A ballot paper goes into the ballot box', es: 'Una papeleta cae en la urna', fr: 'Un bulletin de vote tombe dans l’urne', it: 'Una scheda elettorale cade nell’urna', sw: 'Karatasi ya kura ikiingizwa kwenye sanduku la kura', nl: 'Een stembiljet valt in de stembus', pt: 'Um boletim de voto a cair na urna', tr: 'Bir oy pusulası sandığa atılıyor', uk: 'Виборчий бюлетень падає в урну для голосування', prs: 'یک ورقهٔ رأی در صندوق رأی می‌افتد', ar: 'ورقة اقتراع تسقط في صندوق الاقتراع', zh: '一张选票落入投票箱' } },
        'verpackung': { artist: 'dean blackburn', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Ramen_Packets_(2023713571).jpg',
            alt: { de: 'Eine Verpackungsmaschine', en: 'A packaging machine', es: 'Una máquina envasadora', fr: 'Une machine d’emballage', it: 'Una macchina confezionatrice', sw: 'Mashine ya kufunga bidhaa', nl: 'Een verpakkingsmachine', pt: 'Uma máquina de embalagem', tr: 'Bir paketleme makinesi', uk: 'Пакувальна машина', prs: 'یک ماشین بسته‌بندی', ar: 'آلة تغليف', zh: '一台包装机' } },
        'muenzwurf': { artist: 'ICMA Photos', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Coin_Toss_(3635981474).jpg',
            alt: { de: 'Eine Münze wird mit dem Daumen hochgeworfen', en: 'A coin flipped with the thumb', fr: 'Une pièce lancée d’un coup de pouce', es: 'Una moneda lanzada al aire con el pulgar', it: 'Una moneta lanciata in aria con il pollice', sw: 'Sarafu ikirushwa juu kwa kidole gumba', nl: 'Een munt wordt met de duim opgegooid', pt: 'Uma moeda lançada ao ar com o polegar', tr: 'Başparmakla havaya atılan bir madeni para', uk: 'Монету підкидають великим пальцем', prs: 'یک سکه با شست به هوا انداخته می‌شود', ar: 'قطعة نقدية تُقذف إلى الأعلى بالإبهام', zh: '用拇指把一枚硬币向上弹起' } },
        'milchtee': { artist: 'Billjones94', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Indian_Bengali_milk_tea_with_cream_biscuits.jpg',
            alt: { de: 'Eine Tasse Tee mit Milch', en: 'A cup of tea with milk', es: 'Una taza de té con leche', fr: 'Une tasse de thé au lait', it: 'Una tazza di tè con latte', sw: 'Kikombe cha chai ya maziwa', nl: 'Een kop thee met melk', pt: 'Uma chávena de chá com leite', tr: 'Bir fincan sütlü çay', uk: 'Чашка чаю з молоком', prs: 'یک پیاله چای با شیر', ar: 'فنجان شاي بالحليب', zh: '一杯加了牛奶的茶' } },
        'glasfassade': { artist: 'Hands off my tags! Michael Gaida', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Modern_Skyscrapers_(or_Buildings)made_with_glass.jpg',
            alt: { de: 'Eine Glasfassade', en: 'A glass facade', es: 'Una fachada de cristal', fr: 'Une façade de verre', it: 'Una facciata di vetro', sw: 'Upande wa mbele wa jengo uliofunikwa kwa vioo', nl: 'Een glazen gevel', pt: 'Uma fachada de vidro', tr: 'Bir cam cephe', uk: 'Скляний фасад', prs: 'یک نمای شیشه‌ای ساختمان', ar: 'واجهة زجاجية', zh: '一面玻璃幕墙' } },
        'descartes': { artist: 'Frans Hals', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Frans_Hals,_Portrait_of_Ren%C3%A9_Descartes.jpg',
            alt: { de: 'René Descartes, Gemälde nach Frans Hals', en: 'René Descartes, after Frans Hals', es: 'René Descartes, retrato según Frans Hals', fr: 'René Descartes, tableau d’après Frans Hals', it: 'René Descartes, dipinto da Frans Hals', sw: 'René Descartes, mchoro kwa kufuata Frans Hals', nl: 'René Descartes, schilderij naar Frans Hals', pt: 'René Descartes, retrato segundo Frans Hals', tr: 'René Descartes, Frans Hals\'tan sonra yapılmış tablo', uk: 'Рене Декарт, картина за Франсом Галсом', prs: 'رنه دکارت، نقاشی از روی اثر فرانس هالس', ar: 'رينيه ديكارت، لوحة على طريقة فرانس هالس', zh: '勒内·笛卡儿，仿弗兰斯·哈尔斯的画像' } },
        'buntstifte': { artist: 'Dietmar Rabich', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Buntstifte_--_2021_--_9151.jpg',
            alt: { de: 'Buntstifte, die Spitzen zur Mitte', en: 'Coloured pencils, tips to the centre', es: 'Lápices de colores con las puntas hacia el centro', fr: 'Des crayons de couleur, les pointes vers le centre', it: 'Matite colorate, con le punte verso il centro', sw: 'Penseli za rangi, ncha zikielekea katikati', nl: 'Kleurpotloden, met de punten naar het midden', pt: 'Lápis de cor com as pontas viradas para o centro', tr: 'Uçları ortaya bakan renkli kalemler', uk: 'Кольорові олівці, загостреними кінцями до центра', prs: 'پنسل‌های رنگه، نوک‌ها به طرف وسط', ar: 'أقلام ملوّنة، رؤوسها نحو الوسط', zh: '彩色铅笔，笔尖朝向中心' } },
        'raytracing': { artist: 'Morn', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:DBW-Render_glass_scene,_recreated_in_POV-Ray.png',
            alt: { de: 'Ein am Computer berechnetes Bild mit Glaskugeln', en: 'A computer-rendered image with glass spheres', es: 'Una imagen calculada por ordenador con esferas de cristal', fr: 'Une image calculée par ordinateur, avec des boules de verre', it: 'Un’immagine calcolata al computer con sfere di vetro', sw: 'Picha iliyochorwa na kompyuta yenye tufe za kioo', nl: 'Een met de computer berekend beeld met glazen bollen', pt: 'Uma imagem calculada por computador com esferas de vidro', tr: 'Bilgisayarda hesaplanmış, cam kürelerin olduğu bir görüntü', uk: 'Обчислене на комп’ютері зображення зі скляними кулями', prs: 'تصویری با گلوله‌های شیشه‌ای که با کمپیوتر حساب شده است', ar: 'صورة محسوبة بالحاسوب فيها كرات زجاجية', zh: '一幅用计算机渲染的玻璃球图像' } },
        'louvre-pyramide': { artist: 'Benh LIEU SONG (Flickr)', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Louvre_Museum_Wikimedia_Commons.jpg',
            alt: { de: 'Die Glaspyramide des Louvre in Paris', en: 'The glass pyramid of the Louvre in Paris', es: 'La pirámide de cristal del Louvre en París', fr: 'La pyramide de verre du Louvre à Paris', it: 'La piramide di vetro del Louvre a Parigi', sw: 'Piramidi ya kioo ya jumba la makumbusho la Louvre, Paris', nl: 'De glazen piramide van het Louvre in Parijs', pt: 'A pirâmide de vidro do Louvre, em Paris', tr: 'Paris\'te Louvre\'un cam piramidi', uk: 'Скляна піраміда Лувру в Парижі', prs: 'هرم شیشه‌ای موزیم لوور در پاریس', ar: 'الهرم الزجاجي لمتحف اللوفر في باريس', zh: '巴黎卢浮宫的玻璃金字塔' } },
        'gizeh': { artist: 'kallerna', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Great_Pyramid_of_Giza.jpg',
            alt: { de: 'Die Cheops-Pyramide in Gizeh', en: 'The Great Pyramid of Giza', es: 'La pirámide de Keops en Guiza', fr: 'La pyramide de Khéops à Gizeh', it: 'La piramide di Cheope a Giza', sw: 'Piramidi ya Khufu (Cheops) huko Giza', nl: 'De piramide van Cheops in Gizeh', pt: 'A pirâmide de Quéops, em Gizé', tr: 'Gize\'deki Keops Piramidi', uk: 'Піраміда Хеопса в Гізі', prs: 'هرم خوفو در جیزه', ar: 'هرم خوفو في الجيزة', zh: '吉萨的胡夫金字塔' } },
        'autofabrik': { artist: 'Marek Ślusarczyk (Tupungato) Photo portfolio', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:001_Car_factory_assembly_line_-_Opel_factory_in_Gliwice,_Poland.jpg',
            alt: { de: 'Ein Fließband in einer Autofabrik', en: 'An assembly line in a car factory', es: 'Una cadena de montaje en una fábrica de coches', fr: 'Une chaîne de montage dans une usine automobile', it: 'Una catena di montaggio in una fabbrica di automobili', sw: 'Mstari wa kuunganisha magari katika kiwanda cha magari', nl: 'Een lopende band in een autofabriek', pt: 'Uma linha de montagem numa fábrica de automóveis', tr: 'Bir otomobil fabrikasında montaj hattı', uk: 'Конвеєр на автомобільному заводі', prs: 'یک تسمهٔ نقاله در یک فابریکهٔ موترسازی', ar: 'خطّ تجميع في مصنع سيارات', zh: '汽车工厂里的一条装配线' } },
        // mathefos11 (2026-10-25)
        'fahrradhaendler': { artist: 'Tracy Anne Brooks', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:The_Bike_Shop.jpg',
            alt: { de: 'Neue Fahrräder in einer Reihe', en: 'New bicycles in a row', es: 'Bicicletas nuevas en fila', fr: 'Des vélos neufs alignés', it: 'Biciclette nuove in fila', nl: 'Nieuwe fietsen op een rij', pt: 'Bicicletas novas em fila', tr: 'Sıra hâlinde yeni bisikletler', uk: 'Нові велосипеди в ряд', prs: 'بایسکل‌های نو در یک قطار', ar: 'دراجات هوائية جديدة مصفوفة في صف', zh: '一排新自行车' } },
        'fahrschule': { artist: 'WrS.tm.pl', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Training_car_of_one_of_the_driving_schools_in_Tomasz%C3%B3w_Mazowiecki,_Poland.jpg',
            alt: { de: 'Ein Fahrschulauto', en: 'A driving-school car', es: 'Un coche de autoescuela', fr: 'Une voiture d’auto-école', it: 'Un’auto di scuola guida', nl: 'Een lesauto van een rijschool', pt: 'Um carro de escola de condução', tr: 'Bir sürücü kursu otomobili', uk: 'Автомобіль автошколи', prs: 'یک موتر آموزش دریوری', ar: 'سيارة مدرسة لتعليم القيادة', zh: '一辆驾校教练车' } },
        'chwarizmi-statue': { artist: 'DierkA', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Muhammad_ibn_Musa_al-Khwarizmi.jpg',
            alt: { de: 'Das Denkmal für al-Chwarizmi', en: 'The monument to al-Khwarizmi', es: 'El monumento a al-Juarismi', fr: 'Le monument à al-Khwârizmî', it: 'Il monumento ad al-Khwarizmi', nl: 'Het monument voor al-Khwarizmi', pt: 'O monumento a al-Khwarizmi', tr: 'Harezmî anıtı', uk: 'Пам’ятник аль-Хорезмі', prs: 'مجسمهٔ یادبود خوارزمی', ar: 'النصب التذكاري للخوارزمي', zh: '花拉子米的纪念像' } },
        'kaffeeroesterei': { artist: 'Dietmar Rabich', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Privatr%C3%B6sterei_Schr%C3%B6er,_Kaffeebeh%C3%A4lter_--_2018_--_0529.jpg',
            alt: { de: 'Kaffeebehälter in einer Rösterei', en: 'Coffee bins in a roastery', es: 'Contenedores de café en un tostadero', fr: 'Des bacs de café dans une brûlerie', it: 'Contenitori di caffè in una torrefazione', nl: 'Koffiebakken in een koffiebranderij', pt: 'Recipientes de café numa torrefação', tr: 'Bir kahve kavurma atölyesinde kahve kapları', uk: 'Ємності з кавою в обсмажувальні', prs: 'ظرف‌های قهوه در یک کارخانهٔ بریان کردن قهوه', ar: 'حاويات قهوة في محمصة', zh: '咖啡烘焙店里的咖啡豆容器' } },
        'huhn': { artist: 'USDAgov', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:20220520-FPAC-PJK-0247_TONED.jpg',
            alt: { de: 'Ein Huhn', en: 'A hen', es: 'Una gallina', fr: 'Une poule', it: 'Una gallina', nl: 'Een kip', pt: 'Uma galinha', tr: 'Bir tavuk', uk: 'Курка', prs: 'یک مرغ', ar: 'دجاجة', zh: '一只鸡' } },
        'brennspiegel': { artist: 'Solarbroman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Parabolic_Solar_Cooker.jpg',
            alt: { de: 'Ein Solarkocher: ein Hohlspiegel bündelt das Sonnenlicht', en: 'A solar cooker: a concave mirror focuses the sunlight', es: 'Una cocina solar: un espejo cóncavo concentra la luz del sol', fr: 'Un cuiseur solaire : un miroir concave concentre la lumière du soleil', it: 'Un fornello solare: uno specchio concavo concentra la luce del sole', nl: 'Een zonnekoker: een holle spiegel bundelt het zonlicht', pt: 'Um fogão solar: um espelho côncavo concentra a luz do Sol', tr: 'Bir güneş ocağı: içbükey bir ayna güneş ışığını odaklar', uk: 'Сонячна піч: увігнуте дзеркало збирає сонячне світло', prs: 'یک دیگ آفتابی: یک آیینهٔ مقعر نور آفتاب را در یک جا جمع می‌کند', ar: 'موقد شمسي: مرآة مقعّرة تجمع ضوء الشمس', zh: '一个太阳灶：凹面镜把阳光聚集起来' } },
        'cardano': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Hieronimus_Cardanus.jpg',
            alt: { de: 'Gerolamo Cardano, Kupferstich', en: 'Gerolamo Cardano, engraving', es: 'Gerolamo Cardano, grabado en cobre', fr: 'Jérôme Cardan, gravure sur cuivre', it: 'Gerolamo Cardano, incisione su rame', nl: 'Gerolamo Cardano, kopergravure', pt: 'Gerolamo Cardano, gravura em cobre', tr: 'Gerolamo Cardano, gravür', uk: 'Джероламо Кардано, гравюра на міді', prs: 'جرولامو کاردانو، حکاکی روی مس', ar: 'جيرولامو كاردانو، نقش على النحاس', zh: '吉罗拉莫·卡尔达诺，铜版画' } },
        'reisszwecken': { artist: 'Langläufer22', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Rei%C3%9Fzwecken_4_Dtzd_(77).jpg',
            alt: { de: 'Eine Schachtel Reißzwecken', en: 'A box of drawing pins', fr: 'Une boîte de punaises', es: 'Una caja de chinchetas', it: 'Una scatola di puntine da disegno', nl: 'Een doosje punaises', pt: 'Uma caixa de pioneses', tr: 'Bir kutu raptiye', uk: 'Коробка канцелярських кнопок', prs: 'یک قطی پونز', ar: 'علبة دبابيس', zh: '一盒图钉' } },
        'pascal': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Blaise_Pascal_Versailles.JPG',
            alt: { de: 'Blaise Pascal, Gemälde', en: 'Blaise Pascal, painting', es: 'Blaise Pascal, retrato', fr: 'Blaise Pascal, portrait', it: 'Blaise Pascal, dipinto', nl: 'Blaise Pascal, schilderij', pt: 'Blaise Pascal, retrato', tr: 'Blaise Pascal, tablo', uk: 'Блез Паскаль, картина', prs: 'بلز پاسکال، نقاشی', ar: 'بليز باسكال، لوحة', zh: '布莱兹·帕斯卡，油画' } },
        'bingokugeln': { artist: 'elizaIO', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bingo_balls_in_bingo_drum.jpg',
            alt: { de: 'Nummerierte Kugeln in einer Trommel', en: 'Numbered balls in a drum', es: 'Bolas numeradas en un bombo', fr: 'Des boules numérotées dans un tambour', it: 'Palline numerate in un’urna rotante', nl: 'Genummerde ballen in een trommel', pt: 'Bolas numeradas num tambor', tr: 'Bir tamburun içinde numaralı toplar', uk: 'Пронумеровані кульки в барабані', prs: 'مهره‌های شماره‌دار در یک استوانهٔ چرخان', ar: 'كرات مرقّمة في أسطوانة دوّارة', zh: '摇奖机滚筒里带编号的球' } },
        'kantine': { artist: 'RomanM82', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Yangzhou_-_Yangnong_Chemical,_canteen_lunch,_pic01.jpg',
            alt: { de: 'Ein Tablett mit Mittagessen in der Kantine', en: 'A lunch tray in a canteen', es: 'Una bandeja con la comida en el comedor', fr: 'Un plateau avec un déjeuner à la cantine', it: 'Un vassoio con il pranzo in mensa', nl: 'Een dienblad met middageten in de kantine', pt: 'Um tabuleiro com almoço na cantina', tr: 'Kantinde bir öğle yemeği tepsisi', uk: 'Таця з обідом в їдальні', prs: 'یک پتنوس با نان چاشت در غذاخانه', ar: 'صينية عليها غداء في مطعم مدرسي', zh: '食堂里一个放着午餐的托盘' } },
        'siegerpodest': { artist: 'Charlyneros', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:2004_African_Championships_in_Athletics_25.jpg',
            alt: { de: 'Siegerehrung auf dem Podest', en: 'Medal ceremony on the podium', es: 'Entrega de medallas en el podio', fr: 'Remise des médailles sur le podium', it: 'Premiazione sul podio', nl: 'Prijsuitreiking op het podium', pt: 'Entrega de prémios no pódio', tr: 'Kürsüde ödül töreni', uk: 'Нагородження переможців на п’єдесталі', prs: 'تقدیر از برندگان روی سکو', ar: 'تتويج الفائزين على منصة التتويج', zh: '领奖台上的颁奖仪式' } },
        'tartaglia-dreieck': { artist: 'Dixy52', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Pascal_Triangle_14x14.jpg',
            alt: { de: 'Das Zahlendreieck, das in Italien Tartaglias Dreieck heißt', en: 'The number triangle that is called Tartaglia’s triangle in Italy', es: 'El triángulo numérico que en Italia se llama triángulo de Tartaglia', fr: 'Le triangle de nombres qu’on appelle en Italie triangle de Tartaglia', it: 'Il triangolo numerico che in Italia si chiama triangolo di Tartaglia', nl: 'De getallendriehoek die in Italië de driehoek van Tartaglia heet', pt: 'O triângulo de números a que em Itália se chama triângulo de Tartaglia', tr: 'İtalya’da Tartaglia üçgeni denen sayı üçgeni', uk: 'Числовий трикутник, який в Італії називають трикутником Тартальї', prs: 'مثلث عددی که در ایتالیا مثلث تارتالیا نامیده می‌شود', ar: 'مثلث الأعداد الذي يُسمّى في إيطاليا مثلث تارتاليا', zh: '这个数字三角形在意大利叫作塔尔塔利亚三角形' } },
        'jakob-bernoulli': { artist: 'Niklaus Bernoulli (1662-1716)', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Jakob_Bernoulli.jpg',
            alt: { de: 'Jakob Bernoulli, Gemälde', en: 'Jakob Bernoulli, painting', es: 'Jakob Bernoulli, retrato', fr: 'Jacques Bernoulli, portrait', it: 'Jakob Bernoulli, dipinto', nl: 'Jakob Bernoulli, schilderij', pt: 'Jakob Bernoulli, retrato', tr: 'Jakob Bernoulli, tablo', uk: 'Якоб Бернуллі, картина', prs: 'یاکوب برنولی، نقاشی', ar: 'ياكوب برنولي، لوحة زيتية', zh: '雅各布·伯努利，油画' } },
        'lichtschalter': { artist: 'Santeri Viinamäki', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:White_light_switch.jpg',
            alt: { de: 'Ein Lichtschalter', en: 'A light switch', es: 'Un interruptor de la luz', fr: 'Un interrupteur', it: 'Un interruttore della luce', nl: 'Een lichtschakelaar', pt: 'Um interruptor de luz', tr: 'Bir ışık anahtarı', uk: 'Вимикач світла', prs: 'یک سویچ برق', ar: 'مفتاح ضوء', zh: '一个电灯开关' } },
        'boole': { artist: 'AIP Emilio Segrè Visual Archives', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Boole.jpg',
            alt: { de: 'George Boole, Kupferstich', en: 'George Boole, engraving', es: 'George Boole, grabado en cobre', fr: 'George Boole, gravure sur cuivre', it: 'George Boole, incisione su rame', nl: 'George Boole, kopergravure', pt: 'George Boole, gravura em cobre', tr: 'George Boole, gravür', uk: 'Джордж Буль, гравюра на міді', prs: 'جورج بول، حکاکی روی مس', ar: 'جورج بول، نقش على النحاس', zh: '乔治·布尔，铜版画' } },
        // mathefos12 (2026-10-25)
        'kran': { artist: 'Rubin Observatory/NSF/AURA', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Arrival_of_500_t_Crane_(rubin-500t).tiff',
            alt: { de: 'Ein Kran hebt eine schwere Last', en: 'A crane lifts a heavy load', es: 'Una grúa levanta una carga pesada', fr: 'Une grue soulève une lourde charge', it: 'Una gru solleva un carico pesante', nl: 'Een kraan tilt een zware last', pt: 'Uma grua levanta uma carga pesada', tr: 'Ağır bir yükü kaldıran bir vinç', uk: 'Кран піднімає важкий вантаж', prs: 'یک جرثقیل باری سنگین را بالا می‌برد', ar: 'رافعة ترفع حمولة ثقيلة', zh: '一台起重机吊起重物' } },
        'grassmann-ausdehnungslehre': { artist: 'Hermann Grassmann', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Grassmann-1.jpg',
            alt: { de: 'Titelblatt von Hermann Graßmanns „Ausdehnungslehre“ (1844)', en: 'Title page of Hermann Grassmann’s Ausdehnungslehre (1844)', es: 'Portada de la «Ausdehnungslehre» de Hermann Grassmann (1844)', fr: 'Page de titre de l’« Ausdehnungslehre » de Hermann Grassmann (1844)', it: 'Frontespizio dell’«Ausdehnungslehre» di Hermann Graßmann (1844)', nl: 'Titelblad van de „Ausdehnungslehre” van Hermann Grassmann (1844)', pt: 'Folha de rosto da «Ausdehnungslehre» de Hermann Grassmann (1844)', tr: 'Hermann Graßmann’ın „Ausdehnungslehre“ (Genişleme kuramı) adlı kitabının kapak sayfası (1844)', uk: 'Титульна сторінка «Ausdehnungslehre» Германа Грассмана (1844)', prs: 'صفحهٔ عنوان کتاب «Ausdehnungslehre» از هرمان گراسمان (1844)', ar: 'صفحة عنوان كتاب «نظرية الامتداد» لهيرمان غراسمان (1844)', zh: '赫尔曼·格拉斯曼《线性扩张论》（1844 年）的扉页' } },
        'laserstrahlen': { artist: 'PANG KA KIT', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:RGB_Laser_Pointers.jpg',
            alt: { de: 'Drei Laserstrahlen in Rot, Grün und Blau', en: 'Three laser beams in red, green and blue', es: 'Tres rayos láser en rojo, verde y azul', fr: 'Trois rayons laser rouge, vert et bleu', it: 'Tre raggi laser rosso, verde e blu', nl: 'Drie laserstralen in rood, groen en blauw', pt: 'Três raios laser, vermelho, verde e azul', tr: 'Kırmızı, yeşil ve mavi üç lazer ışını', uk: 'Три лазерні промені: червоний, зелений і синій', prs: 'سه شعاع لیزر به رنگ‌های سرخ، سبز و آبی', ar: 'ثلاثة أشعة ليزر باللون الأحمر والأخضر والأزرق', zh: '红、绿、蓝三束激光' } },
        'kondensstreifen': { artist: 'Nestek', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Aircraft_Contrails_Closeup.jpg',
            alt: { de: 'Ein Flugzeug mit Kondensstreifen', en: 'An aeroplane with a contrail', es: 'Un avión con estela de condensación', fr: 'Un avion et sa traînée de condensation', it: 'Un aereo con la scia di condensazione', nl: 'Een vliegtuig met condensstrepen', pt: 'Um avião com um rasto de condensação', tr: 'Yoğuşma izi bırakan bir uçak', uk: 'Літак зі слідом конденсату', prs: 'یک طیاره با خط سفید دود پشت آن', ar: 'طائرة تترك خلفها خطوط تكاثف', zh: '一架拖着尾迹的飞机' } },
        'giebeldach': { artist: 'MOs810', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:MOs810_WG_41_2017_(Sulecin,_Osno,_Przewoz)_(Smogory,_house).jpg',
            alt: { de: 'Ein Haus mit Giebeldach', en: 'A house with a gable roof', es: 'Una casa con tejado a dos aguas', fr: 'Une maison avec un toit à deux pentes', it: 'Una casa con tetto a capanna' , sw: 'Nyumba yenye paa la pembetatu', nl: 'Een huis met een zadeldak', pt: 'Uma casa com telhado de duas águas', tr: 'Beşik çatılı bir ev', uk: 'Будинок із двосхилим дахом', prs: 'یک خانه با بام شیب‌دار', ar: 'بيت بسقف جملوني', zh: '一座带人字形屋顶的房子' } },
        'pyrit': { artist: 'Miguel Calvo', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pyrite_Navajun_Screw_Growth.jpg',
            alt: { de: 'Ein Pyrit-Kristall: Würfelflächen in der Natur', en: 'A pyrite crystal: cube faces in nature', es: 'Un cristal de pirita: caras de cubo en la naturaleza', fr: 'Un cristal de pyrite : des faces de cube dans la nature', it: 'Un cristallo di pirite: facce di cubo in natura', nl: 'Een pyrietkristal: kubusvlakken in de natuur', pt: 'Um cristal de pirite: faces de cubo na natureza', tr: 'Bir pirit kristali: doğada küp yüzleri', uk: 'Кристал піриту: грані куба в природі', prs: 'یک کرستال پیریت: سطح‌های مکعبی در طبیعت', ar: 'بلّورة بيريت: أوجه مكعّبة في الطبيعة', zh: '一块黄铁矿晶体：自然界中的正方体表面' } },
        'solardach': { artist: 'Pujanak', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Solar_panels_on_a_roof.jpg',
            alt: { de: 'Solarmodule auf einem Dach', en: 'Solar panels on a roof', es: 'Paneles solares en un tejado', fr: 'Des panneaux solaires sur un toit', it: 'Pannelli solari su un tetto', nl: 'Zonnepanelen op een dak', pt: 'Painéis solares num telhado', tr: 'Bir çatıda güneş panelleri', uk: 'Сонячні панелі на даху', prs: 'پنل‌های آفتابی روی یک بام', ar: 'ألواح شمسية على سطح بيت', zh: '屋顶上的太阳能电池板' } },
        'gps-satellit': { artist: 'U.S. Air Force', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg',
            alt: { de: 'Ein GPS-Satellit über der Erde', en: 'A GPS satellite above the Earth', es: 'Un satélite GPS sobre la Tierra', fr: 'Un satellite GPS au-dessus de la Terre', it: 'Un satellite GPS sopra la Terra', nl: 'Een gps-satelliet boven de aarde', pt: 'Um satélite GPS sobre a Terra', tr: 'Dünya\'nın üzerinde bir GPS uydusu', uk: 'GPS-супутник над Землею', prs: 'یک ستلایت GPS بالای زمین', ar: 'قمر صناعي لنظام GPS فوق الأرض', zh: '地球上空的一颗 GPS 卫星' } },
        'bienenwaben': { artist: 'Matthew T Rader', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Western_honey_bee_on_a_honeycomb.jpg',
            alt: { de: 'Bienenwaben mit einer Biene', en: 'Honeycomb with a bee', es: 'Panales con una abeja', it: 'Favi con un’ape', fr: 'Des rayons de ruche avec une abeille', nl: 'Honingraten met een bij', pt: 'Favos de mel com uma abelha', tr: 'Bir arıyla bal peteği', uk: 'Бджолині стільники з бджолою', prs: 'خانه‌های زنبور عسل با یک زنبور', ar: 'أقراص عسل عليها نحلة', zh: '蜂巢和一只蜜蜂' } },
        'wasserhahn': { artist: '247homerescue', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:247_Home_Rescue_sink_tap_plumbing_water_running.jpg',
            alt: { de: 'Wasser fließt aus einem Wasserhahn', en: 'Water running from a tap', es: 'Agua que sale de un grifo', fr: 'De l’eau qui coule d’un robinet', it: 'Acqua che scorre da un rubinetto' , sw: 'Maji yanatiririka kutoka bombani', nl: 'Water stroomt uit een kraan', pt: 'Água a correr de uma torneira', tr: 'Bir musluktan akan su', uk: 'Вода тече з крана', prs: 'آب از یک نل جاری است', ar: 'ماء يتدفّق من صنبور', zh: '水从水龙头里流出来' } },
        'oetzi': { artist: 'Mannivu', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ricostruzione_di_%C3%96tzi_-_Particolare_del_volto.jpg',
            alt: { de: 'Rekonstruktion von Ötzi im Südtiroler Archäologiemuseum', en: 'Reconstruction of Ötzi in the South Tyrol Museum of Archaeology', es: 'Reconstrucción de Ötzi en el Museo Arqueológico del Tirol del Sur', fr: 'Reconstitution d’Ötzi au musée d’archéologie du Haut-Adige', it: 'Ricostruzione di Ötzi nel Museo Archeologico dell’Alto Adige', nl: 'Reconstructie van Ötzi in het Archeologisch Museum van Zuid-Tirol', pt: 'Reconstituição de Ötzi no Museu de Arqueologia do Tirol do Sul', tr: 'Güney Tirol Arkeoloji Müzesinde Ötzi’nin rekonstrüksiyonu', uk: 'Реконструкція Еці в Південнотирольському археологічному музеї', prs: 'بازسازی اوتزی در موزیم باستان‌شناسی تیرول جنوبی', ar: 'نموذج يعيد تشكيل أوتسي (رجل الجليد) في متحف الآثار في جنوب تيرول', zh: '南蒂罗尔考古博物馆中的奥茨冰人复原像' } },
        'duerer-zeichner': { artist: 'Rijksmuseum', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Tekenaar_tekent_een_luit,_RP-P-OB-1491.jpg',
            alt: { de: 'Albrecht Dürer: Der Zeichner der Laute (1525)', en: 'Albrecht Dürer: The draughtsman of the lute (1525)', es: 'Alberto Durero: El dibujante del laúd (1525)', fr: 'Albrecht Dürer : Le Dessinateur du luth (1525)', it: 'Albrecht Dürer: Il disegnatore del liuto (1525)', nl: 'Albrecht Dürer: De tekenaar van de luit (1525)', pt: 'Albrecht Dürer: O desenhador do alaúde (1525)', tr: 'Albrecht Dürer: Ud çizen ressam (1525)', uk: 'Альбрехт Дюрер: «Рисувальник лютні» (1525)', prs: 'آلبرشت دورر: نقاش عود (1525)', ar: 'ألبرشت دورر: رسّام العود (1525)', zh: '阿尔布雷希特·丢勒：《画鲁特琴的人》（1525 年）' } },
        // mathegy11 (2026-10-25)
        'zahnraeder': { artist: 'W.carter', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Cog_wheel_on_a_huge_crane_claw_-_1.jpg',
            alt: { de: 'Ineinandergreifende Zahnräder', en: 'Meshing gears', es: 'Ruedas dentadas que engranan', fr: 'Des roues dentées qui s’engrènent', it: 'Ruote dentate che ingranano', nl: 'In elkaar grijpende tandwielen', pt: 'Rodas dentadas engrenadas', tr: 'Birbirine geçen dişli çarklar', uk: 'Зубчасті колеса в зачепленні', prs: 'چرخ‌دنده‌هایی که در هم گیر اند', ar: 'تروس متشابكة', zh: '相互啮合的齿轮' } },
        'tabletten': { artist: 'Pöllö', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Tablets_pills_medicine_medical_waste.jpg',
            alt: { de: 'Tabletten', en: 'Tablets', es: 'Pastillas', fr: 'Des comprimés', it: 'Compresse', nl: 'Tabletten', pt: 'Comprimidos', tr: 'Tabletler', uk: 'Таблетки', prs: 'تابلیت‌های دوا', ar: 'أقراص دواء', zh: '药片' } },
        'rechenstaebchen': { artist: 'Gary Todd from Xinzheng, China', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Western_Han_Lead_Counting_Rods_(9831915095).jpg',
            alt: { de: 'Chinesische Rechenstäbchen', en: 'Chinese counting rods', es: 'Varillas de cálculo chinas', fr: 'Des baguettes à calculer chinoises', it: 'Bastoncini da calcolo cinesi', nl: 'Chinese rekenstaafjes', pt: 'Varetas de cálculo chinesas', tr: 'Çin hesap çubukları', uk: 'Китайські лічильні палички', prs: 'چوب‌های حساب چینی', ar: 'عيدان الحساب الصينية', zh: '中国古代的算筹' } },
        'rutsche': { artist: 'Selbymay', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Tadoussac_-_Playground_slide.jpg',
            alt: { de: 'Eine Rutsche auf dem Spielplatz', en: 'A slide in a playground', es: 'Un tobogán en un parque infantil', fr: 'Un toboggan sur une aire de jeux', it: 'Uno scivolo al parco giochi', nl: 'Een glijbaan in een speeltuin', pt: 'Um escorrega num parque infantil', tr: 'Oyun parkında bir kaydırak', uk: 'Гірка на дитячому майданчику', prs: 'یک سرسره در میدان بازی اطفال', ar: 'زلّاقة في ملعب أطفال', zh: '游乐场上的滑梯' } },
        'hamilton-tafel': { artist: 'Brendan Ward', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Broombridge_Hamilton_Plaque.jpg',
            alt: { de: 'Die Gedenktafel für William Rowan Hamilton an der Broom Bridge in Dublin', en: 'The plaque for William Rowan Hamilton on Broom Bridge, Dublin', es: 'La placa en memoria de William Rowan Hamilton en el Broom Bridge de Dublín', fr: 'La plaque commémorative de William Rowan Hamilton sur le Broom Bridge, à Dublin', it: 'La targa commemorativa di William Rowan Hamilton sul Broom Bridge a Dublino', nl: 'De gedenkplaat voor William Rowan Hamilton aan de Broom Bridge in Dublin', pt: 'A placa em memória de William Rowan Hamilton na Broom Bridge, em Dublin', tr: 'Dublin\'deki Broom Bridge üzerinde William Rowan Hamilton anısına konan plaket', uk: 'Меморіальна дошка на честь Вільяма Роуена Гамільтона на мосту Брум у Дубліні', prs: 'لوحهٔ یادبود ویلیام روان همیلتون روی پل بروم در دوبلین', ar: 'اللوحة التذكارية لوليام روان هاميلتون على جسر بروم في دبلن', zh: '都柏林布鲁姆桥上威廉·罗恩·哈密顿的纪念牌' } },
        'hocker': { artist: '', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Sgabello_a_tre_gambe_MEG_8213.tif',
            alt: { de: 'Ein dreibeiniger Holzhocker', en: 'A three-legged wooden stool', es: 'Un taburete de madera de tres patas', fr: 'Un tabouret en bois à trois pieds', it: 'Uno sgabello di legno a tre gambe', nl: 'Een driepotig houten krukje', pt: 'Um banco de madeira de três pernas', tr: 'Üç ayaklı ahşap bir tabure', uk: 'Дерев’яний табурет на трьох ніжках', prs: 'یک چوکی چوبی سه‌پایه', ar: 'كرسي خشبي صغير بثلاث أرجل', zh: '一张三条腿的木凳' } },
        'keimlinge': { artist: 'Cbarlow', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Maclura_pomifera_fruit_sprouting_seeds.jpg',
            alt: { de: 'Junge Keimlinge', en: 'Young seedlings', es: 'Plántulas jóvenes', fr: 'De jeunes pousses', it: 'Giovani germogli', nl: 'Jonge kiemplantjes', pt: 'Rebentos jovens', tr: 'Genç filizler', uk: 'Молоді паростки', prs: 'نهال‌های جوان تازه سبزشده', ar: 'بادرات نباتية صغيرة', zh: '刚发芽的幼苗' } },
        // mathegy12 (2026-10-25)
        'riemann': { artist: 'Smithsonian Institution', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Bernhard_Riemann_(1826-1866),_Mathematician_(2551069295).jpg',
            alt: { de: 'Bernhard Riemann', en: 'Bernhard Riemann', es: 'Bernhard Riemann', fr: 'Bernhard Riemann', it: 'Bernhard Riemann' , sw: 'Bernhard Riemann', nl: 'Bernhard Riemann', pt: 'Bernhard Riemann', tr: 'Bernhard Riemann', uk: 'Бернгард Ріман', prs: 'برنهارد ریمان', ar: 'برنهارد ريمان', zh: '伯恩哈德·黎曼' } },
        'gabriels-horn': { artist: 'RokerHRO', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:GabrielHorn.png',
            alt: { de: 'Gabriels Horn: unendlich lang, aber mit endlichem Volumen', en: 'Gabriel’s horn: infinitely long, yet of finite volume', es: 'La trompeta de Gabriel: infinitamente larga, pero con volumen finito', fr: 'La trompette de Gabriel : infiniment longue, mais de volume fini', it: 'La tromba di Gabriele: infinitamente lunga, ma con volume finito', nl: 'De hoorn van Gabriël: oneindig lang, maar met een eindige inhoud', pt: 'A trombeta de Gabriel: infinitamente comprida, mas com volume finito', tr: 'Gabriel\'in borusu: sonsuz uzun ama hacmi sonlu', uk: 'Ріг Гавриїла: нескінченно довгий, але зі скінченним об’ємом', prs: 'شیپور جبرئیل: بی‌نهایت دراز، ولی با حجم محدود', ar: 'بوق جبرائيل: طوله لا نهائي، لكن حجمه محدود', zh: '加百利号角：无限长，体积却是有限的' } },
        'broetchen': { artist: 'Jeremy Keith from Brighton & Hove, United Kingdom', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bread_rolls_(5959546878).jpg',
            alt: { de: 'Brötchen im Korb', en: 'Bread rolls in a basket', es: 'Panecillos en una cesta', fr: 'Des petits pains dans une corbeille', it: 'Panini in un cestino' , sw: 'Mikate midogo ndani ya kikapu', nl: 'Broodjes in een mand', pt: 'Pães num cesto', tr: 'Sepette küçük ekmekler', uk: 'Булочки в кошику', prs: 'نان‌های کوچک در یک سبد', ar: 'أرغفة خبز صغيرة في سلّة', zh: '篮子里的小面包' } },
        'schlitten': { artist: 'USFWSAlaska', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Traveling_across_Selawik_National_Wildlife_Refuge_with_a_snowmachine_and_basket_sled_(52828118849).jpg',
            alt: { de: 'Ein Holzschlitten im Schnee', en: 'A wooden sledge in the snow', es: 'Un trineo de madera en la nieve', fr: 'Une luge en bois dans la neige', it: 'Uno slittino di legno sulla neve', nl: 'Een houten slee in de sneeuw', pt: 'Um trenó de madeira na neve', tr: 'Karda ahşap bir kızak', uk: 'Дерев’яні санки на снігу', prs: 'یک سورتمهٔ چوبی در برف', ar: 'زلّاجة خشبية على الثلج', zh: '雪地里的一架木雪橇' } },
        'spiegel': { artist: 'Acabashi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kelvedon_Hall_mirror_in_the_garden_room_Kelvedon_Hatch_Essex_England.jpg',
            alt: { de: 'Ein Spiegel mit Spiegelbild', en: 'A mirror with a reflection', es: 'Un espejo con un reflejo', it: 'Uno specchio con un’immagine riflessa', fr: 'Un miroir et son reflet', nl: 'Een spiegel met spiegelbeeld', pt: 'Um espelho com uma imagem refletida', tr: 'Yansımalı bir ayna', uk: 'Дзеркало з відображенням', prs: 'یک آیینه با تصویر آیینه‌ای', ar: 'مرآة فيها صورة منعكسة', zh: '一面镜子和镜中的像' } },
        // mathegy11lk (2026-10-25)
        'cauchy': { artist: 'Wellcome Collection', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Augstin_Louis,_Baron_Cauchy._Lithograph_by_Z._Belliard_after_Wellcome_V0001035.jpg',
            alt: { de: 'Augustin-Louis Cauchy, Lithografie', en: 'Augustin-Louis Cauchy, lithograph', es: 'Augustin-Louis Cauchy, litografía', fr: 'Augustin-Louis Cauchy, lithographie', it: 'Augustin-Louis Cauchy, litografia', nl: 'Augustin-Louis Cauchy, lithografie', pt: 'Augustin-Louis Cauchy, litografia', tr: 'Augustin-Louis Cauchy, taş baskı', uk: 'Огюстен Луї Коші, літографія', prs: 'آگوستین لویی کوشی، لیتوگرافی', ar: 'أوغستان لوي كوشي، طباعة حجرية', zh: '奥古斯丁-路易·柯西，石版画' } },
        's-kurve': { artist: 'contri from Yonezawa-Shi, Yamagata, Japan', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Winding_road_in_Iide,_Yamagata,_Japan.jpg',
            alt: { de: 'Eine Straße mit S-Kurve', en: 'A road with an S-bend', es: 'Una carretera con una curva en S', fr: 'Une route avec un virage en S', it: 'Una strada con una curva a S', nl: 'Een weg met een S-bocht', pt: 'Uma estrada com uma curva em S', tr: 'S virajlı bir yol', uk: 'Дорога з S-подібним поворотом', prs: 'یک سرک با پیچ S‌شکل', ar: 'طريق فيه منعطف على شكل S', zh: '一条有 S 形弯道的公路' } },
        'cayley': { artist: 'Engraved by Richard Taylor (1872–1901), drawn by Thomas Dewell Scott, after a ph', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Arthur_Cayley_Engraving.jpg',
            alt: { de: 'Arthur Cayley, Holzstich', en: 'Arthur Cayley, wood engraving', es: 'Arthur Cayley, grabado en madera', fr: 'Arthur Cayley, gravure sur bois', it: 'Arthur Cayley, xilografia' , sw: 'Arthur Cayley, mchoro uliochongwa kwenye mbao', nl: 'Arthur Cayley, houtgravure', pt: 'Arthur Cayley, gravura em madeira', tr: 'Arthur Cayley, ağaç baskı', uk: 'Артур Келі, гравюра на дереві', prs: 'آرتور کیلی، کنده‌کاری روی چوب', ar: 'آرثر كيلي، نقش على الخشب', zh: '阿瑟·凯莱，木版画' } },
        'rettungsturm': { artist: 'Radomianin', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lifeguard_stand,_Miami_Beach.jpg',
            alt: { de: 'Ein Rettungsturm am Strand', en: 'A lifeguard tower on the beach', es: 'Una torre de socorrista en la playa', fr: 'Une tour de surveillance de sauveteurs sur la plage', it: 'Una torretta di salvataggio sulla spiaggia', sw: 'Mnara wa waokoaji ufuoni', nl: 'Een strandwachtpost op het strand', pt: 'Uma torre de nadador-salvador na praia', tr: 'Plajda bir cankurtaran kulesi', uk: 'Рятувальна вежа на пляжі', prs: 'یک برج نجات در ساحل دریا', ar: 'برج إنقاذ على الشاطئ', zh: '海滩上的救生瞭望塔' } },
        'bremsspuren': { artist: 'Pete Forsyth', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tire_skid_marks_on_maritime_road.jpg',
            alt: { de: 'Bremsspuren auf dem Asphalt', en: 'Skid marks on the asphalt', es: 'Marcas de frenado en el asfalto', fr: 'Des traces de freinage sur l’asphalte', it: 'Segni di frenata sull’asfalto', sw: 'Alama za breki kwenye lami', nl: 'Remsporen op het asfalt', pt: 'Marcas de travagem no asfalto', tr: 'Asfalt üzerinde fren izleri', uk: 'Сліди гальмування на асфальті', prs: 'رد بریک روی سرک قیرریزی‌شده', ar: 'آثار كبح على الإسفلت', zh: '沥青路面上的刹车痕迹' } },
        'schottisches-cafe': { artist: 'Сергій', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:27_Prospekt_Shevchenka,_Lviv.jpg',
            alt: { de: 'Das Haus in Lwiw, in dem das Schottische Café war', en: 'The building in Lviv that housed the Scottish Café', es: 'La casa de Leópolis donde estaba el Café Escocés', fr: 'La maison de Lviv où se trouvait le Café écossais', it: 'La casa di Leopoli in cui si trovava il Caffè Scozzese', nl: 'Het huis in Lviv waarin het Schotse Café was', pt: 'O edifício em Lviv onde ficava o Café Escocês', tr: 'Lviv\'de İskoç Kafe\'nin bulunduğu bina', uk: 'Будинок у Львові, у якому була Шотландська кав’ярня', prs: 'خانه‌ای در لویو که «کافهٔ اسکاتلندی» در آن بود', ar: 'المبنى في لفيف الذي كان فيه المقهى الإسكتلندي', zh: '利沃夫的一栋房子，苏格兰咖啡馆曾经在这里' } },
        'radar': { artist: 'Rodhullandemu', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Radar_antenna,_Liverpool_John_Lennon_Airport_3.jpg',
            alt: { de: 'Ein Radarturm am Flughafen', en: 'A radar tower at an airport', es: 'Una torre de radar en un aeropuerto', fr: 'Une tour radar dans un aéroport', it: 'Una torre radar in un aeroporto', nl: 'Een radartoren op een vliegveld', pt: 'Uma torre de radar num aeroporto', tr: 'Bir havalimanında radar kulesi', uk: 'Радарна вежа в аеропорту', prs: 'برج رادار در یک میدان هوایی', ar: 'برج رادار في المطار', zh: '机场的雷达塔' } },
        'gesteinsschichten': { artist: 'Simon Burchell', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Rock_strata_near_the_Monastery_of_Santo_Toribio_de_Liebana.jpg',
            alt: { de: 'Gefaltete Gesteinsschichten', en: 'Folded rock strata', es: 'Estratos de roca plegados', fr: 'Des couches de roche plissées', it: 'Strati di roccia piegati', nl: 'Geplooide gesteentelagen', pt: 'Camadas de rocha dobradas', tr: 'Kıvrımlı kaya katmanları', uk: 'Зім’яті в складки шари гірських порід', prs: 'لایه‌های قات‌خوردهٔ سنگ', ar: 'طبقات صخرية مطوية', zh: '褶皱的岩层' } },
        'zahlenschloss': { artist: 'Steven-L-Johnson', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Common_Tokyo_bike_lock_(14271965075).jpg',
            alt: { de: 'Ein Zahlenschloss am Fahrrad', en: 'A combination lock on a bicycle', es: 'Un candado de combinación en una bicicleta', fr: 'Un cadenas à code sur un vélo', it: 'Un lucchetto a combinazione su una bicicletta', nl: 'Een cijferslot aan een fiets', pt: 'Um cadeado de código numa bicicleta', tr: 'Bir bisiklette şifreli kilit', uk: 'Кодовий замок на велосипеді', prs: 'یک قفل رمزدار روی بایسکل', ar: 'قفل رقمي على دراجة هوائية', zh: '自行车上的密码锁' } },
        'ars-conjectandi': { artist: 'Jakob Bernoulli', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Arsconj.gif',
            alt: { de: 'Titelblatt der „Ars Conjectandi“ von Jakob Bernoulli (1713)', en: 'Title page of Jakob Bernoulli’s Ars Conjectandi (1713)', es: 'Portada del «Ars Conjectandi» de Jakob Bernoulli (1713)', fr: 'Page de titre de l’« Ars Conjectandi » de Jacques Bernoulli (1713)', it: 'Frontespizio dell’«Ars Conjectandi» di Jakob Bernoulli (1713)', nl: 'Titelpagina van de „Ars Conjectandi” van Jakob Bernoulli (1713)', pt: 'Folha de rosto da «Ars Conjectandi» de Jakob Bernoulli (1713)', tr: 'Jakob Bernoulli\'nin “Ars Conjectandi” adlı eserinin başlık sayfası (1713)', uk: 'Титульна сторінка «Ars Conjectandi» Якоба Бернуллі (1713)', prs: 'صفحهٔ عنوان کتاب «Ars Conjectandi» از یاکوب برنولی (1713)', ar: 'صفحة عنوان كتاب «Ars Conjectandi» لياكوب برنولي (1713)', zh: '雅各布·伯努利《猜度术》（Ars Conjectandi，1713）的扉页' } },
        // mathegy12lk (2026-10-25)
        'abfuellanlage': { artist: 'Carol M. Highsmith', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Part_of_the_washing_and_bottling_line_at_the_Dublin_Bottling_Works_and_W.P._Kloster_Museum_in_Dublin,_Texas_LCCN2015630792.tif',
            alt: { de: 'Eine Abfüllanlage für Flaschen', en: 'A bottling line', es: 'Una línea de embotellado', fr: 'Une machine de remplissage de bouteilles', it: 'Un impianto di imbottigliamento' , sw: 'Mashine ya kujaza chupa', nl: 'Een afvulinstallatie voor flessen', pt: 'Uma máquina de enchimento de garrafas', tr: 'Şişeler için bir dolum tesisi', uk: 'Лінія для розливу напоїв у пляшки', prs: 'یک ماشین پُرکنندهٔ بوتل‌ها', ar: 'آلة لتعبئة الزجاجات', zh: '一条瓶子灌装生产线' } },
        'museumssaal': { artist: 'Nben54', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Galerie_2.jpg',
            alt: { de: 'Gemälde an der Wand eines Museums', en: 'Paintings on a museum wall', es: 'Cuadros en la pared de un museo', fr: 'Des tableaux au mur d’un musée', it: 'Quadri sulla parete di un museo', nl: 'Schilderijen aan de muur van een museum', pt: 'Quadros na parede de um museu', tr: 'Bir müzede duvardaki tablolar', uk: 'Картини на стіні музею', prs: 'تابلوهای نقاشی روی دیوار یک موزیم', ar: 'لوحات على جدار متحف', zh: '博物馆墙上的油画' } },
        // mathegy10 (2026-10-25)
        'schachbrett': { artist: 'Paul Lloyd', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Empty_wooden_chessboard.jpg',
            alt: { de: 'Ein leeres Schachbrett aus Holz', en: 'An empty wooden chessboard', fr: 'Un échiquier en bois vide', es: 'Un tablero de ajedrez de madera vacío', it: 'Una scacchiera di legno vuota', nl: 'Een leeg houten schaakbord', pt: 'Um tabuleiro de xadrez de madeira vazio', tr: 'Ahşaptan boş bir satranç tahtası', uk: 'Порожня дерев’яна шахова дошка', prs: 'یک تختهٔ شطرنج چوبی خالی', ar: 'رقعة شطرنج خشبية فارغة', zh: '一块空的木制棋盘' } },
        'hafen-ebbe': { artist: 'Richard Humphrey', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Fishing_boats_at_low_tide_in_Brancaster_Staithe_harbour_-_geograph.org.uk_-_5176851.jpg',
            alt: { de: 'Fischerboote im Hafen bei Ebbe', en: 'Fishing boats in the harbour at low tide', es: 'Barcos de pesca en el puerto con la marea baja', fr: 'Des bateaux de pêche dans le port à marée basse', it: 'Barche da pesca nel porto con la bassa marea', nl: 'Vissersboten in de haven bij eb', pt: 'Barcos de pesca no porto, na maré baixa', tr: 'Cezirde limanda balıkçı tekneleri', uk: 'Рибальські човни в гавані під час відпливу', prs: 'کشتی‌های ماهی‌گیری در بندر هنگام جزر', ar: 'قوارب صيد في الميناء وقت الجزر', zh: '退潮时港口里的渔船' } },
        'sonnenflecken': { artist: 'Juliebern', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Sunspots_on_June_7_2023.jpg',
            alt: { de: 'Die Sonne mit Sonnenflecken', en: 'The Sun with sunspots', es: 'El Sol con manchas solares', fr: 'Le Soleil avec des taches solaires', it: 'Il Sole con le macchie solari', nl: 'De zon met zonnevlekken', pt: 'O Sol com manchas solares', tr: 'Güneş lekeleriyle Güneş', uk: 'Сонце із сонячними плямами', prs: 'آفتاب با لکه‌های آفتابی', ar: 'الشمس وعليها بقع شمسية', zh: '带有太阳黑子的太阳' } },
        'vermessungspfeiler': { artist: 'Rude Health', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Vanessa_Trig_Point_-_geograph.org.uk_-_4532080.jpg',
            alt: { de: 'Ein Vermessungspfeiler auf einem Berg', en: 'A triangulation pillar on a mountain', es: 'Un vértice geodésico en una montaña', fr: 'Un pilier géodésique au sommet d’une montagne', it: 'Un pilastro geodetico su una montagna', nl: 'Een meetpijler op een berg', pt: 'Um marco geodésico no cimo de uma montanha', tr: 'Bir dağın üzerinde bir nirengi taşı', uk: 'Геодезична колона на горі', prs: 'یک ستون نقشه‌برداری روی یک کوه', ar: 'عمود مساحي على جبل', zh: '山顶上的一根测量标桩' } },
        'kirchturm': { artist: 'Jan-Herm Janßen', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gross_Leuthen_Dorfkirche_14_-_edited.jpg',
            alt: { de: 'Eine Dorfkirche mit Turm', en: 'A village church with its tower', es: 'Una iglesia de pueblo con su torre', fr: 'Une église de village avec son clocher', it: 'Una chiesa di paese con il campanile', nl: 'Een dorpskerk met toren', pt: 'Uma igreja de aldeia com torre', tr: 'Kulesiyle bir köy kilisesi', uk: 'Сільська церква з дзвіницею', prs: 'یک کلیسای روستایی با برج', ar: 'كنيسة قرية ببرجها', zh: '一座带钟楼的乡村教堂' } },
        'tipi': { artist: 'Jiří Sedláček', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Overview_of_teepee_in_exhibition_S_lili%C3%AD_i_bez_lilie_in_Muzeum_Vyso%C4%8Diny_T%C5%99eb%C3%AD%C4%8D_in_T%C5%99eb%C3%AD%C4%8D,_T%C5%99eb%C3%AD%C4%8D_District.jpg',
            alt: { de: 'Ein Tipi', en: 'A tipi', es: 'Un tipi', fr: 'Un tipi', it: 'Un tipi', nl: 'Een tipi', pt: 'Uma tenda índia (tipi)', tr: 'Bir tipi çadırı', uk: 'Тіпі', prs: 'یک خیمهٔ تیپی', ar: 'خيمة تيبي', zh: '一顶圆锥形帐篷（印第安帐篷）' } },
        'napier-staebe': { artist: 'The wub', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Napier%27s_Bones_circa_1700,_Computer_History_Museum.jpg',
            alt: { de: 'Napiers Rechenstäbe in ihrem Kasten', en: 'Napier’s bones in their box', es: 'Los huesos de Napier en su caja', fr: 'Les bâtons de Napier dans leur boîte', it: 'I bastoncini di Nepero nella loro scatola', nl: 'De rekenstaafjes van Napier in hun kistje', pt: 'Os ossos de Napier na sua caixa', tr: 'Kutusu içinde Napier\'in hesap çubukları', uk: 'Палички Непера в їхній коробці', prs: 'میله‌های محاسبهٔ نپیر در صندوق آن‌ها', ar: 'عصيّ نابير الحسابية في علبتها', zh: '装在盒子里的纳皮尔算筹' } },
        'seismograf': { artist: 'Z22', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Seismogram_at_Weston_Observatory.JPG',
            alt: { de: 'Ein Seismograf zeichnet Erschütterungen auf', en: 'A seismograph recording tremors', es: 'Un sismógrafo registra temblores', fr: 'Un sismographe enregistre des secousses', it: 'Un sismografo registra le scosse', nl: 'Een seismograaf registreert trillingen', pt: 'Um sismógrafo a registar tremores', tr: 'Sarsıntıları kaydeden bir sismograf', uk: 'Сейсмограф записує поштовхи', prs: 'یک زلزله‌نگار لرزه‌ها را ثبت می‌کند', ar: 'مخطّط زلازل يسجّل الاهتزازات', zh: '一台正在记录震动的地震仪' } },
        'streichhoelzer': { artist: 'Subhrajyoti07', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Closeup_of_match_stick_heads.jpg',
            alt: { de: 'Drei Streichholzköpfe', en: 'Three match heads', es: 'Tres cabezas de cerilla', fr: 'Trois têtes d’allumettes', it: 'Tre capocchie di fiammiferi', nl: 'Drie luciferkopjes', pt: 'Três cabeças de fósforos', tr: 'Üç kibrit başı', uk: 'Три голівки сірників', prs: 'سر سه چوب گوگرد', ar: 'رؤوس ثلاثة أعواد ثقاب', zh: '三根火柴头' } },
        'pacioli': { artist: 'Jacopo de\' Barbari', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Jacopo_de%27_Barbari_(attributed_to)_Portrait_of_Luca_Pacioli_(1445_1517)_with_a_student_(Guidobaldo_da_Montefeltro)_(2).jpg',
            alt: { de: 'Luca Pacioli, Gemälde, Jacopo de’ Barbari zugeschrieben (1495)', en: 'Luca Pacioli, painting attributed to Jacopo de’ Barbari (1495)', es: 'Luca Pacioli, cuadro atribuido a Jacopo de’ Barbari (1495)', fr: 'Luca Pacioli, tableau attribué à Jacopo de’ Barbari (1495)', it: 'Luca Pacioli, dipinto attribuito a Jacopo de’ Barbari (1495)', nl: 'Luca Pacioli, schilderij toegeschreven aan Jacopo de’ Barbari (1495)', pt: 'Luca Pacioli, pintura atribuída a Jacopo de’ Barbari (1495)', tr: 'Luca Pacioli, Jacopo de’ Barbari\'ye atfedilen tablo (1495)', uk: 'Лука Пачолі, картина, яку приписують Якопо де Барбарі (1495)', prs: 'لوکا پاچولی، نقاشی منسوب به یاکوپو د باربری (1495)', ar: 'لوكا باتشولي، لوحة تُنسب إلى ياكوبو دي بارباري (1495)', zh: '卢卡·帕乔利，传为雅各布·德·巴尔巴里所作的油画（1495 年）' } },
        // mathegy5 (2026-10-25)
        'erbsenteller': { artist: 'Kari Söderholm from Kaarina, Finland', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Plate_of_Peas_(4002891340).jpg',
            alt: { de: 'Eine Schale voller Erbsen', en: 'A bowl full of peas', fr: 'Un bol rempli de petits pois', es: 'Un cuenco lleno de guisantes', it: 'Una ciotola piena di piselli', nl: 'Een schaal vol erwten', pt: 'Uma taça cheia de ervilhas', tr: 'Bezelye dolu bir kâse', uk: 'Миска, повна горошин', prs: 'یک کاسه پر از نخود', ar: 'صحن مليء بحبات البازلاء', zh: '一盘豌豆' } },
        'gauss': { artist: 'Christian Albrecht Jensen', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Carl_Friedrich_Gauss_1840_by_Jensen.jpg',
            alt: { de: 'Carl Friedrich Gauß, Gemälde von Christian Albrecht Jensen (1840)', en: 'Carl Friedrich Gauss, painted by Christian Albrecht Jensen (1840)', es: 'Carl Friedrich Gauss, retrato de Christian Albrecht Jensen (1840)', it: 'Carl Friedrich Gauss, ritratto di Christian Albrecht Jensen (1840)', fr: 'Carl Friedrich Gauss, tableau de Christian Albrecht Jensen (1840)', nl: 'Carl Friedrich Gauss, schilderij van Christian Albrecht Jensen (1840)', pt: 'Carl Friedrich Gauss, retrato de Christian Albrecht Jensen (1840)', tr: 'Carl Friedrich Gauss, Christian Albrecht Jensen\'in tablosu (1840)', uk: 'Карл Фрідріх Гаусс, портрет роботи Крістіана Альбрехта Єнсена (1840)', prs: 'کارل فریدریش گاوس، نقاشی از کریستیان آلبرشت ینسن (1840)', ar: 'كارل فريدريش غاوس، لوحة للرسام كريستيان ألبرشت ينسن (1840)', zh: '卡尔·弗里德里希·高斯，克里斯蒂安·阿尔布雷希特·延森绘（1840）' } },
        'schokolade': { artist: 'SKopp', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Cooking_chocolate_with_packaging.jpg',
            alt: { de: 'Eine Tafel Schokolade, in Stücke gebrochen', en: 'A chocolate bar broken into pieces', fr: 'Une tablette de chocolat cassée en morceaux', es: 'Una tableta de chocolate partida en trozos', it: 'Una tavoletta di cioccolato spezzata a pezzi', nl: 'Een reep chocolade, in stukjes gebroken', pt: 'Uma tablete de chocolate partida em pedaços', tr: 'Parçalara bölünmüş bir tablet çikolata', uk: 'Плитка шоколаду, поламана на шматочки', prs: 'یک تختهٔ چاکلیت که به چند پارچه شکسته شده است', ar: 'لوح شوكولاتة مكسور إلى قطع', zh: '一块掰成小块的巧克力' } },
        'stevin-thiende': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:De_Thiende.jpg',
            alt: { de: 'Titelblatt von Simon Stevins „De Thiende“ (1585)', en: 'Title page of Simon Stevin’s De Thiende (1585)', es: 'Portada de «De Thiende» de Simon Stevin (1585)', it: 'Frontespizio del «De Thiende» di Simon Stevin (1585)', fr: 'Page de titre du « De Thiende » de Simon Stevin (1585)', nl: 'Titelpagina van Simon Stevins „De Thiende” (1585)', pt: 'Folha de rosto de «De Thiende» de Simon Stevin (1585)', tr: 'Simon Stevin\'in “De Thiende” adlı eserinin kapak sayfası (1585)', uk: 'Титульна сторінка книжки Симона Стевіна «De Thiende» (1585)', prs: 'صفحهٔ عنوان کتاب «De Thiende» از سیمون ستوین (1585)', ar: 'صفحة العنوان لكتاب سيمون ستيفين «De Thiende» (1585)', zh: '西蒙·斯蒂文《论十进制》（De Thiende，1585 年）的扉页' } },
        'bonbons': { artist: 'gausanchennai', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Colored_sweets.jpg',
            alt: { de: 'Bunte Bonbons', en: 'Colourful sweets', fr: 'Des bonbons de toutes les couleurs', es: 'Caramelos de colores', it: 'Caramelle colorate', nl: 'Bonte snoepjes', pt: 'Rebuçados coloridos', tr: 'Rengârenk şekerler', uk: 'Різнокольорові цукерки', prs: 'شیرینی‌های رنگارنگ', ar: 'قطع حلوى ملوّنة', zh: '五颜六色的糖果' } },
        'murmeln': { artist: 'Conrad 7', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Several_marbles.jpg',
            alt: { de: 'Glasmurmeln', en: 'Glass marbles', fr: 'Des billes en verre', es: 'Canicas de cristal', it: 'Biglie di vetro', nl: 'Glazen knikkers', pt: 'Berlindes de vidro', tr: 'Cam bilyeler', uk: 'Скляні кульки', prs: 'تشله‌های شیشه‌ای', ar: 'كرات زجاجية (بِلْي)', zh: '玻璃弹珠' } },
        'stoppuhr': { artist: 'StefanPohl', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Stoppuhr_hanhart.jpg',
            alt: { de: 'Eine Stoppuhr', en: 'A stopwatch', es: 'Un cronómetro', it: 'Un cronometro', fr: 'Un chronomètre', nl: 'Een stopwatch', pt: 'Um cronómetro', tr: 'Bir kronometre', uk: 'Секундомір', prs: 'یک ساعت ثانیه‌شمار', ar: 'ساعة إيقاف', zh: '一块秒表' } },
        'klecksbild': { artist: 'Hermann Rorschach', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Inkblot_6.tif',
            alt: { de: 'Ein Klecksbild, das an der Mittellinie gespiegelt ist', en: 'An inkblot mirrored at its centre line', es: 'Una mancha de tinta reflejada en su línea central', it: 'Una macchia d’inchiostro specchiata lungo la linea centrale', fr: 'Une tache d’encre symétrique par rapport à sa ligne médiane', nl: 'Een klodderschilderij dat in de middellijn gespiegeld is', pt: 'Uma mancha de tinta refletida na linha do meio', tr: 'Orta çizgiye göre yansıtılmış bir mürekkep lekesi resmi', uk: 'Рисунок із кляксою, симетричний відносно середньої лінії', prs: 'یک لکهٔ رنگ که نسبت به خط وسط منعکس شده است', ar: 'صورة بقعة ألوان منعكسة حول الخط الأوسط', zh: '一幅沿中线对称的墨迹画' } },
        'alhambra-fliesen': { artist: 'Ashaio', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Granada-La_Alhambra-02-Palacio_de_Comares-Azulejos-20190419.jpg',
            alt: { de: 'Sternfliesen in der Alhambra in Granada', en: 'Star tiles in the Alhambra, Granada', fr: 'Des carreaux en étoile à l’Alhambra de Grenade', es: 'Azulejos de estrellas en la Alhambra de Granada', it: 'Piastrelle a stella nell’Alhambra di Granada', nl: 'Stertegels in het Alhambra in Granada', pt: 'Azulejos com estrelas na Alhambra, em Granada', tr: 'Granada\'daki Elhamra\'da yıldız desenli çiniler', uk: 'Зіркові плитки в Альгамбрі в Гранаді', prs: 'کاشی‌های ستاره‌ای در الحمرا در غرناطه', ar: 'بلاط نجمي في قصر الحمراء في غرناطة', zh: '格拉纳达阿尔罕布拉宫的星形瓷砖' } },
        'fussballfeld': { artist: 'DiarmuidC15', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ferbane_GAA_Pitch.jpg',
            alt: { de: 'Ein Fußballfeld von oben', en: 'A football pitch from above', es: 'Un campo de fútbol visto desde arriba', it: 'Un campo da calcio visto dall’alto', fr: 'Un terrain de football vu d’en haut', nl: 'Een voetbalveld van boven', pt: 'Um campo de futebol visto de cima', tr: 'Yukarıdan bir futbol sahası', uk: 'Футбольне поле згори', prs: 'یک میدان فوتبال از بالا', ar: 'ملعب كرة قدم من الأعلى', zh: '从上方俯瞰的足球场' } },
        'mars-climate-orbiter': { artist: 'NASA/JPL', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Mars_Climate_Orbiter_-_artist_depiction_-_climate-orbiter-browse.jpg',
            alt: { de: 'Der Mars Climate Orbiter (Zeichnung der NASA)', en: 'The Mars Climate Orbiter (NASA drawing)', es: 'El Mars Climate Orbiter (dibujo de la NASA)', it: 'Il Mars Climate Orbiter (disegno della NASA)', fr: 'Le Mars Climate Orbiter (dessin de la NASA)', nl: 'De Mars Climate Orbiter (tekening van NASA)', pt: 'O Mars Climate Orbiter (desenho da NASA)', tr: 'Mars Climate Orbiter (NASA çizimi)', uk: 'Зонд Mars Climate Orbiter (рисунок NASA)', prs: 'مدارگرد اقلیمی مریخ (Mars Climate Orbiter، نقاشی ناسا)', ar: 'مسبار مناخ المريخ (Mars Climate Orbiter، رسم من ناسا)', zh: '火星气候探测者号（NASA 绘图）' } },
        'roemische-uhr': { artist: 'Ales Krivec aleskrivec', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Roman_numerals_on_alarm_clock_(Unsplash).jpg',
            alt: { de: 'Ein Wecker mit römischen Ziffern', en: 'An alarm clock with Roman numerals', es: 'Un despertador con números romanos', it: 'Una sveglia con numeri romani', fr: 'Un réveil à chiffres romains', nl: 'Een wekker met Romeinse cijfers', pt: 'Um despertador com números romanos', tr: 'Roma rakamlı bir çalar saat', uk: 'Будильник із римськими цифрами', prs: 'یک ساعت زنگ‌دار با ارقام رومی', ar: 'منبّه بأرقام رومانية', zh: '一个带罗马数字的闹钟' } },
        'maya-codex': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Dresden_Codex_f8461796.png',
            alt: { de: 'Eine Seite des Dresdner Maya-Codex', en: 'A page of the Dresden Maya Codex', es: 'Una página del códice maya de Dresde', it: 'Una pagina del codice maya di Dresda', fr: 'Une page du codex maya de Dresde', nl: 'Een bladzijde van de Dresdense Maya-codex', pt: 'Uma página do códice maia de Dresden', tr: 'Dresden Maya el yazmasının bir sayfası', uk: 'Сторінка Дрезденського кодексу майя', prs: 'یک صفحه از کتاب خطی مایا در درسدن', ar: 'صفحة من مخطوطة المايا في دريسدن', zh: '德累斯顿玛雅抄本中的一页' } },
        // mathegy6 (2026-10-25)
        'pizza': { artist: 'Afshin Darian', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:White_slice_and_supreme_slice.jpg',
            alt: { de: 'Pizzastücke im Karton', en: 'Pizza slices in a box', es: 'Trozos de pizza en la caja', it: 'Fette di pizza nel cartone', fr: 'Des parts de pizza dans leur carton', nl: 'Stukken pizza in een doos', pt: 'Fatias de piza numa caixa', tr: 'Kutuda pizza dilimleri', uk: 'Шматки піци в коробці', prs: 'توته‌های پیتزا در قطی', ar: 'قطع بيتزا في علبة كرتون', zh: '盒子里切好的比萨饼' } },
        'taschenrechner': { artist: 'LoMit', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Citizen_SLD-100NR_calculator.jpg',
            alt: { de: 'Ein Taschenrechner', en: 'A pocket calculator', fr: 'Une calculatrice de poche', es: 'Una calculadora de bolsillo', it: 'Una calcolatrice tascabile', nl: 'Een rekenmachine', pt: 'Uma calculadora', tr: 'Bir cep hesap makinesi', uk: 'Калькулятор', prs: 'یک ماشین حساب', ar: 'آلة حاسبة', zh: '一台计算器' } },
        'kamele': { artist: 'Bernard Gagnon', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Camels_in_Gobi_Desert_02.jpg',
            alt: { de: 'Kamele in der Wüste', en: 'Camels in the desert', es: 'Camellos en el desierto', it: 'Cammelli nel deserto', fr: 'Des chameaux dans le désert', nl: 'Kamelen in de woestijn', pt: 'Camelos no deserto', tr: 'Çölde develer', uk: 'Верблюди в пустелі', prs: 'شترها در بیابان', ar: 'جمال في الصحراء', zh: '沙漠中的骆驼' } },
        'aepfel': { artist: 'USDAgov', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Farmers_Markets_(20141109-OC-LSC-0011).jpg',
            alt: { de: 'Äpfel in einer Kiste auf dem Markt', en: 'Apples in a crate at the market', fr: 'Des pommes dans une caisse au marché', es: 'Manzanas en una caja en el mercado', it: 'Mele in una cassetta al mercato', nl: 'Appels in een kist op de markt', pt: 'Maçãs numa caixa, no mercado', tr: 'Pazarda bir kasada elmalar', uk: 'Яблука в ящику на ринку', prs: 'سیب‌ها در یک صندوق در بازار', ar: 'تفاح في صندوق في السوق', zh: '市场上箱子里的苹果' } },
        'kuchen': { artist: 'Daria YakovlevaMinor edits made by Subsidiary account', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Piece_of_chocolate_cake_on_a_white_plate_decorated_with_chocolate_sauce.jpg',
            alt: { de: 'Ein Stück Kuchen', en: 'A piece of cake', es: 'Un trozo de tarta', it: 'Una fetta di torta', fr: 'Une part de gâteau', nl: 'Een stuk taart', pt: 'Uma fatia de bolo', tr: 'Bir dilim pasta', uk: 'Шматок пирога', prs: 'یک توته کیک', ar: 'قطعة كعك', zh: '一块蛋糕' } },
        'blue-marble': { artist: 'NASA/Apollo 17 crew; taken by either Harrison Schmitt or Ron Evans', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg',
            alt: { de: 'Die Erde, fotografiert von Apollo 17 (1972)', en: 'The Earth photographed from Apollo 17 (1972)', es: 'La Tierra fotografiada desde el Apolo 17 (1972)', it: 'La Terra fotografata dall’Apollo 17 (1972)', fr: 'La Terre photographiée depuis Apollo 17 (1972)', nl: 'De aarde, gefotografeerd door Apollo 17 (1972)', pt: 'A Terra fotografada da Apollo 17 (1972)', tr: 'Apollo 17\'den fotoğraflanan Dünya (1972)', uk: 'Земля, сфотографована з «Аполлона-17» (1972)', prs: 'زمین، عکس گرفته‌شده از آپولو 17 (1972)', ar: 'الأرض كما صُوّرت من أبولو 17 (1972)', zh: '阿波罗 17 号拍摄的地球（1972 年）' } },
        'euklid-papyrus': { artist: 'University of Pennsylvania Museum of Archaeology and Anthropology', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:P.Penn._Museum_inv._E02748_Euclid%27s_Elements_2.5.jpg',
            alt: { de: 'Ein Papyrus mit einem Stück aus Euklids „Elementen“', en: 'A papyrus with a fragment of Euclid’s Elements', fr: 'Un papyrus avec un fragment des « Éléments » d’Euclide', es: 'Un papiro con un fragmento de los «Elementos» de Euclides', it: 'Un papiro con un frammento degli «Elementi» di Euclide', nl: 'Een papyrus met een stuk uit de „Elementen” van Euclides', pt: 'Um papiro com um excerto dos «Elementos» de Euclides', tr: 'Öklid\'in “Elemanlar”ından bir parça içeren bir papirüs', uk: 'Папірус з уривком із «Начал» Евкліда', prs: 'یک پاپیروس با قسمتی از «اصول» اقلیدس', ar: 'بردية فيها جزء من كتاب «الأصول» لإقليدس', zh: '一张写有欧几里得《几何原本》片段的纸莎草纸' } },
        'playfair-torte': { artist: 'William Playfair', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Playfair_piecharts.jpg',
            alt: { de: 'William Playfairs Tortendiagramme (1801)', en: 'William Playfair’s pie charts (1801)', es: 'Los gráficos circulares de William Playfair (1801)', it: 'I diagrammi a torta di William Playfair (1801)', fr: 'Les diagrammes circulaires de William Playfair (1801)', nl: 'De cirkeldiagrammen van William Playfair (1801)', pt: 'Os gráficos circulares de William Playfair (1801)', tr: 'William Playfair\'in pasta grafikleri (1801)', uk: 'Кругові діаграми Вільяма Плейфера (1801)', prs: 'دیاگرام‌های دایره‌ای ویلیام پلی‌فیر (1801)', ar: 'مخططات القطاعات الدائرية لويليام بلايفير (1801)', zh: '威廉·普莱费尔的饼图（1801 年）' } },
        // mathe5 (2026-10-25)
        'dresden-elbe': { artist: 'Guido Radig', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Dresden_-_Panorama_an_der_Elbe.JPG',
            alt: { de: 'Die Dresdner Altstadt an der Elbe', en: 'Dresden’s old town on the Elbe', es: 'El casco antiguo de Dresde a orillas del Elba', it: 'Il centro storico di Dresda sull’Elba', fr: 'La vieille ville de Dresde au bord de l’Elbe', nl: 'De oude binnenstad van Dresden aan de Elbe', pt: 'O centro histórico de Dresden junto ao Elba', tr: 'Dresden\'in Elbe kıyısındaki eski kenti', uk: 'Старе місто Дрездена на березі Ельби', prs: 'شهر کهنهٔ درسدن در کنار رود الب', ar: 'البلدة القديمة في دريسدن على ضفة نهر الإلبه', zh: '易北河畔的德累斯顿老城' } },
        'gummibaerchen': { artist: 'Jochen Spieker from Germany', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Gummy_Bears_(51279658803).jpg',
            alt: { de: 'Drei Gummibärchen', en: 'Three gummy bears', es: 'Tres ositos de goma', it: 'Tre orsetti gommosi', fr: 'Trois oursons en gélatine', nl: 'Drie gummibeertjes', pt: 'Três ursinhos de goma', tr: 'Üç jelibon ayı', uk: 'Три желейні ведмедики', prs: 'سه دانه شیرینی ژله‌ای خرسی', ar: 'ثلاث حلويات جيلاتينية على شكل دببة', zh: '三颗小熊软糖' } },
        'zikade': { artist: 'G. Edward Johnson', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Cicada_with_extensive_abdomen_fungus_2021-05-31_093621_1_crop.jpg',
            alt: { de: 'Eine Periodische Zikade', en: 'A periodical cicada', es: 'Una cigarra periódica', it: 'Una cicala periodica', fr: 'Une cigale périodique', nl: 'Een periodieke cicade', pt: 'Uma cigarra periódica', tr: 'Bir periyodik ağustosböceği', uk: 'Періодична цикада', prs: 'یک زنجرهٔ دوره‌ای', ar: 'زيز دوري (سيكادا دورية)' } },
        'weitsprung': { artist: 'Sgt. Barry St. Clair', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:U.S._Army_Spc._Darius_Pittman,_with_the_1st_Armored_Division,_lands_in_a_long_jump_sand_pit_during_the_German_armed_forces_military_proficiency_badge_competition_at_Fort_Bliss,_Texas,_Sept_120904-A-UK859-006.jpg',
            alt: { de: 'Landung in der Weitsprunggrube', en: 'Landing in the long-jump pit', es: 'Caída en el foso de salto de longitud', it: 'Atterraggio nella buca del salto in lungo', fr: 'Réception dans la fosse de saut en longueur', nl: 'Landing in de zandbak bij het verspringen', pt: 'Aterragem na caixa de areia do salto em comprimento', tr: 'Uzun atlama kum havuzuna iniş', uk: 'Приземлення в яму для стрибків у довжину', prs: 'فرود آمدن در گودال ریگ خیز دراز', ar: 'الهبوط في حفرة الرمل في الوثب الطويل', zh: '跳远运动员落入沙坑' } },
        'elle': { artist: 'Dietmar Rabich', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Wien,_Stephansdom,_Elle_--_2018_--_3297.jpg',
            alt: { de: 'Eine eiserne Elle an der Mauer des Wiener Stephansdoms', en: 'An iron ell on the wall of St Stephen’s Cathedral, Vienna', es: 'Una vara de hierro en el muro de la catedral de San Esteban de Viena', it: 'Un braccio di ferro (antica misura di lunghezza) sul muro del duomo di Santo Stefano a Vienna', fr: 'Une aune en fer sur le mur de la cathédrale Saint-Étienne de Vienne', nl: 'Een ijzeren el aan de muur van de Stephansdom in Wenen', pt: 'Um côvado de ferro na parede da Catedral de Santo Estêvão, em Viena', tr: 'Viyana Stephansdom katedralinin duvarındaki demir bir arşın', uk: 'Залізний лікоть на стіні собору Святого Стефана у Відні', prs: 'یک اِلهٔ آهنی روی دیوار کلیسای جامع استفان در ویانا', ar: 'ذراع حديدية (وحدة قياس قديمة) على جدار كاتدرائية القديس اسطفانوس في فيينا', zh: '维也纳圣斯蒂芬大教堂墙上的一根铁制厄尔尺' } },
        'geodreieck': { artist: 'Kmtextor', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Geodreieck_klar_gross.jpg',
            alt: { de: 'Ein Geodreieck', en: 'A set square with protractor (Geodreieck)', es: 'Una escuadra con transportador (Geodreieck)', it: 'Una squadra goniometrica (Geodreieck)', fr: 'Une équerre-rapporteur transparente (Geodreieck)', nl: 'Een geodriehoek', pt: 'Um esquadro de desenho (Geodreieck)', tr: 'Bir açıölçerli gönye (Geodreieck)', uk: 'Транспортир-косинець (Geodreieck)', prs: 'یک گونیای نقاله‌دار (Geodreieck)', ar: 'مثلث قياس بمنقلة (Geodreieck)', zh: '一把三角尺（Geodreieck）' } },
        'wuerfelzucker': { artist: 'Dietmar Rabich', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:W%C3%BCrfelzucker_--_2018_--_3582.jpg',
            alt: { de: 'Würfelzucker', en: 'Sugar cubes', es: 'Terrones de azúcar', it: 'Zollette di zucchero', fr: 'Des morceaux de sucre', nl: 'Suikerklontjes', pt: 'Cubos de açúcar', tr: 'Küp şekerler', uk: 'Цукор-рафінад у кубиках', prs: 'قند مکعبی', ar: 'مكعبات سكر', zh: '方糖' } },
        'kerbholz': { artist: 'Sandstein', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:SAM_PC_1_-_Tally_sticks_1_-_Item_01.jpg',
            alt: { de: 'Kerbhölzer', en: 'Tally sticks', es: 'Palos de tarja', it: 'Bastoni a tacche', fr: 'Des bâtons à encoches (tailles)', nl: 'Kerfstokken', pt: 'Paus entalhados', tr: 'Çetele çubukları', uk: 'Бирки із зарубками', prs: 'چوب خط‌ها با شکاف‌ها', ar: 'عصيّ حزوز', zh: '刻痕计数棒' } },
        'keilschrift': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Cuneiform_Akkadian_clay_tablet_2.jpg',
            alt: { de: 'Eine Tontafel mit Keilschrift', en: 'A clay tablet with cuneiform writing', es: 'Una tablilla de arcilla con escritura cuneiforme', it: 'Una tavoletta d’argilla con scrittura cuneiforme', fr: 'Une tablette d’argile couverte d’écriture cunéiforme', nl: 'Een kleitablet met spijkerschrift', pt: 'Uma placa de argila com escrita cuneiforme', tr: 'Çivi yazılı bir kil tablet', uk: 'Глиняна табличка з клинописом', prs: 'یک لوحهٔ گلی با خط میخی', ar: 'لوح طيني عليه كتابة مسمارية', zh: '一块刻有楔形文字的泥板' } },
        'ries-rechenbuch': { artist: 'Adam Ries', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:De_Adam_Risen_Rechbuch_035.jpg',
            alt: { de: 'Eine Seite aus dem Rechenbuch von Adam Ries', en: 'A page of Adam Ries’ arithmetic book', es: 'Una página del libro de cálculo de Adam Ries', it: 'Una pagina del libro di aritmetica di Adam Ries', fr: 'Une page du livre de calcul d’Adam Ries', nl: 'Een bladzijde uit het rekenboek van Adam Ries', pt: 'Uma página do livro de cálculo de Adam Ries', tr: 'Adam Ries\'in hesap kitabından bir sayfa', uk: 'Сторінка з книжки з арифметики Адама Різе', prs: 'یک صفحه از کتاب حساب آدام ریس', ar: 'صفحة من كتاب الحساب لآدم ريس', zh: '亚当·里斯算术书中的一页' } },
        'ishango': { artist: 'JhowieNitnek', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ishango_bone.jpg',
            alt: { de: 'Der Knochen von Ishango', en: 'The Ishango bone', es: 'El hueso de Ishango', it: 'L’osso di Ishango', fr: 'L’os d’Ishango', nl: 'Het bot van Ishango', pt: 'O osso de Ishango', tr: 'Ishango kemiği', uk: 'Кістка з Ішанго', prs: 'استخوان ایشانگو', ar: 'عظمة إيشانغو', zh: '伊尚戈骨' } },
        // mathegy7 (2026-10-27)
        'marktbrunnen': { artist: 'Funke', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Aigen-Schl%C3%A4gl_Marktplatz_Marktbrunnen_01.jpg',
            alt: { de: 'Ein Brunnen mitten auf einem Platz zwischen Häusern', en: 'A fountain in the middle of a square between houses', es: 'Una fuente en medio de una plaza entre casas', it: 'Una fontana in mezzo a una piazza tra le case', fr: 'Une fontaine au milieu d’une place entre des maisons', nl: 'Een fontein midden op een plein tussen huizen', pt: 'Um chafariz no meio de uma praça, entre casas', tr: 'Evlerin arasındaki bir meydanın ortasında bir çeşme', uk: 'Криниця посеред площі між будинками', prs: 'یک چشمه در وسط یک میدان بین خانه‌ها', ar: 'نافورة في وسط ساحة بين البيوت', zh: '广场中央、房屋之间的一口井（喷泉）' } },
        'milet-theater': { artist: 'Bernard Gagnon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Miletus_-_Ancient_Greek_theatre_02.jpg',
            alt: { de: 'Das antike Theater von Milet', en: 'The ancient theatre of Miletus', es: 'El teatro antiguo de Mileto', it: 'Il teatro antico di Mileto', fr: 'Le théâtre antique de Milet', nl: 'Het antieke theater van Milete', pt: 'O teatro antigo de Mileto', tr: 'Milet\'in antik tiyatrosu', uk: 'Античний театр у Мілеті', prs: 'تیاتر باستانی ملطیه', ar: 'المسرح القديم في ميليتوس', zh: '米利都的古剧场' } },
        'ybc-7289': { artist: 'A. Urcia, Yale Peabody Museum', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-labeled.jpg',
            alt: { de: 'Die Tontafel YBC 7289 mit einem Näherungswert für die Wurzel aus 2', en: 'The clay tablet YBC 7289 with an approximation of the square root of 2', es: 'La tablilla de arcilla YBC 7289 con una aproximación de la raíz cuadrada de 2', it: 'La tavoletta d’argilla YBC 7289 con un’approssimazione della radice quadrata di 2', fr: 'La tablette d’argile YBC 7289 avec une valeur approchée de la racine carrée de 2', nl: 'Het kleitablet YBC 7289 met een benadering van de wortel uit 2', pt: 'A placa de argila YBC 7289 com um valor aproximado da raiz quadrada de 2', tr: '2\'nin karekökü için yaklaşık bir değer taşıyan YBC 7289 kil tableti', uk: 'Глиняна табличка YBC 7289 з наближеним значенням кореня з 2', prs: 'لوح گلی YBC 7289 با یک قیمت تقریبی برای جذر 2', ar: 'اللوح الطيني YBC 7289 وعليه قيمة تقريبية للجذر التربيعي للعدد 2', zh: '刻有 2 的平方根近似值的泥板 YBC 7289' } },
        'balkenwaage': { artist: 'W.carter', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Modern_collapsible_balance_scale_for_jewellers_2.jpg',
            alt: { de: 'Eine Balkenwaage mit Gewichten', en: 'A balance scale with weights', es: 'Una balanza de platillos con pesas', it: 'Una bilancia a due piatti con i pesi', fr: 'Une balance à plateaux avec des poids', nl: 'Een balans met gewichten', pt: 'Uma balança de pratos com pesos', tr: 'Ağırlıklarıyla bir kefeli terazi', uk: 'Важільні терези з гирями', prs: 'یک ترازوی دوپله با وزنه‌ها', ar: 'ميزان ذو كفّتين مع أثقال', zh: '一架放着砝码的天平' } },
        'schlussverkauf': { artist: 'LIU', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:C%26ADRE.JPG',
            alt: { de: 'Ein Schaufenster im Schlussverkauf mit Prozentzeichen', en: 'A shop window during the sales with a percent sign', es: 'Un escaparate en rebajas con el signo de porcentaje', it: 'Una vetrina con i saldi e il segno di percentuale', fr: 'Une vitrine pendant les soldes avec le signe pour cent', nl: 'Een etalage tijdens de uitverkoop met procenttekens', pt: 'Uma montra em saldos, com sinais de percentagem', tr: 'Yüzde işaretli, indirim dönemindeki bir vitrin', uk: 'Вітрина під час розпродажу зі знаком відсотка', prs: 'ویترین یک دکان در وقت حراج آخر فصل با علامه‌های فیصد', ar: 'واجهة متجر في موسم التخفيضات عليها إشارات النسبة المئوية', zh: '季末大减价时贴着百分号的橱窗' } },
        'monge': { artist: 'André Dutertre', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Portrait_de_Gaspard_Monge,_G.20828-116.jpg',
            alt: { de: 'Bildnis von Gaspard Monge', en: 'Portrait of Gaspard Monge', es: 'Retrato de Gaspard Monge', it: 'Ritratto di Gaspard Monge', fr: 'Portrait de Gaspard Monge', nl: 'Portret van Gaspard Monge', pt: 'Retrato de Gaspard Monge', tr: 'Gaspard Monge\'un portresi', uk: 'Портрет Гаспара Монжа', prs: 'تصویر گاسپار مونژ', ar: 'صورة غاسبار مونج', zh: '加斯帕尔·蒙日的肖像' } },
        'moskauer-papyrus': { artist: 'Bakha (d\'après Vasily Vasilievich Struve)', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Papyrus-Moscou-10.jpg',
            alt: { de: 'Eine Aufgabe des Moskauer Papyrus mit Umschrift in Hieroglyphen', en: 'A problem of the Moscow Papyrus with a transcription in hieroglyphs', es: 'Un problema del papiro de Moscú con su transcripción en jeroglíficos', it: 'Un problema del papiro di Mosca con la trascrizione in geroglifici', fr: 'Un problème du papyrus de Moscou avec sa transcription en hiéroglyphes', nl: 'Een opgave uit de Moskouse papyrus met een transcriptie in hiërogliefen', pt: 'Um problema do Papiro de Moscovo com transcrição em hieróglifos', tr: 'Moskova Papirüsü\'nden bir problem, hiyeroglif transkripsiyonuyla', uk: 'Задача з Московського папірусу з транскрипцією ієрогліфами', prs: 'یک سؤال پاپیروس مسکو با نوشتهٔ آن به هیروگلیف', ar: 'مسألة من بردية موسكو مع نقلها بالهيروغليفية', zh: '莫斯科纸草书中的一道题，附有象形文字的转写' } },
        'platonische-modelle': { artist: 'Prateek Karandikar', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Models_of_four_platonic_solids.JPG',
            alt: { de: 'Modelle platonischer Körper aus Stäben und Kugeln', en: 'Models of Platonic solids made of rods and balls', es: 'Modelos de sólidos platónicos hechos de varillas y bolas', it: 'Modelli di solidi platonici fatti di bastoncini e sfere', fr: 'Des modèles de solides de Platon en tiges et en boules', nl: 'Modellen van regelmatige veelvlakken van staafjes en bolletjes', pt: 'Modelos de sólidos platónicos feitos de varetas e bolas', tr: 'Çubuk ve toplardan yapılmış Platon cisimleri modelleri', uk: 'Моделі платонових тіл зі стрижнів і кульок', prs: 'نمونه‌های اجسام افلاطونی از میله‌ها و گلوله‌ها', ar: 'نماذج مجسّمات أفلاطونية من عيدان وكرات', zh: '用杆和球做成的柏拉图立体模型' } },
        'kepler-mysterium': { artist: 'Johannes Kepler', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Kepler_Platonic_Solids.tif',
            alt: { de: 'Keplers Modell des Sonnensystems aus dem Mysterium Cosmographicum (1596)', en: 'Kepler’s model of the solar system from the Mysterium Cosmographicum (1596)', es: 'El modelo del sistema solar de Kepler del Mysterium Cosmographicum (1596)', it: 'Il modello del sistema solare di Keplero dal Mysterium Cosmographicum (1596)', fr: 'Le modèle du système solaire de Kepler tiré du Mysterium Cosmographicum (1596)', nl: 'Het model van het zonnestelsel van Kepler uit het Mysterium Cosmographicum (1596)', pt: 'O modelo do sistema solar de Kepler, do Mysterium Cosmographicum (1596)', tr: 'Kepler\'in Mysterium Cosmographicum\'daki güneş sistemi modeli (1596)', uk: 'Модель Сонячної системи Кеплера з «Mysterium Cosmographicum» (1596)', prs: 'مدل منظومهٔ شمسی کپلر از کتاب Mysterium Cosmographicum (1596)', ar: 'نموذج كبلر للمجموعة الشمسية من كتاب «سرّ الكون» (Mysterium Cosmographicum، 1596)', zh: '开普勒在《宇宙的奥秘》（1596）中的太阳系模型' } },
        // mathegy8 (2026-10-27)
        'viete': { artist: 'Charles Méryon', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Fran%C3%A7ois_Vi%C3%A8te_MET_DP813249.jpg',
            alt: { de: 'François Viète, Radierung von Charles Méryon', en: 'François Viète, etching by Charles Méryon', es: 'François Viète, aguafuerte de Charles Méryon', it: 'François Viète, acquaforte di Charles Méryon', fr: 'François Viète, eau-forte de Charles Méryon', nl: 'François Viète, ets van Charles Méryon', pt: 'François Viète, gravura de Charles Méryon', tr: 'François Viète, Charles Méryon\'un gravürü', uk: 'Франсуа Вієт, офорт Шарля Меріона', prs: 'فرانسوا ویت، کنده‌کاری از شارل مریون', ar: 'فرانسوا فييت، نقش من عمل شارل ميريون', zh: '弗朗索瓦·韦达，夏尔·梅里翁的蚀刻版画' } },
        'recorde-gleichheitszeichen': { artist: 'Robert Recorde', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Whetstone-of-Witte-pp-150-151.jpg',
            alt: { de: 'Zwei Seiten aus Robert Recordes „The Whetstone of Witte“ (1557) mit dem ersten Gleichheitszeichen', en: 'Two pages of Robert Recorde’s “The Whetstone of Witte” (1557) with the first equals sign', es: 'Dos páginas de «The Whetstone of Witte» (1557) de Robert Recorde con el primer signo igual', it: 'Due pagine di «The Whetstone of Witte» (1557) di Robert Recorde con il primo segno di uguale', fr: 'Deux pages de « The Whetstone of Witte » (1557) de Robert Recorde avec le premier signe égal', nl: 'Twee bladzijden uit „The Whetstone of Witte” (1557) van Robert Recorde met het eerste isgelijkteken', pt: 'Duas páginas de «The Whetstone of Witte» (1557) de Robert Recorde, com o primeiro sinal de igual', tr: 'Robert Recorde\'un “The Whetstone of Witte” (1557) adlı kitabından, ilk eşittir işaretinin bulunduğu iki sayfa', uk: 'Дві сторінки з книжки Роберта Рекорда «The Whetstone of Witte» (1557) з першим знаком рівності', prs: 'دو صفحه از کتاب «The Whetstone of Witte» (1557) اثر رابرت رکورد با اولین علامهٔ مساوی', ar: 'صفحتان من كتاب روبرت ريكورد «The Whetstone of Witte» (1557) وفيهما أول إشارة مساواة', zh: '罗伯特·雷科德《砺智石》（The Whetstone of Witte，1557 年）中的两页，上面有最早的等号' } },
        'ibry-fahrplan': { artist: 'Étienne-Jules Marey', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Ibry%27s_Visual_Train_Schedule.png',
            alt: { de: 'Ein Bildfahrplan der Strecke Paris–Lyon nach Ibry', en: 'A graphical train timetable of the Paris–Lyon line after Ibry', es: 'Un horario gráfico de trenes de la línea París–Lyon según Ibry', it: 'Un orario grafico dei treni della linea Parigi–Lione secondo Ibry', fr: 'Un graphique de circulation des trains de la ligne Paris–Lyon d’après Ibry', nl: 'Een grafische dienstregeling van het traject Parijs–Lyon, volgens Ibry', pt: 'Um horário gráfico da linha Paris–Lyon segundo Ibry', tr: 'Ibry\'ye göre Paris–Lyon hattının grafik tarifesi', uk: 'Графічний розклад руху поїздів на лінії Париж — Ліон за Ібрі', prs: 'یک جدول تصویری حرکت قطار در مسیر پاریس–لیون، اثر ایبری', ar: 'جدول مواعيد مرسوم لخط باريس–ليون وفق طريقة إيبري', zh: '伊布里绘制的巴黎—里昂线图形时刻表' } },
        'fasan': { artist: 'Charles J. Sharp', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Common_pheasant_(Phasianus_colchicus)_male_3.jpg',
            alt: { de: 'Ein Fasan auf einer Wiese', en: 'A pheasant in a meadow', es: 'Un faisán en un prado', it: 'Un fagiano in un prato', fr: 'Un faisan dans un pré', nl: 'Een fazant in een weiland', pt: 'Um faisão num prado', tr: 'Çayırda bir sülün', uk: 'Фазан на луці', prs: 'یک قرقاول روی یک چمن', ar: 'طائر تدرج في مرج', zh: '草地上的一只雉（野鸡）' } },
        'storchschnabel': { artist: 'Andrew Davidson', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Francis_Galton%27s_pantograph.jpg',
            alt: { de: 'Ein Storchschnabel (Pantograf) zum Vergrößern von Zeichnungen', en: 'A pantograph for enlarging drawings', es: 'Un pantógrafo para ampliar dibujos', it: 'Un pantografo per ingrandire i disegni', fr: 'Un pantographe pour agrandir des dessins', nl: 'Een pantograaf om tekeningen te vergroten', pt: 'Um pantógrafo para ampliar desenhos', tr: 'Çizimleri büyütmek için bir pantograf', uk: 'Пантограф для збільшення рисунків', prs: 'یک پانتوگراف برای بزرگ کردن رسم‌ها', ar: 'بانتوغراف (منقار اللقلق) لتكبير الرسوم', zh: '用来放大图画的比例绘图仪（Storchschnabel）' } },
        'baumschatten': { artist: 'Basile Morin', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Long_shadow_of_a_dead_tree_with_its_branches_on_the_dry_fields_of_Laos_-_landscape.jpg',
            alt: { de: 'Ein Baum wirft einen langen Schatten auf ein trockenes Feld', en: 'A tree casts a long shadow on a dry field', es: 'Un árbol proyecta una larga sombra sobre un campo seco', it: 'Un albero proietta una lunga ombra su un campo secco', fr: 'Un arbre projette une longue ombre sur un champ sec', nl: 'Een boom werpt een lange schaduw op een droog veld', pt: 'Uma árvore projeta uma longa sombra num campo seco', tr: 'Kuru bir tarlaya uzun bir gölge düşüren bir ağaç', uk: 'Дерево кидає довгу тінь на сухе поле', prs: 'یک درخت روی یک زمین خشک سایهٔ درازی می‌اندازد', ar: 'شجرة تلقي ظلًّا طويلًا على حقل جاف', zh: '一棵树在干燥的田野上投下长长的影子' } },
        'gulliver': { artist: 'Nevit Dilmen', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Harikalar_Diyari_Gulliver_Lilliputians_06034_nevit.jpg',
            alt: { de: 'Eine große Gulliver-Figur zwischen kleinen Liliputanern in einem Freizeitpark', en: 'A large Gulliver figure among small Lilliputians in a theme park', es: 'Una gran figura de Gulliver entre pequeños liliputienses en un parque temático', it: 'Una grande statua di Gulliver tra piccoli lillipuziani in un parco divertimenti', fr: 'Une grande statue de Gulliver parmi de petits Lilliputiens dans un parc d’attractions', nl: 'Een grote Gulliverfiguur tussen kleine Lilliputters in een pretpark', pt: 'Uma grande figura de Gulliver entre pequenos liliputianos num parque de diversões', tr: 'Bir eğlence parkında küçük Liliputların arasında büyük bir Gulliver figürü', uk: 'Велика фігура Гуллівера серед маленьких ліліпутів у парку розваг', prs: 'یک مجسمهٔ بزرگ گالیور میان مجسمه‌های کوچک لیلیپوتی‌ها در یک پارک تفریحی', ar: 'مجسّم كبير لغليفر بين أقزام ليليبوت الصغار في مدينة ملاهٍ', zh: '主题公园里小人国居民中间的一个巨大的格列佛像' } },
        'polya': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Polya,_Georg_(1887-1985)-Portrait-Portr_13887-19-AL.tif',
            alt: { de: 'George Pólya, Porträt', en: 'George Pólya, portrait', es: 'George Pólya, retrato', it: 'George Pólya, ritratto', fr: 'George Pólya, portrait', nl: 'George Pólya, portret', pt: 'George Pólya, retrato', tr: 'George Pólya, portre', uk: 'Дьордь Пойа, портрет', prs: 'جورج پولیا، تصویر', ar: 'جورج بوليا، صورة شخصية', zh: '乔治·波利亚的肖像' } },
        // mathegy9 (2026-10-27)
        'gateway-arch': { artist: 'Lewis Hulbert', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gateway_Arch,_St._Louis.jpg',
            alt: { de: 'Der Gateway Arch in St. Louis, ein 192 m hoher Bogen', en: 'The Gateway Arch in St. Louis, an arch 192 m high', es: 'El Gateway Arch de San Luis, un arco de 192 m de altura', it: 'Il Gateway Arch di St. Louis, un arco alto 192 m', fr: 'Le Gateway Arch à Saint-Louis, une arche de 192 m de haut', nl: 'De Gateway Arch in St. Louis, een boog van 192 m hoog', pt: 'O Gateway Arch, em St. Louis, um arco com 192 m de altura', tr: 'St. Louis\'teki 192 m yüksekliğindeki Gateway Arch kemeri', uk: 'Арка Gateway Arch у Сент-Луїсі заввишки 192 м', prs: 'طاق Gateway Arch در سنت لوئیس، یک طاق به بلندی 192 متر', ar: 'قوس البوابة (Gateway Arch) في سانت لويس، قوس ارتفاعه 192 م', zh: '圣路易斯的大拱门，一座高 192 m 的拱' } },
        'schafpferch': { artist: 'Acabashi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Good_Easter,_Essex,_England_-_sheep_on_road_to_ford_over_River_Can_west_of_Good_Easter_village_02.JPG',
            alt: { de: 'Schafe hinter einem Holzzaun', en: 'Sheep behind a wooden fence', es: 'Ovejas detrás de una valla de madera', it: 'Pecore dietro una staccionata di legno', fr: 'Des moutons derrière une clôture en bois', nl: 'Schapen achter een houten hek', pt: 'Ovelhas atrás de uma cerca de madeira', tr: 'Ahşap bir çitin arkasında koyunlar', uk: 'Вівці за дерев’яним парканом', prs: 'گوسفندها پشت یک کتارهٔ چوبی', ar: 'خراف خلف سياج خشبي', zh: '木栅栏后面的羊' } },
        'everest': { artist: 'Vyacheslav Argenberg', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Everest,_Himalayas.jpg',
            alt: { de: 'Der Gipfel des Mount Everest', en: 'The summit of Mount Everest', es: 'La cumbre del Everest', it: 'La vetta dell’Everest', fr: 'Le sommet de l’Everest', nl: 'De top van de Mount Everest', pt: 'O cume do Evereste', tr: 'Everest Dağı\'nın zirvesi', uk: 'Вершина Евересту', prs: 'قلهٔ کوه اورست', ar: 'قمة جبل إيفرست', zh: '珠穆朗玛峰的峰顶' } },
        'eratosthenes': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Eratosthenes.jpg',
            alt: { de: 'Eratosthenes, Kupferstich', en: 'Eratosthenes, engraving', es: 'Eratóstenes, grabado', it: 'Eratostene, incisione', fr: 'Ératosthène, gravure', nl: 'Eratosthenes, kopergravure', pt: 'Eratóstenes, gravura', tr: 'Eratosthenes, bakır gravür', uk: 'Ератосфен, гравюра на міді', prs: 'اراتوستن، کنده‌کاری روی مس', ar: 'إراتوستينس، نقش على النحاس', zh: '埃拉托色尼，铜版画' } },
        'nightingale-rosen': { artist: 'Florence Nightingale', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._(IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002).jpg',
            alt: { de: 'Florence Nightingales Rosendiagramm der Todesursachen im Krimkrieg (1858)', en: 'Florence Nightingale’s rose diagram of the causes of death in the Crimean War (1858)', es: 'El diagrama de rosa de Florence Nightingale sobre las causas de muerte en la guerra de Crimea (1858)', it: 'Il diagramma a rosa di Florence Nightingale sulle cause di morte nella guerra di Crimea (1858)', fr: 'Le diagramme en rose de Florence Nightingale sur les causes de décès pendant la guerre de Crimée (1858)', nl: 'Het rozendiagram van Florence Nightingale met de doodsoorzaken in de Krimoorlog (1858)', pt: 'O diagrama de rosa de Florence Nightingale sobre as causas de morte na Guerra da Crimeia (1858)', tr: 'Florence Nightingale\'in Kırım Savaşı\'ndaki ölüm nedenlerini gösteren gül grafiği (1858)', uk: 'Діаграма-«троянда» Флоренс Найтінгейл про причини смерті в Кримській війні (1858)', prs: 'گراف گلاب فلورنس نایتینگل دربارهٔ سبب‌های مرگ در جنگ کریمه (1858)', ar: 'مخطّط الوردة لفلورنس نايتنغيل لأسباب الوفاة في حرب القرم (1858)', zh: '弗洛伦斯·南丁格尔关于克里米亚战争死亡原因的玫瑰图（1858 年）' } },
        'schickard-rechenuhr': { artist: 'Hughcoil', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:HNF-Schickard-Rechenmaschine.jpg',
            alt: { de: 'Ein Nachbau von Wilhelm Schickards Rechenuhr (1623)', en: 'A replica of Wilhelm Schickard’s calculating clock (1623)', es: 'Una réplica del reloj calculador de Wilhelm Schickard (1623)', it: 'Una replica dell’orologio calcolatore di Wilhelm Schickard (1623)', fr: 'Une réplique de l’horloge à calculer de Wilhelm Schickard (1623)', nl: 'Een replica van de rekenklok van Wilhelm Schickard (1623)', pt: 'Uma réplica do relógio de calcular de Wilhelm Schickard (1623)', tr: 'Wilhelm Schickard\'ın hesap saatinin bir kopyası (1623)', uk: 'Копія лічильного годинника Вільгельма Шиккарда (1623)', prs: 'نمونهٔ بازسازی‌شدهٔ ساعت حساب ویلهلم شیکارد (1623)', ar: 'نسخة مُعاد بناؤها من ساعة الحساب لفيلهلم شيكارد (1623)', zh: '威廉·席卡德计算钟（1623 年）的复制品' } },
        'konservendose': { artist: 'Rainer Zenz', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Konservendose-1.jpg',
            alt: { de: 'Eine Konservendose, ein Kreiszylinder aus Blech', en: 'A tin can, a circular cylinder made of sheet metal', es: 'Una lata de conserva, un cilindro circular de hojalata', it: 'Una lattina, un cilindro circolare di latta', fr: 'Une boîte de conserve, un cylindre de révolution en fer-blanc', nl: 'Een conservenblik, een cilinder van blik', pt: 'Uma lata de conserva, um cilindro circular de chapa', tr: 'Bir konserve kutusu, tenekeden bir dik dairesel silindir', uk: 'Консервна банка — круговий циліндр із бляхи', prs: 'یک قوطی کنسرو، یک استوانهٔ دایره‌ای از جست', ar: 'علبة معلّبات، أسطوانة دائرية من الصفيح', zh: '一个罐头，一个用铁皮做的圆柱' } },
        // mathe6 (2026-10-27)
        'rhind-papyrus': { artist: 'Ahmes', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Rhind_papyrus,_problem_79.jpg',
            alt: { de: 'Ein Ausschnitt aus dem Papyrus Rhind', en: 'A section of the Rhind Papyrus', es: 'Un fragmento del papiro Rhind', it: 'Un frammento del papiro di Rhind', fr: 'Un fragment du papyrus Rhind', nl: 'Een stuk van de papyrus Rhind', pt: 'Um excerto do papiro de Rhind', tr: 'Rhind Papirüsü\'nden bir bölüm', uk: 'Фрагмент папірусу Ринда', prs: 'قسمتی از پاپیروس ریند', ar: 'جزء من بردية رايند', zh: '莱因德纸草书的一部分' } },
        'wetterhuette': { artist: 'Chinchu.c', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Weather_station_at_Nagwain.jpg',
            alt: { de: 'Eine Wetterhütte, in der das Thermometer im Schatten misst', en: 'A Stevenson screen, where the thermometer measures in the shade', es: 'Una garita meteorológica, donde el termómetro mide a la sombra', it: 'Una capannina meteorologica, dove il termometro misura all’ombra', fr: 'Un abri météorologique, où le thermomètre mesure à l’ombre', nl: 'Een weerhut waarin de thermometer in de schaduw meet', pt: 'Um abrigo meteorológico, onde o termómetro mede à sombra', tr: 'Termometrenin gölgede ölçüm yaptığı bir meteoroloji kulübesi', uk: 'Метеорологічна будка, у якій термометр вимірює температуру в тіні', prs: 'یک خانهٔ هواشناسی که در آن ترمامتر در سایه اندازه می‌کند', ar: 'كوخ أرصاد جوية يقيس فيه مقياس الحرارة في الظل', zh: '百叶箱：温度计在阴凉处测量温度' } },
        'nil-aus-dem-all': { artist: 'NASA Johnson Space Center', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:ISS040-E-105769_-_View_of_Egypt.jpg',
            alt: { de: 'Das Niltal und das Nildelta von der Raumstation ISS aus gesehen', en: 'The Nile valley and delta seen from the ISS', es: 'El valle y el delta del Nilo vistos desde la ISS', it: 'La valle e il delta del Nilo visti dalla ISS', fr: 'La vallée et le delta du Nil vus depuis l’ISS', nl: 'Het Nijldal en de Nijldelta, gezien vanuit het ruimtestation ISS', pt: 'O vale e o delta do Nilo vistos da Estação Espacial Internacional (ISS)', tr: 'Uluslararası Uzay İstasyonu ISS\'ten görülen Nil vadisi ve Nil deltası', uk: 'Долина й дельта Нілу з Міжнародної космічної станції', prs: 'درهٔ نیل و دلتای نیل از ایستگاه فضایی بین‌المللی دیده شده', ar: 'وادي النيل ودلتا النيل كما يُريان من محطة الفضاء الدولية', zh: '从国际空间站看到的尼罗河谷和尼罗河三角洲' } },
        'hanoi': { artist: 'Bin im Garten', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:T%C3%BCrme_von_Hanoi_in_Bremen_7024.JPG',
            alt: { de: 'Ein Turm von Hanoi aus Holz', en: 'A wooden Tower of Hanoi', es: 'Una torre de Hanói de madera', it: 'Una torre di Hanoi in legno', fr: 'Une tour de Hanoï en bois', nl: 'Een houten toren van Hanoi', pt: 'Uma Torre de Hanói de madeira', tr: 'Tahtadan bir Hanoi kulesi', uk: 'Дерев’яна Ханойська вежа', prs: 'یک برج هانوی از چوب', ar: 'برج هانوي من الخشب', zh: '木制的汉诺塔' } },
        'fuenfzehnerspiel': { artist: 'Sam Loyd', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Sam_Loyd_-_The_14-15_Puzzle_in_Puzzleland.jpg',
            alt: { de: 'Sam Loyds Zeichnung zum Fünfzehnerspiel', en: 'Sam Loyd’s drawing of the 15 puzzle', es: 'El dibujo de Sam Loyd sobre el juego del 15', it: 'Il disegno di Sam Loyd sul gioco del 15', fr: 'Le dessin de Sam Loyd sur le taquin', nl: 'De tekening van Sam Loyd bij de vijftienpuzzel', pt: 'O desenho de Sam Loyd do jogo dos quinze', tr: 'Sam Loyd\'un 15 bulmacası için yaptığı çizim', uk: 'Малюнок Сема Лойда до гри «П’ятнашки»', prs: 'رسم سم لوید برای بازی پانزده', ar: 'رسم سام لويد للعبة الخمسة عشر', zh: '萨姆·劳埃德为十五数字推盘画的图' } },
        // mathe7 (2026-10-27)
        'kairo-parkett': { artist: 'Harry Princeton', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Cairo_Pentagonal_Tiling_in_Copenhagen_DM.jpg',
            alt: { de: 'Ein Fußboden mit Kairo-Parkett aus Fünfecken in Kopenhagen', en: 'A floor with a Cairo pentagonal tiling in Copenhagen', es: 'Un suelo con el teselado de El Cairo de pentágonos en Copenhague', it: 'Un pavimento con la tassellatura del Cairo a pentagoni a Copenaghen', fr: 'Un sol pavé de pentagones du Caire à Copenhague', nl: 'Een vloer met een Caïro-vlakvulling van vijfhoeken in Kopenhagen', pt: 'Um pavimento com a pavimentação do Cairo, de pentágonos, em Copenhaga', tr: 'Kopenhag\'da beşgenlerden oluşan Kahire süslemesiyle döşenmiş bir zemin', uk: 'Підлога з каїрським паркетом із п’ятикутників у Копенгагені', prs: 'یک فرش زمین با کاشی‌کاری قاهره از پنج‌ضلعی‌ها در کوپنهاگن', ar: 'أرضية مبلّطة بخماسيات «تبليط القاهرة» في كوبنهاغن', zh: '哥本哈根一处用五边形“开罗密铺”铺成的地面' } },
        // mathe8 (2026-10-27)
        'zapfsaeule': { artist: 'Rama', license: 'CC BY-SA 2.0 fr', page: 'https://commons.wikimedia.org/wiki/File:Petrol_pump_mp3h0355.jpg',
            alt: { de: 'Ein Auto wird an der Zapfsäule getankt', en: 'A car being filled up at a petrol pump', es: 'Un coche repostando en un surtidor', it: 'Un’auto al distributore di benzina', fr: 'Une voiture fait le plein à la pompe', nl: 'Een auto wordt getankt bij de pomp', pt: 'Um carro a abastecer numa bomba de gasolina', tr: 'Akaryakıt pompasında yakıt alan bir araba', uk: 'Автомобіль заправляють біля паливної колонки', prs: 'یک موتر در تانک تیل پترول می‌گیرد', ar: 'سيارة تُملأ بالوقود عند مضخة البنزين', zh: '一辆汽车在加油机旁加油' } },
        'baldwin-street': { artist: 'Mark Oliver Dittrich', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Baldwin_Street_High_Resolution_Upwards_Look.jpg',
            alt: { de: 'Die Baldwin Street in Dunedin, Neuseeland, eine der steilsten Straßen der Welt', en: 'Baldwin Street in Dunedin, New Zealand, one of the steepest streets in the world', es: 'Baldwin Street en Dunedin, Nueva Zelanda, una de las calles más empinadas del mundo', it: 'Baldwin Street a Dunedin, in Nuova Zelanda, una delle strade più ripide del mondo', fr: 'Baldwin Street à Dunedin, en Nouvelle-Zélande, l’une des rues les plus raides du monde', nl: 'De Baldwin Street in Dunedin, Nieuw-Zeeland, een van de steilste straten ter wereld', pt: 'A Baldwin Street, em Dunedin, na Nova Zelândia, uma das ruas mais íngremes do mundo', tr: 'Dunedin\'deki (Yeni Zelanda) Baldwin Street, dünyanın en dik sokaklarından biri', uk: 'Болдвін-стріт у Данідіні, Нова Зеландія, — одна з найкрутіших вулиць світу', prs: 'سرک بالدوین در شهر دنیدن، نیوزیلند، یکی از سرک‌های بسیار سرازیر جهان', ar: 'شارع بالدوين في مدينة دنيدن في نيوزيلندا، من أشد شوارع العالم انحدارًا', zh: '新西兰达尼丁的鲍德温街，世界上最陡的街道之一' } },
        'muenzstapel': { artist: 'Dori', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Stack_of_coins_0214(cropped).jpg',
            alt: { de: 'Stapel aus Münzen', en: 'Stacks of coins', es: 'Pilas de monedas', it: 'Pile di monete', fr: 'Des piles de pièces de monnaie', nl: 'Stapels munten', pt: 'Pilhas de moedas', tr: 'Madeni para yığınları', uk: 'Стовпчики монет', prs: 'ستون‌هایی از سکه‌ها', ar: 'أكوام من القطع النقدية', zh: '一摞摞硬币' } },
        'kettenblatt': { artist: 'Petar Milošević', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bicycle_crankset_Shimano_105_R7000_(chainring_50-34,_length_172.5mm,_11_speed).jpg',
            alt: { de: 'Die Kurbel mit den Kettenblättern eines Rennrads', en: 'The crankset with the chainrings of a racing bike', es: 'La biela con los platos de una bicicleta de carretera', it: 'La guarnitura con le corone di una bici da corsa', fr: 'Le pédalier avec les plateaux d’un vélo de course', nl: 'De crank met de kettingbladen van een racefiets', pt: 'A pedaleira com os pratos de uma bicicleta de estrada', tr: 'Bir yarış bisikletinin aynakol ve zincir dişlileri', uk: 'Шатуни з передніми зірочками шосейного велосипеда', prs: 'دستهٔ پایدل با چرخ‌دنده‌های یک بایسکل مسابقه', ar: 'ذراع الدوّاسة مع التروس الأمامية لدراجة سباق', zh: '公路自行车的曲柄和牙盘' } },
        'draisine': { artist: 'Daderot', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Draisine_or_Laufmaschine,_c._1820_-_Kurpf%C3%A4lzisches_Museum_der_Stadt_Heidelberg_-_Heidelberg,_Germany_-_DSC01526.jpg',
            alt: { de: 'Eine Laufmaschine nach Karl Drais (um 1820)', en: 'A running machine after Karl Drais (around 1820)', es: 'Una máquina andante de Karl Drais (hacia 1820)', it: 'Una draisina di Karl Drais (intorno al 1820)', fr: 'Une draisienne de Karl Drais (vers 1820)', nl: 'Een loopfiets naar Karl Drais (rond 1820)', pt: 'Uma draisiana segundo Karl Drais (cerca de 1820)', tr: 'Karl Drais\'in modeline göre bir koşu makinesi (1820 dolayları)', uk: '«Машина для бігу» за зразком Карла Драйса (близько 1820 року)', prs: 'یک ماشین دویدن به شیوهٔ کارل درایس (حدود 1820)', ar: 'آلة جري على طراز كارل درايس (نحو 1820)', zh: '仿照卡尔·德莱斯设计的滑跑车（约 1820 年）' } },
        // mathe9 (2026-10-27)
        'pilatusbahn': { artist: 'Maria Feofilova', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pilatus_railway_train.jpg',
            alt: { de: 'Die Pilatusbahn, die steilste Zahnradbahn der Welt', en: 'The Pilatus Railway, the steepest cogwheel railway in the world', es: 'El tren del Pilatus, el tren de cremallera más empinado del mundo', it: 'La ferrovia del Pilatus, la ferrovia a cremagliera più ripida del mondo', fr: 'Le chemin de fer du Pilate, le train à crémaillère le plus raide du monde', nl: 'De Pilatusbahn, de steilste tandradbaan ter wereld', pt: 'O comboio do Pilatus, o comboio de cremalheira mais íngreme do mundo', tr: 'Dünyanın en dik dişli demiryolu Pilatusbahn', uk: 'Пілатусбан — найкрутіша зубчаста залізниця світу', prs: 'ریل پیلاتوس، تیزترین ریل دندانه‌دار جهان', ar: 'قطار بيلاتوس، أشدّ قطار مسنّن انحدارًا في العالم', zh: '皮拉图斯山铁路，世界上最陡的齿轨铁路' } },
        'fernsehturm': { artist: 'Arild Vågen', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Berliner_Fernsehturm_November_2013.jpg',
            alt: { de: 'Der Berliner Fernsehturm mit seiner Kugel', en: 'The Berlin TV Tower with its sphere', es: 'La torre de televisión de Berlín con su esfera', it: 'La torre della televisione di Berlino con la sua sfera', fr: 'La tour de télévision de Berlin avec sa sphère', nl: 'De televisietoren van Berlijn met zijn bol', pt: 'A torre de televisão de Berlim com a sua esfera', tr: 'Küresiyle birlikte Berlin Televizyon Kulesi', uk: 'Берлінська телевежа з її кулею', prs: 'برج تلویزیون برلین با کرهٔ آن', ar: 'برج التلفزيون في برلين مع كرته', zh: '柏林电视塔和它的球体' } },
        'fibonacci': { artist: 'Stefano Stabile', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Camposanto_monumentale_di_Pisa_-_Leonardo_Fibonacci_-_002.JPG',
            alt: { de: 'Das Denkmal für Leonardo Fibonacci im Camposanto von Pisa', en: 'The statue of Leonardo Fibonacci in the Camposanto of Pisa', es: 'La estatua de Leonardo Fibonacci en el Camposanto de Pisa', it: 'La statua di Leonardo Fibonacci nel Camposanto di Pisa', fr: 'La statue de Leonardo Fibonacci au Camposanto de Pise', nl: 'Het standbeeld van Leonardo Fibonacci op de Camposanto in Pisa', pt: 'A estátua de Leonardo Fibonacci no Camposanto de Pisa', tr: 'Pisa\'daki Camposanto\'da Leonardo Fibonacci\'nin heykeli', uk: 'Пам’ятник Леонардо Фібоначчі на цвинтарі Кампосанто в Пізі', prs: 'مجسمهٔ لئوناردو فیبوناچی در قبرستان کامپوسانتوی پیزا', ar: 'تمثال ليوناردو فيبوناتشي في مقبرة كامبوسانتو في بيزا', zh: '比萨纪念墓园里的列奥纳多·斐波那契纪念像' } },
        // mathe10 (2026-10-27)
        'pavillon': { artist: 'Leutha', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Wooden_Gazebo,_Holy_Wells_Park,_Ipswich.jpg',
            alt: { de: 'Ein Pavillon mit vieleckigem Dach in einem Park', en: 'A pavilion with a polygonal roof in a park', es: 'Un pabellón con tejado poligonal en un parque', it: 'Un padiglione con tetto poligonale in un parco', fr: 'Un kiosque au toit polygonal dans un parc', nl: 'Een paviljoen met een veelhoekig dak in een park', pt: 'Um pavilhão com telhado poligonal num parque', tr: 'Bir parkta çokgen çatılı bir çardak', uk: 'Альтанка з багатокутним дахом у парку', prs: 'یک سایبان با بام چندضلعی در یک پارک', ar: 'جوسق بسقف مضلّع في حديقة عامة', zh: '公园里一座多边形屋顶的凉亭' } },
        'heron': { artist: 'Wellcome Collection', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hero_of_Alexandria_Wellcome_M0004255.jpg',
            alt: { de: 'Heron von Alexandria, Kupferstich', en: 'Hero of Alexandria, engraving', es: 'Herón de Alejandría, grabado', it: 'Erone di Alessandria, incisione', fr: 'Héron d’Alexandrie, gravure', nl: 'Heron van Alexandrië, kopergravure', pt: 'Heron de Alexandria, gravura em cobre', tr: 'İskenderiyeli Heron, bakır gravür', uk: 'Герон Александрійський, гравюра', prs: 'هرون اسکندرانی، کنده‌کاری روی مس', ar: 'هيرون السكندري، نقش على النحاس', zh: '亚历山大的海伦，版画' } },
        'eimer': { artist: 'DracoEssentialis', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Metal_bucket_with_weed_and_pipes.jpg',
            alt: { de: 'Ein Blecheimer, ein Kegelstumpf', en: 'A metal bucket, a truncated cone', es: 'Un cubo de metal, un tronco de cono', it: 'Un secchio di metallo, un tronco di cono', fr: 'Un seau en métal, un tronc de cône', nl: 'Een blikken emmer, een afgeknotte kegel', pt: 'Um balde de chapa, um tronco de cone', tr: 'Teneke bir kova, bir kesik koni', uk: 'Металеве відро — зрізаний конус', prs: 'یک سطل حلبی، یک مخروط ناقص', ar: 'سطل من الصفيح، مخروط ناقص', zh: '一个金属桶，形状是圆台' } },
        'ampel': { artist: 'Kevin Payravi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:LED_traffic_light_on_red.jpg',
            alt: { de: 'Eine Verkehrsampel', en: 'A traffic light', es: 'Un semáforo', it: 'Un semaforo', fr: 'Un feu de circulation', nl: 'Een verkeerslicht', pt: 'Um semáforo', tr: 'Bir trafik lambası', uk: 'Світлофор', prs: 'یک چراغ ترافیک', ar: 'إشارة مرور ضوئية', zh: '一盏交通信号灯' } },
        'klavierstimmer': { artist: 'Onascout', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Piano_Tuning_Hammer_and_Mutes.jpg',
            alt: { de: 'Ein Stimmhammer an den Stimmwirbeln eines Klaviers', en: 'A tuning hammer on the tuning pins of a piano', es: 'Una llave de afinar en las clavijas de un piano', it: 'Una chiave d’accordatura sui piroli di un pianoforte', fr: 'Une clé d’accord sur les chevilles d’un piano', nl: 'Een stemhamer op de stempennen van een piano', pt: 'Uma chave de afinar nas cravelhas de um piano', tr: 'Bir piyanonun akort pimleri üzerinde bir akort anahtarı', uk: 'Настроювальний ключ на кілках піаніно', prs: 'یک چکش کوک روی میخ‌های کوک یک پیانو', ar: 'مفتاح ضبط على أوتاد الضبط في بيانو', zh: '钢琴弦轴上的一把调音扳手' } },
        // print only, for the white space at the foot of a page (luecken, vorn below; Doc's Letter proof 28.10.2026)
        'schrammsteine-panorama': { artist: 'Norbert Kaiser', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Papststein_-_Blick_auf_die_Schrammsteine_und_den_Gro%C3%9Fen_Winterberg_(01-2).jpg',
            alt: { de: 'Nationalpark Sächsische Schweiz: Blick vom Papststein auf die Schrammsteine und den Großen Winterberg', en: 'Saxon Switzerland National Park: the Schrammsteine rocks and the Großer Winterberg, seen from the Papststein', es: 'Parque Nacional de la Suiza Sajona: las rocas Schrammsteine y el Großer Winterberg vistos desde el Papststein', it: 'Parco nazionale della Svizzera Sassone: le rocce Schrammsteine e il Großer Winterberg visti dal Papststein', fr: 'Parc national de la Suisse saxonne : les rochers des Schrammsteine et le Großer Winterberg vus du Papststein', prs: 'پارک ملی سویس زاکسن: منظره از کوه پاپستاین به سوی صخره‌های شرام‌شتاینه و کوه بزرگ وینتربرگ' } },
        'gutenberg-presse': { artist: 'International Printing Museum', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Gutenberg_press.png',
            alt: { de: 'Um 1450 druckt Gutenberg mit beweglichen Lettern – ein Nachbau seiner Presse', en: 'Around 1450 Gutenberg prints with movable type – a replica of his press', es: 'Hacia 1450 Gutenberg imprime con tipos móviles: una réplica de su prensa', it: 'Verso il 1450 Gutenberg stampa con caratteri mobili: una replica del suo torchio', fr: 'Vers 1450, Gutenberg imprime avec des caractères mobiles : une réplique de sa presse', prs: 'در حدود 1450 گوتنبرگ با حروف متحرک چاپ می‌کند – یک نمونهٔ بازسازی‌شدهٔ ماشین چاپ او' } },
        'amman-buchherstellung': { artist: 'Jost Amman', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:German_book-trade_in_the_16th_century.jpg',
            alt: { de: 'Bücher machen wie zu Gutenbergs Zeit: Papiermacher, Buchdrucker, Buchbinder (Jost Amman, 1568). Damals blieb ein Buch, wie es gedruckt war – dieses lebt online weiter.', en: 'Making books as in Gutenberg’s day: papermaker, printer, bookbinder (Jost Amman, 1568). Back then a book stayed as it was printed – this one lives on online.', es: 'Hacer libros como en tiempos de Gutenberg: papelero, impresor, encuadernador (Jost Amman, 1568). Entonces un libro quedaba tal como se imprimía; este sigue vivo en línea.', it: 'Fare libri come ai tempi di Gutenberg: cartaio, tipografo, legatore (Jost Amman, 1568). Allora un libro restava com’era stampato: questo continua a vivere online.', fr: 'Faire des livres comme au temps de Gutenberg : papetier, imprimeur, relieur (Jost Amman, 1568). Autrefois, un livre restait tel qu’il était imprimé ; celui-ci continue de vivre en ligne.', prs: 'ساختن کتاب در زمان گوتنبرگ: کاغذساز، چاپگر، صحاف (یوست آمان، 1568). آن زمان کتاب همان‌طور می‌ماند که چاپ شده بود – این کتاب آنلاین به زندگی خود ادامه می‌دهد.' } },
        'leibniz-rechenmaschine': { artist: 'Eremeev', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Rechenmaschine_von_Leibniz_(Nachbau)_09.jpg',
            alt: { de: 'Die Rechenmaschine von Leibniz (um 1690) beherrschte schon alle vier Grundrechenarten – ein Nachbau', en: 'Leibniz’s calculating machine (around 1690) could already do all four basic operations – a replica', es: 'La calculadora de Leibniz (hacia 1690) ya dominaba las cuatro operaciones básicas: una réplica', it: 'La calcolatrice di Leibniz (verso il 1690) sapeva già fare le quattro operazioni: una replica', fr: 'La machine à calculer de Leibniz (vers 1690) maîtrisait déjà les quatre opérations : une réplique' } },
        'babbage-differenzmaschine': { artist: 'Geni', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Babbage_Difference_Engine.jpg',
            alt: { de: 'Charles Babbages Differenzmaschine Nr. 2, 1991 nach seinen Plänen gebaut (Science Museum London)', en: 'Charles Babbage’s Difference Engine No. 2, built to his plans in 1991 (Science Museum, London)', es: 'La máquina diferencial n.º 2 de Charles Babbage, construida en 1991 según sus planos (Science Museum, Londres)', it: 'La macchina differenziale n. 2 di Charles Babbage, costruita nel 1991 secondo i suoi progetti (Science Museum, Londra)', fr: 'La machine à différences n° 2 de Charles Babbage, construite en 1991 d’après ses plans (Science Museum, Londres)' } },
        'al-khwarizmi': { artist: 'DierkA', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Muhammad_ibn_Musa_al-Khwarizmi.jpg',
            alt: { de: 'Al-Chwarizmi, Denkmal in Usbekistan: Sein Buch über das Lösen von Gleichungen gab der Algebra ihren Namen', en: 'Al-Khwarizmi, a monument in Uzbekistan: his book on solving equations gave algebra its name', es: 'Al-Juarismi, monumento en Uzbekistán: su libro sobre la resolución de ecuaciones dio nombre al álgebra', it: 'Al-Khwarizmi, monumento in Uzbekistan: il suo libro sulla risoluzione delle equazioni ha dato il nome all’algebra', fr: 'Al-Khwârizmî, monument en Ouzbékistan : son livre sur la résolution des équations a donné son nom à l’algèbre' } },
        'galton': { artist: 'Charles Wellington Furse', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Sir_Francis_Galton_by_Charles_Wellington_Furse.jpg',
            alt: { de: 'Francis Galton prägte den Begriff Regression (Gemälde von Charles Wellington Furse)', en: 'Francis Galton coined the term regression (painting by Charles Wellington Furse)', es: 'Francis Galton acuñó el término regresión (retrato de Charles Wellington Furse)', it: 'Francis Galton coniò il termine regressione (ritratto di Charles Wellington Furse)', fr: 'Francis Galton a créé le terme de régression (portrait par Charles Wellington Furse)', nl: 'Francis Galton bedacht het begrip regressie (schilderij van Charles Wellington Furse)', pt: 'Francis Galton criou o termo regressão (retrato de Charles Wellington Furse)', tr: 'Regresyon kavramını ortaya atan Francis Galton (Charles Wellington Furse\'ün tablosu)', prs: 'فرانسیس گالتن اصطلاح رگرسیون را ساخت (نقاشی از چارلز ولینگتن فرس)', ar: 'فرانسيس غالتون، الذي صاغ مصطلح الانحدار (لوحة للرسام تشارلز ولينغتون فيرس)', zh: '弗朗西斯·高尔顿提出了“回归”这个概念（查尔斯·韦林顿·弗斯绘）' } },
        'napier-logarithmen': { artist: '', license: 'public domain', page: 'https://commons.wikimedia.org/wiki/File:Mirifici_Logarithmorum_canonis_Descriptio.jpg',
            alt: { de: 'John Napier erfand die Logarithmen: das Titelblatt seiner Tafel, Edinburgh 1614', en: 'John Napier invented logarithms: the title page of his table, Edinburgh 1614', es: 'John Napier inventó los logaritmos: la portada de su tabla, Edimburgo 1614', it: 'John Napier inventò i logaritmi: il frontespizio della sua tavola, Edimburgo 1614', fr: 'John Napier a inventé les logarithmes : la page de titre de sa table, Édimbourg 1614', nl: 'John Napier vond de logaritmen uit: het titelblad van zijn tafel, Edinburgh 1614', tr: 'Logaritmayı John Napier buldu: tablosunun kapak sayfası, Edinburgh 1614', prs: 'جان نپیر لوگاریتم‌ها را اختراع کرد: صفحهٔ عنوان جدول او، ادینبرا 1614', zh: '约翰·纳皮尔发明了对数：他的对数表的扉页，爱丁堡，1614 年' } },
        'autobahnkreuz': { artist: 'HaSe', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Autobahnkreuz_F%C3%BCrth-Erlangen_Luftaufnahme_(2019).jpg',
            alt: { de: 'Das Autobahnkreuz Fürth/Erlangen: Geraden, Kurven und Übergänge – Graphen aus Beton', en: 'The Fürth/Erlangen motorway interchange: straight lines, curves and transitions – graphs in concrete', es: 'El nudo de autopistas de Fürth/Erlangen: rectas, curvas y transiciones, gráficas de hormigón', it: 'Lo svincolo autostradale di Fürth/Erlangen: rette, curve e raccordi, grafici di cemento', fr: 'L’échangeur autoroutier de Fürth/Erlangen : droites, courbes et raccords, des graphes en béton', nl: 'Het knooppunt Fürth/Erlangen: rechte stukken, bochten en overgangen, grafieken van beton', pt: 'O nó de autoestradas de Fürth/Erlangen: retas, curvas e transições – gráficos de betão', tr: 'Fürth/Erlangen otoyol kavşağı: doğrular, eğriler ve geçişler – betondan grafikler', prs: 'چهارراه شاهراه فورت/ارلانگن: خط‌های مستقیم، منحنی‌ها و اتصال‌ها – گراف‌هایی از کانکریت', ar: 'تقاطع الطرق السريعة فورت/إرلانغن: مستقيمات ومنحنيات ووصلات انتقال – تمثيلات بيانية من الخرسانة', zh: '菲尔特/埃尔朗根高速公路立交桥：直线、曲线和过渡段——混凝土做成的函数图象' } },
        'springender-ball': { artist: 'Michael Maggs, Richard Bartz', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bouncing_ball_strobe_edit.jpg',
            alt: { de: 'Ein springender Ball, 25-mal pro Sekunde fotografiert: Jeder Sprung ist eine Parabel', en: 'A bouncing ball, photographed 25 times a second: every bounce is a parabola', es: 'Una pelota que bota, fotografiada 25 veces por segundo: cada bote es una parábola', it: 'Una palla che rimbalza, fotografata 25 volte al secondo: ogni rimbalzo è una parabola', fr: 'Une balle qui rebondit, photographiée 25 fois par seconde : chaque rebond est une parabole', nl: 'Een stuiterende bal, 25 keer per seconde gefotografeerd: elke sprong is een parabool', pt: 'Uma bola a saltar, fotografada 25 vezes por segundo: cada salto é uma parábola', tr: 'Saniyede 25 kez fotoğraflanmış zıplayan bir top: Her sıçrama bir paraboldür', prs: 'یک توپ جهنده که 25 بار در ثانیه از آن عکس گرفته شده است: هر جهش یک پارابول است', ar: 'كرة تقفز، مصوّرة 25 مرة في الثانية: كل قفزة قطع مكافئ', zh: '一个弹跳的球，每秒拍摄 25 次：每一次弹跳都是一条抛物线' } }
    },
    books: {
        // the training book (01.11.2026): only photos with a real link to their task, in the task's own opening text
        pruefung: {
            'abi-ueberblick.html': [{ foto: 'geodreieck', at: '#aufbau .b-box .b-text', put: 'in', w: 34 }],
            'abi-analysis.html': [{ foto: 'kaffee', at: '#a3 > .b-text', put: 'in', w: 28 }],
            'abi-analysis-lk.html': [{ foto: 'stimmgabel-kurven', at: '#a2 > .b-text', put: 'in', w: 32 }],
            'abi-integral.html': [{ foto: 'solardach', at: '#a3 > .b-text', put: 'in', w: 32 }],
            'abi-extremwert.html': [{ foto: 'konservendose', at: '#a2 > .b-text', put: 'in', w: 26 }],
            'abi-modellieren.html': [{ foto: 'achterbahn', at: '#a2 > .b-text', put: 'in', w: 32 }],
            'abi-geometrie.html': [{ foto: 'baumschatten', at: '#a3 > .b-text', put: 'in', w: 30 }],
            'abi-geometrie-lk.html': [{ foto: 'giebeldach', at: '#a1 > .b-text', put: 'in', w: 28 }],
            'abi-matrizen.html': [{ foto: 'abfuellanlage', at: '#a1 > .b-text', put: 'in', w: 28 }],
            'abi-leontief.html': [{ foto: 'zahnraeder', at: '#a1 > .b-text', put: 'in', w: 28 }],
            'abi-stochastik.html': [{ foto: 'bingokugeln', at: '#a2 > .b-text', put: 'in', w: 28 }],
            'abi-erwartungswert.html': [{ foto: 'murmeln', at: '#a1 > .b-text', put: 'in', w: 26 }, { foto: 'gluecksrad-kind', at: '#a2 > .b-text', put: 'in', w: 30 }],
            'abi-simulation.html': [{ foto: 'pavillon', at: '#a2 > .b-text', put: 'in', w: 30 }, { foto: 'karton', at: '#a3 > .b-text', put: 'in', w: 24 }],
            'blf-ueberblick.html': [{ foto: 'stoppuhr', at: '#aufbau .b-box .b-text', put: 'in', w: 30 }],
            'blf-teila.html': [{ foto: 'gluecksrad-kind', at: '#a3 > .b-text', put: 'in', w: 30 }],
            'blf-teila2.html': [{ foto: 'zahlenschloss', at: '#a1 > .b-text', put: 'in', w: 28 }],
            'blf-funktionen.html': [{ foto: 'wasserbogen', at: '#a3 > .b-text', put: 'in', w: 32 }],
            'blf-wachstum.html': [{ foto: 'riesenrad-wien', at: '#a2 > .b-text', put: 'in', w: 30 }, { foto: 'tee', at: '#a3 > .b-text', put: 'in', w: 26 }],
            'blf-trigonometrie.html': [{ foto: 'vermessungspfeiler', at: '#a2 > .b-text', put: 'in', w: 28 }, { foto: 'fernsehturm', at: '#a3 > .b-text', put: 'in', w: 26 }],
            'blf-koerper.html': [{ foto: 'keimlinge', at: '#a1 > .b-text', put: 'in', w: 28 }, { foto: 'louvre-pyramide', at: '#a2 > .b-text', put: 'in', w: 32 }],
            'blf-stochastik.html': [{ foto: 'fahrraeder-schule', at: '#a1 > .b-text', put: 'in', w: 30 }, { foto: 'zwei-rote-wuerfel', at: '#a3 > .b-text', put: 'in', w: 26 }],
            'blf-simulation.html': [{ foto: 'rutsche', at: '#a3 > .b-text', put: 'in', w: 26 }]
        },
        mathe11: {
            'lb1.html': [
                { foto: 'wuerfel-spieltisch', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'gluecksrad-kind', at: '#le1 .b-einstieg', put: 'in', w: 32, pos: '50% 28%' },
                { foto: 'fahrraeder-schule', at: '#le2 .b-einstieg', put: 'in', w: 36 },
                { foto: 'schnelltest', at: '#erkundungen .b-erk:last-child > .b-text', put: 'in', w: 40 },     // "Positiv – und trotzdem gesund?"
                { foto: 'zwei-rote-wuerfel', at: '#le3 .b-einstieg', put: 'in', w: 32 },
                { foto: 'zicklein', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb2.html': [
                { foto: 'taxi-koeln', at: '#le1 .b-einstieg', put: 'in', w: 28, pos: '50% 62%' },
                { foto: 'diophantos', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb3-1.html': [
                { foto: 'thermometer', at: '#le1 .b-einstieg', put: 'in', w: 26, pos: '50% 40%' }
            ],
            'lb3-2.html': [
                { foto: 'kerze', at: '#le1 .b-einstieg', put: 'in', w: 28, pos: '50% 45%' },
                { foto: 'sparglas', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'sonnenblume', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb3-3.html': [
                { foto: 'muengstener-bruecke', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'basketball-wurf', at: '#le3 .b-einstieg', put: 'in', w: 34 },
                { foto: 'galilei-fallrinne', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 },
                // the chapter ended with three link cards and a white half page (KDP proof p. 54, Doc: "Foto, klar!")
                { foto: 'wasserbogen', at: '#test > .b-labs', put: 'after', wide: true }
            ],
            'lb3-4.html': [
                { foto: 'riesenrad-wien', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'stimmgabel-kurven', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ],
            'lb3-5.html': [
                { foto: 'tee', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb3-6.html': [
                { foto: 'rechenschieber', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'fliesen', at: '#le1 .b-einstieg', put: 'in', w: 26 }
            ],
            'lb3-7.html': [
                { foto: 'achterbahn', at: '#auftakt .b-hero', put: 'after', wide: true }
            ],
            'lb4.html': [
                { foto: 'kinosaal', at: '#le1 .b-einstieg', put: 'in', w: 34 },
                { foto: 'fachwerkbruecke', at: '#le4 .b-einstieg', put: 'in', w: 34 }
            ],
            'wb3.html': [
                { foto: 'monte-carlo', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'hotelflur', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ]
        },
        mathe12: {
            'lb1-1.html': [
                { foto: 'schulbus', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'justitia', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 18%' }
            ],
            'lb1-2.html': [
                { foto: 'gluecksrad-kind', at: '#le2 .b-einstieg', put: 'in', w: 32, pos: '50% 28%' },
                { foto: 'winterpalast', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ],
            'lb1-3.html': [
                { foto: 'widerstaende', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'galtonbrett', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb2-1.html': [
                { foto: 'kaffee', at: '#le1 .b-einstieg', put: 'in', w: 26 },
                { foto: 'schildkroete', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb2-2.html': [
                { foto: 'tacho', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'newton', at: '#exkursion .b-row > .b-text', put: 'in', w: 32, pos: '50% 30%' }
            ],
            'lb2-3.html': [
                { foto: 'euler', at: '#exkursion .b-row > .b-text', put: 'in', w: 30, pos: '50% 25%' }
            ],
            'lb2-4.html': [
                { foto: 'alpenpanorama', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'fermat', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 22%' }
            ],
            'lb2-5.html': [
                { foto: 'rad-am-pass', at: '#le3 .b-einstieg', put: 'in', w: 34 }
            ],
            'lb2-6.html': [
                { foto: 'karton', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'dido-karthago', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ],
            'lb5-1.html': [
                { foto: 'drohne', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb5-2.html': [
                { foto: 'rechenzentrum', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ]
        },
        mathe13: {
            'lb3-1.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb3-2.html': [
                { foto: 'tacho', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'barrow', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 30%' }
            ],
            'lb3-3.html': [
                { foto: 'feldermosaik', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 30, pos: '50% 30%' }
            ],
            'lb3-4.html': [
                { foto: 'thermometer', at: '#le2 .b-einstieg', put: 'in', w: 26, pos: '50% 40%' },
                { foto: 'weinfaesser', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb4-1.html': [
                { foto: 'wahlurne', at: '#le1 .b-einstieg', put: 'in', w: 34 },
                { foto: 'verpackung', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb4-2.html': [
                { foto: 'muenzwurf', at: '#le1 .b-einstieg', put: 'in', w: 26, pos: '50% 30%' },
                { foto: 'zwei-rote-wuerfel', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'milchtee', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'wp1-1.html': [
                { foto: 'drohne', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'glasfassade', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'descartes', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'wp1-2.html': [
                { foto: 'buntstifte', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'raytracing', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'wp1-3.html': [
                { foto: 'louvre-pyramide', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb6.html': [
                { foto: 'autofabrik', at: '#le4 .b-einstieg', put: 'in', w: 34 }
            ]
        },
        // the two BGY LK books (28.10.2026): the photos of the chapters they took over from mathe12, mathe13, mathegy11lk and
        // mathegy12lk where the text is the same (the comment names the source), two more for new chapters
        mathe12lk: {
            'lb1-1.html': [
                { foto: 'justitia', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 18%' },   // mathe12/lb1-1.html
                { foto: 'schulbus', at: '#le1 .b-einstieg', put: 'in', w: 32 }   // mathe12/lb1-1.html
            ],
            'lb1-2.html': [
                { foto: 'winterpalast', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 },   // mathe12/lb1-2.html
                { foto: 'gluecksrad-kind', at: '#le3 .b-einstieg', put: 'in', w: 32, pos: '50% 28%' }   // mathe12/lb1-2.html
            ],
            'lb1-3.html': [
                { foto: 'galtonbrett', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 },   // mathe12/lb1-3.html
                { foto: 'widerstaende', at: '#le2 .b-einstieg', put: 'in', w: 32 }   // mathe12/lb1-3.html
            ],
            'lb2-1.html': [
                { foto: 'schildkroete', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 },   // mathe12/lb2-1.html
                { foto: 'kaffee', at: '#le1 .b-einstieg', put: 'in', w: 26 }   // mathe12/lb2-1.html
            ],
            'lb2-2.html': [
                { foto: 'tacho', at: '#auftakt .b-hero', put: 'after', wide: true },   // mathe12/lb2-2.html
                { foto: 'newton', at: '#exkursion .b-row > .b-text', put: 'in', w: 32, pos: '50% 30%' }   // mathe12/lb2-2.html
            ],
            'lb2-3.html': [
                { foto: 'euler', at: '#exkursion .b-row > .b-text', put: 'in', w: 30, pos: '50% 25%' }   // mathe12/lb2-3.html
            ],
            'lb2-4.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }   // the Leibniz excursion
            ],
            'lb2-5.html': [
                { foto: 'alpenpanorama', at: '#auftakt .b-hero', put: 'after', wide: true },   // mathe12/lb2-4.html
                { foto: 'fermat', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 22%' }   // mathe12/lb2-4.html
            ],
            'lb2-6.html': [
                { foto: 'rad-am-pass', at: '#le3 .b-einstieg', put: 'in', w: 34 }   // mathe12/lb2-5.html
            ],
            'lb2-7.html': [
                { foto: 'bremsspuren', at: '#le2 .b-einstieg', put: 'in', w: 30 }   // mathegy11lk/lb1-5.html
            ],
            'lb2-8.html': [
                { foto: 'karton', at: '#le1 .b-einstieg', put: 'in', w: 30 },   // mathe12/lb2-6.html
                { foto: 'rettungsturm', at: '#le2 .b-einstieg', put: 'in', w: 32 }   // mathegy11lk/lb1-5.html
            ],
            'lb6-1.html': [
                { foto: 'drohne', at: '#le2 .b-einstieg', put: 'in', w: 32 }   // mathe12/lb5-1.html
            ],
            'lb6-2.html': [
                { foto: 'rechenzentrum', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }   // mathe12/lb5-2.html
            ]
        },
        mathe13lk: {
            'lb3-1.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }   // mathegy12lk/lb5-1.html
            ],
            'lb3-2.html': [
                { foto: 'riemann', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' },   // mathegy12lk/lb5-2.html
                { foto: 'wasserhahn', at: '#le1 .b-einstieg', put: 'in', w: 30 }   // mathegy12lk/lb5-2.html
            ],
            'lb3-3.html': [
                { foto: 'feldermosaik', at: '#auftakt .b-hero', put: 'after', wide: true },   // mathegy12lk/lb5-3.html
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 30, pos: '50% 30%' }   // mathe13/lb3-3.html
            ],
            'lb3-4.html': [
                { foto: 'weinfaesser', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 },   // mathe13/lb3-4.html
                { foto: 'thermometer', at: '#le3 .b-einstieg', put: 'in', w: 26, pos: '50% 40%' }   // mathe13/lb3-4.html
            ],
            'lb4.html': [
                { foto: 'abfuellanlage', at: '#le2 .b-einstieg', put: 'in', w: 32 }   // mathegy12lk/lb6.html
            ],
            'lb5-1.html': [
                { foto: 'wahlurne', at: '#le1 .b-einstieg', put: 'in', w: 34 },   // mathe13/lb4-1.html
                { foto: 'verpackung', at: '#le2 .b-einstieg', put: 'in', w: 32 }   // mathe13/lb4-1.html
            ],
            'lb5-2.html': [
                { foto: 'milchtee', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 },   // mathe13/lb4-2.html
                { foto: 'broetchen', at: '#le1 .b-einstieg', put: 'in', w: 30 },   // mathegy12lk/lb7.html
                { foto: 'muenzwurf', at: '#le2 .b-einstieg', put: 'in', w: 26, pos: '50% 30%' }   // mathegy12lk/lb7.html
            ],
            'wp1-1.html': [
                { foto: 'descartes', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' },   // mathe13/wp1-1.html
                { foto: 'drohne', at: '#le1 .b-einstieg', put: 'in', w: 30 },   // mathe13/wp1-1.html
                { foto: 'glasfassade', at: '#le2 .b-einstieg', put: 'in', w: 30 }   // mathe13/wp1-1.html
            ],
            'wp1-2.html': [
                { foto: 'raytracing', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 },   // mathe13/wp1-2.html
                { foto: 'buntstifte', at: '#le1 .b-einstieg', put: 'in', w: 32 },   // mathe13/wp1-2.html
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 30 }   // mathegy11lk/lb3-3.html
            ],
            'wp1-3.html': [
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }   // mathe13/wp1-3.html
            ],
            'wp2-1.html': [
                { foto: 'cayley', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }   // as in mathegy11lk/lb2.html
            ],
            'lb7-2.html': [
                { foto: 'autofabrik', at: '#le4 .b-einstieg', put: 'in', w: 34 }   // mathe13/lb6.html
            ],
            'abi.html': [
                { foto: 'zicklein', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }   // mathegy12lk/abi.html
            ]
        },
        mathefos11: {
            'lb1-1.html': [
                { foto: 'fahrradhaendler', at: '#le3 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb1-2.html': [
                { foto: 'kerze', at: '#le1 .b-einstieg', put: 'in', w: 28, pos: '50% 45%' }
            ],
            'lb1-3.html': [
                { foto: 'fahrschule', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'chwarizmi-statue', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb1-4.html': [
                { foto: 'kinosaal', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'kaffeeroesterei', at: '#le3 .b-einstieg', put: 'in', w: 32 },
                { foto: 'huhn', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb1-5.html': [
                { foto: 'brennspiegel', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb1-6.html': [
                { foto: 'wasserbogen', at: '#le1 .b-einstieg', put: 'in', w: 36 }
            ],
            'lb1-7.html': [
                { foto: 'karton', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'cardano', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ],
            'lb2-1.html': [
                { foto: 'wuerfel-spieltisch', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'zwei-rote-wuerfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'reisszwecken', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'pascal', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb2-2.html': [
                { foto: 'bingokugeln', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'zicklein', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb2-3.html': [
                { foto: 'kantine', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'siegerpodest', at: '#le2 .b-einstieg', put: 'in', w: 34 },
                { foto: 'tartaglia-dreieck', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'wb2.html': [
                { foto: 'sparglas', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'jakob-bernoulli', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 22%' }
            ],
            'exkurse.html': [
                { foto: 'lichtschalter', at: '#le2 .b-einstieg', put: 'in', w: 24 },
                { foto: 'boole', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ]
        },
        mathefos12: {
            'lb1-1.html': [
                { foto: 'drohne', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'kran', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'grassmann-ausdehnungslehre', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ],
            'lb1-2.html': [
                { foto: 'laserstrahlen', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'kondensstreifen', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb1-3.html': [
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'pyrit', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb1-4.html': [
                { foto: 'solardach', at: '#le2 .b-einstieg', put: 'in', w: 34 },
                { foto: 'gps-satellit', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb2-1.html': [
                { foto: 'schildkroete', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb2-2.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb2-3.html': [
                { foto: 'alpenpanorama', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'rad-am-pass', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'fermat', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 22%' }
            ],
            'lb2-4.html': [
                { foto: 'muengstener-bruecke', at: '#le2 .b-einstieg', put: 'in', w: 34 },
                { foto: 'karton', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'bienenwaben', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb3.html': [
                { foto: 'feldermosaik', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'wasserhahn', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 30%' }
            ],
            'lb4-2.html': [
                { foto: 'kaffee', at: '#le3 .b-einstieg', put: 'in', w: 26 },
                { foto: 'oetzi', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 22%' }
            ],
            'wb3.html': [
                { foto: 'widerstaende', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'kerze', at: '#le3 .b-einstieg', put: 'in', w: 26, pos: '50% 45%' },
                { foto: 'duerer-zeichner', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ]
        },
        mathegy11: {
            'lb1-1.html': [
                { foto: 'tee', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'schildkroete', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb1-2.html': [
                { foto: 'newton', at: '#exkursion .b-row > .b-text', put: 'in', w: 30, pos: '50% 30%' }
            ],
            'lb1-3.html': [
                { foto: 'zahnraeder', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb1-4.html': [
                { foto: 'alpenpanorama', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'tabletten', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'fermat', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 22%' }
            ],
            'lb2.html': [
                { foto: 'rechenstaebchen', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb1-5.html': [
                { foto: 'rutsche', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'karton', at: '#le2 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb3-1.html': [
                { foto: 'kondensstreifen', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'hamilton-tafel', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb3-2.html': [
                { foto: 'buntstifte', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb3-3.html': [
                { foto: 'hocker', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'raytracing', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb4-1.html': [
                { foto: 'bingokugeln', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'zwei-rote-wuerfel', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb4-2.html': [
                { foto: 'keimlinge', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'jakob-bernoulli', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 22%' }
            ]
        },
        mathegy12: {
            'lb5-1.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb5-2.html': [
                { foto: 'wasserhahn', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'riemann', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb5-3.html': [
                { foto: 'feldermosaik', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'gabriels-horn', at: '#exkursion .b-row > .b-text', put: 'in', w: 38, pos: '8% 50%' }
            ],
            'wb5.html': [
                { foto: 'weinfaesser', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb6.html': [
                { foto: 'wahlurne', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'broetchen', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'muenzwurf', at: '#le3 .b-einstieg', put: 'in', w: 26, pos: '50% 30%' },
                { foto: 'milchtee', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb7-1.html': [
                { foto: 'schlitten', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'hamilton-tafel', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb7-2.html': [
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb7-3.html': [
                { foto: 'gps-satellit', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb8-1.html': [
                { foto: 'spiegel', at: '#le2 .b-einstieg', put: 'in', w: 26 }
            ],
            'abi.html': [
                { foto: 'zicklein', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ]
        },
        mathegy11lk: {
            'lb1-1.html': [
                { foto: 'tee', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'taxi-koeln', at: '#le3 .b-einstieg', put: 'in', w: 26, pos: '50% 62%' },
                { foto: 'cauchy', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb1-2.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb1-3.html': [
                { foto: 'euler', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb1-4.html': [
                { foto: 'alpenpanorama', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 's-kurve', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'weinfaesser', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb2.html': [
                { foto: 'cayley', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ],
            'lb1-5.html': [
                { foto: 'rettungsturm', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'bremsspuren', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'wb2.html': [
                { foto: 'schottisches-cafe', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb3-1.html': [
                { foto: 'radar', at: '#le2 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb3-2.html': [
                { foto: 'kondensstreifen', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'buntstifte', at: '#le4 .b-einstieg', put: 'in', w: 30 },
                { foto: 'grassmann-ausdehnungslehre', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ],
            'lb3-3.html': [
                { foto: 'hocker', at: '#le1 .b-einstieg', put: 'in', w: 26 },
                { foto: 'giebeldach', at: '#le4 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gesteinsschichten', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb4-1.html': [
                { foto: 'bingokugeln', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'zahlenschloss', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'pascal', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb4-2.html': [
                { foto: 'schulbus', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'schnelltest', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb4-3.html': [
                { foto: 'galtonbrett', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'ars-conjectandi', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 20%' }
            ]
        },
        mathegy12lk: {
            'lb5-1.html': [
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 28, pos: '50% 25%' }
            ],
            'lb5-2.html': [
                { foto: 'wasserhahn', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'riemann', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb5-3.html': [
                { foto: 'feldermosaik', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'gabriels-horn', at: '#exkursion .b-row > .b-text', put: 'in', w: 38, pos: '8% 50%' }
            ],
            'wb5.html': [
                { foto: 'weinfaesser', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb6.html': [
                { foto: 'abfuellanlage', at: '#le2 .b-einstieg', put: 'in', w: 32 }
            ],
            'lb7.html': [
                { foto: 'wahlurne', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'broetchen', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'muenzwurf', at: '#le3 .b-einstieg', put: 'in', w: 26, pos: '50% 30%' },
                { foto: 'milchtee', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb8-1.html': [
                { foto: 'schlitten', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'hamilton-tafel', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb8-2.html': [
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb8-3.html': [
                { foto: 'kondensstreifen', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gps-satellit', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb9-1.html': [
                { foto: 'spiegel', at: '#le2 .b-einstieg', put: 'in', w: 26 },
                { foto: 'museumssaal', at: '#le3 .b-einstieg', put: 'in', w: 32 }
            ],
            'abi.html': [
                { foto: 'zicklein', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ]
        },
        mathegy10: {
            'lb1-1.html': [
                { foto: 'schachbrett', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'tee', at: '#le3 .b-einstieg', put: 'in', w: 28 }
            ],
            'lb1-2.html': [
                { foto: 'riesenrad-wien', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'hafen-ebbe', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'sonnenflecken', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2-1.html': [
                { foto: 'zwei-rote-wuerfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'pascal', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb2-2.html': [
                { foto: 'wuerfel-spieltisch', at: '#le3 .b-einstieg', put: 'in', w: 32 },
                { foto: 'winterpalast', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb3-1.html': [
                { foto: 'vermessungspfeiler', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb3-2.html': [
                { foto: 'kirchturm', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'tipi', at: '#le2 .b-einstieg', put: 'in', w: 26, pos: '50% 40%' },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb4-1.html': [
                { foto: 'thermometer', at: '#le1 .b-einstieg', put: 'in', w: 26, pos: '50% 40%' },
                { foto: 'napier-staebe', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb4-2.html': [
                { foto: 'sparglas', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'seismograf', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb4-4.html': [
                { foto: 'euler', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb4-5.html': [
                { foto: 'streichhoelzer', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'schildkroete', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb5.html': [
                { foto: 'pacioli', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'wb.html': [
                { foto: 'cardano', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ]
        },
        mathegy5: {
            'lb1-1.html': [
                { foto: 'erbsenteller', at: '#le3 .b-einstieg', put: 'in', w: 28 }
            ],
            'lb1-2.html': [
                { foto: 'schachbrett', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'gauss', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb2-1.html': [
                { foto: 'schokolade', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'fahrraeder-schule', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb2-2.html': [
                { foto: 'stevin-thiende', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 20%' }
            ],
            'lb2-3.html': [
                { foto: 'bonbons', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'murmeln', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'stoppuhr', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb3-2.html': [
                { foto: 'klecksbild', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'alhambra-fliesen', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb4-1.html': [
                { foto: 'fussballfeld', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb4-2.html': [
                { foto: 'karton', at: '#le1 .b-einstieg', put: 'in', w: 28 }
            ],
            'lb5.html': [
                { foto: 'mars-climate-orbiter', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'wb.html': [
                { foto: 'roemische-uhr', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'maya-codex', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ]
        },
        mathegy6: {
            'lb1-1.html': [
                { foto: 'pizza', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'taschenrechner', at: '#le2 .b-einstieg', put: 'in', w: 24 }
            ],
            'lb1-2.html': [
                { foto: 'stevin-thiende', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 20%' }
            ],
            'lb1-3.html': [
                { foto: 'kamele', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb2-1.html': [
                { foto: 'kerze', at: '#le2 .b-einstieg', put: 'in', w: 26, pos: '50% 45%' },
                { foto: 'reisszwecken', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'muenzwurf', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 30%' }
            ],
            'lb2-2.html': [
                { foto: 'aepfel', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'kuchen', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'blue-marble', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb3-1.html': [
                { foto: 'euklid-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb3-2.html': [
                { foto: 'euler', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb4.html': [
                { foto: 'bienenwaben', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb5.html': [
                { foto: 'fahrraeder-schule', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'playfair-torte', at: '#exkursion .b-row > .b-text', put: 'in', w: 38 }
            ]
        },
        mathe5: {
            'lb1-1.html': [
                { foto: 'dresden-elbe', at: '#auftakt .b-hero', put: 'after', wide: true },
                { foto: 'fussballfeld', at: '#le1 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb1-2.html': [
                { foto: 'kinosaal', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gummibaerchen', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gauss', at: '#exkursion .b-row > .b-text', put: 'in', w: 26, pos: '50% 25%' }
            ],
            'lb1-3.html': [
                { foto: 'zikade', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb2-1.html': [
                { foto: 'pizza', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'fahrraeder-schule', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb2-2.html': [
                { foto: 'weitsprung', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'stoppuhr', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb2-3.html': [
                { foto: 'kuchen', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'elle', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb3-1.html': [
                { foto: 'geodreieck', at: '#exkursion .b-row > .b-text', put: 'in', w: 34 }
            ],
            'lb3-2.html': [
                { foto: 'zwei-rote-wuerfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'wuerfelzucker', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb4.html': [
                { foto: 'spiegel', at: '#le2 .b-einstieg', put: 'in', w: 26 }
            ],
            'wb.html': [
                { foto: 'kerbholz', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'keilschrift', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'roemische-uhr', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'ries-rechenbuch', at: '#le4 .b-einstieg', put: 'in', w: 32 },
                { foto: 'ishango', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ]
        },
        mathegy7: {
            'lb1-1.html': [
                { foto: 'rad-am-pass', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'marktbrunnen', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'euklid-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb1-2.html': [
                { foto: 'geodreieck', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'fussballfeld', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'milet-theater', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb2-1.html': [
                { foto: 'thermometer', at: '#le1 .b-einstieg', put: 'in', w: 22 },
                { foto: 'rechenstaebchen', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2-2.html': [
                { foto: 'ybc-7289', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb2-3.html': [
                { foto: 'balkenwaage', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'chwarizmi-statue', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb2-4.html': [
                { foto: 'schlussverkauf', at: '#le2 .b-einstieg', put: 'in', w: 24, pos: '50% 30%' },
                { foto: 'wahlurne', at: '#le4 .b-einstieg', put: 'in', w: 28 },
                { foto: 'pacioli', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb3-1.html': [
                { foto: 'buntstifte', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'monge', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb3-2.html': [
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'moskauer-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb4.html': [
                { foto: 'schulbus', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'playfair-torte', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'wb.html': [
                { foto: 'platonische-modelle', at: '#le1 .b-einstieg', put: 'in', w: 40 },
                { foto: 'euler', at: '#le2 .b-einstieg', put: 'in', w: 24 },
                { foto: 'kepler-mysterium', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ]
        },
        mathegy8: {
            'lb1-1.html': [
                { foto: 'streichhoelzer', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'viete', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb1-2.html': [
                { foto: 'balkenwaage', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'recorde-gleichheitszeichen', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb2-1.html': [
                { foto: 'zwei-rote-wuerfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'gluecksrad-kind', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'reisszwecken', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'muenzwurf', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb2-2.html': [
                { foto: 'murmeln', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'zahlenschloss', at: '#le2 .b-einstieg', put: 'in', w: 26 },
                { foto: 'pascal', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb3-1.html': [
                { foto: 'schulbus', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'ibry-fahrplan', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb3-2.html': [
                { foto: 'taxi-koeln', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'kerze', at: '#le2 .b-einstieg', put: 'in', w: 22 },
                { foto: 'gauss', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb3-3.html': [
                { foto: 'kinosaal', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'fasan', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb4-1.html': [
                { foto: 'storchschnabel', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb4-2.html': [
                { foto: 'baumschatten', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'gulliver', at: '#le3 .b-einstieg', put: 'in', w: 32 },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb5.html': [
                { foto: 'polya', at: '#exkursion .b-row > .b-text', put: 'in', w: 22, pos: '50% 25%' }
            ],
            'wb.html': [
                { foto: 'wuerfel-spieltisch', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'zicklein', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'monte-carlo', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ]
        },
        mathegy9: {
            'lb1-1.html': [
                { foto: 'ybc-7289', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb1-2.html': [
                { foto: 'tacho', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'gulliver', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb1-3.html': [
                { foto: 'gateway-arch', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb1-4.html': [
                { foto: 'basketball-wurf', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'schafpferch', at: '#le4 .b-einstieg', put: 'in', w: 30 },
                { foto: 'chwarizmi-statue', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb2.html': [
                { foto: 'pizza', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'konservendose', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb3-1.html': [
                { foto: 'keilschrift', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb3-2.html': [
                { foto: 'everest', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb3-3.html': [
                { foto: 'vermessungspfeiler', at: '#le2 .b-einstieg', put: 'in', w: 26 },
                { foto: 'eratosthenes', at: '#exkursion .b-row > .b-text', put: 'in', w: 22 }
            ],
            'lb4.html': [
                { foto: 'fahrraeder-schule', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'thermometer', at: '#le2 .b-einstieg', put: 'in', w: 22 },
                { foto: 'nightingale-rosen', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'lb5.html': [
                { foto: 'schickard-rechenuhr', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'wb.html': [
                { foto: 'sonnenblume', at: '#le4 .b-einstieg', put: 'in', w: 28 },
                { foto: 'pacioli', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ]
        },
        mathe6: {
            'lb1-1.html': [
                { foto: 'pizza', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'schokolade', at: '#le4 .b-einstieg', put: 'in', w: 28 },
                { foto: 'stevin-thiende', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb1-2.html': [
                { foto: 'rhind-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb1-3.html': [
                { foto: 'murmeln', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'wetterhuette', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2-1.html': [
                { foto: 'kerze', at: '#le2 .b-einstieg', put: 'in', w: 22 },
                { foto: 'descartes', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb2-2.html': [
                { foto: 'aepfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'ries-rechenbuch', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb3-1.html': [
                { foto: 'euklid-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb3-2.html': [
                { foto: 'nil-aus-dem-all', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb4.html': [
                { foto: 'konservendose', at: '#le1 .b-einstieg', put: 'in', w: 22 },
                { foto: 'karton', at: '#le3 .b-einstieg', put: 'in', w: 28 }
            ],
            'lb5.html': [
                { foto: 'huhn', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'zwei-rote-wuerfel', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'muenzwurf', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'wb.html': [
                { foto: 'hanoi', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'streichhoelzer', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'fuenfzehnerspiel', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ]
        },
        mathe7: {
            'lb1-1.html': [
                { foto: 'fahrraeder-schule', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'basketball-wurf', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb1-2.html': [
                { foto: 'schlussverkauf', at: '#le1 .b-einstieg', put: 'in', w: 24, pos: '50% 30%' },
                { foto: 'sparglas', at: '#le2 .b-einstieg', put: 'in', w: 26 },
                { foto: 'pacioli', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2.html': [
                { foto: 'lichtschalter', at: '#le1 .b-einstieg', put: 'in', w: 24 },
                { foto: 'wuerfel-spieltisch', at: '#le3 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb3-1.html': [
                { foto: 'thermometer', at: '#le1 .b-einstieg', put: 'in', w: 22 },
                { foto: 'rechenstaebchen', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb3-3.html': [
                { foto: 'streichhoelzer', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'balkenwaage', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'chwarizmi-statue', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb4-1.html': [
                { foto: 'fliesen', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'giebeldach', at: '#le4 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb4-2.html': [
                { foto: 'bienenwaben', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'wb.html': [
                { foto: 'alhambra-fliesen', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'kairo-parkett', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ]
        },
        mathe8: {
            'lb1-2.html': [
                { foto: 'balkenwaage', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'chwarizmi-statue', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb2-1.html': [
                { foto: 'zapfsaeule', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'leibniz', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb2-2.html': [
                { foto: 'fahrradhaendler', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'kerze', at: '#le2 .b-einstieg', put: 'in', w: 22 },
                { foto: 'taxi-koeln', at: '#le3 .b-einstieg', put: 'in', w: 32 },
                { foto: 'baldwin-street', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb2-3.html': [
                { foto: 'kinosaal', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'fasan', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb3-1.html': [
                { foto: 'rad-am-pass', at: '#le1 .b-einstieg', put: 'in', w: 32 },
                { foto: 'konservendose', at: '#le3 .b-einstieg', put: 'in', w: 22 },
                { foto: 'rhind-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb3-2.html': [
                { foto: 'muenzstapel', at: '#le2 .b-einstieg', put: 'in', w: 24 },
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb4.html': [
                { foto: 'fliesen', at: '#le4 .b-einstieg', put: 'in', w: 26 },
                { foto: 'gulliver', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb5.html': [
                { foto: 'gluecksrad-kind', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'murmeln', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'zahlenschloss', at: '#le4 .b-einstieg', put: 'in', w: 26 },
                { foto: 'pascal', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb6.html': [
                { foto: 'ries-rechenbuch', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'wb.html': [
                { foto: 'kettenblatt', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'draisine', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ]
        },
        mathe9: {
            'lb1-1.html': [
                { foto: 'keilschrift', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb1-3.html': [
                { foto: 'baldwin-street', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'pilatusbahn', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb2-1.html': [
                { foto: 'louvre-pyramide', at: '#le1 .b-einstieg', put: 'in', w: 30 },
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb2-2.html': [
                { foto: 'archimedes-fetti', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2-3.html': [
                { foto: 'kirchturm', at: '#le1 .b-einstieg', put: 'in', w: 24 },
                { foto: 'fernsehturm', at: '#exkursion .b-row > .b-text', put: 'in', w: 22, pos: '50% 40%' }
            ],
            'lb3-1.html': [
                { foto: 'muengstener-bruecke', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'galilei-fallrinne', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb3-2.html': [
                { foto: 'ybc-7289', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb4.html': [
                { foto: 'wahlurne', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'fahrraeder-schule', at: '#le2 .b-einstieg', put: 'in', w: 32 },
                { foto: 'weitsprung', at: '#le3 .b-einstieg', put: 'in', w: 30 },
                { foto: 'nightingale-rosen', at: '#exkursion .b-row > .b-text', put: 'in', w: 36 }
            ],
            'wb.html': [
                { foto: 'sonnenblume', at: '#le3 .b-einstieg', put: 'in', w: 28 },
                { foto: 'fibonacci', at: '#exkursion .b-row > .b-text', put: 'in', w: 24, pos: '50% 12%' }
            ]
        },
        mathe10: {
            'lb1-1.html': [
                { foto: 'giebeldach', at: '#le2 .b-einstieg', put: 'in', w: 30 }
            ],
            'lb1-2.html': [
                { foto: 'vermessungspfeiler', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb1-3.html': [
                { foto: 'pavillon', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'heron', at: '#exkursion .b-row > .b-text', put: 'in', w: 22 }
            ],
            'lb2-1.html': [
                { foto: 'gulliver', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'lb2-2.html': [
                { foto: 'wuerfel-spieltisch', at: '#le2 .b-einstieg', put: 'in', w: 30 },
                { foto: 'schachbrett', at: '#exkursion .b-row > .b-text', put: 'in', w: 28 }
            ],
            'lb2-3.html': [
                { foto: 'hafen-ebbe', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ],
            'lb3.html': [
                { foto: 'zwei-rote-wuerfel', at: '#le1 .b-einstieg', put: 'in', w: 28 },
                { foto: 'gluecksrad-kind', at: '#le2 .b-einstieg', put: 'in', w: 28 },
                { foto: 'fermat', at: '#exkursion .b-row > .b-text', put: 'in', w: 24 }
            ],
            'lb4-1.html': [
                { foto: 'sparglas', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb4-2.html': [
                { foto: 'eimer', at: '#le2 .b-einstieg', put: 'in', w: 22 },
                { foto: 'moskauer-papyrus', at: '#exkursion .b-row > .b-text', put: 'in', w: 26 }
            ],
            'lb4-3.html': [
                { foto: 'ampel', at: '#le1 .b-einstieg', put: 'in', w: 26 },
                { foto: 'klavierstimmer', at: '#exkursion .b-row > .b-text', put: 'in', w: 30 }
            ],
            'wb.html': [
                { foto: 'gizeh', at: '#exkursion .b-row > .b-text', put: 'in', w: 32 }
            ]
        }
    },
    // white space in print: see the head of this file (js/buch-druck.js fillGaps)
    luecken: {
        // the training book (01.11.2026): the people behind each topic for the white space at a page foot
        pruefung: {
            'abi-teila.html': { kapitel: ['taschenrechner'] },
            'abi-analysis.html': { kapitel: ['newton'] },
            'abi-analysis-lk.html': { kapitel: ['euler'] },
            'abi-schar.html': { kapitel: ['leibniz'] },
            'abi-integral.html': { kapitel: ['archimedes-fetti'] },
            'abi-extremwert.html': { kapitel: ['dido-karthago'] },
            'abi-modellieren.html': { kapitel: ['muengstener-bruecke'] },
            'abi-wachstum.html': { kapitel: ['napier-logarithmen'] },
            'abi-geometrie.html': { kapitel: ['descartes'] },
            'abi-geometrie-lk.html': { kapitel: ['grassmann-ausdehnungslehre'] },
            'abi-matrizen.html': { kapitel: ['cayley'] },
            'abi-leontief.html': { kapitel: ['autofabrik'] },
            'abi-stochastik.html': { kapitel: ['jakob-bernoulli'] },
            'abi-erwartungswert.html': { kapitel: ['pascal'] },
            'abi-stochastik-lk.html': { kapitel: ['galtonbrett'] },
            'blf-teila.html': { kapitel: ['recorde-gleichheitszeichen'] },
            'blf-teila2.html': { kapitel: ['euklid-papyrus'] },
            'blf-funktionen.html': { kapitel: ['gateway-arch'] },
            'blf-wachstum.html': { kapitel: ['sonnenblume'] },
            'blf-trigonometrie.html': { kapitel: ['eratosthenes'] },
            'blf-koerper.html': { kapitel: ['gizeh'] },
            'blf-stochastik.html': { kapitel: ['nightingale-rosen'] }
        },
        mathe11: {
            'lb2.html': { le3: [['leibniz-rechenmaschine', 'babbage-differenzmaschine']], kapitel: ['al-khwarizmi'] },
            'lb3-3.html': { le3: ['springender-ball'] },
            'lb3-5.html': { kapitel: ['galton'] },
            'lb3-6.html': { le2: ['napier-logarithmen'] },
            'lb3-7.html': { rueckblick: ['autobahnkreuz'] },
            'lb4.html': { auftakt: ['gauss'] },
            'lb1.html': { le3: ['galtonbrett'], rueckblick: ['muenzwurf'], mehr: ['bingokugeln'] }
        },
        // the two BGY LK books (28.10.2026): photos of the chapter's topic for the white space at a page foot, none of them
        // in the book's text already; gaps without a fitting photo get squared paper as everywhere
        mathe12lk: {
            'lb1-1.html': { kapitel: ['schnelltest', 'zwei-rote-wuerfel'] },
            'lb1-2.html': { kapitel: ['wuerfel-spieltisch', 'bingokugeln', 'muenzstapel', 'murmeln', 'zahlenschloss', 'schachbrett'] },
            'lb1-3.html': { kapitel: ['reisszwecken', 'jakob-bernoulli', 'ars-conjectandi', 'pascal'] },
            'lb2-1.html': { kapitel: ['cauchy', 'kerze', 'thermometer', 'gabriels-horn'] },
            'lb2-2.html': { kapitel: ['baldwin-street', 'stoppuhr', 'radar', 'pilatusbahn', 'draisine'] },
            'lb2-3.html': { kapitel: ['rechenschieber', 'basketball-wurf', 'wasserbogen'] },
            'lb2-4.html': { kapitel: ['zahnraeder', 'tabletten', 'kettenblatt', 'sonnenblume'] },
            'lb2-5.html': { kapitel: ['achterbahn', 'riesenrad-wien', 'springender-ball'] },
            'lb2-6.html': { kapitel: ['muengstener-bruecke', 'gateway-arch', 'autobahnkreuz'] },
            'lb2-7.html': { kapitel: ['gauss', 'galton', 'fachwerkbruecke', 'kepler-mysterium', 'sonnenflecken'] },
            'lb2-8.html': { kapitel: ['konservendose', 'dido-karthago', 'schokolade'] },
            'lb6-1.html': { kapitel: ['gps-satellit', 'kran', 'laserstrahlen', 'platonische-modelle'] },
            'lb6-2.html': { kapitel: ['schlitten', 'kondensstreifen', 'geodreieck', 'storchschnabel'] }
        },
        mathe13lk: {
            'lb3-1.html': { kapitel: ['kerze', 'zapfsaeule', 'barrow'] },
            'lb3-2.html': { kapitel: ['stoppuhr', 'zapfsaeule', 'tacho', 'wetterhuette', 'gesteinsschichten'] },
            'lb3-3.html': { kapitel: ['fliesen', 'pizza', 'alhambra-fliesen'] },
            'lb3-4.html': { kapitel: ['eimer', 'gabriels-horn', 'konservendose'] },
            'lb4.html': { kapitel: ['gauss', 'galtonbrett', 'erbsenteller'] },
            'lb5-1.html': { kapitel: ['bonbons', 'gummibaerchen', 'aepfel'] },
            'lb5-2.html': { kapitel: ['keimlinge', 'tabletten', 'zwei-rote-wuerfel'] },
            'wp1-1.html': { kapitel: ['laserstrahlen', 'gps-satellit', 'vermessungspfeiler', 'kirchturm', 'tipi'] },
            'wp1-2.html': { kapitel: ['solardach', 'louvre-pyramide', 'kondensstreifen'] },
            'wp1-3.html': { kapitel: ['louvre-pyramide', 'pyrit', 'platonische-modelle', 'euklid-papyrus'] },
            'wp2-1.html': { kapitel: ['kaffeeroesterei', 'schokolade', 'kuchen'] },
            'wp2-2.html': { kapitel: ['zahnraeder', 'kaffeeroesterei', 'hafen-ebbe', 'schlussverkauf'] },
            'wp2-3.html': { kapitel: ['zikade', 'huhn'] },
            'lb7-1.html': { kapitel: ['gateway-arch', 'geodreieck', 'wasserbogen'] },
            'lb7-2.html': { kapitel: ['kran', 'schlitten', 'fahrradhaendler', 'kantine'] },
            'abi.html': { kapitel: ['siegerpodest', 'stoppuhr', 'taschenrechner', 'fussballfeld'] }
        }
    },
    vorn: { gruss: 'schrammsteine-panorama', sogehts: [['gutenberg-presse', 'amman-buchherstellung'], 'amman-buchherstellung'] }
};
