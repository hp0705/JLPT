// Auto-generated from 'Dữ_liệu_25_mẫu_ngữ_pháp_N3.md'
export const GRAMMAR_SUMMARY_TABLE = {
  "headers": [
    "Thể",
    "Nhóm 1 (書く)",
    "Nhóm 2 (食べる)",
    "する",
    "来る（くる）"
  ],
  "rows": [
    [
      "受身 (bị động)",
      "書かれる",
      "食べられる",
      "される",
      "来（こ）られる"
    ],
    [
      "使役 (sai khiến)",
      "書かせる",
      "食べさせる",
      "させる",
      "来（こ）させる"
    ],
    [
      "使役受身 (bị bắt làm)",
      "書かされる",
      "食べさせられる",
      "させられる",
      "来（こ）させられる"
    ],
    [
      "可能 (khả năng)",
      "書ける",
      "食べられる",
      "できる",
      "来（こ）られる"
    ],
    [
      "意向 (ý chí)",
      "書こう",
      "食べよう",
      "しよう",
      "来（こ）よう"
    ]
  ],
  "quickTip": "Nhóm 1 đổi đuôi -u sang hàng -a (bị động, sai khiến), hàng -e (khả năng), hàng -o (ý chí). Nhóm 2 bỏ る rồi thêm られる / させる / させられる / よう. Nhóm 3 là các dạng bất quy tắc cần học thuộc."
};
export const GRAMMAR_PATTERNS = [
  {
    "id": "G01",
    "num": 1,
    "group": "A",
    "groupName": "Chia động từ",
    "pattern": "受身形",
    "reading": "うけみけい",
    "viName": "Thể bị động",
    "meaning": "Chủ ngữ là người chịu tác động của hành động (\"bị / được\"). Ba cách dùng hay gặp: nhận hành động từ người khác (ほめられる: được khen), chịu phiền toái (雨に降られる: bị mắc mưa), mô tả khách quan (日本語は世界で話されている).",
    "formation": [
      "Nhóm 1: đuôi -u đổi thành -a + れる (書く→書かれる, 読む→読まれる, 言う→言われる, 話す→話される).",
      "Nhóm 2: bỏ る + られる (食べる→食べられる, 見る→見られる).",
      "Nhóm 3: する→される, 来る→来（こ）られる."
    ],
    "sentencePattern": "人A は 人B に + V受身. Người làm hành động đi với に. Nếu là việc sáng tạo, phát minh thì dùng によって (この本は夏目漱石によって書かれた).",
    "examples": [
      {
        "jp": "子どものころ、よく母に叱られました。",
        "vi": "Hồi nhỏ tôi hay bị mẹ mắng."
      },
      {
        "jp": "電車の中で、隣の人に足を踏まれた。",
        "vi": "Trên tàu, tôi bị người bên cạnh giẫm vào chân."
      },
      {
        "jp": "このお寺は、五百年前に建てられました。",
        "vi": "Ngôi chùa này được xây cách đây 500 năm."
      }
    ],
    "maskedFrontExample": "",
    "verbGroupExamples": {
      "Nhóm 1": [
        {
          "pair": "言う → 言われる",
          "jp": "先生に「もっと勉強しなさい」と言われた。",
          "vi": "Tôi bị thầy bảo \"hãy học nhiều hơn\"."
        },
        {
          "pair": "取る → 取られる",
          "jp": "電車の中で、かばんを取られた。",
          "vi": "Tôi bị lấy mất túi trên tàu."
        },
        {
          "pair": "読む → 読まれる",
          "jp": "この小説は世界中で読まれている。",
          "vi": "Cuốn tiểu thuyết này được đọc trên khắp thế giới."
        },
        {
          "pair": "話す → 話される",
          "jp": "その言葉はアフリカで話されている。",
          "vi": "Ngôn ngữ đó được nói ở châu Phi."
        }
      ],
      "Nhóm 2": [
        {
          "pair": "食べる → 食べられる",
          "jp": "弟にケーキを食べられてしまった。",
          "vi": "Em trai đã ăn mất bánh của tôi."
        },
        {
          "pair": "見る → 見られる",
          "jp": "恥ずかしいところを友達に見られた。",
          "vi": "Tôi bị bạn nhìn thấy cảnh xấu hổ."
        }
      ],
      "Nhóm 3": [
        {
          "pair": "する → される",
          "jp": "友達に結婚式に招待された。",
          "vi": "Tôi được bạn mời đến đám cưới."
        },
        {
          "pair": "する → される",
          "jp": "彼は部下に尊敬されている。",
          "vi": "Anh ấy được cấp dưới kính trọng."
        },
        {
          "pair": "来る → 来（こ）られる",
          "jp": "夜中に友達に来られて、眠れなかった。",
          "vi": "Nửa đêm bạn tới nhà (làm phiền) nên tôi không ngủ được."
        }
      ]
    },
    "note": "Nhóm 2 có thể bị động và khả năng giống hệt hình thức (食べられる). Có 「人に」kèm chủ ngữ bị tác động thì là bị động; có が + nghĩa \"có thể\" thì là khả năng (xem G04). Câu 足を踏まれた vẫn giữ を: phần bị tác động nằm trong câu.",
    "tip": "Thấy 〜に〜(ら)れる thì tự hỏi \"ai làm gì với ai\". Khi nghe 叱られた, 言われた, 頼まれた, thường là người nói bị phiền hoặc được nhờ.",
    "tryConjugate": [
      "書く",
      "食べる",
      "する"
    ],
    "cloze": {
      "sentence": "昨日、電車で知らない人に足を（　）。",
      "answer": "踏まれました",
      "distractors": [
        "踏みました",
        "踏ませました",
        "踏めました"
      ]
    },
    "conjugationQuestions": [
      {
        "prompt": "「言う」→ thể bị động",
        "answer": "言われる",
        "distractors": [
          "言られる",
          "言わせる",
          "言える"
        ]
      },
      {
        "prompt": "「見る」→ thể bị động",
        "answer": "見られる",
        "distractors": [
          "見れる",
          "見させる",
          "見せる"
        ]
      }
    ]
  },
  {
    "id": "G02",
    "num": 2,
    "group": "A",
    "groupName": "Chia động từ",
    "pattern": "使役形",
    "reading": "しえきけい",
    "viName": "Thể sai khiến",
    "meaning": "Bắt, khiến ai làm gì (cưỡng ép) hoặc cho phép, để ai làm gì. Cũng dùng khi mình làm người khác có cảm xúc (母を心配させる: làm mẹ lo).",
    "formation": [
      "Nhóm 1: đuôi -u đổi thành -a + せる (書く→書かせる, 待つ→待たせる, 言う→言わせる).",
      "Nhóm 2: bỏ る + させる (食べる→食べさせる).",
      "Nhóm 3: する→させる, 来る→来（こ）させる."
    ],
    "sentencePattern": "Tự động từ: 人 を / に + V使役. Tha động từ: 人 に + 物 を + V使役.",
    "examples": [
      {
        "jp": "母は子どもに野菜を食べさせた。",
        "vi": "Mẹ bắt con ăn rau."
      },
      {
        "jp": "部長は私を出張に行かせた。",
        "vi": "Trưởng phòng cho (bắt) tôi đi công tác."
      },
      {
        "jp": "友達を三十分も待たせてしまった。",
        "vi": "Tôi đã để bạn phải chờ tận 30 phút."
      }
    ],
    "maskedFrontExample": "",
    "verbGroupExamples": {
      "Nhóm 1": [
        {
          "pair": "書く → 書かせる",
          "jp": "先生は生徒に作文を書かせた。",
          "vi": "Thầy bắt học sinh viết bài văn."
        },
        {
          "pair": "待つ → 待たせる",
          "jp": "彼女を一時間も待たせてしまった。",
          "vi": "Tôi đã để bạn gái phải chờ tận một tiếng."
        },
        {
          "pair": "行く → 行かせる",
          "jp": "親は子どもを塾に行かせている。",
          "vi": "Bố mẹ cho (bắt) con đi học thêm."
        },
        {
          "pair": "笑う → 笑わせる",
          "jp": "彼はいつもみんなを笑わせる。",
          "vi": "Anh ấy lúc nào cũng làm mọi người cười."
        }
      ],
      "Nhóm 2": [
        {
          "pair": "食べる → 食べさせる",
          "jp": "母は子どもに野菜を食べさせた。",
          "vi": "Mẹ bắt con ăn rau."
        },
        {
          "pair": "覚える → 覚えさせる",
          "jp": "先生は学生に毎日漢字を覚えさせる。",
          "vi": "Thầy bắt học sinh học thuộc kanji mỗi ngày."
        }
      ],
      "Nhóm 3": [
        {
          "pair": "する → させる",
          "jp": "部長は新入社員に会議の準備をさせた。",
          "vi": "Trưởng phòng bắt nhân viên mới chuẩn bị cho cuộc họp."
        },
        {
          "pair": "来る → 来（こ）させる",
          "jp": "先生は生徒を職員室に来させた。",
          "vi": "Thầy bảo học sinh đến phòng giáo viên."
        }
      ]
    },
    "note": "Một câu có thể là \"bắt buộc\" hoặc \"cho phép\", phải dựa vào ngữ cảnh. Mẫu 〜させてください / 〜させていただけませんか là **xin phép làm** (休ませてください: xin cho tôi nghỉ). Đừng nhầm với bị động (G01) và với 使役受身 (G03).",
    "tip": "Chủ ngữ của sai khiến là người có quyền (mẹ, thầy, sếp). Nghe 〜させてください thì người nói đang xin phép.",
    "tryConjugate": [
      "待つ",
      "食べる",
      "する"
    ],
    "cloze": {
      "sentence": "母は弟に、嫌いな野菜を無理に（　）。",
      "answer": "食べさせた",
      "distractors": [
        "食べられた",
        "食べたかった",
        "食べている"
      ]
    },
    "conjugationQuestions": [
      {
        "prompt": "「待つ」→ thể sai khiến",
        "answer": "待たせる",
        "distractors": [
          "待てせる",
          "待ちせる",
          "待たれる"
        ]
      },
      {
        "prompt": "「食べる」→ thể sai khiến",
        "answer": "食べさせる",
        "distractors": [
          "食べせる",
          "食べられる",
          "食べらせる"
        ]
      }
    ]
  },
  {
    "id": "G03",
    "num": 3,
    "group": "A",
    "groupName": "Chia động từ",
    "pattern": "使役受身形",
    "reading": "しえきうけみけい",
    "viName": "Thể sai khiến bị động",
    "meaning": "Bị bắt phải làm điều gì đó (thường là miễn cưỡng, không muốn).",
    "formation": [
      "Là sai khiến rồi chuyển bị động.",
      "Nhóm 1: dạng ngắn -a + される (書く→書かされる, 待つ→待たされる, 飲む→飲まされる). Đuôi す thì không rút gọn: 話す→話させられる.",
      "Nhóm 2: 食べる→食べさせられる.",
      "Nhóm 3: する→させられる, 来る→来（こ）させられる."
    ],
    "sentencePattern": "人A は 人B に 〜を + V使役受身. Người ra lệnh đi với に.",
    "examples": [
      {
        "jp": "子どものころ、母にピアノを習わされた。",
        "vi": "Hồi nhỏ tôi bị mẹ bắt học piano."
      },
      {
        "jp": "上司に残業をさせられて、デートに行けなかった。",
        "vi": "Bị sếp bắt tăng ca nên tôi không đi hẹn hò được."
      },
      {
        "jp": "飲み会で、無理にお酒を飲まされた。",
        "vi": "Ở buổi nhậu, tôi bị ép uống rượu."
      }
    ],
    "maskedFrontExample": "",
    "verbGroupExamples": {
      "Nhóm 1": [
        {
          "pair": "飲む → 飲まされる",
          "jp": "飲み会で、無理にお酒を飲まされた。",
          "vi": "Ở buổi nhậu, tôi bị ép uống rượu."
        },
        {
          "pair": "習う → 習わされる",
          "jp": "子どものころ、母にピアノを習わされた。",
          "vi": "Hồi nhỏ tôi bị mẹ bắt học piano."
        },
        {
          "pair": "待つ → 待たされる",
          "jp": "一時間も待たされて、とても疲れた。",
          "vi": "Bị bắt chờ cả tiếng nên tôi rất mệt."
        },
        {
          "pair": "話す → 話させられる (đuôi す không rút gọn)",
          "jp": "会議で、自分の失敗について話させられた。",
          "vi": "Trong cuộc họp, tôi bị bắt nói về lỗi của mình."
        }
      ],
      "Nhóm 2": [
        {
          "pair": "食べる → 食べさせられる",
          "jp": "嫌いな魚を無理に食べさせられた。",
          "vi": "Tôi bị ép ăn món cá mình ghét."
        },
        {
          "pair": "覚える → 覚えさせられる",
          "jp": "毎日、百個の単語を覚えさせられた。",
          "vi": "Mỗi ngày tôi bị bắt học thuộc 100 từ."
        }
      ],
      "Nhóm 3": [
        {
          "pair": "する → させられる",
          "jp": "罰として、教室を掃除させられた。",
          "vi": "Bị phạt nên tôi phải dọn lớp học."
        },
        {
          "pair": "来る → 来（こ）させられる",
          "jp": "日曜日なのに、会社に来させられた。",
          "vi": "Dù là Chủ nhật, tôi vẫn bị bắt đến công ty."
        }
      ]
    },
    "note": "Người nói thường **không muốn** làm việc đó. Khác G02: G02 là \"ai đó bắt người khác\", G03 là \"tôi bị bắt\".",
    "tip": "Thấy 〜(さ)せられた / 〜された đi với người có quyền (上司, 先生, 親) thì hiểu là \"bị ép phải làm\".",
    "tryConjugate": [
      "飲む",
      "食べる",
      "する"
    ],
    "cloze": {
      "sentence": "嫌いなのに、母に毎日牛乳を（　）。",
      "answer": "飲まされた",
      "distractors": [
        "飲ませた",
        "飲まれた",
        "飲めた"
      ]
    },
    "conjugationQuestions": [
      {
        "prompt": "「飲む」→ thể sai khiến bị động (dạng ngắn)",
        "answer": "飲まされる",
        "distractors": [
          "飲まれる",
          "飲ませる",
          "飲まさせる"
        ]
      },
      {
        "prompt": "「食べる」→ thể sai khiến bị động",
        "answer": "食べさせられる",
        "distractors": [
          "食べられさせる",
          "食べさせる",
          "食べられる"
        ]
      }
    ]
  },
  {
    "id": "G04",
    "num": 4,
    "group": "A",
    "groupName": "Chia động từ",
    "pattern": "可能形",
    "reading": "かのうけい",
    "viName": "Thể khả năng",
    "meaning": "Có thể làm gì (khả năng, hoặc hoàn cảnh cho phép làm).",
    "formation": [
      "Nhóm 1: đuôi -u đổi thành -e + る (書く→書ける, 読む→読める, 話す→話せる, 行く→行ける).",
      "Nhóm 2: bỏ る + られる (食べる→食べられる, 見る→見られる).",
      "Nhóm 3: する→できる, 来る→来（こ）られる."
    ],
    "sentencePattern": "Trợ từ を thường đổi thành が (日本語を話す→日本語が話せる). Mẫu tương đương: 〜ことができる.",
    "examples": [
      {
        "jp": "私は日本語の新聞が読めます。",
        "vi": "Tôi đọc được báo tiếng Nhật."
      },
      {
        "jp": "この部屋は十人まで入れます。",
        "vi": "Phòng này vào được tối đa 10 người."
      },
      {
        "jp": "昨日は忙しくて、昼ご飯が食べられなかった。",
        "vi": "Hôm qua bận quá nên tôi không ăn trưa được."
      }
    ],
    "maskedFrontExample": "",
    "verbGroupExamples": {
      "Nhóm 1": [
        {
          "pair": "読む → 読める",
          "jp": "私は日本語の新聞が読めます。",
          "vi": "Tôi đọc được báo tiếng Nhật."
        },
        {
          "pair": "話す → 話せる",
          "jp": "彼は英語が話せる。",
          "vi": "Anh ấy nói được tiếng Anh."
        },
        {
          "pair": "泳ぐ → 泳げる",
          "jp": "ここは浅いので、子どもでも泳げます。",
          "vi": "Chỗ này nông nên trẻ em cũng bơi được."
        },
        {
          "pair": "行く → 行ける",
          "jp": "明日は用事があって、パーティーに行けません。",
          "vi": "Mai tôi bận việc nên không đi dự tiệc được."
        }
      ],
      "Nhóm 2": [
        {
          "pair": "食べる → 食べられる",
          "jp": "私は納豆が食べられます。",
          "vi": "Tôi ăn được natto."
        },
        {
          "pair": "起きる → 起きられる",
          "jp": "最近、毎朝六時に起きられるようになった。",
          "vi": "Gần đây tôi dậy được lúc 6 giờ mỗi sáng."
        }
      ],
      "Nhóm 3": [
        {
          "pair": "する → できる",
          "jp": "私はスキーができます。",
          "vi": "Tôi trượt tuyết được."
        },
        {
          "pair": "来る → 来（こ）られる",
          "jp": "明日の会議に来られますか。",
          "vi": "Ngày mai anh/chị đến họp được không?"
        }
      ]
    },
    "note": "見える / 聞こえる là \"tự nhiên thấy / nghe thấy\", còn 見られる / 聞ける là \"có cơ hội / được phép xem, nghe\". Dạng rút gọn 食べれる, 見れる (bỏ ら) phổ biến khi nói nhưng thường được xem là không chuẩn trong đề thi.",
    "tip": "Có が đứng trước động từ thể khả năng thì hiểu là \"có thể\". Nghe 〜られません / 〜れない nghĩa là \"không thể\".",
    "tryConjugate": [
      "読む",
      "食べる",
      "来る"
    ],
    "cloze": {
      "sentence": "あの人の話が速すぎて、全然（　）。",
      "answer": "聞き取れませんでした",
      "distractors": [
        "聞き取りたくありませんでした",
        "聞き取らせませんでした",
        "聞き取りませんでした"
      ]
    },
    "conjugationQuestions": [
      {
        "prompt": "「読む」→ thể khả năng",
        "answer": "読める",
        "distractors": [
          "読まれる",
          "読ませる",
          "読もう"
        ]
      },
      {
        "prompt": "「来る」→ thể khả năng",
        "answer": "来られる",
        "distractors": [
          "来させる",
          "来よう",
          "来い"
        ]
      }
    ]
  },
  {
    "id": "G05",
    "num": 5,
    "group": "A",
    "groupName": "Chia động từ",
    "pattern": "意向形",
    "reading": "いこうけい",
    "viName": "Thể ý chí (ý định, rủ rê)",
    "meaning": "\"Hãy cùng… nhé\" (rủ rê), hoặc diễn tả ý định khi đi với と思う / とする.",
    "formation": [
      "Nhóm 1: đuôi -u đổi thành -o + う (書く→書こう, 読む→読もう, 行く→行こう, 話す→話そう).",
      "Nhóm 2: bỏ る + よう (食べる→食べよう, 見る→見よう).",
      "Nhóm 3: する→しよう, 来る→来（こ）よう."
    ],
    "sentencePattern": "Vよう (rủ rê, tự nhủ) · Vようと思う (định làm) · Vようとする (đang cố làm / sắp làm).",
    "examples": [
      {
        "jp": "週末、みんなで映画を見に行こう。",
        "vi": "Cuối tuần cả nhóm cùng đi xem phim nhé."
      },
      {
        "jp": "来年、日本で働こうと思っています。",
        "vi": "Sang năm tôi định làm việc ở Nhật."
      },
      {
        "jp": "家を出ようとしたとき、電話が鳴った。",
        "vi": "Đúng lúc định ra khỏi nhà thì điện thoại reo."
      }
    ],
    "maskedFrontExample": "",
    "verbGroupExamples": {
      "Nhóm 1": [
        {
          "pair": "行く → 行こう",
          "jp": "週末、海へ行こう。",
          "vi": "Cuối tuần đi biển nhé."
        },
        {
          "pair": "飲む → 飲もう",
          "jp": "仕事のあとで、一緒に飲もう。",
          "vi": "Tan làm cùng đi uống nhé."
        },
        {
          "pair": "待つ → 待とう",
          "jp": "ここで友達を待とうと思う。",
          "vi": "Tôi định chờ bạn ở đây."
        },
        {
          "pair": "話す → 話そう",
          "jp": "みんなでゆっくり話そう。",
          "vi": "Mọi người cùng thong thả nói chuyện nhé."
        }
      ],
      "Nhóm 2": [
        {
          "pair": "食べる → 食べよう",
          "jp": "昼ご飯は、この店で食べよう。",
          "vi": "Bữa trưa mình ăn ở quán này nhé."
        },
        {
          "pair": "見る → 見よう",
          "jp": "今夜、映画を見ようと思っている。",
          "vi": "Tối nay tôi định xem phim."
        }
      ],
      "Nhóm 3": [
        {
          "pair": "する → しよう",
          "jp": "来年は、毎日運動しようと思っています。",
          "vi": "Sang năm tôi định tập thể dục mỗi ngày."
        },
        {
          "pair": "来る → 来（こ）よう",
          "jp": "また来年も、この町に来よう。",
          "vi": "Sang năm lại đến thị trấn này nữa nhé."
        }
      ]
    },
    "note": "〜ようと思う là ý định mới nghĩ ra hoặc đang cân nhắc; 〜つもりだ là dự định chắc hơn.",
    "tip": "Thấy 〜ようと思っている / 〜ようと思います thì đó là ý định của người nói. Thấy 〜ようとしたとき thì \"đúng lúc sắp làm thì…\".",
    "tryConjugate": [
      "行く",
      "食べる",
      "来る"
    ],
    "cloze": {
      "sentence": "週末、友達と映画を見に行こうと（　）。",
      "answer": "思っています",
      "distractors": [
        "思われています",
        "思わせています",
        "思われました"
      ]
    },
    "conjugationQuestions": [
      {
        "prompt": "「行く」→ thể ý chí",
        "answer": "行こう",
        "distractors": [
          "行きよう",
          "行かよう",
          "行くよう"
        ]
      },
      {
        "prompt": "「食べる」→ thể ý chí",
        "answer": "食べよう",
        "distractors": [
          "食べろう",
          "食べおう",
          "食べるよう"
        ]
      }
    ]
  },
  {
    "id": "G06",
    "num": 6,
    "group": "B",
    "groupName": "Điều kiện",
    "pattern": "〜と（〜と、〜）",
    "reading": "",
    "viName": "Hễ… thì…",
    "meaning": "Hễ A thì B (kết quả tất yếu, quy luật, thói quen). Cũng dùng khi làm A thì **phát hiện** ra B (〜と、〜た).",
    "formation": [
      "V thể từ điển / ない + と · Aい + と · Aな / N + だと."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "このボタンを押すと、ドアが開きます。",
        "vi": "Hễ bấm nút này thì cửa mở."
      },
      {
        "jp": "春になると、桜が咲きます。",
        "vi": "Cứ đến mùa xuân là hoa anh đào nở."
      },
      {
        "jp": "ドアを開けると、猫が立っていた。",
        "vi": "Mở cửa ra thì thấy một con mèo đứng đó."
      }
    ],
    "maskedFrontExample": "このボタンを押す〇〇〇、ドアが開きます。",
    "verbGroupExamples": {},
    "note": "Vế sau **không dùng** ý chí, mệnh lệnh, nhờ vả, rủ rê, mong muốn (〜たい, 〜てください, 〜よう). Trường hợp đó dùng たら (G08).",
    "tip": "〜と + hiện tượng tự nhiên / kết quả tất yếu thì chọn と. 〜と、〜た là \"phát hiện bất ngờ\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "この道をまっすぐ行く（　）、右側に郵便局があります。",
      "answer": "と",
      "distractors": [
        "ても",
        "ながら",
        "ために"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G07",
    "num": 7,
    "group": "B",
    "groupName": "Điều kiện",
    "pattern": "〜ば",
    "reading": "",
    "viName": "Nếu… thì…",
    "meaning": "Nếu A thì B (A là điều kiện cần để B xảy ra). Dạng 〜ば〜のに diễn tả tiếc nuối (\"giá mà… thì đã…\").",
    "formation": [
      "Nhóm 1: đuôi -u đổi thành -e + ば (書く→書けば, 行く→行けば).",
      "Nhóm 2: bỏ る + れば (食べる→食べれば). Nhóm 3: する→すれば, 来る→来れば.",
      "Aい: bỏ い + ければ (安い→安ければ). Aな / N: なら(ば) hoặc であれば.",
      "Phủ định: 〜なければ."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "毎日練習すれば、上手になりますよ。",
        "vi": "Nếu luyện tập mỗi ngày thì sẽ giỏi lên đấy."
      },
      {
        "jp": "安ければ、買います。",
        "vi": "Nếu rẻ thì tôi sẽ mua."
      },
      {
        "jp": "もっと早く起きれば、電車に間に合ったのに。",
        "vi": "Giá mà dậy sớm hơn thì đã kịp tàu rồi."
      }
    ],
    "maskedFrontExample": "毎日練習すれ〇〇〇、上手になりますよ。",
    "verbGroupExamples": {},
    "note": "Vế trước là điều kiện cần thiết. Vế sau rất khó dùng với ý chí / nhờ vả nếu vế trước là một hành động (đổi sang たら). Cụm cố định hay gặp: 〜なければならない (phải), 〜ばいい (chỉ cần).",
    "tip": "〜ば〜のに là tiếc nuối. 〜なければ〜ない là \"không… thì không…\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "もっと早く起きれ（　）、電車に間に合ったのに。",
      "answer": "ば",
      "distractors": [
        "ても",
        "たり",
        "ながら"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G08",
    "num": 8,
    "group": "B",
    "groupName": "Điều kiện",
    "pattern": "〜たら",
    "reading": "",
    "viName": "Nếu / khi… thì…",
    "meaning": "Nếu / khi / sau khi A thì B. Là mẫu điều kiện **rộng nhất**; vế sau tự do (có thể là ý chí, nhờ vả, mệnh lệnh).",
    "formation": [
      "Thể た + ら (書いたら, 食べたら, 安かったら, 暇だったら, 雨だったら)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "駅に着いたら、電話してください。",
        "vi": "Khi đến ga thì gọi điện cho tôi nhé."
      },
      {
        "jp": "宿題が終わったら、遊びに行ってもいいよ。",
        "vi": "Làm xong bài tập thì được đi chơi."
      },
      {
        "jp": "もし宝くじが当たったら、世界一周旅行がしたい。",
        "vi": "Nếu trúng số, tôi muốn đi du lịch vòng quanh thế giới."
      }
    ],
    "maskedFrontExample": "駅に着い〇〇〇、電話してください。",
    "verbGroupExamples": {},
    "note": "Vế sau có ý chí hoặc nhờ vả thì dùng たら, không dùng と. 〜たら、〜た cũng có nghĩa \"phát hiện\" giống と.",
    "tip": "Nghe 〜たら、連絡して / 教えて thì đó là chỉ dẫn \"khi… thì làm…\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "日本に着い（　）、すぐ連絡してください。",
      "answer": "たら",
      "distractors": [
        "と",
        "ば",
        "ても"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G09",
    "num": 9,
    "group": "B",
    "groupName": "Điều kiện",
    "pattern": "〜なら",
    "reading": "",
    "viName": "Nếu là… thì…",
    "meaning": "\"Nếu là chuyện đó thì…\" — dựa trên thông tin người kia vừa nói hoặc tình huống đã biết; hay dùng để **khuyên, gợi ý**.",
    "formation": [
      "V / Aい thể thường + なら · Aな / N + なら (bỏ だ)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "A: 来週、京都へ行くんです。 B: 京都へ行くなら、清水寺は見たほうがいいですよ。",
        "vi": "A: Tuần sau tôi đi Kyoto. B: Nếu đi Kyoto thì nên xem chùa Kiyomizu đấy."
      },
      {
        "jp": "日本語を勉強するなら、この本がおすすめです。",
        "vi": "Nếu học tiếng Nhật thì tôi gợi ý cuốn này."
      }
    ],
    "maskedFrontExample": "A: 来週、京都へ行くんです。 B: 京都へ行く〇〇〇、清水寺は見たほうがいいですよ。",
    "verbGroupExamples": {},
    "note": "Với なら, điều ở vế sau (lời khuyên) thường xảy ra **trước** hành động ở vế trước. Với たら (G08), vế sau xảy ra **sau**.",
    "tip": "Hội thoại A nêu kế hoạch, B đáp 〜なら + gợi ý.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "A「日本語を勉強したいんです。」 B「日本語を勉強する（　）、この本がいいですよ。」",
      "answer": "なら",
      "distractors": [
        "たら",
        "と",
        "ても"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G10",
    "num": 10,
    "group": "C",
    "groupName": "Phỏng đoán & truyền đạt",
    "pattern": "〜そうだ",
    "reading": "",
    "viName": "Trông có vẻ / nghe nói",
    "meaning": "Có **hai nghĩa tùy hình thức**: (1) trông có vẻ, sắp (dựa vào quan sát); (2) nghe nói (truyền đạt thông tin).",
    "formation": [
      "Dáng vẻ: V-ます bỏ ます + そうだ (降りそうだ) · Aい bỏ い + そうだ (おいしそうだ; いい→よさそうだ, ない→なさそうだ) · Aな bỏ な + そうだ (元気そうだ).",
      "Nghe nói: **thể thường** + そうだ (雨が降るそうだ)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "空が暗いですね。今にも雨が降りそうです。",
        "vi": "Trời tối nhỉ. Trông sắp mưa đến nơi."
      },
      {
        "jp": "このケーキ、おいしそうですね。",
        "vi": "Cái bánh này trông ngon nhỉ."
      },
      {
        "jp": "天気予報によると、明日は雪が降るそうです。",
        "vi": "Theo dự báo thời tiết, nghe nói mai có tuyết."
      }
    ],
    "maskedFrontExample": "空が暗いですね。今にも雨が降り〇〇〇です。",
    "verbGroupExamples": {},
    "note": "Nhìn **hình thức** để chọn nghĩa: V-ます bỏ ます + そう là \"có vẻ\"; thể thường + そう là \"nghe nói\". Phủ định của \"có vẻ\": 降りそうもない / 降らなそうだ.",
    "tip": "Có 〜によると / 〜では đi trước thì thường là \"nghe nói\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "空が暗くなってきた。もうすぐ雨が降り（　）。",
      "answer": "そうだ",
      "distractors": [
        "ようだ",
        "らしい",
        "はずだ"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G11",
    "num": 11,
    "group": "C",
    "groupName": "Phỏng đoán & truyền đạt",
    "pattern": "〜ようだ／〜みたいだ",
    "reading": "",
    "viName": "Hình như / giống như",
    "meaning": "(1) Hình như (suy đoán dựa trên **cảm nhận, quan sát trực tiếp** của người nói). (2) Giống như (ví von).",
    "formation": [
      "V / Aい thể thường + ようだ · Aな + な + ようだ · N + の + ようだ. みたいだ thì nối thẳng, không の / な, dùng nhiều trong khẩu ngữ."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "部屋の電気がついている。誰かいるようだ。",
        "vi": "Đèn phòng đang sáng. Hình như có ai đó."
      },
      {
        "jp": "彼は風邪をひいたようです。",
        "vi": "Hình như anh ấy bị cảm."
      },
      {
        "jp": "あの人は、まるで子どものように笑う。",
        "vi": "Người đó cười như một đứa trẻ."
      }
    ],
    "maskedFrontExample": "部屋の電気がついている。誰かいる〇〇〇。",
    "verbGroupExamples": {},
    "note": "Khác らしい (G12): ようだ dựa trên điều người nói **tự thấy / tự cảm nhận**; らしい dựa trên thông tin **nghe, đọc được**.",
    "tip": "どうやら〜ようだ = \"có lẽ / hình như\". まるで〜ようだ = ví von.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "部屋の電気がついている。誰かいる（　）。",
      "answer": "ようだ",
      "distractors": [
        "ことだ",
        "ために",
        "そうに"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G12",
    "num": 12,
    "group": "C",
    "groupName": "Phỏng đoán & truyền đạt",
    "pattern": "〜らしい",
    "reading": "",
    "viName": "Nghe nói / có vẻ / đúng kiểu",
    "meaning": "(1) Nghe nói, có vẻ (dựa trên thông tin gián tiếp, người nói không khẳng định). (2) \"Đúng kiểu / đúng chất\" (男らしい, 春らしい).",
    "formation": [
      "V / Aい thể thường + らしい · Aな (bỏ だ) / N + らしい."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "田中さんは来月結婚するらしい。",
        "vi": "Nghe nói tháng sau anh Tanaka kết hôn."
      },
      {
        "jp": "今日は春らしい暖かい日だ。",
        "vi": "Hôm nay là một ngày ấm áp đúng kiểu mùa xuân."
      }
    ],
    "maskedFrontExample": "田中さんは来月結婚する〇〇〇。",
    "verbGroupExamples": {},
    "note": "So với そうだ (nghe nói) thì らしい mềm hơn, ít khẳng định hơn. So với ようだ (G11) thì dựa trên thông tin nghe được, không phải cảm nhận trực tiếp.",
    "tip": "どうも〜らしい = \"hình như\". N + らしい (không có の) là \"đúng kiểu N\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "あの二人は兄弟（　）けど、あまり似ていない。",
      "answer": "らしい",
      "distractors": [
        "そうな",
        "だらけ",
        "ばかり"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G13",
    "num": 13,
    "group": "C",
    "groupName": "Phỏng đoán & truyền đạt",
    "pattern": "〜はず",
    "reading": "",
    "viName": "Chắc chắn là / đáng lẽ",
    "meaning": "Chắc chắn là, theo lẽ thường thì phải là (suy luận có căn cứ). 〜はずがない: không thể nào. 〜はずだったのに: đáng lẽ đã…",
    "formation": [
      "V / Aい thể thường + はず · Aな + な + はず · N + の + はず."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "彼は今日来るはずです。",
        "vi": "Anh ấy chắc chắn hôm nay sẽ đến (theo lịch / theo lẽ thường)."
      },
      {
        "jp": "そんな高い物が売れるはずがない。",
        "vi": "Món đắt như thế không thể nào bán được."
      },
      {
        "jp": "会議は三時に始まるはずだったのに、まだ始まらない。",
        "vi": "Cuộc họp đáng lẽ bắt đầu lúc 3 giờ mà vẫn chưa bắt đầu."
      }
    ],
    "maskedFrontExample": "彼は今日来る〇〇〇です。",
    "verbGroupExamples": {},
    "note": "はず không dùng cho **ý chí của người nói** (khác つもり). Không dùng khi tự làm gì đó của chính mình.",
    "tip": "Câu có 確か〜はずです thường là \"nhớ là… (nhưng chưa chắc)\". Lý do đứng trước (〜から) là dấu hiệu của はず.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "彼は日本に十年住んでいたから、日本語が上手な（　）です。",
      "answer": "はず",
      "distractors": [
        "つもり",
        "ため",
        "ばかり"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G14",
    "num": 14,
    "group": "C",
    "groupName": "Phỏng đoán & truyền đạt",
    "pattern": "〜わけではない",
    "reading": "",
    "viName": "Không hẳn là…",
    "meaning": "Không hẳn là, không có nghĩa là (phủ định một phần, tránh người nghe hiểu nhầm).",
    "formation": [
      "V / Aい thể thường + わけではない · Aな + な + わけではない · N + という + わけではない."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "日本料理が嫌いなわけではありませんが、あまり食べません。",
        "vi": "Không phải tôi ghét món Nhật, nhưng tôi ít ăn."
      },
      {
        "jp": "毎日運動しているわけではないが、週に二回は走っている。",
        "vi": "Không phải ngày nào cũng tập, nhưng một tuần tôi chạy hai lần."
      }
    ],
    "maskedFrontExample": "日本料理が嫌いな〇〇〇が、あまり食べません。",
    "verbGroupExamples": {},
    "note": "Khác 〜わけがない (không thể nào). Hay đi với 別に, 必ずしも.",
    "tip": "Sau 〜わけではない thường có が / けど rồi mới là ý thật của người nói hoặc tác giả. Khi đọc, hãy chú ý phần sau が.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "お酒が嫌いな（　）ではないが、今日は飲まない。",
      "answer": "わけ",
      "distractors": [
        "ところ",
        "うち",
        "とおり"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G15",
    "num": 15,
    "group": "D",
    "groupName": "Hành động & trạng thái",
    "pattern": "〜ておく",
    "reading": "",
    "viName": "Làm sẵn / để nguyên",
    "meaning": "Làm sẵn (chuẩn bị trước cho việc sau), hoặc để nguyên trạng thái đó.",
    "formation": [
      "Vて + おく. Khẩu ngữ: 〜とく (読んどく)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "旅行の前に、ホテルを予約しておきます。",
        "vi": "Trước chuyến đi, tôi sẽ đặt sẵn khách sạn."
      },
      {
        "jp": "窓は開けておいてください。",
        "vi": "Cứ để cửa sổ mở nhé."
      }
    ],
    "maskedFrontExample": "旅行の前に、ホテルを予約し〇〇〇。",
    "verbGroupExamples": {},
    "note": "Đi với động từ có chủ ý. Khác 〜てある (G18): ておく là hành động của người nói, てある là trạng thái kết quả.",
    "tip": "Nghe 〜ておいてください là \"làm giúp trước nhé\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "お客さんが来る前に、部屋を掃除して（　）ましょう。",
      "answer": "おき",
      "distractors": [
        "み",
        "いき",
        "くれ"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G16",
    "num": 16,
    "group": "D",
    "groupName": "Hành động & trạng thái",
    "pattern": "〜てしまう",
    "reading": "",
    "viName": "Xong hẳn / lỡ mất",
    "meaning": "(1) Làm xong hẳn, làm hết. (2) Lỡ (làm), tiếc nuối hoặc áy náy.",
    "formation": [
      "Vて + しまう. Khẩu ngữ: 〜ちゃう / 〜じゃう."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "宿題を全部やってしまった。",
        "vi": "Tôi đã làm xong hết bài tập."
      },
      {
        "jp": "大事な書類を電車に忘れてしまった。",
        "vi": "Tôi lỡ để quên tài liệu quan trọng trên tàu."
      },
      {
        "jp": "財布を落としちゃった。",
        "vi": "Tôi lỡ làm rơi ví mất rồi."
      }
    ],
    "maskedFrontExample": "宿題を全部やっ〇〇〇。",
    "verbGroupExamples": {},
    "note": "Nghĩa (1) hay đi với 全部 / もう; nghĩa (2) hay đi với động từ không chủ ý (忘れる, 落とす, 間違える).",
    "tip": "Nghe 〜ちゃった thì thường người nói đang than thở.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "大事な書類を電車の中に忘れて（　）。",
      "answer": "しまった",
      "distractors": [
        "おいた",
        "みた",
        "あげた"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G17",
    "num": 17,
    "group": "D",
    "groupName": "Hành động & trạng thái",
    "pattern": "〜てみる",
    "reading": "",
    "viName": "Thử làm",
    "meaning": "Thử làm gì để xem thế nào.",
    "formation": [
      "Vて + みる."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "この服、着てみてもいいですか。",
        "vi": "Tôi mặc thử bộ này có được không?"
      },
      {
        "jp": "納豆を一度食べてみたいです。",
        "vi": "Tôi muốn ăn thử natto một lần."
      }
    ],
    "maskedFrontExample": "この服、着〇〇〇てもいいですか。",
    "verbGroupExamples": {},
    "note": "Chữ みる trong mẫu này thường viết bằng hiragana. Không có nghĩa \"nhìn\".",
    "tip": "〜てみたい là \"muốn thử\"; 〜てみてください là \"hãy thử\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "納豆を食べたことがないので、一度食べて（　）たいです。",
      "answer": "み",
      "distractors": [
        "しまい",
        "おき",
        "あげ"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G18",
    "num": 18,
    "group": "D",
    "groupName": "Hành động & trạng thái",
    "pattern": "〜てある",
    "reading": "",
    "viName": "Đã được làm sẵn (trạng thái)",
    "meaning": "Trạng thái kết quả của một hành động **có chủ ý** do ai đó làm sẵn.",
    "formation": [
      "Vtha + て + ある. Trợ từ を đổi thành が (窓を開ける→窓が開けてある)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "机の上に花が飾ってあります。",
        "vi": "Trên bàn có hoa được cắm sẵn."
      },
      {
        "jp": "黒板に今日の予定が書いてある。",
        "vi": "Trên bảng đã viết sẵn lịch hôm nay."
      }
    ],
    "maskedFrontExample": "机の上に花が飾っ〇〇〇ります。",
    "verbGroupExamples": {},
    "note": "〜ている với **tự động từ** (ドアが開いている: cửa đang mở) nói trạng thái tự nhiên; 〜てある với **tha động từ** (ドアが開けてある: cửa đã được ai đó mở sẵn) nhấn mạnh có người chủ ý.",
    "tip": "〜が + 〜てある gợi \"đã được chuẩn bị\", \"đã được làm sẵn\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "机の上に花が飾って（　）。",
      "answer": "ある",
      "distractors": [
        "いる",
        "しまう",
        "くる"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G19",
    "num": 19,
    "group": "D",
    "groupName": "Hành động & trạng thái",
    "pattern": "〜てくる／〜ていく",
    "reading": "",
    "viName": "Đến / đi, dần dần",
    "meaning": "(1) Di chuyển lại gần (くる) hoặc ra xa (いく). (2) Thay đổi dần dần đến hiện tại (くる) hoặc từ giờ về sau (いく). (3) 〜てくる: đi làm gì rồi quay lại.",
    "formation": [
      "Vて + くる / いく."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "向こうから犬が走ってきた。",
        "vi": "Con chó chạy về phía tôi từ đằng kia."
      },
      {
        "jp": "寒くなってきましたね。",
        "vi": "Trời bắt đầu lạnh dần rồi nhỉ."
      },
      {
        "jp": "ちょっとコンビニへ行ってきます。",
        "vi": "Tôi ra cửa hàng tiện lợi một chút (rồi quay lại)."
      },
      {
        "jp": "これからも日本語を勉強していきたいです。",
        "vi": "Từ giờ về sau tôi cũng muốn tiếp tục học tiếng Nhật."
      }
    ],
    "maskedFrontExample": "向こうから犬が走っ〇〇〇。",
    "verbGroupExamples": {},
    "note": "くる = hướng về người nói / đến hiện tại; いく = đi xa người nói / từ nay về sau.",
    "tip": "〜てきます là câu chào khi ra ngoài (đi rồi về). Đọc 〜ていく thì thường nói về tương lai.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "向こうから犬が走って（　）。",
      "answer": "きた",
      "distractors": [
        "いった",
        "おいた",
        "しまった"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G20",
    "num": 20,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜ことにする／〜ことになる",
    "reading": "",
    "viName": "Quyết định / được quyết định",
    "meaning": "〜ことにする: **tự mình** quyết định. 〜ことになる: **sự việc được quyết định** (do công ty, hoàn cảnh, quy định…), không phải ý của riêng mình.",
    "formation": [
      "V thể từ điển / ない + ことにする / ことになる."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "来月から、毎朝走ることにしました。",
        "vi": "Từ tháng sau, tôi quyết định chạy bộ mỗi sáng."
      },
      {
        "jp": "来月、東京へ転勤することになりました。",
        "vi": "Tháng sau tôi được điều chuyển (nên sẽ chuyển) lên Tokyo."
      },
      {
        "jp": "この部屋では、飲食は禁止されていることになっている。",
        "vi": "Trong phòng này, ăn uống là điều không được phép (theo quy định)."
      }
    ],
    "maskedFrontExample": "来月から、毎朝走る〇〇〇。",
    "verbGroupExamples": {},
    "note": "Mẫu 〜ことになっている chỉ quy định, thông lệ.",
    "tip": "Hễ có chữ 会社の都合, 上司の命令, 規則 thì thường là ことになる.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "会社の都合で、来月から大阪で働く（　）。",
      "answer": "ことになりました",
      "distractors": [
        "ことにしました",
        "ようにしました",
        "つもりでした"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G21",
    "num": 21,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜ようにする／〜ようになる",
    "reading": "",
    "viName": "Cố gắng / trở nên",
    "meaning": "〜ようにする: cố gắng, giữ thói quen làm (hoặc không làm). 〜ようになる: dần trở nên (làm được, có thói quen) mà trước kia chưa.",
    "formation": [
      "V thể từ điển / ない + ようにする · V thể từ điển / khả năng + ようになる."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "健康のために、毎日野菜を食べるようにしています。",
        "vi": "Vì sức khỏe, tôi cố gắng ăn rau mỗi ngày."
      },
      {
        "jp": "練習して、泳げるようになりました。",
        "vi": "Nhờ luyện tập, tôi đã bơi được."
      },
      {
        "jp": "最近、朝早く起きられるようになった。",
        "vi": "Gần đây tôi đã dậy sớm được."
      }
    ],
    "maskedFrontExample": "健康のために、毎日野菜を食べる〇〇〇。",
    "verbGroupExamples": {},
    "note": "ようにする là **nỗ lực của mình**; ようになる là **sự thay đổi tự nhiên**. Đừng nhầm với 〜ことにする (G20: quyết định một lần).",
    "tip": "Thấy động từ khả năng + ようになった thì hiểu là \"đã làm được rồi\".",
    "tryConjugate": [],
    "cloze": {
      "sentence": "毎日練習したら、泳げる（　）。",
      "answer": "ようになりました",
      "distractors": [
        "ことになりました",
        "ようにしました",
        "ことにしました"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G22",
    "num": 22,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜ために／〜ように",
    "reading": "",
    "viName": "Để (mục đích)",
    "meaning": "Diễn tả mục đích (\"để…\").",
    "formation": [
      "〜ために: V thể từ điển (**động từ có ý chí**, cùng chủ ngữ) hoặc N + の + ために.",
      "〜ように: V thể từ điển / ない / khả năng (**động từ không ý chí**: 忘れない, 読める, 分かる…)."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "健康のために、毎日歩いています。",
        "vi": "Vì sức khỏe, tôi đi bộ mỗi ngày."
      },
      {
        "jp": "忘れないように、メモを取ります。",
        "vi": "Để không quên, tôi ghi chú lại."
      },
      {
        "jp": "子どもにも読めるように、ひらがなで書きました。",
        "vi": "Để trẻ em cũng đọc được, tôi viết bằng hiragana."
      }
    ],
    "maskedFrontExample": "健康の〇〇〇、毎日歩いています。",
    "verbGroupExamples": {},
    "note": "Quy tắc đơn giản: hành động có chủ ý dùng ために, trạng thái hoặc khả năng dùng ように. Đừng nhầm với ように ở G21 và G25.",
    "tip": "Thấy 〜(ら)れる, 〜ない đứng trước thì thường là ように.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "子どもにも読める（　）、ひらがなで書きました。",
      "answer": "ように",
      "distractors": [
        "ために",
        "ほど",
        "ばかり"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G23",
    "num": 23,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜ばかり",
    "reading": "",
    "viName": "Vừa mới / chỉ toàn",
    "meaning": "(1) 〜たばかり: vừa mới làm xong. (2) 〜てばかりいる: chỉ toàn làm (một việc, thường mang ý chê). (3) N + ばかり: chỉ toàn N.",
    "formation": [
      "Vた + ばかり · Vて + ばかりいる · N + ばかり."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "昼ご飯を食べたばかりなので、お腹がいっぱいです。",
        "vi": "Vì vừa ăn trưa xong nên tôi no bụng."
      },
      {
        "jp": "彼は毎日ゲームをしてばかりいる。",
        "vi": "Anh ấy ngày nào cũng chỉ toàn chơi game."
      },
      {
        "jp": "最近、疲れることばかりだ。",
        "vi": "Dạo này toàn những chuyện mệt mỏi."
      }
    ],
    "maskedFrontExample": "昼ご飯を食べた〇〇〇なので、お腹がいっぱいです。",
    "verbGroupExamples": {},
    "note": "〜たばかり nói về khoảng cách thời gian ngắn theo cảm nhận của người nói, không phải thời gian cụ thể. 〜てばかり thường mang ý phàn nàn.",
    "tip": "Vた + ばかり → \"vừa mới\". Vて + ばかり → \"chỉ toàn\" (thường là phê phán).",
    "tryConjugate": [],
    "cloze": {
      "sentence": "彼は毎日ゲームを（　）ばかりいる。",
      "answer": "して",
      "distractors": [
        "した",
        "する",
        "しよう"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G24",
    "num": 24,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜について／〜に対して",
    "reading": "",
    "viName": "Về / đối với",
    "meaning": "〜について: \"về…\" (chủ đề, nội dung). 〜に対して: \"đối với…\" (đối tượng của hành động hoặc thái độ), hoặc diễn tả sự **đối lập** (AはBなのに対して、CはD).",
    "formation": [
      "N + について / N + に対して."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "日本の文化について調べています。",
        "vi": "Tôi đang tìm hiểu về văn hóa Nhật."
      },
      {
        "jp": "お客様に対して、失礼なことを言ってはいけません。",
        "vi": "Không được nói điều bất lịch sự đối với khách hàng."
      },
      {
        "jp": "兄は静かなのに対して、弟はとても元気だ。",
        "vi": "Anh trai thì trầm lặng, trong khi em trai thì rất hoạt bát."
      }
    ],
    "maskedFrontExample": "日本の文化〇〇〇調べています。",
    "verbGroupExamples": {},
    "note": "について là chủ đề, に対して là đối tượng hoặc sự đối lập.",
    "tip": "〜について + 調べる / 話す / 考える / 意見. 〜に対して + 態度 / 質問 / 反対.",
    "tryConjugate": [],
    "cloze": {
      "sentence": "日本の文化（　）調べています。",
      "answer": "について",
      "distractors": [
        "に対して",
        "によって",
        "として"
      ]
    },
    "conjugationQuestions": []
  },
  {
    "id": "G25",
    "num": 25,
    "group": "E",
    "groupName": "Mẫu câu thường gặp",
    "pattern": "〜ように言う／頼む／注意する",
    "reading": "",
    "viName": "Bảo / nhờ / nhắc ai làm gì",
    "meaning": "Truyền đạt gián tiếp lời bảo, lời nhờ, lời dặn, lời nhắc.",
    "formation": [
      "V thể từ điển / ない + ように + 言う / 頼む / 注意する / 伝える."
    ],
    "sentencePattern": "",
    "examples": [
      {
        "jp": "医者に、お酒を飲まないように言われました。",
        "vi": "Bác sĩ dặn tôi đừng uống rượu."
      },
      {
        "jp": "先生は学生に、静かにするように注意した。",
        "vi": "Thầy nhắc học sinh giữ trật tự."
      },
      {
        "jp": "母に、早く帰ってくるように頼まれた。",
        "vi": "Tôi được mẹ dặn về sớm."
      }
    ],
    "maskedFrontExample": "医者に、お酒を飲まない〇〇〇。",
    "verbGroupExamples": {},
    "note": "Nói trực tiếp thì dùng 〜てください / 〜ないでください; truyền đạt lại thì dùng 〜ように言う. Đừng nhầm với ように ở G22 (mục đích).",
    "tip": "〜ように言われる / 頼まれる thường là bị / được người khác dặn (kết hợp với bị động G01).",
    "tryConjugate": [],
    "cloze": {
      "sentence": "医者に、お酒を飲まない（　）言われました。",
      "answer": "ように",
      "distractors": [
        "ために",
        "ことに",
        "ばかり"
      ]
    },
    "conjugationQuestions": []
  }
];
