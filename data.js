/* KEVIN Patisserie & Bakery (Heliopolis) - demo content. English opens first.
   Photos: KEVIN's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'kv', lang: 'en',
 name: { ar: 'كيفن', en: 'KEVIN' }, sub: { ar: 'حلواني ومخبز · مصر الجديدة', en: 'Patisserie & Bakery · Heliopolis' },
 title: { ar: 'حلواني كيفن | تورت ومخبوزات في مصر الجديدة', en: 'KEVIN Patisserie & Bakery | Heliopolis' },
 phone: '01024502077', phoneShow: '010 2450 2077', wa: '201024502077',
 soc: [['Facebook', 'https://www.facebook.com/KevinPatisserieEg2'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=KEVIN+Patisserie+Bakery+Heliopolis']],
 rating: '4.7', ratingTxt: { ar: '314 تقييمًا على جوجل', en: '314 Google reviews' },
 stats: [{ v: '4.7', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '314', ar: 'تقييمًا', en: 'reviews' }, { v: '9–12', ar: 'كل يوم', en: 'every day' }, { v: '1', ar: 'دقيقة لتصميم تورتتك', en: 'minute to design your cake' }],
 marquee: { ar: ['تورت مخصوصة', 'أعياد ميلاد', 'كرواسون', 'تارت فواكه', 'مافن', 'بوكس هدايا', 'توصيل', 'مصر الجديدة'], en: ['Custom cakes', 'Birthdays', 'Croissants', 'Fruit tarts', 'Muffins', 'Gift boxes', 'Delivery', 'Heliopolis'] },
 hero: { mode: 'cine', wide: 'icing-w', v: ['piping', 'candles', 'croissant'] },
 cats: [{ id: 'cake', ar: 'التورت', en: 'Cakes' }, { id: 'bake', ar: 'المخبوزات والحلويات', en: 'Bakery & sweets' }],
 services: [
  { id: 'custom', cat: 'cake', v: 'chef', ar: 'تورتة مخصوصة', en: 'Custom cake', dAr: 'تورتة بالرسمة والكلام اللي تحبه، حتى لو الوقت ضيق.', dEn: 'A cake with the design and words you want, even on short notice.', meta: [{ ar: 'بالطلب', en: 'Made to order' }], incAr: ['تصميم بالرسمة', 'نكهة من اختيارك', 'كتابة على التورتة'], incEn: ['Your design', 'Flavour of your choice', 'Message on the cake'] },
  { id: 'bday', cat: 'cake', v: 'candles', ar: 'تورت أعياد الميلاد', en: 'Birthday cakes', dAr: 'تورت بتفرّح، بنكهات زي المانجو والشوكولاتة والفواكه.', dEn: 'Happy cakes, in flavours like mango, chocolate and fresh fruit.', meta: [{ ar: 'كل الأحجام', en: 'All sizes' }], incAr: ['شموع', 'كتابة الاسم', 'تغليف حلو'], incEn: ['Candles', 'Name on the cake', 'Lovely packaging'] },
  { id: 'wedding', cat: 'cake', v: 'wedding', ar: 'خطوبة وفرح', en: 'Engagement & wedding', dAr: 'تورت أدوار وتصميم يليق بيوم العمر.', dEn: 'Tiered cakes with a design worthy of the big day.', meta: [{ ar: 'بالحجز المسبق', en: 'Book ahead' }], incAr: ['تورتة أدوار', 'تذوق قبلها', 'توصيل للقاعة'], incEn: ['Tiered cake', 'Tasting first', 'Delivered to the venue'] },
  { id: 'pastry', cat: 'bake', v: 'croissant', ar: 'كرواسون ومخبوزات', en: 'Croissants & bakery', dAr: 'كرواسون ومافن ومخبوزات طازة كل يوم، مع القهوة أو الشاي.', dEn: 'Croissants, muffins and fresh bakes every day, with coffee or tea.', meta: [{ ar: 'طازة يوميًا', en: 'Fresh daily' }], incAr: ['كرواسون', 'مافن', 'مخبوزات الصبح'], incEn: ['Croissants', 'Muffins', 'Morning bakes'] },
  { id: 'tart', cat: 'bake', v: 'berries', ar: 'تارت وحلويات', en: 'Tarts & desserts', dAr: 'تارت فواكه وحلويات فرنساوي بخامات عالية الجودة.', dEn: 'Fruit tarts and French-style desserts made with quality ingredients.', meta: [{ ar: 'في الفاترينة', en: 'In the display' }], incAr: ['تارت فواكه', 'ميني حلويات', 'تشكيلة'], incEn: ['Fruit tarts', 'Mini desserts', 'Assortments'] },
  { id: 'gift', cat: 'bake', v: 'display', ar: 'بوكس هدايا', en: 'Gift boxes', dAr: 'KEVIN Premium Gift Set وبوكسات هدايا متغلفة شيك.', dEn: 'The KEVIN Premium Gift Set and elegantly wrapped gift boxes.', meta: [{ ar: 'للهدايا والشركات', en: 'Gifts & corporate' }], incAr: ['تغليف فاخر', 'كارت', 'توصيل'], incEn: ['Premium wrapping', 'Card', 'Delivery'] }
 ],
 works: [
  { v: 'icing', ar: 'الكريمة', en: 'The cream', sAr: 'بإيد شيف', sEn: 'By a chef\'s hand' },
  { v: 'piping', ar: 'التفاصيل', en: 'The details', sAr: 'كل وردة', sEn: 'Every rosette' },
  { v: 'berries', ar: 'الفواكه', en: 'The fruit', sAr: 'طازة', sEn: 'Fresh' },
  { v: 'straw', ar: 'الكرواسون', en: 'Croissants', sAr: 'كل صباح', sEn: 'Every morning' },
  { v: 'prep', ar: 'المطبخ', en: 'The kitchen', sAr: 'خامات عالية', sEn: 'Quality ingredients' },
  { v: 'candles', ar: 'اللحظة', en: 'The moment', sAr: 'اطفي الشمع', sEn: 'Blow the candles' }
 ],
 wall: [{ img: 'media/g8.jpg', ar: 'عيد ميلاد', en: 'Birthday' }, { img: 'media/g3.jpg' }, { img: 'media/g2.jpg', ar: 'مافن', en: 'Muffin' }, { img: 'media/g9.jpg', ar: 'الفاترينة', en: 'The display' }, { img: 'media/g1.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g6.jpg' }, { img: 'media/g0.jpg', ar: 'تغليف كيفن', en: 'KEVIN packaging' }, { img: 'media/g5.jpg' }],
 why: [
  { ar: 'تورتتك في أسرع وقت', en: 'Your cake, fast', dAr: 'زبون طلب تورتة برسمة معينة في وقت ضيق جدًا، واستلمها في أسرع وقت.', dEn: 'A customer needed a custom drawing cake on very short notice and got it in record time.' },
  { ar: 'جودة ما بتخذلش', en: 'Quality you can count on', dAr: 'زباينا بيقولوا: عمرهم ما خذلونا، وجودة عالية في كل طلب.', dEn: 'Customers say it: they never fail to deliver, with high quality every time.' },
  { ar: 'تغليف يفرّح', en: 'Packaging that delights', dAr: 'الحلويات بتوصل في تغليف شيك يليق بالهدية.', dEn: 'Desserts arrive in lovely packaging worthy of a gift.' },
  { ar: 'خدمة بابتسامة', en: 'Service with a smile', dAr: 'من خدمة العملاء لحد مندوب التوصيل، الكل صبور ومبسوط.', dEn: 'From customer service to the delivery rider, everyone is cheerful and patient.' }
 ],
 reviews: [
  { n: 'Rehab Muhammad', native: true, en: 'Not my first order with Kevin. They NEVER failed to deliver the best products with high quality. Today they delivered a special order for my dad\'s birthday and made his day. Lovely packaging, and the whole process went smoothly.', ar: 'مش أول طلب ليا من كيفن. عمرهم ما خذلوني وبيقدموا أحسن منتجات بجودة عالية. النهارده وصلوا طلب مخصوص لعيد ميلاد بابا وفرّحوه. تغليف حلو وكل حاجة مشيت بسهولة.' },
  { n: 'Faysal Wahdan', native: true, en: 'I needed a tailored cake with a specific drawing in a very short time. Mr Kevin helped me do it in literally the shortest time possible! Highly recommended!', ar: 'كنت محتاج تورتة برسمة معينة في وقت ضيق جدًا. أستاذ كيفن ساعدني وعملها في أقصر وقت ممكن! أنصح بيه جدًا!' },
  { n: 'Rowyda Ali', native: true, en: 'Great customer service and the sweetest birthday cake. Thank you for making my dad\'s birthday one of the best. The mango side was extremely delicious.', ar: 'خدمة عملاء ممتازة وأحلى تورتة عيد ميلاد. شكرًا إنكم خليتوا عيد ميلاد بابا من أحلى الأيام. ناحية المانجو كانت تحفة.' },
  { n: 'Attia Adil', native: true, en: 'A wide range of delicious pastries, cakes and freshly baked goods, from delicate croissants to beautifully crafted cakes. The service is friendly.', ar: 'تشكيلة كبيرة من الحلويات والتورت والمخبوزات الطازة، من الكرواسون لحد التورت المتشكلة بجمال. والخدمة ودودة.' }
 ],
 visit: { addr: { ar: '4 شارع النادي، 3 شارع الميرغني، مصر الجديدة', en: '4 El Nady St, 3 El Merghany St, Heliopolis, Cairo' }, hours: { ar: 'كل يوم من 9 الصبح لـ 12 بالليل', en: 'Every day, 9 AM to midnight' }, map: 'https://www.google.com/maps/search/?api=1&query=KEVIN+Patisserie+Bakery+Heliopolis', q: '30.0908975,31.313525' },
 form: {
  svcLabel: { ar: 'عايز إيه؟', en: 'What would you like?' },
  fields: [
   { k: 'date', type: 'date', def: 2, ar: 'يوم الاستلام', en: 'Pick-up / delivery day' },
   { k: 'time', type: 'times', opts: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'], ar: 'الساعة', en: 'Time' },
   { k: 'how', type: 'select', ar: 'الاستلام', en: 'Pick-up or delivery', opts: [{ v: 'pickup', ar: 'استلام من المحل', en: 'Pick up in Heliopolis' }, { v: 'deliver', ar: 'توصيل', en: 'Delivery' }] },
   { k: 'guests', type: 'number', min: 1, def: 10, ar: 'عدد الأفراد', en: 'Guests' }
  ]
 },
 T: {
  ar: {
   slogan: 'تورت ومخبوزات بتفرّح في مصر الجديدة', navFeat: 'صمّم تورتتك', navBook: 'اطلب',
   heroKick: 'حلواني ومخبز · مصر الجديدة', heroTitle: 'تورتة تشبه <em>فرحتك.</em>', heroSub: 'تورت مخصوصة ومخبوزات طازة وحلويات فرنساوي، من مصر الجديدة. صمّم تورتتك من موبايلك وشوفها قبل ما تطلب.',
   heroCta: 'صمّم تورتتك', heroCta2: 'المنيو',
   svKick: 'المنيو', svTitle: 'حاجة حلوة <em>لكل مناسبة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في المطبخ', wkTitle: 'بنعملها <em>بحب.</em>',
   glKick: 'من كيفن', glTitle: 'صور حقيقية <em>من الفاترينة.</em>',
   whyKick: 'ليه كيفن', whyTitle: '314 تقييم بيقولوا: <em>عمرهم ما خذلونا.</em>',
   rvKick: 'آراء الزباين', rvTitle: '4.7 على <em>جوجل.</em>',
   bkKick: 'اطلب', bkTitle: 'قولنا المناسبة، <em>والحلاوة علينا.</em>', bkSub: 'ابعت طلبك ونأكدلك على واتساب.',
   st1: 'اختار الطلب والميعاد', st2: 'نأكدلك على واتساب', st3: 'استلم أو يوصلك',
   fNotesPh: 'النكهة، الكلام اللي يتكتب، أو ابعت صورة الرسمة على واتساب',
   viKick: 'العنوان', viTitle: 'في قلب <em>مصر الجديدة.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة كيفن على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Cakes and bakes that make people happy, in Heliopolis', navFeat: 'Design a cake', navBook: 'Order',
   heroKick: 'Patisserie & Bakery · Heliopolis', heroTitle: 'A cake that looks like <em>your celebration.</em>', heroSub: 'Custom cakes, fresh bakes and French-style desserts from Heliopolis. Design your cake on your phone and see it before you order.',
   heroCta: 'Design your cake', heroCta2: 'Menu',
   svKick: 'Menu', svTitle: 'Something sweet <em>for every occasion.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In the kitchen', wkTitle: 'Made <em>with love.</em>',
   glKick: 'From KEVIN', glTitle: 'Real photos <em>from our display.</em>',
   whyKick: 'Why KEVIN', whyTitle: '314 reviews say: <em>they never fail us.</em>',
   rvKick: 'Reviews', rvTitle: '4.7 on <em>Google.</em>',
   bkKick: 'Order', bkTitle: 'Tell us the occasion, <em>we bring the sweetness.</em>', bkSub: 'Send your order and we confirm on WhatsApp.',
   st1: 'Pick your order and time', st2: 'We confirm on WhatsApp', st3: 'Pick up or get it delivered',
   fNotesPh: 'Flavour, the words to write, or send the design on WhatsApp',
   viKick: 'Address', viTitle: 'In the heart of <em>Heliopolis.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from KEVIN\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'KV', start: 1500, money: true,
  item: { ar: 'طلب', en: 'order' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New order' }, { id: 'confirmed', ar: 'متأكد والعربون اتدفع', en: 'Confirmed + deposit' }, { id: 'baking', ar: 'في المطبخ', en: 'In the kitchen' }, { id: 'ready', ar: 'جاهز', en: 'Ready' }, { id: 'done', ar: 'اتسلم', en: 'Collected / delivered' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'baking', 'ready'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'تورت لازم تخرج النهارده' : 'Cakes due today', I.filter(j => j.date === DB.off(0) && j.status !== 'cancel' && j.status !== 'done').length]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'walkin', 'repeat'],
  fields: [
   { k: 'how', type: 'select', ar: 'الاستلام', en: 'Pick-up / delivery', card: true, opts: [{ v: 'pickup', ar: 'استلام', en: 'Pick-up' }, { v: 'deliver', ar: 'توصيل', en: 'Delivery' }] },
   { k: 'guests', type: 'number', ar: 'الأفراد', en: 'Guests', card: true },
   { k: 'flavor', ar: 'النكهة', en: 'Flavour' },
   { k: 'design', ar: 'التصميم والكتابة', en: 'Design & message', full: true },
   { k: 'bday', grp: 'cust', ar: 'تواريخ مهمة', en: 'Key dates' }
  ],
  blank: { how: 'pickup', guests: 10, source: 'whatsapp' },
  custCol: 'bday',
  line: (j, h) => h.svN(j) + (j.flavor ? ' · ' + j.flavor : '') + (j.guests ? ' · ' + j.guests + (h.lang === 'ar' ? ' فرد' : ' ppl') : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الطلب', en: 'Confirm', text: `أهلًا ${j.name}، طلبك من كيفن اتأكد: ${h.svN(j)} (${j.flavor || ''}) ${h.fmtD(j.date)} ${j.time || ''}. ${j.how === 'deliver' ? 'هيوصلك في الميعاد.' : 'مستنيينك في المحل.'}` },
   { ar: 'جاهز', en: 'Ready', text: `أهلًا ${j.name}، تورتتك جاهزة! ${j.how === 'deliver' ? 'خرجت للتوصيل دلوقتي.' : 'تقدر تعدي تستلمها من 4 شارع النادي.'}` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hi ${j.name}, your KEVIN order is confirmed: ${h.svN(j)} (${j.flavor || ''}) for ${h.fmtD(j.date)} ${j.time || ''}. ${j.how === 'deliver' ? 'It will be delivered on time.' : 'See you at the shop.'}` },
   { ar: 'جاهز', en: 'Ready', text: `Hi ${j.name}, your cake is ready! ${j.how === 'deliver' ? 'It is on its way now.' : 'Pick it up any time at 4 El Nady St.'}` }
  ],
  follow: { days: 330, ar: 'تذكير بعيد الميلاد الجاي', en: 'Next birthday reminder', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, last year we made a cake for a special day around now. Shall we start on this year's cake?` : `أهلًا ${j.name}، السنة اللي فاتت عملنالك تورتة ليوم مميز في نفس الوقت ده. نبدأ في تورتة السنة دي؟` },
  print: { ar: 'تذكرة المطبخ', en: 'Kitchen ticket' },
  T: {
   ar: { newItem: '+ طلب جديد', v_board: 'الطلبات', s_board: 'من الطلب للتسليم', v_agenda: 'جدول المطبخ', s_agenda: 'التورت حسب يوم التسليم', v_follow: 'مناسبات السنة الجاية', s_follow: 'افكر الزبون قبل عيد الميلاد', bySvc: 'الأكثر طلبًا', d_info: 'الطلب' },
   en: { newItem: '+ New order', v_board: 'Orders', s_board: 'From order to handover', v_agenda: 'Kitchen plan', s_agenda: 'Cakes by due day', v_follow: 'Next year\'s occasions', s_follow: 'Remind customers before the birthday', d_info: 'Order' }
  },
  seed: [
   { name: 'Rana Youssef', phone: '01011223344', services: ['bday'], d: 0, time: '18:00', status: 'ready', how: 'deliver', guests: 15, flavor: 'Half mango, half chocolate', design: 'Happy 60th Dad, gold', source: 'repeat', total: 1450, paid: 700, bday: 'Dad 19 Dec' },
   { name: 'Fady Wahba', phone: '01122334455', services: ['custom'], d: 0, time: '20:00', status: 'baking', how: 'pickup', guests: 12, flavor: 'Chocolate', design: 'Drawing of a football pitch', source: 'website', total: 1600, paid: 800 },
   { name: 'Sherine Adly', phone: '01233445566', services: ['gift'], d: 0, time: '14:00', status: 'done', how: 'deliver', source: 'instagram', total: 950, paid: 950 },
   { name: 'Mostafa Gamal', phone: '01544556677', services: ['wedding'], d: 9, time: '19:00', status: 'confirmed', how: 'deliver', guests: 150, flavor: 'Vanilla & berries', design: '3 tiers, white and blush flowers', source: 'facebook', total: 9500, paid: 4000, notes: 'Tasting done' },
   { name: 'Nadia Samy', phone: '01066778899', services: ['bday'], d: 1, time: '16:00', status: 'new', how: 'pickup', guests: 8, flavor: 'Red velvet', design: 'Happy birthday Lina', source: 'website' },
   { name: 'Ahmed Kamal', phone: '01277889900', services: ['pastry'], d: 1, time: '10:00', status: 'confirmed', how: 'deliver', guests: 30, design: '60 mini croissants for the office', source: 'whatsapp', total: 1800, paid: 900 },
   { name: 'Heba Morsy', phone: '01188990011', services: ['bday'], d: -338, status: 'done', how: 'pickup', guests: 10, flavor: 'Mango', source: 'repeat', bday: 'Son birthday', total: 900, paid: 900 },
   { name: 'Waleed Ezz', phone: '01099001122', services: ['custom'], d: -332, status: 'done', how: 'deliver', guests: 20, flavor: 'Chocolate', source: 'google', bday: 'Wife birthday', total: 1500, paid: 1500 },
   { name: 'Mai Fathy', phone: '01200112233', services: ['tart'], d: -1, status: 'cancel', how: 'pickup', source: 'website' }
  ]
 }
};
