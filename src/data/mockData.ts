export const MOCK_BUILDING = {
  id: 'b1',
  name: '渋谷フューチャータワー',
  address: '東京都渋谷区2-1-1'
};

export const MOCK_USER = {
  id: 'u1',
  name: '佐藤 健太',
  company: 'テックフロー株式会社',
  department: '開発部 エンジニア',
  email: 'k.sato@techflow.co.jp',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80',
  bio: '趣味でカメラとランニングをしています。ビルのいろんな人と交流したいです！',
  clubs: ['c1', 'c4'],
  interests: ['テクノロジー', 'コーヒー', 'フィットネス']
};

export const MOCK_CLUBS = [
  {
    id: 'c1',
    name: '究極のコーヒー部',
    description: 'ビル内の最高の豆と抽出方法を探求するコミュニティ。世界中の産地から取り寄せた豆を、様々な器具で淹れ比べます。',
    category: 'ライフスタイル',
    memberCount: 24,
    company: 'テックフロー株式会社',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'c2',
    name: 'ボードゲーム・ギルド',
    description: '毎週の本格戦略ゲームから、ライトなパーティゲームまで。初心者大歓迎！仕事終わりに頭をリフレッシュしましょう。',
    category: 'ゲーム',
    memberCount: 15,
    company: 'クリエイティブ・ワークス',
    image: 'https://images.unsplash.com/photo-1610848012065-c5270305dba7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'c3',
    name: 'ワイン＆チーズ愛好会',
    description: '仕事帰りに至高のマリアージュを楽しむ大人の部活動。ソムリエ資格を持つメンバーによるミニ講座も不定期開催。',
    category: 'グルメ',
    memberCount: 18,
    company: 'グローバル・キャピタル',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'c4',
    name: 'Shibuya Run Club',
    description: '代々木公園を拠点に、渋谷の街を駆け抜ける。運動不足解消からフルマラソン完走まで、それぞれのペースで走ります。',
    category: 'スポーツ',
    memberCount: 32,
    company: 'デジタル・エージェンシー',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_EVENTS = [
  {
    id: 'e1',
    title: '朝のヨガセッション',
    club: 'ウェルネス・ハブ',
    description: '仕事前に心身を整えるヨガ。初心者でも無理なく参加できるプログラムです。マットの貸出もあります。',
    time: '08:30 - 09:30',
    location: '15F 共有ラウンジ',
    attendees: 12,
    type: '毎週開催',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'e2',
    title: '企業対抗チェス大会',
    club: 'チェス部',
    description: 'ビルのテナント企業対抗で行われるチェス大会。優勝企業には特製トロフィーとラウンジの無料券を贈呈します！',
    time: '18:00 - 20:00',
    location: 'スカイデッキエリア',
    attendees: 8,
    type: '特別イベント',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'e3',
    title: '金曜クラフトビールナイト',
    club: '究極のビール部',
    description: '今週の疲れをクラフトビールで癒やしましょう。今月は「ポートランド特集」です。',
    time: '19:00 - 21:00',
    location: 'B1F 共有テラス',
    attendees: 25,
    type: '交流会',
    image: 'https://images.unsplash.com/photo-153860540739e-a4ad0dbc19b0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'e4',
    title: '生成AI活用勉強会',
    club: 'テック・ギルド',
    description: '業務で役立つ生成AIのプロンプトエンジニアリングや活用事例を共有。他社の事例が聞ける貴重な機会です。',
    time: '18:30 - 19:30',
    location: '12F セミナールーム',
    attendees: 40,
    type: '勉強会',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'e5',
    title: '夜の代々木公園RUN',
    club: 'Shibuya Run Club',
    description: '仕事終わりに軽く5kmほどジョギング。終了後の軽食も楽しみの一つです！',
    time: '19:30 - 20:30',
    location: '代々木公園入口 集合',
    attendees: 15,
    type: '定期活動',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80'
  }
];
