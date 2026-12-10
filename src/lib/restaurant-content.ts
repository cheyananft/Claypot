// Bilingual brand copy for the sections that sit between the menu and the gallery.
// Nothing here states an address, an opening hour or a social link: those stay unlinked
// until the owner supplies them, so the copy only ever points at "ask our team".
export type Bilingual = { en: string; ja: string };

export const method = [
  { key: 'spices', en: 'Spices, chosen by hand', ja: '手で選ぶスパイス', copyEn: 'Cinnamon, curry leaves, roasted chilli and tempered spices set the rhythm of every dish.', copyJa: 'シナモン、カリーリーフ、ローストチリ。スパイスがすべての料理のリズムを決めます。' },
  { key: 'clay', en: 'Slow fire, clay pot', ja: '土鍋で、じっくり', copyEn: 'Curries rest in clay so the flavour deepens and reaches every grain of rice.', copyJa: 'カレーは土鍋でじっくり熟成。味はご飯の一粒まで届きます。' },
  { key: 'coconut', en: 'Coconut, freshly ground', ja: '毎日のココナッツ', copyEn: 'Coconut is prepared in small batches, so nothing sits waiting for your table.', copyJa: 'ココナッツは少量ずつ。新鮮なまま、あなたのテーブルへ。' },
  { key: 'spice-level', en: 'Your spice, your way', ja: 'お好みの辛さで', copyEn: 'Mild, medium or hot — tell our team and the kitchen cooks it for you.', copyJa: 'マイルド、ミディアム、ホット。キッチンがあなた好みに仕上げます。' },
];

export const tableCategories = [
  { category: 'curry', photo: 24, en: 'Curries', ja: 'カレー', copyEn: 'Clay-pot curries, coconut-rich and slow.', copyJa: 'ココナッツ深い、土鍋のカレー。' },
  { category: 'rice', photo: 10, en: 'Rice & Biryani', ja: 'ライス＆ビリヤニ', copyEn: 'Fragrant rice, fried rice and pot biryani.', copyJa: '香り高いビリヤニとチャーハン。' },
  { category: 'kottu', photo: 6, en: 'Kottu & Noodles', ja: 'コットゥ＆麺類', copyEn: 'The sound and soul of Sri Lankan streets.', copyJa: 'スリランカの街の味と音。' },
  { category: 'sides', photo: 11, en: 'Sides & Bites', ja: 'サイドメニュー', copyEn: 'Cutlets, hoppers and little plates to share.', copyJa: 'カツレツ、ホッパー、分け合う一皿。' },
];

export const story = [
  { eyebrowEn: 'THE BEGINNING', eyebrowJa: 'はじまり', en: 'A kitchen far from home', ja: '故郷から離れたキッチン', copyEn: 'The Clay Pot Kitchen began with a simple wish: to cook the food we grew up with, the way it tasted at home.', copyJa: 'クレイポットキッチンは、シンプルな想いから始まりました。幼い頃から食べてきた味を、家で味わったそのままに。' },
  { eyebrowEn: 'THE KITCHEN', eyebrowJa: 'キッチン', en: 'Two branches, one pot', ja: '二つの店舗、一つの土鍋', copyEn: 'Fuji and Mishima cook from the same traditions, the same spice box and the same welcome.', copyJa: '富士店と三島店。同じ伝統、同じスパイス、同じおもてなし。' },
  { eyebrowEn: 'THE TABLE', eyebrowJa: 'テーブル', en: 'Everyone is a guest', ja: '誰もが大切なお客様', copyEn: 'Curry is shared food. We set the table, you bring the people, and the pot does the rest.', copyJa: 'カレーは分かち合う料理。席はご用意しました。後は土鍋にお任せください。' },
];

export const quote = {
  en: 'We cook the way our families taught us — slowly, generously, and with the lid on until it is ready.',
  ja: '家族に教わった通りに。ゆっくり、たっぷり、準備ができるまで蓋をして。',
};

export const hosts = [
  { key: 'family', photo: 38, en: 'Family gatherings', ja: 'ご家族の集まり', copyEn: 'Birthdays, anniversaries and Sunday lunches around one big pot.', copyJa: 'お誕生日、記念日、日曜のランチを、大きな土鍋を囲んで。' },
  { key: 'friends', photo: 6, en: 'Friends & kottu nights', ja: '友達とコットゥの夜', copyEn: 'A long table, a few shared plates and a lot of chatter.', copyJa: '長いテーブルと、分け合う一皿、楽しい会話。' },
  { key: 'team', photo: 10, en: 'Office & team meals', ja: '会社・チームのご食事', copyEn: 'Rice, curry and kottu for the whole team, all at once.', copyJa: 'ライス、カレー、コットゥを、チーム全員分を一度に。' },
  { key: 'takeaway', photo: 24, en: 'Takeaway & catering', ja: 'テイクアウト＆ケータリング', copyEn: 'Bring the clay pot home — we will tell you how to reheat it properly.', copyJa: '土鍋の味をご家庭へ。温め方もご案内します。' },
];

export const faqs = [
  { en: 'Can I choose how spicy my dish is?', ja: '辛さを選ぶことはできますか？', answerEn: 'Yes. Tell our team mild, medium or hot when you order and the kitchen will cook it that way.', answerJa: 'はい。ご注文の際にマイルド、ミディアム、ホットをお伝えください。キッチンがその辛さで仕上げます。' },
  { en: 'Which branch do I order from?', ja: 'どの店舗のメニューですか？', answerEn: 'Pick Fuji or Mishima at the top of the menu. The dishes and prices you see belong to that kitchen.', answerJa: 'メニューの上部で富士店または三島店をお選びください。表示される料理と価格は、その店舗のものです。' },
  { en: 'Do you have vegetarian dishes?', ja: 'ベジタリアン料理はありますか？', answerEn: 'Vegetable kottu, vegetable fried rice, vegetable noodles, salad and several sides are plant-based. Please ask our team about the rest of the menu.', answerJa: '野菜コットゥ、野菜チャーハン、野菜ヌードル、サラダなどをご用意しています。それ以外の料理はスタッフまでお問い合わせください。' },
  { en: 'Can I book a table for a group?', ja: 'グループで予約できますか？', answerEn: 'Tell us your branch, your date and the number of guests through the contact page, and we will confirm what is possible.', answerJa: 'お問い合わせページから、店舗・日時・人数をお知らせください。可能な限りご案内いたします。' },
  { en: 'What about allergies?', ja: 'アレルギーがあるのですが', answerEn: 'Please tell our team about any allergy before ordering; the kitchen will check the dish with you.', answerJa: 'アレルギーがある場合は、ご注文前にスタッフへお伝えください。料理を一緒に確認いたします。' },
  { en: 'Where are you, and how do I find you?', ja: '店舗の場所はどこですか？', answerEn: 'Our Fuji and Mishima addresses, map links and social pages are being added to this page. Until then, ask our team.', answerJa: '富士店・三島店の住所、地図、ソーシャルリンクは準備中です。それまではスタッフまでお問い合わせください。' },
];
