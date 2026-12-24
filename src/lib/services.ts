export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface ServicePage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  intro: string[];
  sections: ServiceSection[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  relatedPostSlugs: string[];
}

// Wording rule for this file: describe what is offered in everyday language.
// Do not list diagnoses (depresyon, anksiyete bozukluğu, fobi, otizm ...) as service
// areas, do not promise "tedavi", and do not offer "özel eğitim" — see
// docs/blog_documentation.md ("Mevzuata Uygun Dil"). Old slugs redirect in next.config.ts.
export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'bireysel-terapi',
    title: 'Bireysel Terapi',
    metaTitle: 'Bireysel Terapi | İzmit ve Online | Psikolog Asya Özcan',
    metaDescription:
      'İzmit\'te ve online yetişkinler için bireysel terapi. Yoğun stres, uzun süren mutsuzluk hâli, ilişki sorunları ve yaşam geçişlerinde birebir psikolojik destek.',
    shortDescription:
      'Stres, duygusal zorlanmalar, ilişki sorunları ve yaşam geçişlerinde yetişkinlere yönelik birebir psikolojik destek.',
    intro: [
      'Bireysel terapi, yaşadığınız duygusal zorlukları güvenli ve yargılanmayan bir ortamda ele almanızı sağlayan birebir psikolojik destek sürecidir. Görüşmelerinizi online olarak veya İzmit\'te yüz yüze planlayabilirsiniz.',
      'Süreç; sizi tanımak, ihtiyaçlarınızı birlikte belirlemek ve size özgü bir yol haritası oluşturmakla başlar. Her danışanın hikâyesi farklıdır; bu nedenle standart bir program yerine, bilimsel temelli ve kişiye özel bir yaklaşım uyguluyorum.',
    ],
    sections: [
      {
        heading: 'Bireysel Terapi Hangi Konularda Destek Sağlar?',
        paragraphs: [
          'Bireysel terapi, tek bir sorun alanıyla sınırlı değildir. Danışanlarımla en sık çalıştığım konular şunlardır:',
        ],
        list: [
          'Uzun süren mutsuzluk, isteksizlik ve keyif alamama hâli',
          'Yoğun endişe, gerginlik ve stresin bedensel belirtileri',
          'İş stresi ve tükenmişlik',
          'İlişki ve iletişim sorunları',
          'Özgüven ve benlik saygısı çalışmaları',
          'Yaşam geçişleri: taşınma, iş değişikliği, kayıp ve yas',
          'Duygu düzenleme güçlükleri',
        ],
      },
      {
        heading: 'Ne Zaman Destek Almayı Düşünmelisiniz?',
        paragraphs: [
          'Herkes zaman zaman üzülür, endişelenir veya bunalır. Ancak bu duygular haftalarca sürüyor; uykunuzu, iştahınızı, işinizi ya da ilişkilerinizi etkiliyorsa bir psikologla görüşmek iyi bir adım olabilir. Destek almak için işlerin çok kötüye gitmesini beklemeniz gerekmez.',
          'Görüşmelerde zorlandığınız durumları, bunlara eşlik eden düşünceleri ve alışkanlıkları birlikte ele alırız. Amaç, sizi yoran döngüleri fark etmek ve günlük yaşamda uygulanabilir baş etme becerileri geliştirmektir.',
        ],
      },
      {
        heading: 'Süreç Nasıl İlerler?',
        paragraphs: [
          'İlk görüşmede amacım sizi ve başvuru nedeninizi anlamaktır. Bu görüşmede hedeflerinizi birlikte netleştirir, görüşme sıklığını ve sürecin genel çerçevesini planlarız. İhtiyaç duyulan durumlarda MMPI gibi objektif değerlendirme araçlarından da yararlanarak süreci daha sağlam bir zemine oturturum.',
          'Seanslar genellikle haftada bir gerçekleşir. Sürecin uzunluğu; başvuru konusuna, hedeflerinize ve ilerleme hızınıza göre birlikte şekillenir. Öncelik her zaman sizin güvenliğiniz, gizliliğiniz ve iyilik hâlinizdir.',
        ],
      },
      {
        heading: 'Hekimle İş Birliği ve Acil Durumlar',
        paragraphs: [
          'Psikolog olarak tanı koymam ve ilaç düzenlemem; bunlar hekimlerin yetki alanındadır. Görüşmeler sırasında tıbbi bir değerlendirmenin gerekli olabileceğini düşündüğüm durumlarda sizi bir psikiyatri hekimine yönlendiririm. Hekim takibindeyseniz psikolojik destek süreci bununla uyumlu biçimde yürütülür.',
          'Kendinize zarar verme düşünceleri yaşıyorsanız lütfen beklemeyin: 112 Acil Çağrı Merkezi\'ni arayın ya da en yakın hastanenin acil servisine başvurun.',
        ],
      },
      {
        heading: 'İzmit\'te ve Online Bireysel Terapi',
        paragraphs: [
          'Görüşmeler güvenli video görüşme altyapısıyla online olarak ya da talep hâlinde İzmit merkezde yüz yüze yapılabilir. Kocaeli dışından ve yurt dışından ulaşan danışanlarımla görüşmeleri online yürütüyorum. Araştırmalar, online görüşmelerin birçok alanda yüz yüze görüşmelerle benzer etkinlikte olduğunu göstermektedir.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Bireysel terapiye ihtiyacım olup olmadığını nasıl anlarım?',
        answer:
          'Duygusal zorluklarınız günlük yaşamınızı, işinizi, ilişkilerinizi veya uykunuzu etkilemeye başladıysa ve birkaç haftadır devam ediyorsa, bir psikologla görüşmek faydalı olacaktır. Başlamak için "çok kötü hissetmeyi" beklemeniz gerekmez; erken destek çoğu zaman süreci kolaylaştırır.',
      },
      {
        question: 'Seanslar ne kadar sürer ve hangi sıklıkta yapılır?',
        answer:
          'Görüşmeler genellikle haftada bir planlanır. Sürecin toplam uzunluğu kişiden kişiye değişir; hedeflerinize ve ilerlemenize göre birlikte değerlendirilir.',
      },
      {
        question: 'İlaç kullanmam gerekir mi?',
        answer:
          'İlaç değerlendirmesi psikiyatri hekiminin alanıdır. Görüşmelerde böyle bir ihtiyaç olabileceği düşünülürse hekime yönlendirme yapılır; psikolojik destek süreci hekim takibiyle birlikte sürdürülebilir.',
      },
      {
        question: 'Görüşmelerde anlattıklarım gizli kalır mı?',
        answer:
          'Evet. Görüşme içeriği, psikologların bağlı olduğu etik ilkeler çerçevesinde gizlidir. Bilgileriniz sizin onayınız olmadan üçüncü kişilerle paylaşılmaz; yalnızca yasal zorunluluk gerektiren istisnai durumlar bunun dışındadır.',
      },
    ],
    relatedSlugs: ['online-terapi', 'mmpi-testi', 'cocuk-ergen-psikolojisi'],
    relatedPostSlugs: [
      'depresyon-belirtileri',
      'panik-atak-aninda-ne-yapmali',
      'gaslighting-nedir',
      'obsesyon-ve-kompulsiyonlar',
      'online-terapi-etkili-mi',
      'ilk-psikolog-seansi-nasil-gecer',
    ],
  },
  {
    slug: 'cocuk-ergen-psikolojisi',
    title: 'Çocuk ve Ergen Psikolojisi',
    metaTitle: 'Çocuk ve Ergen Psikoloğu | İzmit | Psikolog Asya Özcan',
    metaDescription:
      'İzmit\'te çocuk ve ergen psikoloğu. Okula uyum, davranış sorunları, ebeveynden ayrılmakta zorlanma, sınav stresi ve ergenlik dönemi zorluklarında psikolojik destek.',
    shortDescription:
      'Okula uyum, davranış sorunları, yoğun endişe ve ergenlik dönemi zorluklarında çocuklara ve gençlere özel destek.',
    intro: [
      'Çocuklar ve ergenler, duygularını her zaman sözcüklerle ifade edemez; zorlandıklarını çoğu zaman davranışlarıyla gösterirler. Okula gitmek istememe, içe kapanma, öfke patlamaları veya uyku sorunları, çocuğunuzun desteğe ihtiyaç duyduğunun işareti olabilir.',
      'İzmit\'te çocuk ve ergenlerle; yaş dönemine ve gelişim düzeyine uygun, oyun temelli ve aile katılımını önemseyen bir yaklaşımla çalışıyorum. Objektif çocuk testleri uygulayıcısı olarak, gerektiğinde değerlendirme araçlarıyla süreci destekliyorum.',
    ],
    sections: [
      {
        heading: 'Hangi Konularda Çalışıyorum?',
        paragraphs: ['Çocuk ve ergenlerle en sık çalıştığım başvuru konuları şunlardır:'],
        list: [
          'Okula gitmek istememe ve okula uyum sorunları',
          'Ebeveynden ayrılmakta zorlanma',
          'Davranış sorunları ve öfke kontrolü',
          'Sınav dönemi stresi',
          'Ergenlik dönemi zorlukları ve kimlik arayışı',
          'Çekingenlik ve arkadaşlık ilişkilerinde güçlükler',
          'Kardeş kıskançlığı ve aile içi iletişim sorunları',
        ],
      },
      {
        heading: 'Aile Katılımı Neden Önemli?',
        paragraphs: [
          'Çocuklarla yürütülen psikolojik destek süreçlerinde ailenin rolü belirleyicidir. Bu nedenle süreç boyunca ebeveynlerle düzenli görüşmeler yapar, evde uygulanabilecek somut öneriler paylaşırım. Amaç yalnızca seans odasında değil, çocuğun tüm yaşam alanlarında kalıcı bir değişimi desteklemektir.',
          'Gerekli durumlarda okul ve öğretmenlerle iş birliği yaparak, multidisipliner bir bakışla çocuğun gelişimini bütüncül olarak desteklerim.',
        ],
      },
      {
        heading: 'Değerlendirme ve Objektif Testler',
        paragraphs: [
          'Sertifikalı Objektif Çocuk Testleri Uygulayıcısı olarak, çocuğun gelişimini ve ihtiyaçlarını daha net görmek için bilimsel değerlendirme araçlarından yararlanıyorum. Test sonuçları tek başına bir "etiket" değildir; çocuğunuzu daha iyi anlamak ve doğru destek planını oluşturmak için kullanılan yol göstericilerdir.',
          'Tanı koymak hekimlerin yetki alanındadır. Değerlendirme sırasında tıbbi bir incelemenin gerekli olabileceği görülürse aile, çocuk ve ergen psikiyatrisi hekimine yönlendirilir.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Çocuğumu psikoloğa götürmem gerektiğini nasıl anlarım?',
        answer:
          'Davranış değişiklikleri 3-4 haftadan uzun sürüyorsa, okul başarısını, arkadaşlık ilişkilerini, uykusunu veya iştahını etkiliyorsa bir psikologla görüşmek faydalıdır. Erken dönemde alınan destek, sorunların yerleşmesini önlemeye yardımcı olur.',
      },
      {
        question: 'Seanslara ebeveyn olarak ben de katılacak mıyım?',
        answer:
          'Evet, süreç boyunca ebeveyn görüşmeleri planlı olarak yapılır. İlk değerlendirme genellikle ebeveynlerle başlar; sonrasında çocukla bireysel çalışılırken belirli aralıklarla aile görüşmeleri devam eder.',
      },
      {
        question: 'Ergen çocuğum görüşmeye gelmek istemiyor, ne yapabilirim?',
        answer:
          'Bu oldukça yaygın bir durumdur. İlk adım olarak ebeveyn görüşmeleriyle başlayabiliriz; ergenin sürece güven duyması zamanla mümkün olur. Zorlamak yerine, ihtiyacı fark etmesine alan tanıyan bir yaklaşım izlenir.',
      },
    ],
    relatedSlugs: ['gelisimsel-degerlendirme', 'mmpi-testi', 'bireysel-terapi'],
    relatedPostSlugs: [
      'cocuklarda-ayrilik-kaygisi',
      'cocuklarda-ekran-suresi-baslama-yasi',
      'ekrani-kapatinca-ofkelenen-cocuk',
      'pedagog-mu-cocuk-psikologu-mu',
    ],
  },
  {
    slug: 'online-terapi',
    title: 'Online Terapi',
    metaTitle: 'Online Terapi | Türkiye\'nin Her Yerinden | Psikolog Asya Özcan',
    metaDescription:
      'Güvenli video görüşme ile online terapi. Türkiye\'nin ve dünyanın her yerinden psikolojik destek alın. Etkinliği araştırmalarla desteklenen uzaktan görüşme.',
    shortDescription:
      'Nerede olursanız olun, güvenli video görüşmeyle profesyonel psikolojik destek.',
    intro: [
      'Online terapi, psikolojik desteğe erişimin önündeki mesafe, zaman ve ulaşım engellerini ortadan kaldıran, etkinliği araştırmalarla desteklenen bir görüşme biçimidir. İzmit\'te olmasanız bile — Türkiye\'nin herhangi bir şehrinden veya yurt dışından — görüşmelerinizi online yürütebilirsiniz.',
      'Görüşmeler, gizliliğinizi koruyan güvenli video bağlantısı üzerinden, yüz yüze seanslarla aynı ilkeler ve aynı özenle gerçekleştirilir.',
    ],
    sections: [
      {
        heading: 'Online Terapinin Avantajları',
        paragraphs: [],
        list: [
          'Konum bağımsızlık: şehir veya ülke fark etmeksizin erişim',
          'Zaman tasarrufu: yol ve trafik derdi olmadan görüşme',
          'Konfor: kendi güvenli alanınızdan katılım',
          'Süreklilik: seyahat, taşınma veya yoğun dönemlerde sürecin kesintiye uğramaması',
          'Yüz yüze görüşmeye çekinenler için daha kolay bir başlangıç',
        ],
      },
      {
        heading: 'Online Terapi Etkili mi?',
        paragraphs: [
          'Evet. Amerikan Psikoloji Derneği (APA) dahil birçok bilimsel otoritenin paylaştığı araştırmalar, online yürütülen görüşmelerin birçok alanda yüz yüze görüşmelerle karşılaştırılabilir sonuçlar verdiğini göstermektedir. Önemli olan görüşmenin yöntemi değil; terapötik ilişkinin kalitesi ve sürecin düzenliliğidir.',
          'Bu konuyu blog yazımda ayrıntılı olarak ele aldım: online terapi ile yüz yüze terapinin karşılaştırması, avantajları ve sınırlılıkları.',
        ],
      },
      {
        heading: 'Online Seans Nasıl Yapılır?',
        paragraphs: [
          'Randevunuzu oluşturduktan sonra size güvenli görüşme bağlantısı iletilir. Seans için ihtiyacınız olanlar: stabil bir internet bağlantısı, kamera ve mikrofonu olan bir cihaz ile görüşme boyunca yalnız kalabileceğiniz sessiz bir alan. İlk görüşmede süreç, gizlilik ve işleyişle ilgili tüm sorularınız yanıtlanır.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Online terapi görüşmeleri kayıt altına alınıyor mu?',
        answer:
          'Hayır. Görüşmeler kaydedilmez; gizlilik yüz yüze seanslardaki aynı etik ilkelerle korunur.',
      },
      {
        question: 'Online terapi hangi durumlarda uygun değildir?',
        answer:
          'Kendine zarar verme riski taşıyan durumlar, ağır psikiyatrik tablolar ve acil müdahale gerektiren krizlerde yüz yüze ve tıbbi destek önceliklidir. Bu tür durumlarda uygun yönlendirme yapılır.',
      },
      {
        question: 'Yurt dışından online terapi alabilir miyim?',
        answer:
          'Evet. Yurt dışında yaşayan Türkçe konuşan danışanlarımla düzenli olarak çalışıyorum. Saat farkına uygun randevu planlaması yapılabilir; ayrıca İngilizce ve Almanca dillerinde de hizmet verebiliyorum.',
      },
    ],
    relatedSlugs: ['bireysel-terapi', 'cocuk-ergen-psikolojisi', 'mmpi-testi'],
    relatedPostSlugs: ['online-terapi-etkili-mi', 'ilk-psikolog-seansi-nasil-gecer'],
  },
  {
    slug: 'gelisimsel-degerlendirme',
    title: 'Gelişimsel Değerlendirme ve Aile Desteği',
    metaTitle: 'Çocuklarda Gelişimsel Değerlendirme | İzmit | Psikolog Asya Özcan',
    metaDescription:
      'İzmit\'te çocuklar için gelişimsel değerlendirme, objektif çocuk testleri, sosyal beceri çalışmaları ve aile görüşmeleri. Gerektiğinde hekime yönlendirme.',
    shortDescription:
      'Gelişimi yaşıtlarından farklı ilerleyen çocuklar için değerlendirme, sosyal beceri çalışmaları ve aile katılımlı destek.',
    intro: [
      'Her çocuk kendi hızında gelişir. Yine de konuşma, iletişim, oyun, dikkat veya sosyal etkileşim alanlarında yaşıtlarından belirgin biçimde farklı ilerleyen çocuklarda erken bir değerlendirme aileye yol gösterir. Erken fark edilen ihtiyaçlar, doğru desteğe daha kısa sürede ulaşmayı kolaylaştırır.',
      'Özel eğitim alanındaki çalışma deneyimim ve Objektif Çocuk Testleri uygulayıcılığımla, İzmit\'te çocukların gelişimsel ihtiyaçlarını değerlendiriyor ve aileleri süreç boyunca destekliyorum.',
    ],
    sections: [
      {
        heading: 'Nasıl Bir Destek Sunuyorum?',
        paragraphs: [
          'Önce aileyle ayrıntılı bir görüşme yapılır ve çocuk, yaşına uygun araçlarla değerlendirilir; güçlü yönleri ve desteklenmesi gereken alanları birlikte belirleriz. Ardından çocuğa ve aileye özgü hedefler oluşturulur.',
        ],
        list: [
          'Gelişimsel değerlendirme ve objektif çocuk testleri',
          'Sosyal beceri ve iletişim çalışmaları',
          'Okula uyum sürecinde aileye rehberlik',
          'Düzenli ebeveyn görüşmeleri ve evde uygulanabilir öneriler',
        ],
      },
      {
        heading: 'Değerlendirme Süreci Nasıl İlerler?',
        paragraphs: [
          'İlk görüşme ebeveynlerle yapılır: çocuğun gelişim öyküsü, günlük rutini, okul ya da kreş yaşantısı ve ailenin gözlemleri konuşulur. Sonraki görüşmelerde çocukla oyun ve etkinlikler üzerinden tanışılır, yaşına uygun objektif testler uygulanır.',
          'Değerlendirme tamamlandığında sonuçlar aileyle anlaşılır bir dille paylaşılır; çocuğun güçlü yönleri, desteklenmesi gereken alanlar ve atılabilecek adımlar birlikte planlanır. Test sonuçları bir etiket değil, çocuğu daha iyi anlamaya yarayan yol göstericilerdir.',
        ],
      },
      {
        heading: 'Aile Katılımı ve Diğer Uzmanlarla İş Birliği',
        paragraphs: [
          'Çocuklarda en kalıcı ilerleme, görüşmelerde çalışılanların evde ve okulda da sürdürülmesiyle sağlanır. Bu nedenle ebeveynler sürecin aktif ortağıdır: düzenli aile görüşmeleri yapılır ve evde uygulanabilir stratejiler paylaşılır.',
          'Tanı koymak hekimlerin yetki alanındadır; özel eğitim hizmetleri ise bu alanda yetkili kurumlarca verilir. Değerlendirme sonucunda böyle bir ihtiyaç görülürse aile, çocuk ve ergen psikiyatrisi hekimine ve ilgili kurumlara yönlendirilir. Gerektiğinde çocuğun hekimi, konuşma terapisti, ergoterapisti ve öğretmenleriyle iş birliği içinde ilerlenir.',
        ],
      },
      {
        heading: 'Erken Fark Etmenin Önemi',
        paragraphs: [
          'Göz teması kurmama, adına tepki vermeme, yaşıtlarına ilgi göstermeme, dil gelişiminde gecikme ve tekrarlayan davranışlar; değerlendirme gerektiren erken işaretler olabilir. Bu işaretleri fark ediyorsanız, "bekleyip görmek" yerine bir değerlendirme almak her zaman daha güvenli bir yoldur.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Çocuğuma tanı koyabilir misiniz?',
        answer:
          'Hayır. Gelişimsel tanılar çocuk ve ergen psikiyatrisi hekimi tarafından konulur. Psikolog olarak gelişimsel değerlendirme, sosyal beceri çalışmaları ve aile desteği alanlarında çalışırım; tanı değerlendirmesi gereken durumlarda aileyi hekime yönlendiririm.',
      },
      {
        question: 'Kaç yaşından itibaren değerlendirme yapılabilir?',
        answer:
          'Erken çocukluk döneminden itibaren değerlendirme yapılabilir. Kullanılacak araçlar ve görüşmelerin içeriği çocuğun yaşına ve gelişim düzeyine göre belirlenir.',
      },
      {
        question: 'Çocuğum özel eğitim alıyor; bu görüşmeler onunla çakışır mı?',
        answer:
          'Hayır. Buradaki görüşmeler özel eğitimin yerini tutmaz; psikolojik destek ve aile rehberliği yönüyle onu tamamlar. Hedeflerin uyumlu olması için, ailenin onayıyla çocuğun eğitimcileriyle iletişim kurulabilir.',
      },
    ],
    relatedSlugs: ['cocuk-ergen-psikolojisi', 'mmpi-testi', 'bireysel-terapi'],
    relatedPostSlugs: ['cocuklarda-ekran-suresi-baslama-yasi', 'cocuklarda-ayrilik-kaygisi'],
  },
  {
    slug: 'mmpi-testi',
    title: 'MMPI ve Objektif Psikolojik Testler',
    metaTitle: 'MMPI Testi ve Objektif Psikolojik Testler | İzmit | Psikolog Asya Özcan',
    metaDescription:
      'Sertifikalı uygulayıcı ile MMPI kişilik testi ve objektif çocuk testleri. İzmit\'te profesyonel psikolojik değerlendirme, raporlama ve geri bildirim görüşmesi.',
    shortDescription:
      'Sertifikalı uygulayıcıyla MMPI kişilik değerlendirmesi ve objektif çocuk testleri.',
    intro: [
      'MMPI (Minnesota Çok Yönlü Kişilik Envanteri), dünyada en yaygın kullanılan ve en kapsamlı bilimsel geçerliliğe sahip kişilik değerlendirme araçlarından biridir. Kişilik özellikleri, duygusal durum ve psikolojik belirtiler hakkında ayrıntılı ve nesnel bir profil sunar.',
      'Sertifikalı MMPI ve Objektif Çocuk Testleri Uygulayıcısı olarak; değerlendirme, puanlama, raporlama ve geri bildirim görüşmesini kapsayan eksiksiz bir test süreci yürütüyorum.',
    ],
    sections: [
      {
        heading: 'MMPI Testi Hangi Durumlarda Uygulanır?',
        paragraphs: [],
        list: [
          'Görüşme süreci öncesi kapsamlı değerlendirme ve sürecin planlanmasına yön verme',
          'Kişilik yapısını ve duygusal işleyişi anlama',
          'Duygusal durumun ve yaşanan güçlüklerin nesnel biçimde değerlendirilmesi',
          'Kurumların veya hekimlerin talep ettiği psikolojik değerlendirmeler',
        ],
      },
      {
        heading: 'Test Süreci Nasıl İşler?',
        paragraphs: [
          'MMPI, yüzlerce maddeden oluşan yazılı bir envanterdir ve uygulama genellikle 60-90 dakika sürer. Uygulama öncesinde kısa bir ön görüşme yapılır; test tamamlandıktan sonra sonuçlar bilimsel ölçütlerle puanlanır ve raporlanır.',
          'Sürecin en önemli parçası geri bildirim görüşmesidir: sonuçlar size anlaşılır bir dille aktarılır, sorularınız yanıtlanır ve sonuçların görüşme süreciyle nasıl ilişkilendirileceği birlikte planlanır. Test sonucu tek başına tanı anlamına gelmez; tanı hekimin alanıdır. Sonuçlar gizlidir ve yalnızca sizinle paylaşılır.',
        ],
      },
      {
        heading: 'Objektif Çocuk Testleri',
        paragraphs: [
          'Çocuklarda gelişim düzeyini, dikkat becerilerini ve duygusal durumu değerlendirmek için yaşa uygun objektif testler uygulanır. Bu değerlendirmeler; okula hazırlık, dikkat ve öğrenme süreçleri ile gelişimsel takip gibi konularda ailelere somut bir yol haritası sunar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'MMPI testine nasıl hazırlanmalıyım?',
        answer:
          'Özel bir hazırlık gerekmez. Dinlenmiş olmanız ve soruları içtenlikle yanıtlamanız yeterlidir. Testin güvenilirlik ölçekleri, yanıtlama tutumunu da değerlendirir; bu nedenle "doğru görünmeye çalışmak" yerine dürüst yanıtlar en sağlıklı sonucu verir.',
      },
      {
        question: 'Test sonucunu ne zaman öğrenirim?',
        answer:
          'Puanlama ve raporlama tamamlandıktan sonra geri bildirim görüşmesi planlanır. Bu görüşmede sonuçlar ayrıntılı olarak paylaşılır ve sorularınız yanıtlanır.',
      },
      {
        question: 'MMPI testi online yapılabilir mi?',
        answer:
          'Testin standardizasyonu açısından uygulama koşulları önemlidir; uygulama biçimi ön görüşmede ihtiyacınıza göre birlikte planlanır.',
      },
    ],
    relatedSlugs: ['bireysel-terapi', 'cocuk-ergen-psikolojisi', 'gelisimsel-degerlendirme'],
    relatedPostSlugs: ['depresyon-belirtileri'],
  },
];

export function getServiceBySlug(slug: string): ServicePage | null {
  return SERVICE_PAGES.find((s) => s.slug === slug) ?? null;
}

export function getAllServiceSlugs(): string[] {
  return SERVICE_PAGES.map((s) => s.slug);
}
