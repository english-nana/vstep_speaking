// ==========================================================================
// SPEAKING PART 1 — 40 STANDALONE TOPICS (17 CHỦ ĐỀ ĐẦY ĐỦ BÀI HỌC · 23 CHỦ ĐỀ ĐANG CẬP NHẬT BÀI MẪU)
// Áp dụng công thức A-R-E (Answer + Reason -> Example -> Feeling/Result)
// Thiết kế ngắn gọn, dễ đọc cho học sinh yếu (B1: ~29–36 từ | B2: ~34–40 từ)
// Mục V: 8 từ/cụm từ mở rộng có đầy đủ IPA & ví dụ cho mỗi Level
// ==========================================================================

window.SPEAKING_TOPICS = [
  // ==========================================================================
  // ĐỀ 01: TRAVELLING
  // ==========================================================================
  {
    id: "topic-travelling",
    number: "01",
    title: "Travelling",
    titleVi: "Đi du lịch & Chuẩn bị chuyến đi",
    description:
      "Luyện 3 câu hỏi về sở thích đi du lịch cùng bạn bè hay đi một mình, những thứ thường chuẩn bị trước chuyến đi và mùa du lịch đẹp nhất ở quê hương.",
    questionsCount: 3,
    questions: [
      {
        id: "travelling_q1",
        num: 1,
        prompt: "Do you prefer traveling with friends or traveling alone?",
        analysis: {
          questionType: "Câu hỏi lựa chọn ('Do you prefer... or...'). Chọn rõ một phương án, nêu lý do, ví dụ hoạt động cùng nhau rồi chốt lại lựa chọn.",
          tense: "Hiện tại đơn ('I prefer travelling...' hoặc 'I definitely prefer travelling...').",
          length: "4 câu mạch lạc (B1 ~49 từ | B2 ~64 từ), nêu hoạt động trải nghiệm, hỗ trợ lẫn nhau và chia sẻ chi phí."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'enjoyable' (/ɪnˈdʒɔɪəbl/ — nhấn âm 2), 'transportation' (/ˌtrænspərˈteɪʃn/) và nuốt đuôi /s/, /z/ ở 'experiences', 'costs', 'places'.",
          "Ngữ pháp: Dùng V-ing sau 'prefer' và 'enjoy' ('prefer travelling', 'enjoy sharing', không nói 'prefer travel'); giữ to be số ít sau cụm V-ing làm chủ ngữ ('travelling with friends is a better choice', không dùng 'are').",
          "Ngữ pháp: Đừng bỏ '-s' ở danh từ đếm được số nhiều trong bài mẫu ('new places', 'different kinds', 'hotel rooms', 'travel costs')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn đi cùng bạn bè + Lý do)",
                text: "I prefer travelling with friends because it's more fun and enjoyable."
              },
              {
                label: "E (Hoạt động cùng nhau + Hỗ trợ nhau khi gặp sự cố)",
                text: "Kể 3 hoạt động (visit new places, try local food, take photos together) và bổ sung ý giúp đỡ nhau (help each other) nếu gặp vấn đề trong chuyến đi."
              },
              {
                label: "Chốt lựa chọn (So, I think...)",
                text: "So, I think travelling with friends is a better choice for me."
              }
            ],
            modelAnswer:
              "I prefer <strong>travelling with friends</strong> because it's more fun and <strong>enjoyable</strong>. We can <strong>visit new places</strong>, <strong>try local food</strong>, and <strong>take photos together</strong>. Also, if we have any problems <strong>during the trip</strong>, we can <strong>help each other</strong>. So, I think travelling with friends is a <strong>better choice</strong> for me.",
            vocab: [
              {
                word: "travelling with friends",
                ipa: "/ˈtrævəlɪŋ wɪð frendz/",
                pos: "n. phr.",
                meaning: "việc đi du lịch cùng bạn bè",
                example: "I prefer <strong>travelling with friends</strong> because it's more fun."
              },
              {
                word: "enjoyable",
                ipa: "/ɪnˈdʒɔɪəbl/",
                pos: "adj.",
                meaning: "thú vị, vui vẻ",
                example: "Going on a group trip is always more <strong>enjoyable</strong>."
              },
              {
                word: "visit new places",
                ipa: "/ˈvɪzɪt nuː ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "tham quan những địa điểm mới",
                example: "We can <strong>visit new places</strong> and learn about local culture."
              },
              {
                word: "try local food",
                ipa: "/traɪ ˈloʊkl fuːd/",
                pos: "v. phr.",
                meaning: "thử các món ăn địa phương",
                example: "Whenever we travel, we love to <strong>try local food</strong>."
              },
              {
                word: "take photos together",
                ipa: "/teɪk ˈfoʊtoʊz təˈɡeðər/",
                pos: "v. phr.",
                meaning: "chụp ảnh cùng nhau",
                example: "Friends can visit sights and <strong>take photos together</strong>."
              },
              {
                word: "during the trip",
                ipa: "/ˈdʊrɪŋ ðə trɪp/",
                pos: "adv. phr.",
                meaning: "trong suốt chuyến đi",
                example: "If any problem happens <strong>during the trip</strong>, we solve it together."
              },
              {
                word: "help each other",
                ipa: "/help iːtʃ ˈʌðər/",
                pos: "v. phr.",
                meaning: "giúp đỡ lẫn nhau",
                example: "Good friends always <strong>help each other</strong> when they travel."
              },
              {
                word: "better choice",
                ipa: "/ˈbetər tʃɔɪs/",
                pos: "n. phr.",
                meaning: "lựa chọn tốt hơn",
                example: "I think travelling with friends is a <strong>better choice</strong> for me."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Khẳng định mạnh - I definitely prefer + sharing new experiences)",
                text: "I definitely prefer travelling with friends because I enjoy sharing new experiences with people I know."
              },
              {
                label: "E (Ví dụ trải nghiệm cụ thể - For example)",
                text: "Khám phá nơi mới (explore new places), thử nhiều món ăn địa phương (different kinds of local food) và chụp nhiều ảnh cùng nhau."
              },
              {
                label: "Lý do 2 & Kết luận (Another reason is that... + That's why...)",
                text: "Chia sẻ chi phí chuyến đi (share the travel costs) như phòng khách sạn, đi lại (transportation), rồi chốt lại lựa chọn."
              }
            ],
            modelAnswer:
              "I <strong>definitely prefer</strong> travelling with friends because I enjoy <strong>sharing new experiences</strong> with people I know. For example, we can <strong>explore new places</strong>, try <strong>different kinds of local food</strong>, and take lots of photos together. <strong>Another reason is that</strong> we can <strong>share the travel costs</strong>, such as <strong>hotel rooms</strong> and <strong>transportation</strong>. <strong>That's why</strong> I think travelling with friends is a better choice for me.",
            vocab: [
              {
                word: "sharing new experiences",
                ipa: "/ˈʃerɪŋ nuː ɪkˈspɪriənsɪz/",
                pos: "v. phr.",
                meaning: "chia sẻ những trải nghiệm mới",
                example: "I enjoy <strong>sharing new experiences</strong> with people I know."
              },
              {
                word: "explore new places",
                ipa: "/ɪkˈsplɔːr nuː ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "khám phá những vùng đất mới",
                example: "We can <strong>explore new places</strong> and take lots of photos."
              },
              {
                word: "different kinds of local food",
                ipa: "/ˈdɪfrənt kaɪndz əv ˈloʊkl fuːd/",
                pos: "n. phr.",
                meaning: "nhiều loại món ăn địa phương khác nhau",
                example: "Group trips let us order and try <strong>different kinds of local food</strong>."
              },
              {
                word: "another reason is that",
                ipa: "/əˈnʌðər ˈriːzn ɪz ðæt/",
                pos: "phr.",
                meaning: "một lý do khác là...",
                example: "<strong>Another reason is that</strong> we feel much safer together."
              },
              {
                word: "share the travel costs",
                ipa: "/ʃer ðə ˈtrævl kɔːsts/",
                pos: "v. phr.",
                meaning: "chia sẻ chi phí du lịch",
                example: "Travelling in a group helps us <strong>share the travel costs</strong>."
              },
              {
                word: "hotel rooms",
                ipa: "/hoʊˈtel ruːmz/",
                pos: "n. phr.",
                meaning: "phòng khách sạn",
                example: "We can split the price of <strong>hotel rooms</strong> and taxis."
              },
              {
                word: "transportation",
                ipa: "/ˌtrænspɔːrˈteɪʃn/",
                pos: "n.",
                meaning: "phương tiện đi lại, giao thông",
                example: "Sharing <strong>transportation</strong> saves everyone a lot of money."
              },
              {
                word: "that's why",
                ipa: "/ðæts waɪ/",
                pos: "phr.",
                meaning: "đó là lý do tại sao",
                example: "<strong>That's why</strong> I think travelling with friends is a better choice."
              }
            ]
          }
        }
      },
      {
        id: "travelling_q2",
        num: 2,
        prompt: "What do you usually prepare before going on a trip?",
        analysis: {
          questionType: "Câu hỏi thói quen chuẩn bị ('What do you usually prepare...'). Liệt kê đồ dùng cá nhân thiết yếu, các bước đặt trước và thói quen sạc pin điện thoại.",
          tense: "Hiện tại đơn ('Before going on a trip, I usually prepare...' hoặc 'Well, I usually make a checklist...').",
          length: "2–4 câu rõ ràng (B1 ~35 từ | B2 ~55 từ), đi từ đồ cá nhân, giấy tờ, đặt phòng đến chuẩn bị điện thoại."
        },
        pitfalls: [
          "Phát âm: Từ 'clothes' (/kloʊðz/) chỉ có 1 âm tiết (không đọc 'cờ-lô-thịt' hay nhầm sang 'close'); chú ý 'toiletries' (/ˈtɔɪlətriz/), 'medicines' (/ˈmedɪsnz/) và đuôi /d/ ở 'charged' (/tʃɑːrdʒd/).",
          "Ngữ pháp: Sau giới từ 'Before' phải dùng V-ing ('Before going on a trip', tránh 'Before go on a trip'); giữ cụm bị động 'my phone is fully charged' (không nói 'my phone is full charge').",
          "Ngữ pháp: Dùng đúng dạng 'to V' chỉ mục đích ('I need it to take photos and find directions') và giữ số nhiều ở 'personal items', 'personal documents'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Liệt kê đồ dùng cơ bản)",
                text: "Before going on a trip, I usually prepare my clothes, personal items, and some basic medicines."
              },
              {
                label: "Mở rộng (Besides + make sure)",
                text: "Besides, I make sure my phone is fully charged"
              },
              {
                label: "R (Lý do cần điện thoại đầy pin)",
                text: "because I need it to take photos and find directions."
              }
            ],
            modelAnswer:
              "Before <strong>going on a trip</strong>, I usually prepare my clothes, <strong>personal items</strong>, and some <strong>basic medicines</strong>. <strong>Besides</strong>, I <strong>make sure</strong> my phone is <strong>fully charged</strong> because I need it to take photos and <strong>find directions</strong>.",
            vocab: [
              {
                word: "going on a trip",
                ipa: "/ˈɡoʊɪŋ ɑːn ə trɪp/",
                pos: "v. phr.",
                meaning: "đi du lịch, thực hiện một chuyến đi",
                example: "Before <strong>going on a trip</strong>, I always pack my bag early."
              },
              {
                word: "personal items",
                ipa: "/ˈpɜːrsənl ˈaɪtəmz/",
                pos: "n. phr.",
                meaning: "các vật dụng cá nhân",
                example: "I put my clothes and <strong>personal items</strong> in a backpack."
              },
              {
                word: "basic medicines",
                ipa: "/ˈbeɪsɪk ˈmedɪsnz/",
                pos: "n. phr.",
                meaning: "thuốc men cơ bản",
                example: "I always carry some <strong>basic medicines</strong> for headaches or colds."
              },
              {
                word: "besides",
                ipa: "/bɪˈsaɪdz/",
                pos: "adv.",
                meaning: "bên cạnh đó, ngoài ra",
                example: "<strong>Besides</strong>, I bring some cash and a bottle of water."
              },
              {
                word: "make sure",
                ipa: "/meɪk ʃʊr/",
                pos: "v. phr.",
                meaning: "đảm bảo chắc chắn",
                example: "I always <strong>make sure</strong> I lock the door before leaving."
              },
              {
                word: "fully charged",
                ipa: "/ˈfʊli tʃɑːrdʒd/",
                pos: "adj. phr.",
                meaning: "được sạc đầy pin",
                example: "I make sure my phone is <strong>fully charged</strong> before we leave."
              },
              {
                word: "find directions",
                ipa: "/faɪnd dəˈrekʃnz/",
                pos: "v. phr.",
                meaning: "tìm đường đi",
                example: "I need Google Maps on my phone to <strong>find directions</strong>."
              },
              {
                word: "take photos",
                ipa: "/teɪk ˈfoʊtoʊz/",
                pos: "v. phr.",
                meaning: "chụp ảnh",
                example: "My smartphone helps me <strong>take photos</strong> of beautiful places."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - Well + make a checklist)",
                text: "Well, I usually make a checklist to make sure I don't forget anything important."
              },
              {
                label: "E (Chuẩn bị đồ dùng & đặt trước - First... + in advance)",
                text: "Xếp quần áo, đồ vệ sinh cá nhân (toiletries), giấy tờ cá nhân (personal documents); đồng thời đặt khách sạn và lên kế hoạch điểm đến trước (in advance)."
              },
              {
                label: "Bổ sung (Besides + fully charged)",
                text: "Đảm bảo điện thoại được sạc đầy pin (fully charged) để chụp ảnh và tìm đường (find directions)."
              }
            ],
            modelAnswer:
              "<strong>Well</strong>, I usually <strong>make a checklist</strong> to make sure I don't forget <strong>anything important</strong>. First, I pack my clothes, <strong>toiletries</strong>, and <strong>personal documents</strong>. I also <strong>book a hotel</strong> and plan some places to visit <strong>in advance</strong>. <strong>Besides</strong>, I make sure my phone is <strong>fully charged</strong> because I need it to take photos and <strong>find directions</strong>.",
            vocab: [
              {
                word: "make a checklist",
                ipa: "/meɪk ə ˈtʃeklɪst/",
                pos: "v. phr.",
                meaning: "lập một danh sách kiểm tra đồ",
                example: "I usually <strong>make a checklist</strong> so I don't leave anything behind."
              },
              {
                word: "anything important",
                ipa: "/ˈeniθɪŋ ɪmˈpɔːrtnt/",
                pos: "n. phr.",
                meaning: "bất cứ thứ gì quan trọng",
                example: "Checking my bag twice ensures I don't forget <strong>anything important</strong>."
              },
              {
                word: "toiletries",
                ipa: "/ˈtɔɪlətriz/",
                pos: "n.",
                meaning: "đồ vệ sinh cá nhân (bàn chải, sữa rửa mặt...)",
                example: "I pack my clothes, <strong>toiletries</strong>, and a small towel."
              },
              {
                word: "personal documents",
                ipa: "/ˈpɜːrsənl ˈdɑːkjumənts/",
                pos: "n. phr.",
                meaning: "giấy tờ tùy thân / cá nhân",
                example: "Never forget your ID card and other <strong>personal documents</strong>."
              },
              {
                word: "book a hotel",
                ipa: "/bʊk ə hoʊˈtel/",
                pos: "v. phr.",
                meaning: "đặt phòng khách sạn",
                example: "I always <strong>book a hotel</strong> online before peak holidays."
              },
              {
                word: "in advance",
                ipa: "/ɪn ədˈvæns/",
                pos: "adv. phr.",
                meaning: "trước (về mặt thời gian)",
                example: "Planning places to visit <strong>in advance</strong> saves a lot of time."
              },
              {
                word: "fully charged",
                ipa: "/ˈfʊli tʃɑːrdʒd/",
                pos: "adj. phr.",
                meaning: "sạc đầy pin",
                example: "I check that my phone and power bank are <strong>fully charged</strong>."
              },
              {
                word: "find directions",
                ipa: "/faɪnd dəˈrekʃnz/",
                pos: "v. phr.",
                meaning: "tìm đường đi",
                example: "A smartphone makes it easy to <strong>find directions</strong> in a new city."
              }
            ]
          }
        }
      },
      {
        id: "travelling_q3",
        num: 3,
        prompt: "Which season is the best for traveling in your hometown?",
        analysis: {
          questionType: "Câu hỏi lựa chọn mùa đẹp nhất ('Which season is the best...'). Nêu tên mùa, mô tả thời tiết thuận lợi rồi đưa ví dụ hoạt động nổi bật ở quê hương.",
          tense: "Hiện tại đơn ('I think the dry season is...' hoặc 'I would say the dry season is...').",
          length: "2–3 câu súc tích (B1 ~30 từ | B2 ~56 từ), gắn với mùa khô, hoạt động ngoài trời và chợ nổi."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'season' (/ˈsiːzn/ — có âm /z/, không đọc 'si-sần'), 'tourists' (/ˈtʊrɪsts/ — chú ý cụm âm cuối /sts/) và 'activities' (/ækˈtɪvətiz/ — nhấn âm 2).",
          "Ngữ pháp: Luôn có mạo từ 'the' trước tên mùa cụ thể ('the dry season') và chia số ít với danh từ không đếm được 'rain' ('there isn't much rain', tránh 'there aren't much rain').",
          "Ngữ pháp: Sau giới từ 'without' phải dùng V-ing ('without worrying too much about heavy rain', tránh 'without worry')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Chọn mùa khô)",
                text: "I think the dry season is the best time to travel in my hometown."
              },
              {
                label: "R (Mô tả thời tiết nắng ráo)",
                text: "The weather is usually sunny,"
              },
              {
                label: "Kết quả (so it's easier to...)",
                text: "so it's easier to visit different places and enjoy outdoor activities."
              }
            ],
            modelAnswer:
              "I think <strong>the dry season</strong> is the <strong>best time to travel</strong> in my hometown. The weather is usually <strong>sunny</strong>, so it's easier to <strong>visit different places</strong> and enjoy <strong>outdoor activities</strong>.",
            vocab: [
              {
                word: "the dry season",
                ipa: "/ðə draɪ ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa khô",
                example: "I think <strong>the dry season</strong> is the best time to visit."
              },
              {
                word: "best time to travel",
                ipa: "/best taɪm tuː ˈtrævl/",
                pos: "n. phr.",
                meaning: "thời điểm tốt nhất để đi du lịch",
                example: "Spring is also the <strong>best time to travel</strong> in many cities."
              },
              {
                word: "sunny",
                ipa: "/ˈsʌni/",
                pos: "adj.",
                meaning: "có nắng, nắng đẹp",
                example: "The weather is usually <strong>sunny</strong> and bright in March."
              },
              {
                word: "visit different places",
                ipa: "/ˈvɪzɪt ˈdɪfrənt ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "tham quan nhiều địa điểm khác nhau",
                example: "Good weather makes it easy to <strong>visit different places</strong>."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "Tourists can enjoy many <strong>outdoor activities</strong> on sunny days."
              },
              {
                word: "my hometown",
                ipa: "/maɪ ˈhoʊmtaʊn/",
                pos: "n. phr.",
                meaning: "quê hương của tôi",
                example: "Many visitors come to <strong>my hometown</strong> during the dry season."
              },
              {
                word: "usually sunny",
                ipa: "/ˈjuːʒuəli ˈsʌni/",
                pos: "adj. phr.",
                meaning: "thường có nắng đẹp",
                example: "The weather is <strong>usually sunny</strong> during the dry season."
              },
              {
                word: "easier to",
                ipa: "/ˈiːziər tuː/",
                pos: "adj. phr.",
                meaning: "dễ dàng hơn để làm gì",
                example: "When it is dry, it is <strong>easier to</strong> visit different places."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I would say)",
                text: "I would say the dry season is the best time to visit my hometown."
              },
              {
                label: "R (Thời tiết thuận lợi - During this time...)",
                text: "Thời tiết thường nắng và không có nhiều mưa (there isn't much rain), nên dễ tham quan nhiều nơi và tham gia hoạt động ngoài trời."
              },
              {
                label: "E (Ví dụ đặc trưng địa phương - For example + without worrying)",
                text: "Du khách có thể đi chợ nổi (floating markets) và thử đồ ăn địa phương mà không phải lo lắng quá nhiều về mưa lớn (heavy rain)."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> <strong>the dry season</strong> is the best time to visit my hometown. <strong>During this time</strong>, the weather is usually sunny and <strong>there isn't much rain</strong>, so it's easier to visit different places and enjoy <strong>outdoor activities</strong>. For example, tourists can visit <strong>floating markets</strong> and <strong>try local food</strong> <strong>without worrying too much about</strong> <strong>heavy rain</strong>.",
            vocab: [
              {
                word: "during this time",
                ipa: "/ˈdʊrɪŋ ðɪs taɪm/",
                pos: "adv. phr.",
                meaning: "trong khoảng thời gian này",
                example: "<strong>During this time</strong>, the skies are clear almost every day."
              },
              {
                word: "there isn't much rain",
                ipa: "/ðer ˈɪznt mʌtʃ reɪn/",
                pos: "phr.",
                meaning: "không có nhiều mưa",
                example: "It is easy to walk around because <strong>there isn't much rain</strong>."
              },
              {
                word: "floating markets",
                ipa: "/ˈfloʊtɪŋ ˈmɑːrkɪts/",
                pos: "n. phr.",
                meaning: "các khu chợ nổi",
                example: "Tourists love taking a boat early to visit <strong>floating markets</strong>."
              },
              {
                word: "try local food",
                ipa: "/traɪ ˈloʊkl fuːd/",
                pos: "v. phr.",
                meaning: "thưởng thức món ăn địa phương",
                example: "Visitors can sit by the river and <strong>try local food</strong>."
              },
              {
                word: "without worrying too much about",
                ipa: "/wɪˈðaʊt ˈwɜːriɪŋ tuː mʌtʃ əˈbaʊt/",
                pos: "phr.",
                meaning: "mà không phải lo lắng quá nhiều về...",
                example: "We can explore all day <strong>without worrying too much about</strong> storms."
              },
              {
                word: "heavy rain",
                ipa: "/ˈhevi reɪn/",
                pos: "n. phr.",
                meaning: "mưa lớn, mưa rào nặng hạt",
                example: "Sudden <strong>heavy rain</strong> often ruins outdoor sightseeing plans."
              },
              {
                word: "tourists",
                ipa: "/ˈtʊrɪsts/",
                pos: "n.",
                meaning: "khách du lịch",
                example: "Many <strong>tourists</strong> take pictures of the colorful fruit boats."
              },
              {
                word: "best time to visit",
                ipa: "/best taɪm tuː ˈvɪzɪt/",
                pos: "n. phr.",
                meaning: "thời điểm đẹp nhất để ghé thăm",
                example: "I would say the dry season is the <strong>best time to visit</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 02: TRIPS
  // ==========================================================================
  {
    id: "topic-trips",
    number: "02",
    title: "Trips",
    titleVi: "Những chuyến đi & Kế hoạch du lịch",
    description:
      "Luyện 3 câu hỏi về sở thích đi du lịch để tạm rời nhịp sống thường ngày, kế hoạch đi Đà Lạt sắp tới và loại hình chuyến đi thiên nhiên yêu thích nhất.",
    questionsCount: 3,
    questions: [
      {
        id: "trips_q1",
        num: 1,
        prompt: "Do you like going on trips?",
        analysis: {
          questionType: "Câu hỏi Yes/No ('Do you like...'). Mở đầu khẳng định mạnh 'Yes, definitely', nêu lý do tạm nghỉ khỏi nhịp sống thường ngày rồi kể hoạt động trải nghiệm cùng bạn bè.",
          tense: "Hiện tại đơn ('I really enjoy going on trips...' hoặc 'I'm really into travelling...').",
          length: "3–4 câu mạch lạc (B1 ~37 từ | B2 ~49 từ), đi từ lý do thư giãn đến trải nghiệm và kỷ niệm cùng bạn bè."
        },
        pitfalls: [
          "Phát âm: Hay nhấn sai trọng âm ở 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'recharge' (/ˌriːˈtʃɑːrdʒ/ — nhấn âm 2), 'attractions' (/əˈtrækʃnz/) và nuốt âm cuối /z/ ở 'memories' (/ˈmeməriz/).",
          "Ngữ pháp: Dùng đúng cụm 'go on trips' (tránh 'go to trips') và giữ dạng V-ing sau 'enjoy / be into' ('enjoy going / exploring', 'really into travelling').",
          "Ngữ pháp: Nhớ chia động từ ngôi thứ 3 số ít với 'it' hoặc chủ ngữ V-ing ('it helps me take a break', 'travelling with friends gives us a chance')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Khẳng định mạnh + Lý do)",
                text: "Yes, definitely. I really enjoy going on trips because I can take a break from my daily routine and relax."
              },
              {
                label: "E (Liệt kê 3 hoạt động thú vị - I also have a chance to...)",
                text: "Khám phá nơi mới (explore new places), đi ngắm cảnh (go sightseeing) và dành thời gian bên bạn bè (spend time with my friends)."
              },
              {
                label: "Giữ nhịp nói tự nhiên",
                text: "Nhấn nhẹ ở 'definitely', ngắt nghỉ rõ sau 'because' và giữa 3 cụm hoạt động cuối câu."
              }
            ],
            modelAnswer:
              "Yes, definitely. I really enjoy <strong>going on trips</strong> because I can <strong>take a break</strong> from my <strong>daily routine</strong> and relax. I also <strong>have a chance to</strong> <strong>explore new places</strong>, <strong>go sightseeing</strong>, and <strong>spend time with my friends</strong>.",
            vocab: [
              {
                word: "going on trips",
                ipa: "/ˈɡoʊɪŋ ɑːn trɪps/",
                pos: "v. phr.",
                meaning: "đi du lịch, đi chơi xa",
                example: "I really enjoy <strong>going on trips</strong> on weekends."
              },
              {
                word: "take a break",
                ipa: "/teɪk ə breɪk/",
                pos: "v. phr.",
                meaning: "nghỉ ngơi, tạm xả hơi",
                example: "Travelling helps me <strong>take a break</strong> from work and study."
              },
              {
                word: "daily routine",
                ipa: "/ˈdeɪli ruːˈtiːn/",
                pos: "n. phr.",
                meaning: "nhịp sống, thói quen hằng ngày",
                example: "I want to take a break from my <strong>daily routine</strong>."
              },
              {
                word: "have a chance to",
                ipa: "/hæv ə tʃæns tuː/",
                pos: "v. phr.",
                meaning: "có cơ hội làm gì",
                example: "When I travel, I <strong>have a chance to</strong> meet new people."
              },
              {
                word: "explore new places",
                ipa: "/ɪkˈsplɔːr nuː ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "khám phá những địa điểm mới",
                example: "I love to <strong>explore new places</strong> whenever I have free time."
              },
              {
                word: "go sightseeing",
                ipa: "/ɡoʊ ˈsaɪtsiːɪŋ/",
                pos: "v. phr.",
                meaning: "đi ngắm cảnh, tham quan",
                example: "We usually <strong>go sightseeing</strong> and take photos in the morning."
              },
              {
                word: "spend time with my friends",
                ipa: "/spend taɪm wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "dành thời gian cùng bạn bè",
                example: "Trips are a great way to <strong>spend time with my friends</strong>."
              },
              {
                word: "relax",
                ipa: "/rɪˈlæks/",
                pos: "v.",
                meaning: "thư giãn, nghỉ ngơi",
                example: "Going to the beach helps me <strong>relax</strong> after busy weeks."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Khẳng định + Cụm tự nhiên 'be really into' & 'recharge my energy')",
                text: "Yes, definitely. I'm really into travelling because it helps me take a break from my daily routine and recharge my energy."
              },
              {
                label: "E (Liệt kê 3 trải nghiệm V-ing song song)",
                text: "I enjoy exploring new places, trying different kinds of local food, and visiting famous attractions."
              },
              {
                label: "Mở rộng ý nghĩa (Besides + create wonderful memories)",
                text: "Besides, travelling with friends gives us a chance to create wonderful memories together."
              }
            ],
            modelAnswer:
              "Yes, definitely. I'm <strong>really into</strong> travelling because it helps me <strong>take a break</strong> from my daily routine and <strong>recharge my energy</strong>. I enjoy <strong>exploring new places</strong>, trying <strong>different kinds of local food</strong>, and visiting <strong>famous attractions</strong>. <strong>Besides</strong>, travelling with friends <strong>gives us a chance to</strong> <strong>create wonderful memories</strong> together.",
            vocab: [
              {
                word: "really into",
                ipa: "/ˈrɪəli ˈɪntuː/",
                pos: "adj. phr.",
                meaning: "rất thích, rất đam mê",
                example: "I'm <strong>really into</strong> travelling because it feels refreshing."
              },
              {
                word: "recharge my energy",
                ipa: "/ˌriːˈtʃɑːrdʒ maɪ ˈenərdʒi/",
                pos: "v. phr.",
                meaning: "nạp lại năng lượng",
                example: "A short trip helps me relax and <strong>recharge my energy</strong>."
              },
              {
                word: "exploring new places",
                ipa: "/ɪkˈsplɔːrɪŋ nuː ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "việc khám phá những địa điểm mới",
                example: "I enjoy <strong>exploring new places</strong> and learning local stories."
              },
              {
                word: "different kinds of local food",
                ipa: "/ˈdɪfrənt kaɪndz əv ˈloʊkl fuːd/",
                pos: "n. phr.",
                meaning: "nhiều loại món ăn địa phương khác nhau",
                example: "We love trying <strong>different kinds of local food</strong> at night markets."
              },
              {
                word: "famous attractions",
                ipa: "/ˈfeɪməs əˈtrækʃnz/",
                pos: "n. phr.",
                meaning: "các điểm tham quan nổi tiếng",
                example: "Tourists enjoy visiting <strong>famous attractions</strong> in every city."
              },
              {
                word: "besides",
                ipa: "/bɪˈsaɪdz/",
                pos: "adv.",
                meaning: "bên cạnh đó, ngoài ra",
                example: "<strong>Besides</strong>, travelling together brings close friends even closer."
              },
              {
                word: "gives us a chance to",
                ipa: "/ɡɪvz ʌs ə tʃæns tuː/",
                pos: "v. phr.",
                meaning: "mang lại cho chúng tôi cơ hội để...",
                example: "Going away <strong>gives us a chance to</strong> talk and laugh together."
              },
              {
                word: "create wonderful memories",
                ipa: "/kriˈeɪt ˈwʌndərfl ˈmeməriz/",
                pos: "v. phr.",
                meaning: "tạo nên những kỷ niệm tuyệt vời",
                example: "Travelling with friends helps us <strong>create wonderful memories</strong>."
              }
            ]
          }
        }
      },
      {
        id: "trips_q2",
        num: 2,
        prompt: "Do you have any plans for your next trip?",
        analysis: {
          questionType: "Câu hỏi dự định tương lai ('Do you have any plans...'). Xác nhận có dự định đi Đà Lạt cùng bạn bè, kể hoạt động dự kiến rồi nêu cảm xúc mong đợi.",
          tense: "Hiện tại tiếp diễn nói dự định ('I'm planning to...' / 'I'm hoping to...'), kèm 'we'd love to' và 'would be' ở B2.",
          length: "4 câu mạch lạc (B1 ~39 từ | B2 ~60 từ), nêu rõ điểm đến, thời gian, hoạt động và ý nghĩa chuyến đi."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'actually' (/ˈæktʃuəli/), 'detailed' (/ˈdiːteɪld/ — đuôi /d/), 'opportunity' (/ˌɑːpərˈtuːnəti/ — nhấn âm 3) và 'quality' (/ˈkwɑːləti/ — nhấn âm 1).",
          "Ngữ pháp: Sau 'look forward to' dùng danh từ/V-ing ('look forward to it / to going', không nói 'look forward to go'); dùng 'to V' sau 'planning / hoping / would love' ('planning to visit', 'we'd love to visit').",
          "Ngữ pháp: Dùng thì Hiện tại hoàn thành với 'yet' ('We haven't made any detailed plans yet', tránh dùng Quá khứ đơn 'We didn't make... yet')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Xác nhận + Dự định đi Đà Lạt)",
                text: "Yes, I do. I'm planning to visit Da Lat with some of my friends in the near future."
              },
              {
                label: "E (Liệt kê 3 hoạt động mong muốn - We want to...)",
                text: "Tận hưởng thời tiết mát mẻ (enjoy the cool weather), thăm nơi đẹp (visit some beautiful places) và thử món ăn địa phương (try local food)."
              },
              {
                label: "Cảm xúc (Chốt sự háo hức)",
                text: "I really look forward to it."
              }
            ],
            modelAnswer:
              "Yes, I do. <strong>I'm planning to</strong> visit Da Lat with <strong>some of my friends</strong> <strong>in the near future</strong>. We want to enjoy the <strong>cool weather</strong>, visit some <strong>beautiful places</strong>, and <strong>try local food</strong>. I really <strong>look forward to</strong> it.",
            vocab: [
              {
                word: "I'm planning to",
                ipa: "/aɪm ˈplænɪŋ tuː/",
                pos: "phr.",
                meaning: "tôi đang dự định sẽ...",
                example: "<strong>I'm planning to</strong> visit Da Lat after my exams."
              },
              {
                word: "some of my friends",
                ipa: "/sʌm əv maɪ frendz/",
                pos: "n. phr.",
                meaning: "một vài người bạn của tôi",
                example: "I want to go on a trip with <strong>some of my friends</strong>."
              },
              {
                word: "in the near future",
                ipa: "/ɪn ðə nɪr ˈfjuːtʃər/",
                pos: "adv. phr.",
                meaning: "trong tương lai gần",
                example: "We hope to travel to the mountains <strong>in the near future</strong>."
              },
              {
                word: "cool weather",
                ipa: "/kuːl ˈweðər/",
                pos: "n. phr.",
                meaning: "thời tiết mát mẻ",
                example: "Da Lat is famous for its fresh air and <strong>cool weather</strong>."
              },
              {
                word: "beautiful places",
                ipa: "/ˈbjuːtɪfl ˈpleɪsɪz/",
                pos: "n. phr.",
                meaning: "những địa điểm đẹp",
                example: "We want to visit some <strong>beautiful places</strong> and take photos."
              },
              {
                word: "try local food",
                ipa: "/traɪ ˈloʊkl fuːd/",
                pos: "v. phr.",
                meaning: "thử các món ăn địa phương",
                example: "Whenever we visit a new city, we always <strong>try local food</strong>."
              },
              {
                word: "look forward to",
                ipa: "/lʊk ˈfɔːrwərd tuː/",
                pos: "phr. v.",
                meaning: "mong chờ, háo hức điều gì",
                example: "I really <strong>look forward to</strong> our holiday next month."
              },
              {
                word: "visit",
                ipa: "/ˈvɪzɪt/",
                pos: "v.",
                meaning: "ghé thăm, đi tham quan",
                example: "I'm planning to <strong>visit</strong> Da Lat for three days."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - Yes, actually + I'm hoping to...)",
                text: "Yes, actually. I'm hoping to take a trip to Da Lat with a few close friends sometime next year."
              },
              {
                label: "E (Chưa chốt chi tiết nhưng có danh sách hoạt động)",
                text: "We haven't made any detailed plans yet, but we'd love to visit some popular tourist attractions, enjoy the cool weather, and try local food."
              },
              {
                label: "Kết quả / Ý nghĩa (I think it would be a great opportunity...)",
                text: "I think it would be a great opportunity for us to relax and spend quality time together."
              }
            ],
            modelAnswer:
              "<strong>Yes, actually</strong>. I'm hoping to <strong>take a trip</strong> to Da Lat with a few <strong>close friends</strong> <strong>sometime next year</strong>. We haven't made any <strong>detailed plans</strong> yet, but <strong>we'd love to</strong> visit some <strong>popular tourist attractions</strong>, enjoy the cool weather, and try local food. I think it would be a <strong>great opportunity</strong> for us to relax and <strong>spend quality time</strong> together.",
            vocab: [
              {
                word: "take a trip",
                ipa: "/teɪk ə trɪp/",
                pos: "v. phr.",
                meaning: "thực hiện một chuyến đi",
                example: "I'm hoping to <strong>take a trip</strong> to Da Lat with my friends."
              },
              {
                word: "close friends",
                ipa: "/kloʊs frendz/",
                pos: "n. phr.",
                meaning: "những người bạn thân",
                example: "Travelling with a few <strong>close friends</strong> is always fun."
              },
              {
                word: "sometime next year",
                ipa: "/ˈsʌmtaɪm nekst jɪr/",
                pos: "adv. phr.",
                meaning: "vào một dịp nào đó trong năm tới",
                example: "We plan to visit the mountains <strong>sometime next year</strong>."
              },
              {
                word: "detailed plans",
                ipa: "/ˈdiːteɪld plænz/",
                pos: "n. phr.",
                meaning: "những kế hoạch chi tiết",
                example: "We haven't made any <strong>detailed plans</strong> yet, just a rough idea."
              },
              {
                word: "we'd love to",
                ipa: "/wiːd lʌv tuː/",
                pos: "phr.",
                meaning: "chúng tôi rất muốn...",
                example: "<strong>We'd love to</strong> try hot soy milk at the night market."
              },
              {
                word: "popular tourist attractions",
                ipa: "/ˈpɑːpjələr ˈtʊrɪst əˈtrækʃnz/",
                pos: "n. phr.",
                meaning: "các điểm du lịch nổi tiếng",
                example: "Da Lat has many <strong>popular tourist attractions</strong> and flower gardens."
              },
              {
                word: "great opportunity",
                ipa: "/ɡreɪt ˌɑːpərˈtuːnəti/",
                pos: "n. phr.",
                meaning: "cơ hội tuyệt vời",
                example: "This trip would be a <strong>great opportunity</strong> for us to relax."
              },
              {
                word: "spend quality time",
                ipa: "/spend ˈkwɑːləti taɪm/",
                pos: "v. phr.",
                meaning: "dành thời gian chất lượng bên nhau",
                example: "Going away lets us <strong>spend quality time</strong> together."
              }
            ]
          }
        }
      },
      {
        id: "trips_q3",
        num: 3,
        prompt: "What kind of trips do you enjoy the most?",
        analysis: {
          questionType: "Câu hỏi sở thích cụ thể ('What kind of trips...'). Nêu rõ loại chuyến đi thiên nhiên (biển và núi), kể các hoạt động yêu thích rồi chốt lợi ích thư giãn.",
          tense: "Hiện tại đơn ('I enjoy trips to places with...', 'I love being surrounded by...').",
          length: "3–4 câu tự nhiên (B1 ~37 từ | B2 ~56 từ), sử dụng chuỗi V-ing song song rất mượt."
        },
        pitfalls: [
          "Phát âm: Hay đọc sai từ 'natural' (/ˈnætʃrəl/ — 2–3 âm, không đọc 'nây-tu-rồ'), 'scenery' (/ˈsiːnəri/ — âm 'c' câm), 'mountains' (/ˈmaʊntnz/) và đuôi /ɪd/ ở 'surrounded' (/səˈraʊndɪd/), đuôi /t/ ở 'relaxed' (/rɪˈlækst/).",
          "Ngữ pháp: 'Scenery' là danh từ không đếm được nên KHÔNG thêm '-s' ('beautiful natural scenery', tránh 'sceneries'); dùng dạng bị động V-ing sau 'love' ('I love being surrounded by...').",
          "Ngữ pháp: Giữ song song các động từ V-ing khi liệt kê sau 'like / enjoy' ('spending time..., taking photos, and enjoying...')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu loại chuyến đi yêu thích + Ví dụ địa điểm)",
                text: "I enjoy trips to places with beautiful natural scenery, especially beaches and mountains."
              },
              {
                label: "E (Liệt kê 3 hoạt động ngoài trời - I like + V-ing)",
                text: "I like spending time outdoors, taking photos, and enjoying the fresh air."
              },
              {
                label: "Kết quả (Lợi ích với việc học)",
                text: "These trips help me relax and take a break from my study."
              }
            ],
            modelAnswer:
              "I enjoy trips to places with beautiful <strong>natural scenery</strong>, <strong>especially</strong> <strong>beaches and mountains</strong>. I like <strong>spending time outdoors</strong>, <strong>taking photos</strong>, and enjoying the <strong>fresh air</strong>. These trips help me relax and <strong>take a break</strong> <strong>from my study</strong>.",
            vocab: [
              {
                word: "natural scenery",
                ipa: "/ˈnætʃrəl ˈsiːnəri/",
                pos: "n. phr.",
                meaning: "phong cảnh thiên nhiên",
                example: "I love visiting places with beautiful <strong>natural scenery</strong>."
              },
              {
                word: "especially",
                ipa: "/ɪˈspeʃəli/",
                pos: "adv.",
                meaning: "đặc biệt là",
                example: "I enjoy nature trips, <strong>especially</strong> beaches and mountains."
              },
              {
                word: "beaches and mountains",
                ipa: "/ˈbiːtʃɪz ænd ˈmaʊntənz/",
                pos: "n. phr.",
                meaning: "bãi biển và núi non",
                example: "Vietnam has many stunning <strong>beaches and mountains</strong>."
              },
              {
                word: "spending time outdoors",
                ipa: "/ˈspendɪŋ taɪm ˌaʊtˈdɔːrz/",
                pos: "v. phr.",
                meaning: "dành thời gian ngoài trời",
                example: "I like <strong>spending time outdoors</strong> on sunny weekends."
              },
              {
                word: "taking photos",
                ipa: "/ˈteɪkɪŋ ˈfoʊtoʊz/",
                pos: "v. phr.",
                meaning: "chụp ảnh",
                example: "My friends and I enjoy <strong>taking photos</strong> of the sea."
              },
              {
                word: "fresh air",
                ipa: "/freʃ er/",
                pos: "n. phr.",
                meaning: "không khí trong lành",
                example: "Going to the mountains lets me breathe <strong>fresh air</strong>."
              },
              {
                word: "take a break",
                ipa: "/teɪk ə breɪk/",
                pos: "v. phr.",
                meaning: "nghỉ xả hơi, tạm gác lại",
                example: "Nature trips help me <strong>take a break</strong> from schoolwork."
              },
              {
                word: "from my study",
                ipa: "/frʌm maɪ ˈstʌdi/",
                pos: "adv. phr.",
                meaning: "khỏi việc học tập của tôi",
                example: "Short trips give me a nice break <strong>from my study</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Nêu loại chuyến đi thiên nhiên)",
                text: "I enjoy trips to places with beautiful natural scenery, especially beaches and mountains."
              },
              {
                label: "R (Lý do - I love being surrounded by... + daily stress)",
                text: "I love being surrounded by beautiful scenery because it helps me feel relaxed and forget about my daily stress."
              },
              {
                label: "E + Kết quả (For example... + recharge my energy)",
                text: "Kể 3 hoạt động (swimming, taking photos, exploring local attractions) rồi chốt: these trips are a great way to recharge my energy."
              }
            ],
            modelAnswer:
              "I enjoy trips to places with beautiful <strong>natural scenery</strong>, especially beaches and mountains. I love <strong>being surrounded by</strong> beautiful scenery because it helps me <strong>feel relaxed</strong> and <strong>forget about my daily stress</strong>. For example, I really enjoy <strong>swimming</strong>, taking photos, and <strong>exploring local attractions</strong>. I think these trips are <strong>a great way to</strong> <strong>recharge my energy</strong>.",
            vocab: [
              {
                word: "being surrounded by",
                ipa: "/ˈbiːɪŋ səˈraʊndɪd baɪ/",
                pos: "v. phr.",
                meaning: "được bao quanh bởi...",
                example: "I love <strong>being surrounded by</strong> trees and fresh mountain air."
              },
              {
                word: "feel relaxed",
                ipa: "/fiːl rɪˈlækst/",
                pos: "v. phr.",
                meaning: "cảm thấy thư giãn, thoải mái",
                example: "Watching the waves always makes me <strong>feel relaxed</strong>."
              },
              {
                word: "forget about my daily stress",
                ipa: "/fərˈɡet əˈbaʊt maɪ ˈdeɪli stres/",
                pos: "v. phr.",
                meaning: "quên đi những căng thẳng hằng ngày",
                example: "Nature trips help me <strong>forget about my daily stress</strong>."
              },
              {
                word: "swimming",
                ipa: "/ˈswɪmɪŋ/",
                pos: "n.",
                meaning: "bơi lội",
                example: "When I go to the beach, I really enjoy <strong>swimming</strong>."
              },
              {
                word: "local attractions",
                ipa: "/ˈloʊkl əˈtrækʃnz/",
                pos: "n. phr.",
                meaning: "các điểm tham quan địa phương",
                example: "We spent the afternoon visiting several <strong>local attractions</strong>."
              },
              {
                word: "exploring local attractions",
                ipa: "/ɪkˈsplɔːrɪŋ ˈloʊkl əˈtrækʃnz/",
                pos: "v. phr.",
                meaning: "khám phá các điểm tham quan địa phương",
                example: "I enjoy taking photos and <strong>exploring local attractions</strong>."
              },
              {
                word: "a great way to",
                ipa: "/ə ɡreɪt weɪ tuː/",
                pos: "n. phr.",
                meaning: "một cách tuyệt vời để...",
                example: "Outdoor trips are <strong>a great way to</strong> stay healthy."
              },
              {
                word: "recharge my energy",
                ipa: "/ˌriːˈtʃɑːrdʒ maɪ ˈenərdʒi/",
                pos: "v. phr.",
                meaning: "nạp lại năng lượng",
                example: "Weekend trips help me rest and <strong>recharge my energy</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 03: SEASONS
  // ==========================================================================
  {
    id: "topic-seasons",
    number: "03",
    title: "Seasons",
    titleVi: "Các mùa trong năm & Thời tiết địa phương",
    description:
      "Luyện 3 câu hỏi về sự khác biệt các mùa giữa miền Bắc và miền Nam Việt Nam, mùa yêu thích nhất và thời điểm đẹp nhất cho du khách ghé thăm.",
    questionsCount: 3,
    questions: [
      {
        id: "seasons_q1",
        num: 1,
        prompt: "How many seasons are there in your country?",
        analysis: {
          questionType: "Câu hỏi mô tả số lượng ('How many seasons are there...'). Nêu rõ sự khác biệt giữa miền Bắc (4 mùa) và miền Nam (2 mùa: mùa khô và mùa mưa), kèm đặc trưng thời tiết.",
          tense: "Hiện tại đơn ('There are four seasons...', 'Well, it depends on where you live...').",
          length: "3–4 câu mạch lạc (B1 ~37 từ | B2 ~54 từ), nêu đủ 2 vùng miền và đặc điểm khí hậu."
        },
        pitfalls: [
          "Phát âm: Không đọc âm 'n' câm cuối từ 'autumn' (/ˈɔːtəm/), chú ý âm /θ/ ở 'north' (/nɔːrθ/) và 'south' (/saʊθ/) — đặt đầu lưỡi giữa hai răng thay vì đọc thành /t/ hay /s/, và nhấn âm 2 ở 'familiar' (/fəˈmɪliər/).",
          "Ngữ pháp: Dùng 'There are four seasons...' (tuyệt đối không dịch word-by-word thành 'Have four seasons' hay 'There is four seasons').",
          "Ngữ pháp: Luôn giữ mạo từ 'the' trước vùng miền/mùa cụ thể ('the north of Vietnam', 'the dry season') và thêm '-s' ở động từ ngôi thứ 3 số ít ('it depends on', 'it rains more')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (So sánh miền Bắc và miền Nam)",
                text: "There are four seasons in the north of Vietnam, but only two in the south."
              },
              {
                label: "E (Gọi tên 2 mùa ở miền Nam)",
                text: "They are the dry season and the rainy season."
              },
              {
                label: "Liên hệ bản thân (Since I live in the south...)",
                text: "Since I live in the south, I'm more familiar with these two seasons."
              }
            ],
            modelAnswer:
              "There are <strong>four seasons</strong> in <strong>the north of Vietnam</strong>, but only two in <strong>the south</strong>. They are <strong>the dry season</strong> and <strong>the rainy season</strong>. <strong>Since</strong> I <strong>live in the south</strong>, I'm more <strong>familiar with</strong> these two seasons.",
            vocab: [
              {
                word: "four seasons",
                ipa: "/fɔːr ˈsiːznz/",
                pos: "n. phr.",
                meaning: "bốn mùa",
                example: "There are <strong>four seasons</strong> in the north of Vietnam."
              },
              {
                word: "the north of Vietnam",
                ipa: "/ðə nɔːrθ əv ˌvjetˈnæm/",
                pos: "n. phr.",
                meaning: "miền Bắc Việt Nam",
                example: "Winter can be quite cold in <strong>the north of Vietnam</strong>."
              },
              {
                word: "the south",
                ipa: "/ðə saʊθ/",
                pos: "n. phr.",
                meaning: "miền Nam",
                example: "In <strong>the south</strong>, the weather stays warm almost all year."
              },
              {
                word: "the dry season",
                ipa: "/ðə draɪ ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa khô",
                example: "It is usually sunny and bright during <strong>the dry season</strong>."
              },
              {
                word: "the rainy season",
                ipa: "/ðə ˈreɪni ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa mưa",
                example: "People always carry raincoats in <strong>the rainy season</strong>."
              },
              {
                word: "since",
                ipa: "/sɪns/",
                pos: "conj.",
                meaning: "bởi vì, do",
                example: "<strong>Since</strong> I live in the south, I rarely experience cold winters."
              },
              {
                word: "live in the south",
                ipa: "/lɪv ɪn ðə saʊθ/",
                pos: "v. phr.",
                meaning: "sống ở miền Nam",
                example: "Most of my family members <strong>live in the south</strong>."
              },
              {
                word: "familiar with",
                ipa: "/fəˈmɪliər wɪð/",
                pos: "adj. phr.",
                meaning: "quen thuộc với",
                example: "I'm more <strong>familiar with</strong> these two seasons."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu linh hoạt - Well, it depends on where you live)",
                text: "Well, it depends on where you live."
              },
              {
                label: "E (Đối chiếu miền Bắc 4 mùa & miền Nam 2 mùa - However)",
                text: "In the north of Vietnam, there are four seasons, including spring, summer, autumn, and winter. However, in the south, we mainly have two seasons: the dry season and the rainy season."
              },
              {
                label: "Mô tả đặc trưng khí hậu (all year round)",
                text: "The weather is quite hot all year round, but it rains more during the rainy season."
              }
            ],
            modelAnswer:
              "<strong>Well</strong>, it <strong>depends on</strong> where you live. In the north of Vietnam, there are four seasons, <strong>including</strong> spring, summer, autumn, and winter. <strong>However</strong>, in the south, we <strong>mainly</strong> have two seasons: the dry season and the rainy season. The weather is <strong>quite hot</strong> <strong>all year round</strong>, but it rains more <strong>during the rainy season</strong>.",
            vocab: [
              {
                word: "depends on",
                ipa: "/dɪˈpendz ɑːn/",
                pos: "v. phr.",
                meaning: "tùy thuộc vào",
                example: "Well, it <strong>depends on</strong> where you live in Vietnam."
              },
              {
                word: "including",
                ipa: "/ɪnˈkluːdɪŋ/",
                pos: "prep.",
                meaning: "bao gồm cả",
                example: "There are four seasons, <strong>including</strong> spring and autumn."
              },
              {
                word: "however",
                ipa: "/haʊˈevər/",
                pos: "adv.",
                meaning: "tuy nhiên",
                example: "<strong>However</strong>, the south only has two main seasons."
              },
              {
                word: "mainly",
                ipa: "/ˈmeɪnli/",
                pos: "adv.",
                meaning: "chủ yếu",
                example: "In the south, we <strong>mainly</strong> have dry and rainy months."
              },
              {
                word: "all year round",
                ipa: "/ɔːl jɪr raʊnd/",
                pos: "adv. phr.",
                meaning: "quanh năm, suốt cả năm",
                example: "The weather is quite hot <strong>all year round</strong>."
              },
              {
                word: "during the rainy season",
                ipa: "/ˈdʊrɪŋ ðə ˈreɪni ˈsiːzn/",
                pos: "adv. phr.",
                meaning: "trong suốt mùa mưa",
                example: "It often rains in the afternoon <strong>during the rainy season</strong>."
              },
              {
                word: "quite hot",
                ipa: "/kwaɪt hɑːt/",
                pos: "adj. phr.",
                meaning: "khá nóng",
                example: "Midday temperatures can be <strong>quite hot</strong> in southern cities."
              },
              {
                word: "spring, summer, autumn, and winter",
                ipa: "/sprɪŋ ˈsʌmər ˈɔːtəm ænd ˈwɪntər/",
                pos: "n. phr.",
                meaning: "xuân, hạ, thu và đông",
                example: "In the north, there are four seasons: <strong>spring, summer, autumn, and winter</strong>."
              }
            ]
          }
        }
      },
      {
        id: "seasons_q2",
        num: 2,
        prompt: "What is your favorite season?",
        analysis: {
          questionType: "Câu hỏi sở thích ('What is your favorite...'). Chọn rõ mùa khô (the dry season), nêu lý do thời tiết đẹp ít mưa, rồi kể hoạt động đi chơi và sự tiện lợi khi hẹn bạn bè.",
          tense: "Hiện tại đơn ('My favorite season is...' hoặc 'I would say the dry season is my favorite...').",
          length: "3 câu rõ ràng (B1 ~42 từ | B2 ~52 từ), mở rộng từ lý do thời tiết sang hoạt động ngoài trời và lập kế hoạch."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'favorite' (/ˈfeɪvrət/ — 2 âm tiết gọn, tránh đọc 'phây-vơ-rai'), 'often' (/ˈɔːfn/ — chữ 't' thường câm) và nuốt âm cuối /t/ ở 'wet' (/wet/), 'plans' (/plænz/).",
          "Ngữ pháp: Chia số ít với danh từ không đếm được 'rain' ('there isn't much rain', tránh 'there aren't much rain'); sau giới từ 'about' dùng V-ing ('worry about getting wet', tránh 'worry about get wet').",
          "Ngữ pháp: Giữ đủ chủ ngữ giả 'it' trong cấu trúc 'find it + adj + to V' ('I find it easier to make plans', không bỏ 'it')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn mùa khô + Lý do thời tiết)",
                text: "My favorite season is the dry season because the weather is nice and there isn't much rain."
              },
              {
                label: "E (Hoạt động có thể làm)",
                text: "I can go out with my friends or travel to different places."
              },
              {
                label: "Lợi ích thêm (I also don't have to worry about...)",
                text: "I also don't have to worry about getting wet when I go outside."
              }
            ],
            modelAnswer:
              "My <strong>favorite season</strong> is <strong>the dry season</strong> because the weather is nice and <strong>there isn't much rain</strong>. I can <strong>go out with my friends</strong> or travel to <strong>different places</strong>. I also don't have to <strong>worry about</strong> <strong>getting wet</strong> when I <strong>go outside</strong>.",
            vocab: [
              {
                word: "favorite season",
                ipa: "/ˈfeɪvərɪt ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa yêu thích nhất",
                example: "My <strong>favorite season</strong> is the dry season."
              },
              {
                word: "the dry season",
                ipa: "/ðə draɪ ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa khô",
                example: "It is very easy to travel during <strong>the dry season</strong>."
              },
              {
                word: "there isn't much rain",
                ipa: "/ðer ˈɪznt mʌtʃ reɪn/",
                pos: "phr.",
                meaning: "không có nhiều mưa",
                example: "The weather is nice and <strong>there isn't much rain</strong>."
              },
              {
                word: "go out with my friends",
                ipa: "/ɡoʊ aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi chơi cùng bạn bè",
                example: "I can <strong>go out with my friends</strong> on weekends."
              },
              {
                word: "different places",
                ipa: "/ˈdɪfrənt ˈpleɪsɪz/",
                pos: "n. phr.",
                meaning: "nhiều địa điểm khác nhau",
                example: "Sunny weather lets me travel to <strong>different places</strong>."
              },
              {
                word: "worry about",
                ipa: "/ˈwɜːri əˈbaʊt/",
                pos: "v. phr.",
                meaning: "lo lắng về...",
                example: "I don't have to <strong>worry about</strong> sudden storms."
              },
              {
                word: "getting wet",
                ipa: "/ˈɡetɪŋ wet/",
                pos: "v. phr.",
                meaning: "bị ướt mưa",
                example: "I hate <strong>getting wet</strong> on my way to school."
              },
              {
                word: "go outside",
                ipa: "/ɡoʊ ˌaʊtˈsaɪd/",
                pos: "v. phr.",
                meaning: "ra ngoài",
                example: "It feels great to <strong>go outside</strong> when the sky is clear."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Mở đầu tự nhiên - I would say + sunny weather)",
                text: "I would say the dry season is my favorite because I really enjoy sunny weather."
              },
              {
                label: "E (Hoạt động ngoài trời - During this time...)",
                text: "During this time, I can go out more often and take part in outdoor activities."
              },
              {
                label: "Lợi ích thêm (Also, I find it easier to... + sudden rain)",
                text: "Also, I find it easier to make plans with my friends because I don't have to worry too much about sudden rain."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> the dry season is my favorite because I really enjoy <strong>sunny weather</strong>. <strong>During this time</strong>, I can go out more often and <strong>take part in</strong> <strong>outdoor activities</strong>. Also, I <strong>find it easier to</strong> <strong>make plans</strong> with my friends because I don't have to worry too much about <strong>sudden rain</strong>.",
            vocab: [
              {
                word: "I would say",
                ipa: "/aɪ wʊd seɪ/",
                pos: "phr.",
                meaning: "tôi cho rằng, theo tôi thì...",
                example: "<strong>I would say</strong> the dry season is my favorite time of year."
              },
              {
                word: "sunny weather",
                ipa: "/ˈsʌni ˈweðər/",
                pos: "n. phr.",
                meaning: "thời tiết nắng đẹp",
                example: "I really enjoy <strong>sunny weather</strong> because it lifts my mood."
              },
              {
                word: "during this time",
                ipa: "/ˈdʊrɪŋ ðɪs taɪm/",
                pos: "adv. phr.",
                meaning: "trong khoảng thời gian này",
                example: "<strong>During this time</strong>, I can ride my motorbike comfortably."
              },
              {
                word: "take part in",
                ipa: "/teɪk pɑːrt ɪn/",
                pos: "v. phr.",
                meaning: "tham gia vào",
                example: "We often <strong>take part in</strong> outdoor sports on Sunday."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "Sunny days are ideal for <strong>outdoor activities</strong>."
              },
              {
                word: "find it easier to",
                ipa: "/faɪnd ɪt ˈiːziər tuː/",
                pos: "v. phr.",
                meaning: "cảm thấy dễ dàng hơn khi làm gì",
                example: "I <strong>find it easier to</strong> arrange weekend trips in dry weather."
              },
              {
                word: "make plans",
                ipa: "/meɪk plænz/",
                pos: "v. phr.",
                meaning: "lên kế hoạch, hẹn lịch",
                example: "It is simple to <strong>make plans</strong> with friends when it doesn't rain."
              },
              {
                word: "sudden rain",
                ipa: "/ˈsʌdn reɪn/",
                pos: "n. phr.",
                meaning: "những cơn mưa bất chợt",
                example: "We don't have to worry too much about <strong>sudden rain</strong>."
              }
            ]
          }
        }
      },
      {
        id: "seasons_q3",
        num: 3,
        prompt: "What is the best season to visit your country?",
        analysis: {
          questionType: "Câu hỏi gợi ý thời điểm du lịch ('What is the best season to visit...'). Gợi ý mùa khô đặc biệt ở miền Nam, mô tả thời tiết nắng ấm và đưa ví dụ tham quan Đồng bằng sông Cửu Long.",
          tense: "Hiện tại đơn ('I think the dry season is...'), kèm mệnh đề quan hệ ', which is great for sightseeing' ở B2.",
          length: "2–3 câu rõ ràng (B1 ~30 từ | B2 ~50 từ), gắn liền với trải nghiệm thực tế của du khách."
        },
        pitfalls: [
          "Phát âm: Dễ đọc nhầm 'southern' (/ˈsʌðərn/ — vần /ʌ/ giống 'sun', KHÔNG đọc giống 'south' /saʊθ/), 'especially' (/ɪˈspeʃəli/ — nhấn âm 2) và 'sightseeing' (/ˈsaɪtsiːɪŋ/).",
          "Ngữ pháp: Không quên mạo từ 'the' trước 'dry season', 'south', 'southern part' và 'Mekong Delta'; sau 'without' phải dùng V-ing ('without worrying too much').",
          "Ngữ pháp: Trong mệnh đề quan hệ có dấu phẩy, dùng ', which' thay cho cả mệnh đề trước (', which is great for sightseeing', không dùng ', that is...')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Gợi ý mùa khô - đặc biệt miền Nam)",
                text: "I think the dry season is the best time to visit Vietnam, especially the south."
              },
              {
                label: "R + E (Thời tiết nắng & hoạt động cho du khách)",
                text: "The weather is usually sunny, so tourists can visit different places and enjoy outdoor activities."
              },
              {
                label: "Lưu ý phát âm & ngắt nhịp",
                text: "Ngắt nhẹ trước 'especially' và trước 'so' để câu nghe trôi chảy, rõ ý."
              }
            ],
            modelAnswer:
              "I think <strong>the dry season</strong> is the <strong>best time to visit</strong> Vietnam, <strong>especially</strong> <strong>the south</strong>. The weather is usually <strong>sunny</strong>, so <strong>tourists</strong> can <strong>visit different places</strong> and enjoy <strong>outdoor activities</strong>.",
            vocab: [
              {
                word: "the dry season",
                ipa: "/ðə draɪ ˈsiːzn/",
                pos: "n. phr.",
                meaning: "mùa khô",
                example: "I think <strong>the dry season</strong> is ideal for travelling."
              },
              {
                word: "best time to visit",
                ipa: "/best taɪm tuː ˈvɪzɪt/",
                pos: "n. phr.",
                meaning: "thời điểm đẹp nhất để ghé thăm",
                example: "Spring is also the <strong>best time to visit</strong> northern cities."
              },
              {
                word: "especially",
                ipa: "/ɪˈspeʃəli/",
                pos: "adv.",
                meaning: "đặc biệt là",
                example: "It is wonderful to travel then, <strong>especially</strong> in the south."
              },
              {
                word: "the south",
                ipa: "/ðə saʊθ/",
                pos: "n. phr.",
                meaning: "miền Nam",
                example: "Many visitors prefer travelling to <strong>the south</strong> in winter."
              },
              {
                word: "sunny",
                ipa: "/ˈsʌni/",
                pos: "adj.",
                meaning: "có nắng, nắng đẹp",
                example: "The weather is usually <strong>sunny</strong> and bright."
              },
              {
                word: "tourists",
                ipa: "/ˈtʊrɪsts/",
                pos: "n.",
                meaning: "khách du lịch",
                example: "<strong>Tourists</strong> love taking boat trips on sunny days."
              },
              {
                word: "visit different places",
                ipa: "/ˈvɪzɪt ˈdɪfrənt ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "tham quan nhiều địa điểm khác nhau",
                example: "Good weather helps guests <strong>visit different places</strong> easily."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "Visitors can enjoy many <strong>outdoor activities</strong> by the river."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Gợi ý mùa khô ở khu vực phía Nam)",
                text: "I think the dry season is the best time to visit Vietnam, especially the southern part of the country."
              },
              {
                label: "R (Thời tiết ấm nắng + Mệnh đề quan hệ ', which is...')",
                text: "The weather is usually warm and sunny, which is great for sightseeing."
              },
              {
                label: "E (Ví dụ cụ thể - Mekong Delta + without worrying)",
                text: "For example, tourists can visit the Mekong Delta and do many activities without worrying too much about sudden rain."
              }
            ],
            modelAnswer:
              "I think the dry season is the best time to visit Vietnam, especially <strong>the southern part</strong> of the country. The weather is usually <strong>warm and sunny</strong>, which is <strong>great for sightseeing</strong>. <strong>For example</strong>, tourists can visit <strong>the Mekong Delta</strong> and <strong>do many activities</strong> <strong>without worrying too much about</strong> <strong>sudden rain</strong>.",
            vocab: [
              {
                word: "the southern part",
                ipa: "/ðə ˈsʌðərn pɑːrt/",
                pos: "n. phr.",
                meaning: "khu vực phía Nam",
                example: "The dry season is ideal in <strong>the southern part</strong> of Vietnam."
              },
              {
                word: "warm and sunny",
                ipa: "/wɔːrm ænd ˈsʌni/",
                pos: "adj. phr.",
                meaning: "ấm áp và có nắng đẹp",
                example: "The weather is usually <strong>warm and sunny</strong> from January to April."
              },
              {
                word: "great for sightseeing",
                ipa: "/ɡreɪt fɔːr ˈsaɪtsiːɪŋ/",
                pos: "adj. phr.",
                meaning: "rất lý tưởng để đi ngắm cảnh",
                example: "Clear blue skies are <strong>great for sightseeing</strong> and taking photos."
              },
              {
                word: "for example",
                ipa: "/fɔːr ɪɡˈzæmpl/",
                pos: "phr.",
                meaning: "ví dụ như",
                example: "<strong>For example</strong>, tourists can explore local fruit gardens."
              },
              {
                word: "the Mekong Delta",
                ipa: "/ðə ˌmeɪˈkɒŋ ˈdeltə/",
                pos: "n. phr.",
                meaning: "Đồng bằng sông Cửu Long",
                example: "Many visitors love taking a boat tour in <strong>the Mekong Delta</strong>."
              },
              {
                word: "do many activities",
                ipa: "/duː ˈmeni ækˈtɪvətiz/",
                pos: "v. phr.",
                meaning: "tham gia nhiều hoạt động",
                example: "Tourists can <strong>do many activities</strong> outdoors all day."
              },
              {
                word: "without worrying too much about",
                ipa: "/wɪˈðaʊt ˈwɜːriɪŋ tuː mʌtʃ əˈbaʊt/",
                pos: "phr.",
                meaning: "mà không phải lo lắng quá nhiều về...",
                example: "We can explore all day <strong>without worrying too much about</strong> bad weather."
              },
              {
                word: "sudden rain",
                ipa: "/ˈsʌdn reɪn/",
                pos: "n. phr.",
                meaning: "những cơn mưa bất chợt",
                example: "Sightseeing is much easier when there is no <strong>sudden rain</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 04: WEATHER
  // ==========================================================================
  {
    id: "topic-weather",
    number: "04",
    title: "Weather",
    titleVi: "Thời tiết & Ảnh hưởng đến tâm trạng, sinh hoạt",
    description:
      "Luyện 3 câu hỏi về thời tiết ở quê hương, kiểu thời tiết bạn thích nhất và tác động của thời tiết tới tâm trạng cũng như sinh hoạt hằng ngày.",
    questionsCount: 3,
    questions: [
      {
        id: "weather_q1",
        num: 1,
        prompt: "What is the weather like in your hometown?",
        analysis: {
          questionType: "Câu hỏi mô tả thời tiết ('What is the weather like...'). Nêu đặc trưng thời tiết thất thường, cho ví dụ mưa bất chợt rồi chia sẻ cảm nhận thật.",
          tense: "Hiện tại đơn ('is', 'have', 'catches', 'get') kết hợp Hiện tại hoàn thành ('it's been sunny') và động từ khuyết thiếu ('can rain', 'might get sick').",
          length: "3–4 câu mạch lạc (B1 ~38 từ | B2 ~62 từ), tập trung vào thời tiết miền Nam nắng mưa thất thường."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'unpredictable' (/ˌʌnprɪˈdɪktəbl/ — nhấn âm 3), 'showers' (/ˈʃaʊərz/), 'soaked' (/soʊkt/ — âm cuối /t/, 1 âm tiết), 'afterwards' (/ˈæftərwərdz/) và 'caught' (/kɔːt/).",
          "Ngữ pháp: Không giữ từ 'like' khi trả lời 'What is the weather like?' (đúng: 'It's quite unpredictable', sai: 'It is like unpredictable'); dùng đúng cấu trúc 'get caught in the rain' và 'get completely soaked'.",
          "Ngữ pháp: Chia động từ số ít sau 'the sudden rain' ('catches me off guard'); dùng tính từ 'sick' sau 'get' ('might get sick afterwards', không dùng danh từ 'sickness')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nhận xét ngắn đặc trưng thời tiết)",
                text: "It's quite unpredictable."
              },
              {
                label: "E (Ví dụ sự thay đổi bất ngờ)",
                text: "Trời có thể đổ mưa đột ngột ngay cả khi đang nắng: It can rain suddenly even when it's sunny."
              },
              {
                label: "Cảm nhận & Hệ quả (get caught in the rain + might get sick)",
                text: "Không thích kiểu thời tiết này vì thỉnh thoảng bị mắc mưa, bị ướt và cảm giác dễ bị ốm sau đó."
              }
            ],
            modelAnswer:
              "It's quite <strong>unpredictable</strong>. It can <strong>rain suddenly</strong> even when it's sunny. I really don't like <strong>this kind of weather</strong> because I sometimes <strong>get caught in the rain</strong>, <strong>get wet</strong> and I <strong>feel like</strong> I <strong>might get sick</strong> <strong>afterwards</strong>.",
            vocab: [
              {
                word: "unpredictable",
                ipa: "/ˌʌnprɪˈdɪktəbl/",
                pos: "adj.",
                meaning: "khó đoán, thay đổi thất thường",
                example: "The weather in my hometown is quite <strong>unpredictable</strong>."
              },
              {
                word: "rain suddenly",
                ipa: "/reɪn ˈsʌdnli/",
                pos: "v. phr.",
                meaning: "đổ mưa đột ngột",
                example: "It can <strong>rain suddenly</strong> even on a bright afternoon."
              },
              {
                word: "this kind of weather",
                ipa: "/ðɪs kaɪnd əv ˈweðər/",
                pos: "n. phr.",
                meaning: "kiểu thời tiết này",
                example: "I really don't like <strong>this kind of weather</strong> when I travel."
              },
              {
                word: "get caught in the rain",
                ipa: "/ɡet kɔːt ɪn ðə reɪn/",
                pos: "v. phr.",
                meaning: "bị mắc mưa bất chợt",
                example: "I forgot my raincoat and <strong>got caught in the rain</strong>."
              },
              {
                word: "get wet",
                ipa: "/ɡet wet/",
                pos: "v. phr.",
                meaning: "bị ướt",
                example: "Bring an umbrella so you don't <strong>get wet</strong>."
              },
              {
                word: "feel like",
                ipa: "/fiːl laɪk/",
                pos: "v. phr.",
                meaning: "cảm thấy như là",
                example: "After walking in the rain, I <strong>feel like</strong> I'm catching a cold."
              },
              {
                word: "might get sick",
                ipa: "/maɪt ɡet sɪk/",
                pos: "v. phr.",
                meaning: "có thể bị ốm",
                example: "If you stay in wet clothes too long, you <strong>might get sick</strong>."
              },
              {
                word: "afterwards",
                ipa: "/ˈæftərwərdz/",
                pos: "adv.",
                meaning: "sau đó",
                example: "I got soaked and felt really tired <strong>afterwards</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Giới thiệu vùng miền + đặc trưng thời tiết)",
                text: "My hometown is in the South of Vietnam, so the weather is quite unpredictable."
              },
              {
                label: "E (Ví dụ mưa rào bất chợt - sudden showers)",
                text: "Thường có những cơn mưa rào bất chợt (sudden showers) ngay cả khi mới nắng chỉ vài phút trước đó (just a few minutes earlier)."
              },
              {
                label: "Cảm xúc & Hệ quả (To be honest + catches me off guard + completely soaked)",
                text: "Thú thật rất ghét kiểu thời tiết này vì mưa bất chợt hay làm mình trở tay không kịp, bị ướt sũng và cảm giác dễ bị ốm sau đó."
              }
            ],
            modelAnswer:
              "My hometown is in <strong>the South of Vietnam</strong>, so the weather is quite unpredictable. We often have <strong>sudden showers</strong>, even when it's been sunny <strong>just a few minutes earlier</strong>. <strong>To be honest</strong>, I really hate this kind of weather because the <strong>sudden rain</strong> often <strong>catches me off guard</strong>. Sometimes, I get <strong>completely soaked</strong>, and I feel like I might <strong>get sick</strong> afterwards.",
            vocab: [
              {
                word: "the South of Vietnam",
                ipa: "/ðə saʊθ əv ˌvjetˈnæm/",
                pos: "n. phr.",
                meaning: "miền Nam Việt Nam",
                example: "My hometown is in <strong>the South of Vietnam</strong>, where it is warm all year."
              },
              {
                word: "sudden showers",
                ipa: "/ˈsʌdn ˈʃaʊərz/",
                pos: "n. phr.",
                meaning: "những cơn mưa rào bất chợt",
                example: "We often have <strong>sudden showers</strong> in the late afternoon."
              },
              {
                word: "just a few minutes earlier",
                ipa: "/dʒʌst ə fjuː ˈmɪnɪts ˈɜːrliər/",
                pos: "adv. phr.",
                meaning: "chỉ vài phút trước đó",
                example: "It started pouring even though it was sunny <strong>just a few minutes earlier</strong>."
              },
              {
                word: "to be honest",
                ipa: "/tuː bi ˈɑːnɪst/",
                pos: "phr.",
                meaning: "thành thật mà nói",
                example: "<strong>To be honest</strong>, I really dislike unpredictable rain."
              },
              {
                word: "sudden rain",
                ipa: "/ˈsʌdn reɪn/",
                pos: "n. phr.",
                meaning: "cơn mưa bất chợt",
                example: "The <strong>sudden rain</strong> made traffic slow down quickly."
              },
              {
                word: "catches me off guard",
                ipa: "/ˈkætʃɪz miː ɔːf ɡɑːrd/",
                pos: "idiom",
                meaning: "làm tôi bất ngờ, trở tay không kịp",
                example: "The sudden rain often <strong>catches me off guard</strong> on my way home."
              },
              {
                word: "completely soaked",
                ipa: "/kəmˈpliːtli soʊkt/",
                pos: "adj. phr.",
                meaning: "ướt sũng, ướt hoàn toàn",
                example: "Without a raincoat, I easily get <strong>completely soaked</strong>."
              },
              {
                word: "get sick",
                ipa: "/ɡet sɪk/",
                pos: "v. phr.",
                meaning: "bị ốm, bị cảm",
                example: "Getting caught in heavy rain can make me <strong>get sick</strong> afterwards."
              }
            ]
          }
        }
      },
      {
        id: "weather_q2",
        num: 2,
        prompt: "What kind of weather do you like most? Why?",
        analysis: {
          questionType: "Câu hỏi sở thích kèm lý do ('What kind of weather do you like most? Why?'). Nêu rõ kiểu thời tiết mát mẻ, giải thích vì sao phù hợp hoạt động ngoài trời và đưa ví dụ cụ thể.",
          tense: "Hiện tại đơn ('like', 'enjoy', 'is', 'can hang out', 'makes').",
          length: "3–4 câu mạch lạc (B1 ~33 từ | B2 ~54 từ), dùng ví dụ gần gũi như đi chơi cùng bạn bè hoặc đi du lịch."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'comfortable' (/ˈkʌmftəbl/ — chỉ đọc 3 âm tiết), 'especially' (/ɪˈspeʃəli/ — nhấn âm 2), 'enjoyable' (/ɪnˈdʒɔɪəbl/) và 'worrying' (/ˈwɜːriɪŋ/).",
          "Ngữ pháp: Sau giới từ 'without' phải dùng V-ing ('without worrying about rain / heavy rain', tránh 'without worry'); dùng đúng cụm 'go on a trip' (không nói 'go a trip').",
          "Ngữ pháp: Dùng 'make + O + adj' ('makes outdoor activities much more enjoyable') và đặt 'the most' ở cuối mệnh đề ('I enjoy cool and dry weather the most')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn thời tiết mát mẻ + Lý do)",
                text: "I like cool weather because it's comfortable and not too hot."
              },
              {
                label: "Mở rộng lợi ích (great for outdoor activities)",
                text: "Khẳng định kiểu thời tiết này cũng rất tuyệt cho các hoạt động ngoài trời (great for outdoor activities)."
              },
              {
                label: "E (Ví dụ cụ thể - hang out / go on a trip)",
                text: "Có thể đi chơi cùng bạn bè hoặc đi du lịch mà không phải lo trời mưa (without worrying about rain)."
              }
            ],
            modelAnswer:
              "I like <strong>cool weather</strong> because it's <strong>comfortable</strong> and <strong>not too hot</strong>. It's also <strong>great for</strong> <strong>outdoor activities</strong>. I can <strong>hang out with my friends</strong> or <strong>go on a trip</strong> <strong>without worrying about</strong> rain.",
            vocab: [
              {
                word: "cool weather",
                ipa: "/kuːl ˈweðər/",
                pos: "n. phr.",
                meaning: "thời tiết mát mẻ",
                example: "I like <strong>cool weather</strong> because it feels very pleasant."
              },
              {
                word: "comfortable",
                ipa: "/ˈkʌmftəbl/",
                pos: "adj.",
                meaning: "thoải mái, dễ chịu",
                example: "The temperature in autumn is really <strong>comfortable</strong>."
              },
              {
                word: "not too hot",
                ipa: "/nɒt tuː hɒt/",
                pos: "phr.",
                meaning: "không quá nóng",
                example: "I love days that are breezy and <strong>not too hot</strong>."
              },
              {
                word: "great for",
                ipa: "/ɡreɪt fɔːr/",
                pos: "adj. phr.",
                meaning: "rất tuyệt vời, phù hợp cho",
                example: "Cool and sunny days are <strong>great for</strong> walking outside."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "Nice weather is great for <strong>outdoor activities</strong> like picnics."
              },
              {
                word: "hang out with my friends",
                ipa: "/hæŋ aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi chơi, tụ tập với bạn bè",
                example: "On weekends, I can <strong>hang out with my friends</strong> at a park."
              },
              {
                word: "go on a trip",
                ipa: "/ɡoʊ ɒn ə trɪp/",
                pos: "v. phr.",
                meaning: "đi du lịch, đi chơi xa",
                example: "We plan to <strong>go on a trip</strong> to Da Lat next month."
              },
              {
                word: "without worrying about",
                ipa: "/wɪˈðaʊt ˈwɜːriɪŋ əˈbaʊt/",
                pos: "phr.",
                meaning: "mà không phải lo lắng về",
                example: "I can ride my motorbike <strong>without worrying about</strong> rain."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Chọn kiểu thời tiết + Làm rõ bằng 'especially when')",
                text: "I enjoy cool and dry weather the most, especially when it's not raining or too sunny."
              },
              {
                label: "R + E (Hoàn hảo cho hoạt động ngoài trời + Ví dụ cụ thể)",
                text: "Hoàn hảo cho hoạt động ngoài trời (perfect for outdoor activities): đi chơi cùng bạn bè hoặc đi du lịch mà không lo mưa lớn (heavy rain)."
              },
              {
                label: "Chốt cảm nhận (much more enjoyable)",
                text: "Kiểu thời tiết đó khiến các hoạt động ngoài trời trở nên thú vị hơn nhiều (much more enjoyable)."
              }
            ],
            modelAnswer:
              "I enjoy <strong>cool and dry weather</strong> <strong>the most</strong>, <strong>especially when</strong> it's not raining or <strong>too sunny</strong>. I think <strong>this kind of weather</strong> is <strong>perfect for</strong> outdoor activities. For example, I can hang out with my friends or go on a trip without worrying about <strong>heavy rain</strong>. It just makes outdoor activities <strong>much more enjoyable</strong>.",
            vocab: [
              {
                word: "cool and dry weather",
                ipa: "/kuːl ænd draɪ ˈweðər/",
                pos: "n. phr.",
                meaning: "thời tiết mát mẻ và khô ráo",
                example: "I enjoy <strong>cool and dry weather</strong> the most during the year."
              },
              {
                word: "the most",
                ipa: "/ðə moʊst/",
                pos: "adv. phr.",
                meaning: "nhất (mức độ cao nhất)",
                example: "Out of all weather types, I enjoy mild days <strong>the most</strong>."
              },
              {
                word: "especially when",
                ipa: "/ɪˈspeʃəli wen/",
                pos: "conj. phr.",
                meaning: "đặc biệt là khi",
                example: "I love going out, <strong>especially when</strong> there is a gentle breeze."
              },
              {
                word: "too sunny",
                ipa: "/tuː ˈsʌni/",
                pos: "adj. phr.",
                meaning: "quá nắng gắt",
                example: "It is tiring to walk outside when it is <strong>too sunny</strong>."
              },
              {
                word: "this kind of weather",
                ipa: "/ðɪs kaɪnd əv ˈweðər/",
                pos: "n. phr.",
                meaning: "kiểu thời tiết này",
                example: "I think <strong>this kind of weather</strong> is ideal for travelling."
              },
              {
                word: "perfect for",
                ipa: "/ˈpɜːrfɪkt fɔːr/",
                pos: "adj. phr.",
                meaning: "hoàn hảo, lý tưởng cho",
                example: "Dry and cool weekends are <strong>perfect for</strong> camping."
              },
              {
                word: "heavy rain",
                ipa: "/ˈhevi reɪn/",
                pos: "n. phr.",
                meaning: "mưa lớn, mưa nặng hạt",
                example: "We can travel comfortably without worrying about <strong>heavy rain</strong>."
              },
              {
                word: "much more enjoyable",
                ipa: "/mʌtʃ mɔːr ɪnˈdʒɔɪəbl/",
                pos: "adj. phr.",
                meaning: "thú vị, vui vẻ hơn nhiều",
                example: "Good weather makes weekend trips <strong>much more enjoyable</strong>."
              }
            ]
          }
        }
      },
      {
        id: "weather_q3",
        num: 3,
        prompt: "Does the weather affect your mood or your daily activities?",
        analysis: {
          questionType: "Câu hỏi Yes/No về sự ảnh hưởng ('Does the weather affect...'). Khẳng định mạnh, rồi so sánh đối lập 2 kiểu thời tiết: mát mẻ khô ráo ↔ mưa lớn.",
          tense: "Hiện tại đơn ('has', 'feel', 'can enjoy', 'rains', 'find', 'have to change').",
          length: "4–5 câu mạch lạc (B1 ~44 từ | B2 ~71 từ), tái sử dụng trực tiếp ý tưởng từ câu 2 để nói trôi chảy hơn."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'energetic' (/ˌenərˈdʒetɪk/ — nhấn âm 3), 'annoying' (/əˈnɔɪɪŋ/), 'inconvenient' (/ˌɪnkənˈviːniənt/ — nhấn âm 3) và 'heavily' (/ˈhevɪli/).",
          "Ngữ pháp: Dùng đúng cấu trúc 'have a big impact on + N' ('has a big impact on both my mood and daily activities'); dùng trạng từ 'heavily' sau động từ 'rains' ('when it rains heavily', tránh 'rains heavy').",
          "Ngữ pháp: Dùng 'find it + adj' ('I find it quite annoying and inconvenient') và giữ V nguyên mẫu sau 'can't / have to' ('can't go outside and have to change my plans')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định ngắn gọn - Yes, definitely)",
                text: "Yes, definitely."
              },
              {
                label: "Ý 1 (Trời mát mẻ khô ráo + Ví dụ tái sử dụng từ câu 2)",
                text: "Thích trời mát và khô (cool and dry weather) vì ra ngoài làm được nhiều hoạt động như đi chơi với bạn bè hoặc đi du lịch."
              },
              {
                label: "Ý 2 đối lập (However + heavy rain)",
                text: "Tuy nhiên không thích mưa lớn vì rất khó đi ra ngoài (difficult to go outside)."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. I really enjoy <strong>cool and dry weather</strong> because I can <strong>go outside</strong> and <strong>do many activities</strong>. For example, I can <strong>hang out with my friends</strong> or <strong>go on a trip</strong>. However, I don't like <strong>heavy rain</strong> because it's <strong>difficult to go outside</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, the weather changes my plans quite often."
              },
              {
                word: "cool and dry weather",
                ipa: "/kuːl ænd draɪ ˈweðər/",
                pos: "n. phr.",
                meaning: "thời tiết mát mẻ và khô ráo",
                example: "I really enjoy <strong>cool and dry weather</strong> on weekends."
              },
              {
                word: "go outside",
                ipa: "/ɡoʊ ˈaʊtsaɪd/",
                pos: "v. phr.",
                meaning: "đi ra ngoài",
                example: "When the sun shines softly, I love to <strong>go outside</strong>."
              },
              {
                word: "do many activities",
                ipa: "/duː ˈmeni ækˈtɪvətiz/",
                pos: "v. phr.",
                meaning: "làm nhiều hoạt động",
                example: "In nice weather, I can <strong>do many activities</strong> with friends."
              },
              {
                word: "hang out with my friends",
                ipa: "/hæŋ aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi chơi, tụ tập với bạn bè",
                example: "I often <strong>hang out with my friends</strong> at coffee shops."
              },
              {
                word: "go on a trip",
                ipa: "/ɡoʊ ɒn ə trɪp/",
                pos: "v. phr.",
                meaning: "đi du lịch, đi chơi xa",
                example: "My classmates and I like to <strong>go on a trip</strong> after exams."
              },
              {
                word: "heavy rain",
                ipa: "/ˈhevi reɪn/",
                pos: "n. phr.",
                meaning: "mưa lớn, mưa nặng hạt",
                example: "I don't like <strong>heavy rain</strong> because the roads get flooded."
              },
              {
                word: "difficult to go outside",
                ipa: "/ˈdɪfɪkəlt tuː ɡoʊ ˈaʊtsaɪd/",
                pos: "adj. phr.",
                meaning: "khó đi ra ngoài",
                example: "When it storms, it is <strong>difficult to go outside</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Khẳng định mạnh + has a big impact on)",
                text: "Definitely. The weather has a big impact on both my mood and daily activities."
              },
              {
                label: "Ý 1 tích cực (cool and dry → feel more energetic + ví dụ)",
                text: "Trời mát mẻ và khô ráo giúp thấy tràn đầy năng lượng hơn (feel more energetic), thoải mái đi chơi với bạn bè hoặc đi du lịch không lo mưa lớn."
              },
              {
                label: "Ý 2 đối lập (However + rains heavily → annoying and inconvenient + change my plans)",
                text: "Khi trời mưa to (rains heavily), thấy khá phiền phức và bất tiện vì không ra ngoài được và phải thay đổi kế hoạch."
              }
            ],
            modelAnswer:
              "<strong>Definitely</strong>. The weather <strong>has a big impact on</strong> both my mood and <strong>daily activities</strong>. When it's cool and dry, I <strong>feel more energetic</strong> and I can enjoy <strong>outdoor activities</strong>. For example, I can hang out with my friends or go on a trip <strong>without worrying about</strong> heavy rain. However, when it <strong>rains heavily</strong>, I find it quite <strong>annoying and inconvenient</strong> because I can't go outside and have to <strong>change my plans</strong>.",
            vocab: [
              {
                word: "has a big impact on",
                ipa: "/hæz ə bɪɡ ˈɪmpækt ɒn/",
                pos: "v. phr.",
                meaning: "có tác động lớn đến",
                example: "The weather <strong>has a big impact on</strong> my mood every day."
              },
              {
                word: "daily activities",
                ipa: "/ˈdeɪli ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động hằng ngày",
                example: "Heavy storms often interrupt my <strong>daily activities</strong>."
              },
              {
                word: "feel more energetic",
                ipa: "/fiːl mɔːr ˌenərˈdʒetɪk/",
                pos: "v. phr.",
                meaning: "cảm thấy tràn đầy năng lượng hơn",
                example: "Cool mornings help me <strong>feel more energetic</strong> for studying."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "When it's dry, I can easily enjoy <strong>outdoor activities</strong>."
              },
              {
                word: "without worrying about",
                ipa: "/wɪˈðaʊt ˈwɜːriɪŋ əˈbaʊt/",
                pos: "phr.",
                meaning: "mà không phải lo lắng về",
                example: "We went sightseeing <strong>without worrying about</strong> sudden storms."
              },
              {
                word: "rains heavily",
                ipa: "/reɪnz ˈhevɪli/",
                pos: "v. phr.",
                meaning: "mưa rất to, mưa nặng hạt",
                example: "When it <strong>rains heavily</strong>, I prefer staying indoors."
              },
              {
                word: "annoying and inconvenient",
                ipa: "/əˈnɔɪɪŋ ænd ˌɪnkənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "phiền phức và bất tiện",
                example: "Getting stuck in traffic during a storm is <strong>annoying and inconvenient</strong>."
              },
              {
                word: "change my plans",
                ipa: "/tʃeɪndʒ maɪ plænz/",
                pos: "v. phr.",
                meaning: "thay đổi kế hoạch của tôi",
                example: "Bad weather sometimes forces me to <strong>change my plans</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 05: AI TOOLS
  // ==========================================================================
  {
    id: "topic-ai-tools",
    number: "07",
    title: "AI tools",
    titleVi: "Công cụ AI & Ứng dụng trí tuệ nhân tạo",
    description:
      "Luyện 3 câu hỏi về việc sử dụng các ứng dụng AI như ChatGPT và Gemini, lý do bạn dùng chúng và mức độ phổ biến của AI ở Việt Nam.",
    questionsCount: 3,
    questions: [
      {
        id: "ai_q1",
        num: 1,
        prompt: "Do you use any AI applications?",
        analysis: {
          questionType: "Câu hỏi Yes/No về thói quen sử dụng ('Do you use any...'). Khẳng định rõ ràng rồi nêu ứng dụng cụ thể, lý do và ví dụ cách dùng.",
          tense: "Hiện tại đơn ('Yes, definitely. I use...' hoặc 'Yes, definitely. I mainly use...').",
          length: "3–4 câu ngắn gọn (B1 ~36 từ | B2 ~50 từ), gắn với tình huống học tiếng Anh và công việc hằng ngày."
        },
        pitfalls: [
          "Phát âm: Hay đọc sai trọng âm từ 'applications' (/ˌæplɪˈkeɪʃnz/ — nhấn âm 3), 'expression' (/ɪkˈspreʃn/ — âm /ʃ/), 'convenient' (/kənˈviːniənt/ — nhấn âm 2) và cụm âm cuối /sks/ ở 'tasks' (/tæsks/).",
          "Ngữ pháp: Sau 'have difficulty' phải dùng V-ing ('have difficulty understanding', tránh 'have difficulty to understand'); sau 'ask + O' dùng 'to V' ('ask ChatGPT to explain it').",
          "Ngữ pháp: Chia động từ ngôi thứ 3 số ít với 'it' ('it helps me', 'it saves me a lot of time and makes learning more convenient')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định + Ứng dụng quen thuộc)",
                text: "Mở đầu tự nhiên và nêu tần suất dùng ChatGPT: Yes, definitely. I use AI applications like ChatGPT almost every day."
              },
              {
                label: "R (Đánh giá chung)",
                text: "Nêu 2 ưu điểm ngắn gọn: I think it is very useful and easy to use."
              },
              {
                label: "E (Mục đích sử dụng thực tế)",
                text: "Nêu việc thường làm với AI: I use it to ask anything I want and help me with my study."
              }
            ],
            modelAnswer:
              "Yes, definitely. I use <strong>AI applications</strong> like ChatGPT <strong>almost every day</strong>. I think it is very <strong>useful</strong> and <strong>easy to use</strong>. I use it to ask anything I want and <strong>help me with my study</strong>.",
            vocab: [
              {
                word: "AI applications",
                ipa: "/ˌeɪˈaɪ ˌæplɪˈkeɪʃnz/",
                pos: "n. phr.",
                meaning: "các ứng dụng trí tuệ nhân tạo",
                example: "I use <strong>AI applications</strong> like ChatGPT almost every day."
              },
              {
                word: "almost every day",
                ipa: "/ˈɔːlmoʊst ˈevri deɪ/",
                pos: "adv. phr.",
                meaning: "hầu như mỗi ngày",
                example: "I open ChatGPT on my phone <strong>almost every day</strong>."
              },
              {
                word: "useful",
                ipa: "/ˈjuːsfl/",
                pos: "adj.",
                meaning: "hữu ích",
                example: "I think this app is very <strong>useful</strong> for students."
              },
              {
                word: "easy to use",
                ipa: "/ˈiːzi tuː juːz/",
                pos: "adj. phr.",
                meaning: "dễ sử dụng",
                example: "ChatGPT is free and very <strong>easy to use</strong>."
              },
              {
                word: "help me with my study",
                ipa: "/help miː wɪð maɪ ˈstʌdi/",
                pos: "v. phr.",
                meaning: "giúp tôi trong việc học",
                example: "I use AI tools to <strong>help me with my study</strong>."
              },
              {
                word: "ask anything",
                ipa: "/æsk ˈeniθɪŋ/",
                pos: "v. phr.",
                meaning: "hỏi bất cứ điều gì",
                example: "You can <strong>ask anything</strong> you want and get a quick reply."
              },
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, I use helpful study apps every day."
              },
              {
                word: "like ChatGPT",
                ipa: "/laɪk ˌtʃæt dʒiː piː ˈtiː/",
                pos: "phr.",
                meaning: "như là ChatGPT",
                example: "Many students use AI tools <strong>like ChatGPT</strong> for homework."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Khẳng định mạnh + Lý do chính)",
                text: "Mở đầu bằng 'Yes, definitely. I mainly use ChatGPT...' để nêu lợi ích cho cả việc học và các công việc hằng ngày (everyday tasks)."
              },
              {
                label: "E (Ví dụ cụ thể với 'have difficulty + V-ing')",
                text: "Đưa tình huống gặp khó khi hiểu một cách diễn đạt tiếng Anh (English expression) và nhờ ChatGPT giải thích kèm ví dụ."
              },
              {
                label: "Kết quả (Tiết kiệm thời gian + tiện lợi hơn)",
                text: "Chốt bằng 2 lợi ích thiết thực: It saves me a lot of time and makes learning more convenient."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely.</strong> I <strong>mainly use</strong> ChatGPT because it helps me with both studying and <strong>everyday tasks</strong>. For example, when I <strong>have difficulty understanding</strong> an <strong>English expression</strong>, I can ask ChatGPT to explain it and give me some examples. It <strong>saves me a lot of time</strong> and makes learning more <strong>convenient</strong>.",
            vocab: [
              {
                word: "mainly use",
                ipa: "/ˈmeɪnli juːz/",
                pos: "v. phr.",
                meaning: "chủ yếu sử dụng",
                example: "I <strong>mainly use</strong> ChatGPT for studying and daily work."
              },
              {
                word: "everyday tasks",
                ipa: "/ˈevrideɪ tæsks/",
                pos: "n. phr.",
                meaning: "các công việc hằng ngày",
                example: "AI tools help me finish <strong>everyday tasks</strong> much faster."
              },
              {
                word: "have difficulty understanding",
                ipa: "/hæv ˈdɪfɪkəlti ˌʌndərˈstændɪŋ/",
                pos: "v. phr.",
                meaning: "gặp khó khăn trong việc hiểu",
                example: "When I <strong>have difficulty understanding</strong> a lesson, I ask ChatGPT."
              },
              {
                word: "English expression",
                ipa: "/ˈɪŋɡlɪʃ ɪkˈspreʃn/",
                pos: "n. phr.",
                meaning: "cách diễn đạt trong tiếng Anh",
                example: "It can explain a new <strong>English expression</strong> very clearly."
              },
              {
                word: "saves me a lot of time",
                ipa: "/seɪvz miː ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm rất nhiều thời gian",
                example: "Using AI <strong>saves me a lot of time</strong> when I review lessons."
              },
              {
                word: "convenient",
                ipa: "/kənˈviːniənt/",
                pos: "adj.",
                meaning: "thuận tiện, tiện lợi",
                example: "Online AI apps make learning much more <strong>convenient</strong>."
              },
              {
                word: "give me some examples",
                ipa: "/ɡɪv miː sʌm ɪɡˈzæmplz/",
                pos: "v. phr.",
                meaning: "cho tôi một vài ví dụ",
                example: "I ask ChatGPT to <strong>give me some examples</strong> for each new phrase."
              },
              {
                word: "makes learning more convenient",
                ipa: "/meɪks ˈlɜːrnɪŋ mɔːr kənˈviːniənt/",
                pos: "v. phr.",
                meaning: "giúp việc học trở nên tiện lợi hơn",
                example: "Using ChatGPT on my phone <strong>makes learning more convenient</strong>."
              }
            ]
          }
        }
      },
      {
        id: "ai_q2",
        num: 2,
        prompt: "Why do you use them?",
        analysis: {
          questionType: "Câu hỏi lý do ('Why do you use them?'). Nêu 1–2 lý do rõ ràng kèm thao tác hoặc ví dụ thực tế.",
          tense: "Hiện tại đơn ('I use them because...' hoặc 'Well, the main reason is that...').",
          length: "2–4 câu tự nhiên (B1 ~31 từ | B2 ~56 từ), tập trung vào tính tiện lợi, tiết kiệm thời gian và hỗ trợ tự học."
        },
        pitfalls: [
          "Phát âm: Chú ý âm 'h' câm trong 'hours' (/ˈaʊərz/), nhấn đúng trọng âm 'immediately' (/ɪˈmiːdiətli/ — âm 2), 'unavailable' (/ˌʌnəˈveɪləbl/ — âm 3) và đọc rõ đuôi /l/ ở 'install' (/ɪnˈstɔːl/).",
          "Ngữ pháp: Luôn giữ giới từ trong 'type in' và 'search for' ('searching for information', tránh 'searching information'); sau 'Instead of' dùng V-ing ('Instead of spending hours searching...').",
          "Ngữ pháp: Câu hỏi dùng đại từ số nhiều 'them' nên trả lời thống nhất bằng 'they / them' ('I use them because they are helpful / they save me time')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Nêu 2 lý do đơn giản)",
                text: "Trả lời thẳng vì hữu ích và dễ dùng: I use them because they are helpful and easy to use."
              },
              {
                label: "E (Thao tác cài đặt đơn giản)",
                text: "Chỉ cần cài ứng dụng trên điện thoại: I just need to install the ChatGPT application on my phone,"
              },
              {
                label: "Chi tiết cách dùng (type in)",
                text: "Và gõ bất cứ điều gì muốn hỏi: and type in anything that I'd like to ask."
              }
            ],
            modelAnswer:
              "I use them because they are <strong>helpful</strong> and <strong>easy to use</strong>. I just need to <strong>install</strong> the ChatGPT application on my phone, and <strong>type in</strong> anything that <strong>I'd like to ask</strong>.",
            vocab: [
              {
                word: "helpful",
                ipa: "/ˈhelpfl/",
                pos: "adj.",
                meaning: "hữu ích, có ích",
                example: "I use AI tools because they are very <strong>helpful</strong>."
              },
              {
                word: "easy to use",
                ipa: "/ˈiːzi tuː juːz/",
                pos: "adj. phr.",
                meaning: "dễ sử dụng",
                example: "The app has a clean screen and is <strong>easy to use</strong>."
              },
              {
                word: "install",
                ipa: "/ɪnˈstɔːl/",
                pos: "v.",
                meaning: "cài đặt (ứng dụng, phần mềm)",
                example: "I just need to <strong>install</strong> the ChatGPT application on my phone."
              },
              {
                word: "type in",
                ipa: "/taɪp ɪn/",
                pos: "phr. v.",
                meaning: "gõ vào, nhập vào",
                example: "You can <strong>type in</strong> any question you want to ask."
              },
              {
                word: "application",
                ipa: "/ˌæplɪˈkeɪʃn/",
                pos: "n.",
                meaning: "ứng dụng",
                example: "Many students download this <strong>application</strong> for free."
              },
              {
                word: "on my phone",
                ipa: "/ɑːn maɪ foʊn/",
                pos: "adv. phr.",
                meaning: "trên điện thoại của tôi",
                example: "I keep several study apps <strong>on my phone</strong>."
              },
              {
                word: "just need to",
                ipa: "/dʒʌst niːd tuː/",
                pos: "v. phr.",
                meaning: "chỉ cần làm gì",
                example: "I <strong>just need to</strong> open the app and type my question."
              },
              {
                word: "I'd like to ask",
                ipa: "/aɪd laɪk tuː æsk/",
                pos: "phr.",
                meaning: "tôi muốn hỏi",
                example: "I can type in anything that <strong>I'd like to ask</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "Lý do 1 (Well, the main reason is that...)",
                text: "Nêu lý do chính là tiết kiệm thời gian, kèm tương phản 'Instead of spending hours searching for information' → hỏi AI Chatbot và có câu trả lời gần như ngay lập tức (almost immediately)."
              },
              {
                label: "Lý do 2 (Another reason is that...)",
                text: "Bổ sung lý do thứ hai: rất hữu ích khi học những điều mới (learning new things)."
              },
              {
                label: "E (Ví dụ tự luyện tiếng Anh)",
                text: "Ví dụ thực tế: For example, I can practise English when my teacher is unavailable."
              }
            ],
            modelAnswer:
              "<strong>Well, the main reason is that</strong> they <strong>save me a lot of time</strong>. <strong>Instead of</strong> spending hours <strong>searching for information</strong>, I can simply ask an <strong>AI Chatbot</strong> and get an answer <strong>almost immediately</strong>. <strong>Another reason is that</strong> they are quite helpful for learning new things. For example, I can <strong>practise English</strong> when my teacher is <strong>unavailable</strong>.",
            vocab: [
              {
                word: "the main reason is that",
                ipa: "/ðə meɪn ˈriːzn ɪz ðæt/",
                pos: "phr.",
                meaning: "lý do chính là...",
                example: "<strong>The main reason is that</strong> AI tools save me a lot of time."
              },
              {
                word: "instead of",
                ipa: "/ɪnˈsted əv/",
                pos: "prep.",
                meaning: "thay vì (+ V-ing / N)",
                example: "<strong>Instead of</strong> reading ten websites, I ask one clear question."
              },
              {
                word: "searching for information",
                ipa: "/ˈsɜːrtʃɪŋ fɔːr ˌɪnfərˈmeɪʃn/",
                pos: "v. phr.",
                meaning: "tìm kiếm thông tin",
                example: "People used to spend hours <strong>searching for information</strong> online."
              },
              {
                word: "AI Chatbot",
                ipa: "/ˌeɪˈaɪ ˈtʃætbɑːt/",
                pos: "n. phr.",
                meaning: "trợ lý trò chuyện AI",
                example: "I can simply ask an <strong>AI Chatbot</strong> when I get stuck."
              },
              {
                word: "almost immediately",
                ipa: "/ˈɔːlmoʊst ɪˈmiːdiətli/",
                pos: "adv. phr.",
                meaning: "gần như ngay lập tức",
                example: "The app gives me a detailed answer <strong>almost immediately</strong>."
              },
              {
                word: "practise English",
                ipa: "/ˈpræktɪs ˈɪŋɡlɪʃ/",
                pos: "v. phr.",
                meaning: "luyện tập tiếng Anh",
                example: "I can <strong>practise English</strong> speaking at home every night."
              },
              {
                word: "unavailable",
                ipa: "/ˌʌnəˈveɪləbl/",
                pos: "adj.",
                meaning: "không có mặt, đang bận",
                example: "AI is a great backup when my teacher is <strong>unavailable</strong>."
              },
              {
                word: "another reason is that",
                ipa: "/əˈnʌðər ˈriːzn ɪz ðæt/",
                pos: "phr.",
                meaning: "một lý do khác là...",
                example: "<strong>Another reason is that</strong> AI apps help me practise new skills."
              }
            ]
          }
        }
      },
      {
        id: "ai_q3",
        num: 3,
        prompt: "Is AI popular in your country?",
        analysis: {
          questionType: "Câu hỏi Yes/No về mức độ phổ biến ('Is AI popular...'). Khẳng định mức độ phổ biến rồi nêu ví dụ các nhóm người dùng ở Việt Nam.",
          tense: "Hiện tại đơn (B1) kết hợp Hiện tại hoàn thành & Hiện tại tiếp diễn (B2: 'has become', 'are starting to realise').",
          length: "3–5 câu rõ ý (B1 ~43 từ | B2 ~56 từ), đề cập sinh viên, giáo viên và nhân viên văn phòng."
        },
        pitfalls: [
          "Phát âm: Dễ nhấn sai trọng âm ở 'technology' (/tekˈnɑːlədʒi/ — nhấn âm 2, không nhấn âm 1), 'popular' (/ˈpɑːpjələr/), 'realise' (/ˈriːəlaɪz/) và đọc rõ âm /k/ cuối 'homework' (/ˈhoʊmwɜːrk/).",
          "Ngữ pháp: 'AI' là chủ ngữ số ít nên chia 'is / has become' ('AI is very popular', 'AI has become quite popular'); 'homework' là danh từ không đếm được (không nói 'homeworks').",
          "Ngữ pháp: Sau 'help + O' dùng V nguyên mẫu ('help me do homework', tránh 'help me doing homework') và giữ số nhiều ở 'many students', 'teachers', 'office workers'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Khẳng định + Lý do tiện lợi)",
                text: "Yes, definitely. AI is very popular in my country because it is so convenient."
              },
              {
                label: "Mở rộng phạm vi sử dụng",
                text: "Nêu các lĩnh vực quen thuộc: People use AI for their work, study and even daily problems."
              },
              {
                label: "E (Ví dụ bản thân với ChatGPT / Gemini)",
                text: "For example, I often use ChatGPT or Gemini to explain difficult lessons or help me do homework."
              }
            ],
            modelAnswer:
              "Yes, definitely. AI is <strong>very popular</strong> in my country because it is <strong>so convenient</strong>. People use AI for their work, study and even <strong>daily problems</strong>. For example, I often use ChatGPT or Gemini to <strong>explain difficult lessons</strong> or help me <strong>do homework</strong>.",
            vocab: [
              {
                word: "very popular",
                ipa: "/ˈveri ˈpɑːpjələr/",
                pos: "adj. phr.",
                meaning: "rất phổ biến",
                example: "AI is <strong>very popular</strong> in my country nowadays."
              },
              {
                word: "convenient",
                ipa: "/kənˈviːniənt/",
                pos: "adj.",
                meaning: "thuận tiện, tiện lợi",
                example: "People like AI because it is so <strong>convenient</strong>."
              },
              {
                word: "daily problems",
                ipa: "/ˈdeɪli ˈprɑːbləmz/",
                pos: "n. phr.",
                meaning: "các vấn đề hằng ngày",
                example: "Many people use AI to solve <strong>daily problems</strong>."
              },
              {
                word: "explain difficult lessons",
                ipa: "/ɪkˈspleɪn ˈdɪfɪkəlt ˈlesnz/",
                pos: "v. phr.",
                meaning: "giải thích những bài học khó",
                example: "ChatGPT and Gemini can <strong>explain difficult lessons</strong> clearly."
              },
              {
                word: "do homework",
                ipa: "/duː ˈhoʊmwɜːrk/",
                pos: "v. phr.",
                meaning: "làm bài tập về nhà",
                example: "Students often use AI apps to help them <strong>do homework</strong>."
              },
              {
                word: "in my country",
                ipa: "/ɪn maɪ ˈkʌntri/",
                pos: "adv. phr.",
                meaning: "ở đất nước tôi",
                example: "Smart technology is growing fast <strong>in my country</strong>."
              },
              {
                word: "for their work",
                ipa: "/fɔːr ðer wɜːrk/",
                pos: "phr.",
                meaning: "cho công việc của họ",
                example: "Many people use AI <strong>for their work</strong> and study."
              },
              {
                word: "ChatGPT or Gemini",
                ipa: "/ˌtʃæt dʒiː piː ˈtiː ɔːr ˈdʒemɪnaɪ/",
                pos: "n. phr.",
                meaning: "công cụ ChatGPT hoặc Gemini",
                example: "I often use <strong>ChatGPT or Gemini</strong> to review hard lessons."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Khẳng định tự nhiên - Yes, I would say so)",
                text: "Dùng hiện tại hoàn thành 'AI has become quite popular in Vietnam, especially among young people.'"
              },
              {
                label: "E (Ví dụ theo từng nhóm người dùng)",
                text: "Sinh viên dùng ChatGPT để hỗ trợ việc học (support their studies); giáo viên và nhân viên văn phòng (office workers) dùng để tiết kiệm thời gian và cải thiện công việc."
              },
              {
                label: "Nhận xét xu hướng (more and more people)",
                text: "Chốt bằng xu hướng nhận thức: I think more and more people are starting to realise how useful this technology can be."
              }
            ],
            modelAnswer:
              "<strong>Yes, I would say so.</strong> AI <strong>has become quite popular</strong> in Vietnam, <strong>especially among young people</strong>. Many students use tools like ChatGPT to <strong>support their studies</strong>. Teachers and <strong>office workers</strong> also use AI to save time and <strong>improve their work</strong>. I think <strong>more and more people</strong> are starting to <strong>realise</strong> how useful this technology can be.",
            vocab: [
              {
                word: "I would say so",
                ipa: "/aɪ wʊd seɪ soʊ/",
                pos: "phr.",
                meaning: "tôi nghĩ là vậy / có thể nói như vậy",
                example: "Yes, <strong>I would say so</strong>, because almost everyone knows ChatGPT."
              },
              {
                word: "especially among",
                ipa: "/ɪˈspeʃəli əˈmʌŋ/",
                pos: "phr.",
                meaning: "đặc biệt là trong nhóm...",
                example: "AI is very popular, <strong>especially among</strong> young people."
              },
              {
                word: "support their studies",
                ipa: "/səˈpɔːrt ðer ˈstʌdiz/",
                pos: "v. phr.",
                meaning: "hỗ trợ việc học của họ",
                example: "Many university students use AI tools to <strong>support their studies</strong>."
              },
              {
                word: "office workers",
                ipa: "/ˈɔːfɪs ˈwɜːrkərz/",
                pos: "n. phr.",
                meaning: "nhân viên văn phòng",
                example: "Teachers and <strong>office workers</strong> use AI to draft reports faster."
              },
              {
                word: "improve their work",
                ipa: "/ɪmˈpruːv ðer wɜːrk/",
                pos: "v. phr.",
                meaning: "cải thiện công việc của họ",
                example: "Smart software helps staff save time and <strong>improve their work</strong>."
              },
              {
                word: "more and more people",
                ipa: "/mɔːr ænd mɔːr ˈpiːpl/",
                pos: "n. phr.",
                meaning: "ngày càng nhiều người",
                example: "<strong>More and more people</strong> are learning how to use AI effectively."
              },
              {
                word: "realise",
                ipa: "/ˈriːəlaɪz/",
                pos: "v.",
                meaning: "nhận ra",
                example: "People are starting to <strong>realise</strong> how useful this technology can be."
              },
              {
                word: "technology",
                ipa: "/tekˈnɑːlədʒi/",
                pos: "n.",
                meaning: "công nghệ",
                example: "Modern <strong>technology</strong> makes studying and working much easier."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 06: MOBILE PHONES
  // ==========================================================================
  {
    id: "topic-mobile-phones",
    number: "08",
    title: "Mobile phones",
    titleVi: "Điện thoại di động & Thói quen sử dụng",
    description:
      "Luyện 3 câu hỏi về lý do sử dụng điện thoại di động, những việc bạn làm nhiều nhất trên điện thoại và quan điểm về việc dùng điện thoại quá nhiều.",
    questionsCount: 3,
    questions: [
      {
        id: "phone_q1",
        num: 1,
        prompt: "Do you use a mobile phone? Why?",
        analysis: {
          questionType: "Câu hỏi Yes/No kèm lý do ('Do you use... Why?'). Khẳng định tần suất sử dụng mỗi ngày rồi nêu các công dụng chính.",
          tense: "Hiện tại đơn ('Yes, definitely. I use...' hoặc 'Yes, definitely. I use... on a daily basis').",
          length: "2–4 câu mạch lạc (B1 ~39 từ | B2 ~58 từ), nêu đủ lợi ích liên lạc, học tập và giải trí."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'basis' (/ˈbeɪsɪs/ — không đọc 'ba-sít'), 'mobile' (/ˈmoʊbl/), 'entertainment' (/ˌentərˈteɪnmənt/ — nhấn âm 3) và nuốt âm cuối /tʃ/ ở 'touch' (/tʌtʃ/).",
          "Ngữ pháp: Không bỏ giới từ 'with' trong 'stay in touch with my family' và 'for' trong 'search for information' ('information' là danh từ không đếm được, không thêm '-s').",
          "Ngữ pháp: Phân biệt 'use it to + V' ('use it to search / study') với 'use it for + V-ing/N' ('use it for studying, working, and entertainment')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Khẳng định + Giữ liên lạc)",
                text: "Yes, definitely. I use my mobile phone every day because it helps me stay in touch with my family and friends."
              },
              {
                label: "Mở rộng công dụng (tìm thông tin, học tiếng Anh)",
                text: "I can also use it to search for information, study English,"
              },
              {
                label: "Chốt lợi ích thư giãn",
                text: "and relax after a long day."
              }
            ],
            modelAnswer:
              "Yes, definitely. I use my mobile phone <strong>every day</strong> because it helps me <strong>stay in touch</strong> with my family and friends. I can also use it to <strong>search for information</strong>, <strong>study English</strong>, and <strong>relax after a long day</strong>.",
            vocab: [
              {
                word: "stay in touch",
                ipa: "/steɪ ɪn tʌtʃ/",
                pos: "v. phr.",
                meaning: "giữ liên lạc",
                example: "My phone helps me <strong>stay in touch</strong> with my family and friends."
              },
              {
                word: "search for information",
                ipa: "/sɜːrtʃ fɔːr ˌɪnfərˈmeɪʃn/",
                pos: "v. phr.",
                meaning: "tìm kiếm thông tin",
                example: "I can use my phone to <strong>search for information</strong> quickly."
              },
              {
                word: "study English",
                ipa: "/ˈstʌdi ˈɪŋɡlɪʃ/",
                pos: "v. phr.",
                meaning: "học tiếng Anh",
                example: "I watch short videos on my phone to <strong>study English</strong>."
              },
              {
                word: "relax after a long day",
                ipa: "/rɪˈlæks ˈæftər ə lɔːŋ deɪ/",
                pos: "v. phr.",
                meaning: "thư giãn sau một ngày dài",
                example: "Listening to music helps me <strong>relax after a long day</strong>."
              },
              {
                word: "every day",
                ipa: "/ˈevri deɪ/",
                pos: "adv. phr.",
                meaning: "mỗi ngày",
                example: "I use my mobile phone <strong>every day</strong>."
              },
              {
                word: "family and friends",
                ipa: "/ˈfæməli ænd frendz/",
                pos: "n. phr.",
                meaning: "gia đình và bạn bè",
                example: "I often send messages to my <strong>family and friends</strong>."
              },
              {
                word: "mobile phone",
                ipa: "/ˈmoʊbl foʊn/",
                pos: "n. phr.",
                meaning: "điện thoại di động",
                example: "A <strong>mobile phone</strong> is very useful for students today."
              },
              {
                word: "helps me",
                ipa: "/helps miː/",
                pos: "v. phr.",
                meaning: "giúp tôi",
                example: "My mobile phone <strong>helps me</strong> stay in touch with everyone."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Mở đầu mạnh - Yes, definitely + on a daily basis)",
                text: "Nêu điện thoại đóng vai trò quan trọng trong cuộc sống (plays an important role in my life)."
              },
              {
                label: "Chi tiết giữ liên lạc (even when...)",
                text: "Giúp giữ liên lạc với gia đình và bạn bè ngay cả khi ở xa nhau (far away from each other)."
              },
              {
                label: "Mở rộng công dụng (Not only that...)",
                text: "Dùng 'Not only that' liệt kê học tập, làm việc, giải trí rồi chốt 'so I find it really convenient'."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely.</strong> I use my mobile phone <strong>on a daily basis</strong> because it <strong>plays an important role</strong> in my life. It helps me <strong>stay in touch</strong> with my family and friends, <strong>even when</strong> we are <strong>far away from each other</strong>. <strong>Not only that</strong>, I can use it for studying, working, and <strong>entertainment</strong>, so I find it really <strong>convenient</strong>.",
            vocab: [
              {
                word: "on a daily basis",
                ipa: "/ɑːn ə ˈdeɪli ˈbeɪsɪs/",
                pos: "adv. phr.",
                meaning: "hằng ngày, mỗi ngày",
                example: "I use my mobile phone <strong>on a daily basis</strong> for work and study."
              },
              {
                word: "plays an important role",
                ipa: "/pleɪz ən ɪmˈpɔːrtnt roʊl/",
                pos: "v. phr.",
                meaning: "đóng một vai trò quan trọng",
                example: "My smartphone <strong>plays an important role</strong> in my daily life."
              },
              {
                word: "far away from each other",
                ipa: "/fɑːr əˈweɪ frʌm iːtʃ ˈʌðər/",
                pos: "phr.",
                meaning: "ở xa nhau",
                example: "We can still talk easily even when we are <strong>far away from each other</strong>."
              },
              {
                word: "not only that",
                ipa: "/nɑːt ˈoʊnli ðæt/",
                pos: "phr.",
                meaning: "không chỉ vậy, hơn thế nữa",
                example: "<strong>Not only that</strong>, I can also use it to pay bills online."
              },
              {
                word: "entertainment",
                ipa: "/ˌentərˈteɪnmənt/",
                pos: "n.",
                meaning: "sự giải trí",
                example: "I use my phone for studying, working, and <strong>entertainment</strong>."
              },
              {
                word: "convenient",
                ipa: "/kənˈviːniənt/",
                pos: "adj.",
                meaning: "thuận tiện, tiện lợi",
                example: "Having everything in one device makes life really <strong>convenient</strong>."
              },
              {
                word: "studying, working, and entertainment",
                ipa: "/ˈstʌdiɪŋ ˈwɜːrkɪŋ ænd ˌentərˈteɪnmənt/",
                pos: "n. phr.",
                meaning: "học tập, làm việc và giải trí",
                example: "I can use my phone for <strong>studying, working, and entertainment</strong>."
              },
              {
                word: "find it really convenient",
                ipa: "/faɪnd ɪt ˈriːəli kənˈviːniənt/",
                pos: "v. phr.",
                meaning: "thấy nó thực sự rất tiện lợi",
                example: "Because it does so many tasks, I <strong>find it really convenient</strong>."
              }
            ]
          }
        }
      },
      {
        id: "phone_q2",
        num: 2,
        prompt: "What do you use your mobile phone for most?",
        analysis: {
          questionType: "Câu hỏi mục đích sử dụng nhiều nhất ('What do you use... for most?'). Nêu 1–2 mục đích chính rồi lấy ví dụ ứng dụng cụ thể (YouTube, TikTok).",
          tense: "Hiện tại đơn ('I mostly use my phone for...' hoặc 'I would say I use it mostly for...').",
          length: "3–4 câu tự nhiên (B1 ~37 từ | B2 ~56 từ), kết hợp nhu cầu giải trí và học tiếng Anh."
        },
        pitfalls: [
          "Phát âm: Hay đọc sai từ 'vocabulary' (/voʊˈkæbjəleri/ — nhấn âm 2), 'source' (/sɔːrs/ — âm cuối /s/, tránh nhầm 'short') và không đọc chữ 't' câm ở 'listening' (/ˈlɪsnɪŋ/).",
          "Ngữ pháp: Dùng giới từ 'on' trước tên nền tảng ('on YouTube', 'on TikTok', tránh dùng 'in YouTube') và 'for' chỉ mục đích ('use it mostly for learning and entertainment').",
          "Ngữ pháp: Giữ số nhiều ở 'listening skills', 'funny videos' và không thêm '-s' vào danh từ không đếm được 'vocabulary / free time'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Mục đích chính + Nền tảng quen thuộc)",
                text: "I mostly use my phone for entertainment, especially watching videos on YouTube and TikTok."
              },
              {
                label: "E (Thời điểm thường dùng)",
                text: "I usually do this when I have some free time or feel tired after studying."
              },
              {
                label: "Cảm xúc / Kết quả",
                text: "It's a good way for me to relax."
              }
            ],
            modelAnswer:
              "I mostly use my phone for <strong>entertainment</strong>, especially <strong>watching videos</strong> on YouTube and TikTok. I usually do this when I have some <strong>free time</strong> or <strong>feel tired</strong> after studying. It's a <strong>good way for me to relax</strong>.",
            vocab: [
              {
                word: "entertainment",
                ipa: "/ˌentərˈteɪnmənt/",
                pos: "n.",
                meaning: "sự giải trí",
                example: "I mostly use my phone for <strong>entertainment</strong> in the evening."
              },
              {
                word: "watching videos",
                ipa: "/ˈwɑːtʃɪŋ ˈvɪdioʊz/",
                pos: "v. phr.",
                meaning: "xem video",
                example: "I enjoy <strong>watching videos</strong> on YouTube and TikTok."
              },
              {
                word: "free time",
                ipa: "/friː taɪm/",
                pos: "n. phr.",
                meaning: "thời gian rảnh",
                example: "I check funny clips whenever I have some <strong>free time</strong>."
              },
              {
                word: "feel tired",
                ipa: "/fiːl ˈtaɪərd/",
                pos: "v. phr.",
                meaning: "cảm thấy mệt mỏi",
                example: "I take a short break when I <strong>feel tired</strong> after studying."
              },
              {
                word: "good way for me to relax",
                ipa: "/ɡʊd weɪ fɔːr miː tuː rɪˈlæks/",
                pos: "n. phr.",
                meaning: "cách tốt để tôi thư giãn",
                example: "Watching short videos is a <strong>good way for me to relax</strong>."
              },
              {
                word: "after studying",
                ipa: "/ˈæftər ˈstʌdiɪŋ/",
                pos: "adv. phr.",
                meaning: "sau khi học xong",
                example: "I like watching clips on my phone <strong>after studying</strong>."
              },
              {
                word: "on YouTube and TikTok",
                ipa: "/ɑːn ˈjuːtuːb ænd ˈtɪktɑːk/",
                pos: "adv. phr.",
                meaning: "trên YouTube và TikTok",
                example: "I enjoy watching videos <strong>on YouTube and TikTok</strong>."
              },
              {
                word: "mostly use",
                ipa: "/ˈmoʊstli juːz/",
                pos: "v. phr.",
                meaning: "chủ yếu sử dụng",
                example: "I <strong>mostly use</strong> my phone for entertainment in my free time."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I would say + 2 mục đích)",
                text: "Nêu cân bằng cả học tập và giải trí: I would say I use it mostly for learning and entertainment."
              },
              {
                label: "E (Ví dụ học trên YouTube & giải trí trên TikTok)",
                text: "Xem video học tiếng Anh trên YouTube để cải thiện kỹ năng nghe (listening skills) và học từ vựng mới; khi mệt thì xem video hài trên TikTok để thư giãn."
              },
              {
                label: "Kết luận (both ... and ...)",
                text: "Chốt câu gọn gàng: So, my phone is both a learning tool and a source of entertainment."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> I use it mostly for learning and entertainment. For example, I often watch <strong>English-learning videos</strong> on YouTube to <strong>improve my listening skills</strong> and <strong>learn new vocabulary</strong>. And when I feel tired, I sometimes watch <strong>funny videos</strong> on TikTok to relax. So, my phone is both a <strong>learning tool</strong> and a <strong>source of entertainment</strong>.",
            vocab: [
              {
                word: "I would say",
                ipa: "/aɪ wʊd seɪ/",
                pos: "phr.",
                meaning: "tôi có thể nói là / theo tôi thì",
                example: "<strong>I would say</strong> I use my phone mostly for learning and entertainment."
              },
              {
                word: "English-learning videos",
                ipa: "/ˈɪŋɡlɪʃ ˈlɜːrnɪŋ ˈvɪdioʊz/",
                pos: "n. phr.",
                meaning: "các video học tiếng Anh",
                example: "I often watch <strong>English-learning videos</strong> on YouTube."
              },
              {
                word: "improve my listening skills",
                ipa: "/ɪmˈpruːv maɪ ˈlɪsnɪŋ skɪlz/",
                pos: "v. phr.",
                meaning: "cải thiện kỹ năng nghe của tôi",
                example: "Watching podcasts helps me <strong>improve my listening skills</strong>."
              },
              {
                word: "learn new vocabulary",
                ipa: "/lɜːrn nuː voʊˈkæbjəleri/",
                pos: "v. phr.",
                meaning: "học từ vựng mới",
                example: "Short YouTube lessons make it easy to <strong>learn new vocabulary</strong>."
              },
              {
                word: "learning tool",
                ipa: "/ˈlɜːrnɪŋ tuːl/",
                pos: "n. phr.",
                meaning: "công cụ học tập",
                example: "A smartphone can be a very effective <strong>learning tool</strong>."
              },
              {
                word: "source of entertainment",
                ipa: "/sɔːrs əv ˌentərˈteɪnmənt/",
                pos: "n. phr.",
                meaning: "nguồn giải trí",
                example: "My phone is both a study aid and a <strong>source of entertainment</strong>."
              },
              {
                word: "funny videos",
                ipa: "/ˈfʌni ˈvɪdioʊz/",
                pos: "n. phr.",
                meaning: "các video hài hước",
                example: "When I feel tired, I watch <strong>funny videos</strong> on TikTok to relax."
              },
              {
                word: "learning and entertainment",
                ipa: "/ˈlɜːrnɪŋ ænd ˌentərˈteɪnmənt/",
                pos: "n. phr.",
                meaning: "học tập và giải trí",
                example: "I use my phone mostly for <strong>learning and entertainment</strong>."
              }
            ]
          }
        }
      },
      {
        id: "phone_q3",
        num: 3,
        prompt: "Do you think people spend too much time on their mobile phones?",
        analysis: {
          questionType: "Câu hỏi quan điểm Yes/No ('Do you think...'). Nêu quan điểm rõ ràng (B1: đồng tình; B2: đồng tình ở một mức độ) kèm thực trạng, hậu quả và lời khuyên.",
          tense: "Hiện tại đơn kết hợp động từ khuyết thiếu ('should', 'may', 'can').",
          length: "4–5 câu chặt chẽ (B1 ~45 từ | B2 ~71 từ), nêu thực trạng lướt mạng xã hội và cách quản lý thời gian màn hình."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'extent' (/ɪkˈstent/ — nhấn âm 2), 'scrolling' (/ˈskroʊlɪŋ/), 'manage' (/ˈmænɪdʒ/ — đuôi /dʒ/) và nuốt âm cuối /st/ ở 'waste' (/weɪst/).",
          "Ngữ pháp: Sau 'spend + thời gian' luôn dùng V-ing ('spend hours using / scrolling', tránh 'spend hours to use'); giữ đủ giới từ 'to' trong 'pay less attention to the people around them'.",
          "Ngữ pháp: 'Time' là danh từ không đếm được nên dùng 'too much time / less time' (tránh 'too many time' hay 'fewer time')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + Thực trạng (spend hours + V-ing)",
                text: "Yes, I think so. Many people spend hours using their phones, especially on social media."
              },
              {
                label: "Hậu quả (As a result...)",
                text: "As a result, they have less time for outdoor activities or talking with their family."
              },
              {
                label: "Lời khuyên kết câu (should)",
                text: "I think people should use their phones less and spend more time doing other things."
              }
            ],
            modelAnswer:
              "Yes, I think so. Many people <strong>spend hours</strong> using their phones, especially on <strong>social media</strong>. <strong>As a result</strong>, they have less time for <strong>outdoor activities</strong> or talking with their family. I think people should <strong>use their phones less</strong> and spend more time doing other things.",
            vocab: [
              {
                word: "spend hours",
                ipa: "/spend ˈaʊərz/",
                pos: "v. phr.",
                meaning: "dành hàng giờ đồng hồ (+ V-ing)",
                example: "Many people <strong>spend hours</strong> using their phones every day."
              },
              {
                word: "social media",
                ipa: "/ˈsoʊʃl ˈmiːdiə/",
                pos: "n. phr.",
                meaning: "mạng xã hội",
                example: "Young people spend a lot of time on <strong>social media</strong>."
              },
              {
                word: "as a result",
                ipa: "/æz ə rɪˈzʌlt/",
                pos: "phr.",
                meaning: "kết quả là, do đó",
                example: "<strong>As a result</strong>, they have less time for their family."
              },
              {
                word: "outdoor activities",
                ipa: "/ˈaʊtdɔːr ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động ngoài trời",
                example: "Children need more time for <strong>outdoor activities</strong>."
              },
              {
                word: "less time",
                ipa: "/les taɪm/",
                pos: "n. phr.",
                meaning: "ít thời gian hơn",
                example: "They have <strong>less time</strong> for talking with their family."
              },
              {
                word: "use their phones less",
                ipa: "/juːz ðer foʊnz les/",
                pos: "v. phr.",
                meaning: "sử dụng điện thoại ít hơn",
                example: "I think people should <strong>use their phones less</strong> at home."
              },
              {
                word: "talking with their family",
                ipa: "/ˈtɔːkɪŋ wɪð ðer ˈfæməli/",
                pos: "v. phr.",
                meaning: "trò chuyện cùng gia đình",
                example: "People should spend more time <strong>talking with their family</strong>."
              },
              {
                word: "doing other things",
                ipa: "/ˈduːɪŋ ˈʌðər θɪŋz/",
                pos: "v. phr.",
                meaning: "làm những việc khác",
                example: "Put your phone away and enjoy <strong>doing other things</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + Thực trạng (Yes, to some extent + scrolling through)",
                text: "Mở đầu cân bằng bằng 'Yes, to some extent.' rồi nêu cảnh nhiều người lướt mạng xã hội (scrolling through social media) hoặc xem video ngắn nhiều giờ mỗi ngày."
              },
              {
                label: "Phân tích hậu quả (waste time + pay less attention to)",
                text: "Nêu vấn đề: họ có thể lãng phí nhiều thời gian và ít chú ý đến những người xung quanh (pay less attention to the people around them)."
              },
              {
                label: "Góc nhìn đa chiều & Giải pháp (However + manage our screen time)",
                text: "Dùng 'However' khẳng định bản thân điện thoại không xấu, quan trọng là cách dùng và học cách quản lý thời gian màn hình (manage our screen time)."
              }
            ],
            modelAnswer:
              "<strong>Yes, to some extent.</strong> Nowadays, many people spend several hours a day <strong>scrolling through social media</strong> or watching short videos. I think this can be a problem because they may <strong>waste a lot of time</strong> and <strong>pay less attention to</strong> the people around them. <strong>However</strong>, I don't think mobile phones are bad themselves. It's more about how people use them, so I think we should learn to <strong>manage our screen time</strong>.",
            vocab: [
              {
                word: "to some extent",
                ipa: "/tuː sʌm ɪkˈstent/",
                pos: "phr.",
                meaning: "ở một mức độ nào đó",
                example: "Yes, <strong>to some extent</strong>, people do spend too much time online."
              },
              {
                word: "scrolling through social media",
                ipa: "/ˈskroʊlɪŋ θruː ˈsoʊʃl ˈmiːdiə/",
                pos: "v. phr.",
                meaning: "lướt xem mạng xã hội",
                example: "Many people spend hours <strong>scrolling through social media</strong>."
              },
              {
                word: "waste a lot of time",
                ipa: "/weɪst ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "lãng phí rất nhiều thời gian",
                example: "Watching endless short clips can make us <strong>waste a lot of time</strong>."
              },
              {
                word: "pay less attention to",
                ipa: "/peɪ les əˈtenʃn tuː/",
                pos: "v. phr.",
                meaning: "ít chú ý đến...",
                example: "Phone users often <strong>pay less attention to</strong> the people around them."
              },
              {
                word: "themselves",
                ipa: "/ðəmˈselvz/",
                pos: "pron.",
                meaning: "bản thân chúng (dùng để nhấn mạnh)",
                example: "I don't think mobile phones are bad <strong>themselves</strong>."
              },
              {
                word: "manage our screen time",
                ipa: "/ˈmænɪdʒ ˈaʊər skriːn taɪm/",
                pos: "v. phr.",
                meaning: "quản lý thời gian sử dụng màn hình",
                example: "We should learn to <strong>manage our screen time</strong> better."
              },
              {
                word: "short videos",
                ipa: "/ʃɔːrt ˈvɪdioʊz/",
                pos: "n. phr.",
                meaning: "các video ngắn",
                example: "Watching <strong>short videos</strong> late at night affects our sleep."
              },
              {
                word: "nowadays",
                ipa: "/ˈnaʊədeɪz/",
                pos: "adv.",
                meaning: "ngày nay, hiện nay",
                example: "<strong>Nowadays</strong>, almost everyone carries a smartphone everywhere."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 07: EMAIL
  // ==========================================================================
  {
    id: "topic-email",
    number: "09",
    title: "Email",
    titleVi: "Thư điện tử & Giao tiếp trực tuyến",
    description:
      "Luyện 3 câu hỏi về tần suất kiểm tra email, lựa chọn giữa email và ứng dụng nhắn tin, cùng các loại email bạn thường nhận nhất.",
    questionsCount: 3,
    questions: [
      {
        id: "email_q1",
        num: 1,
        prompt: "How often do you check your email?",
        analysis: {
          questionType: "Câu hỏi tần suất ('How often...'). Nêu rõ tần suất, khung giờ kiểm tra và lý do không muốn bỏ lỡ thông tin quan trọng.",
          tense: "Hiện tại đơn ('I usually check...' hoặc 'I would say I check...').",
          length: "2–4 câu tự nhiên (B1 ~31 từ | B2 ~68 từ), có thể so sánh thêm với ứng dụng nhắn tin ở mức B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'twice' (/twaɪs/ — không bỏ âm /s/ cuối), 'announcements' (/əˈnaʊnsmənts/ — nhấn âm 2), 'communicate' (/kəˈmjuːnɪkeɪt/ — nhấn âm 2) và nuốt đuôi /ɪz/ ở 'messages' (/ˈmesɪdʒɪz/).",
          "Ngữ pháp: Dùng 'check my email' (không dịch từng chữ thành 'see my email') và dùng 'prefer using' hoặc 'prefer to use' (tránh ghép sai thành 'prefer to using').",
          "Ngữ pháp: Không quên '-s' ở danh từ đếm được số nhiều ('important messages', 'deadlines', 'announcements') và giữ số ít với 'any important information' (không thêm '-s')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Tần suất + Khung giờ)",
                text: "I usually check my email once or twice a day, especially in the morning."
              },
              {
                label: "R (Mục đích - make sure)",
                text: "I want to make sure I don't miss any important messages"
              },
              {
                label: "Đối tượng gửi thư",
                text: "from my teachers or other people."
              }
            ],
            modelAnswer:
              "I usually <strong>check my email</strong> <strong>once or twice a day</strong>, especially in the morning. I want to <strong>make sure</strong> I don't <strong>miss any important messages</strong> from my teachers or other people.",
            vocab: [
              {
                word: "check my email",
                ipa: "/tʃek maɪ ˈiːmeɪl/",
                pos: "v. phr.",
                meaning: "kiểm tra thư điện tử",
                example: "I usually <strong>check my email</strong> before going to school."
              },
              {
                word: "once or twice a day",
                ipa: "/wʌns ɔːr twaɪs ə deɪ/",
                pos: "adv. phr.",
                meaning: "một hoặc hai lần một ngày",
                example: "I open my inbox <strong>once or twice a day</strong>."
              },
              {
                word: "make sure",
                ipa: "/meɪk ʃʊr/",
                pos: "v. phr.",
                meaning: "đảm bảo chắc chắn",
                example: "I check my phone to <strong>make sure</strong> I don't miss any news."
              },
              {
                word: "miss any important messages",
                ipa: "/mɪs ˈeni ɪmˈpɔːrtnt ˈmesɪdʒɪz/",
                pos: "v. phr.",
                meaning: "bỏ lỡ bất kỳ tin nhắn quan trọng nào",
                example: "I don't want to <strong>miss any important messages</strong> from my teachers."
              },
              {
                word: "in the morning",
                ipa: "/ɪn ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "vào buổi sáng",
                example: "I usually read my emails <strong>in the morning</strong>."
              },
              {
                word: "teachers",
                ipa: "/ˈtiːtʃərz/",
                pos: "n.",
                meaning: "các thầy cô giáo",
                example: "My <strong>teachers</strong> often send class notices by email."
              },
              {
                word: "especially in the morning",
                ipa: "/ɪˈspeʃəli ɪn ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "đặc biệt là vào buổi sáng",
                example: "I check my inbox every day, <strong>especially in the morning</strong>."
              },
              {
                word: "other people",
                ipa: "/ˈʌðər ˈpiːpl/",
                pos: "n. phr.",
                meaning: "những người khác",
                example: "I don't want to miss messages from my teachers or <strong>other people</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I would say + tần suất)",
                text: "I would say I check my email a few times a day, mainly in the morning and evening."
              },
              {
                label: "R (Mục đích kiểm tra bài học, hạn chót, thông báo)",
                text: "Xem tin mới về việc học/công việc để không bỏ lỡ thông tin quan trọng, nhất là hạn chót (deadlines) hay thông báo (announcements) từ giáo viên."
              },
              {
                label: "Mở rộng đối lập (However + messaging apps)",
                text: "Dùng 'However' giải thích không kiểm tra quá thường xuyên vì thích dùng ứng dụng nhắn tin để liên lạc (communicate with) với bạn bè."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> I check my email <strong>a few times a day</strong>, mainly in the morning and evening. I usually check it to see if there are any new messages about my studies or work. I don't want to miss any <strong>important information</strong>, especially <strong>deadlines</strong> or <strong>announcements</strong> from my teachers. <strong>However</strong>, I don't check it too often because I prefer using <strong>messaging apps</strong> to <strong>communicate with</strong> my friends.",
            vocab: [
              {
                word: "a few times a day",
                ipa: "/ə fjuː taɪmz ə deɪ/",
                pos: "adv. phr.",
                meaning: "vài lần mỗi ngày",
                example: "I check my email <strong>a few times a day</strong> during exam weeks."
              },
              {
                word: "important information",
                ipa: "/ɪmˈpɔːrtnt ˌɪnfərˈmeɪʃn/",
                pos: "n. phr.",
                meaning: "thông tin quan trọng",
                example: "I never want to miss any <strong>important information</strong> about class."
              },
              {
                word: "deadlines",
                ipa: "/ˈdedlaɪnz/",
                pos: "n.",
                meaning: "hạn chót nộp bài / công việc",
                example: "Teachers always send assignment <strong>deadlines</strong> by email."
              },
              {
                word: "announcements",
                ipa: "/əˈnaʊnsmənts/",
                pos: "n.",
                meaning: "các thông báo chính thức",
                example: "I read email <strong>announcements</strong> from my university every week."
              },
              {
                word: "messaging apps",
                ipa: "/ˈmesɪdʒɪŋ æps/",
                pos: "n. phr.",
                meaning: "các ứng dụng nhắn tin",
                example: "I prefer using <strong>messaging apps</strong> for quick chats."
              },
              {
                word: "communicate with",
                ipa: "/kəˈmjuːnɪkeɪt wɪð/",
                pos: "v. phr.",
                meaning: "giao tiếp, liên lạc với",
                example: "I use Zalo to <strong>communicate with</strong> my friends every day."
              },
              {
                word: "mainly",
                ipa: "/ˈmeɪnli/",
                pos: "adv.",
                meaning: "chủ yếu là",
                example: "I check my inbox <strong>mainly</strong> in the morning and evening."
              },
              {
                word: "check it too often",
                ipa: "/tʃek ɪt tuː ˈɔːfn/",
                pos: "v. phr.",
                meaning: "kiểm tra nó quá thường xuyên",
                example: "I don't <strong>check it too often</strong> on weekends."
              }
            ]
          }
        }
      },
      {
        id: "email_q2",
        num: 2,
        prompt: "Do you prefer email or messaging apps? Why?",
        analysis: {
          questionType: "Câu hỏi lựa chọn kèm lý do ('Do you prefer... or... Why?'). Nêu rõ lựa chọn, so sánh tốc độ/độ tiện lợi và ngữ cảnh sử dụng.",
          tense: "Hiện tại đơn ('I prefer...' hoặc 'I definitely prefer...').",
          length: "3–4 câu mạch lạc (B1 ~43 từ | B2 ~56 từ), nhắc Messenger/Zalo và phân biệt giao tiếp hằng ngày vs trang trọng."
        },
        pitfalls: [
          "Phát âm: Hay đọc sai từ 'suitable' (/ˈsuːtəbl/ — vần /uː/, không đọc 'sui-tây-bồ'), 'effort' (/ˈefərt/ — nhấn âm 1), 'situation' (/ˌsɪtʃuˈeɪʃn/) và nhấn âm 4 ở 'communication' (/kəˌmjuːnɪˈkeɪʃn/).",
          "Ngữ pháp: Dùng so sánh hơn đúng dạng ('faster and easier to use', tránh nói 'more fast / more easy') và không quên giới từ 'for' trong 'suitable for formal communication', 'applying for a job'.",
          "Ngữ pháp: Luôn đi với giới từ 'on' trong cụm 'depending on the situation' (không dùng 'depend of' hay 'depend in')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn messaging apps + So sánh hơn)",
                text: "I prefer messaging apps because they are faster and easier to use."
              },
              {
                label: "E (Ví dụ nhận phản hồi ngay - right away)",
                text: "For example, I can send a message to my friends and get a reply right away."
              },
              {
                label: "Bổ sung ứng dụng quen thuộc (Messenger, Zalo)",
                text: "I also use apps like Messenger and Zalo to stay in touch with my friends."
              }
            ],
            modelAnswer:
              "I prefer <strong>messaging apps</strong> because they are <strong>faster and easier to use</strong>. For example, I can send a message to my friends and <strong>get a reply right away</strong>. I also use apps like Messenger and Zalo to <strong>stay in touch</strong> with my friends.",
            vocab: [
              {
                word: "messaging apps",
                ipa: "/ˈmesɪdʒɪŋ æps/",
                pos: "n. phr.",
                meaning: "các ứng dụng nhắn tin",
                example: "I prefer <strong>messaging apps</strong> for talking with friends."
              },
              {
                word: "faster and easier to use",
                ipa: "/ˈfæstər ænd ˈiːziər tuː juːz/",
                pos: "adj. phr.",
                meaning: "nhanh hơn và dễ sử dụng hơn",
                example: "Chat apps are <strong>faster and easier to use</strong> than email."
              },
              {
                word: "get a reply",
                ipa: "/ɡet ə rɪˈplaɪ/",
                pos: "v. phr.",
                meaning: "nhận được phản hồi",
                example: "When I text my friends, I usually <strong>get a reply</strong> in seconds."
              },
              {
                word: "right away",
                ipa: "/raɪt əˈweɪ/",
                pos: "adv. phr.",
                meaning: "ngay lập tức",
                example: "I can send a message and get an answer <strong>right away</strong>."
              },
              {
                word: "stay in touch",
                ipa: "/steɪ ɪn tʌtʃ/",
                pos: "v. phr.",
                meaning: "giữ liên lạc",
                example: "I use Zalo to <strong>stay in touch</strong> with my classmates."
              },
              {
                word: "send a message",
                ipa: "/send ə ˈmesɪdʒ/",
                pos: "v. phr.",
                meaning: "gửi tin nhắn",
                example: "It takes just a few seconds to <strong>send a message</strong>."
              },
              {
                word: "Messenger and Zalo",
                ipa: "/ˈmesɪndʒər ænd ˈzɑːloʊ/",
                pos: "n. phr.",
                meaning: "ứng dụng Messenger và Zalo",
                example: "Most people in Vietnam use <strong>Messenger and Zalo</strong> every day."
              },
              {
                word: "prefer messaging apps",
                ipa: "/prɪˈfɜːr ˈmesɪdʒɪŋ æps/",
                pos: "v. phr.",
                meaning: "thích các ứng dụng nhắn tin hơn",
                example: "Most students <strong>prefer messaging apps</strong> because they are faster."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Khẳng định cho giao tiếp hằng ngày - daily communication)",
                text: "I definitely prefer messaging apps for daily communication because they are faster and easier to use."
              },
              {
                label: "E (Ví dụ nhiều tính năng - without much effort)",
                text: "Gửi tin nhắn, chia sẻ ảnh hoặc gọi video (make video calls) rất dễ dàng, không tốn nhiều công sức (without much effort)."
              },
              {
                label: "Tương phản & Kết luận (However + formal communication + depending on the situation)",
                text: "Email phù hợp hơn cho giao tiếp trang trọng (liên hệ giáo viên, xin việc), nên dùng cả hai tùy vào tình huống."
              }
            ],
            modelAnswer:
              "I <strong>definitely prefer</strong> messaging apps for <strong>daily communication</strong> because they are faster and easier to use. I can send messages, <strong>share photos</strong>, or <strong>make video calls</strong> <strong>without much effort</strong>. <strong>However</strong>, I think email is more <strong>suitable for</strong> <strong>formal communication</strong>, such as contacting teachers or <strong>applying for a job</strong>. So, I use both, <strong>depending on the situation</strong>.",
            vocab: [
              {
                word: "daily communication",
                ipa: "/ˈdeɪli kəˌmjuːnɪˈkeɪʃn/",
                pos: "n. phr.",
                meaning: "giao tiếp hằng ngày",
                example: "Messaging apps are ideal for <strong>daily communication</strong>."
              },
              {
                word: "make video calls",
                ipa: "/meɪk ˈvɪdioʊ kɔːlz/",
                pos: "v. phr.",
                meaning: "gọi video",
                example: "I often <strong>make video calls</strong> to my parents on weekends."
              },
              {
                word: "without much effort",
                ipa: "/wɪˈðaʊt mʌtʃ ˈefərt/",
                pos: "adv. phr.",
                meaning: "không tốn nhiều công sức, rất dễ dàng",
                example: "I can share photos and files <strong>without much effort</strong>."
              },
              {
                word: "suitable for",
                ipa: "/ˈsuːtəbl fɔːr/",
                pos: "adj. phr.",
                meaning: "phù hợp cho",
                example: "Email is more <strong>suitable for</strong> official school notices."
              },
              {
                word: "formal communication",
                ipa: "/ˈfɔːrml kəˌmjuːnɪˈkeɪʃn/",
                pos: "n. phr.",
                meaning: "giao tiếp trang trọng",
                example: "Email is still the best choice for <strong>formal communication</strong>."
              },
              {
                word: "applying for a job",
                ipa: "/əˈplaɪɪŋ fɔːr ə dʒɑːb/",
                pos: "v. phr.",
                meaning: "nộp đơn xin việc",
                example: "You should always use email when <strong>applying for a job</strong>."
              },
              {
                word: "depending on the situation",
                ipa: "/dɪˈpendɪŋ ɑːn ðə ˌsɪtʃuˈeɪʃn/",
                pos: "phr.",
                meaning: "tùy thuộc vào tình huống",
                example: "I use both tools, <strong>depending on the situation</strong>."
              },
              {
                word: "contacting teachers",
                ipa: "/ˈkɑːntæktɪŋ ˈtiːtʃərz/",
                pos: "v. phr.",
                meaning: "liên hệ với giáo viên",
                example: "Email feels more polite when <strong>contacting teachers</strong>."
              }
            ]
          }
        }
      },
      {
        id: "email_q3",
        num: 3,
        prompt: "What kind of emails do you receive most?",
        analysis: {
          questionType: "Câu hỏi liệt kê loại hình ('What kind of emails...'). Nêu nhóm email nhận nhiều nhất rồi cho ví dụ cụ thể về nội dung.",
          tense: "Hiện tại đơn ('I mostly receive...' hoặc 'Most of the emails I receive are related to...').",
          length: "2–3 câu rõ ràng (B1 ~25 từ | B2 ~47 từ), gắn với thông báo đại học, lịch học và email xác nhận tài khoản/mua sắm."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'schedule' (/ˈskedʒuːl/), 'confirmation' (/ˌkɑːnfərˈmeɪʃn/ — nhấn âm 3), 'register' (/ˈredʒɪstər/ — âm /dʒ/) và đuôi /ɪd/ ở 'related' (/rɪˈleɪtɪd/).",
          "Ngữ pháp: Luôn giữ giới từ 'to' trong 'are related to my studies' và giới từ 'for' trong 'register for an online account' (tránh bỏ thiếu giới từ).",
          "Ngữ pháp: Giữ đúng dạng số nhiều ở 'emails', 'online services', 'announcements', 'important dates', 'changes'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (2 nhóm email nhận nhiều nhất)",
                text: "I mostly receive emails about my studies and online services."
              },
              {
                label: "E (Ví dụ từ trường đại học - For example)",
                text: "For example, I sometimes get emails from my university"
              },
              {
                label: "Chi tiết nội dung email",
                text: "about important announcements or school activities."
              }
            ],
            modelAnswer:
              "I mostly <strong>receive emails</strong> about my studies and <strong>online services</strong>. For example, I sometimes get emails from my <strong>university</strong> about <strong>important announcements</strong> or <strong>school activities</strong>.",
            vocab: [
              {
                word: "receive emails",
                ipa: "/rɪˈsiːv ˈiːmeɪlz/",
                pos: "v. phr.",
                meaning: "nhận được thư điện tử",
                example: "I mostly <strong>receive emails</strong> about my studies every week."
              },
              {
                word: "online services",
                ipa: "/ˈɑːnlaɪn ˈsɜːrvɪsɪz/",
                pos: "n. phr.",
                meaning: "các dịch vụ trực tuyến",
                example: "Many <strong>online services</strong> send updates to my inbox."
              },
              {
                word: "university",
                ipa: "/ˌjuːnɪˈvɜːrsəti/",
                pos: "n.",
                meaning: "trường đại học",
                example: "I often get notices from my <strong>university</strong>."
              },
              {
                word: "important announcements",
                ipa: "/ɪmˈpɔːrtnt əˈnaʊnsmənts/",
                pos: "n. phr.",
                meaning: "các thông báo quan trọng",
                example: "Teachers send <strong>important announcements</strong> before exams."
              },
              {
                word: "school activities",
                ipa: "/skuːl ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động của trường",
                example: "Our club sends emails about upcoming <strong>school activities</strong>."
              },
              {
                word: "my studies",
                ipa: "/maɪ ˈstʌdiz/",
                pos: "n. phr.",
                meaning: "việc học của tôi",
                example: "Most of my emails are about <strong>my studies</strong>."
              },
              {
                word: "mostly receive",
                ipa: "/ˈmoʊstli rɪˈsiːv/",
                pos: "v. phr.",
                meaning: "chủ yếu nhận được",
                example: "I <strong>mostly receive</strong> emails about school notices and online orders."
              },
              {
                word: "get emails from",
                ipa: "/ɡet ˈiːmeɪlz frʌm/",
                pos: "v. phr.",
                meaning: "nhận được email từ",
                example: "I sometimes <strong>get emails from</strong> my university about events."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu bằng mệnh đề quan hệ rút gọn + be related to)",
                text: "Most of the emails I receive are related to my studies and online services."
              },
              {
                label: "E (Ví dụ thông báo trường học & thay đổi lịch học)",
                text: "For example, I often get announcements about school activities, important dates, or changes in my study schedule."
              },
              {
                label: "Mở rộng (confirmation emails + register for an online account)",
                text: "Bổ sung email xác nhận khi đăng ký tài khoản trực tuyến hoặc mua hàng online."
              }
            ],
            modelAnswer:
              "Most of the emails I receive <strong>are related to</strong> my studies and <strong>online services</strong>. For example, I often get <strong>announcements</strong> about school activities, <strong>important dates</strong>, or changes in my <strong>study schedule</strong>. I also receive <strong>confirmation emails</strong> when I <strong>register for an online account</strong> or <strong>buy something online</strong>.",
            vocab: [
              {
                word: "are related to",
                ipa: "/ɑːr rɪˈleɪtɪd tuː/",
                pos: "phr.",
                meaning: "liên quan đến",
                example: "Most emails in my inbox <strong>are related to</strong> my studies."
              },
              {
                word: "announcements",
                ipa: "/əˈnaʊnsmənts/",
                pos: "n.",
                meaning: "các thông báo",
                example: "I often get <strong>announcements</strong> about school activities."
              },
              {
                word: "important dates",
                ipa: "/ɪmˈpɔːrtnt deɪts/",
                pos: "n. phr.",
                meaning: "các ngày quan trọng (lịch thi, hạn nộp)",
                example: "I write down all <strong>important dates</strong> from school emails."
              },
              {
                word: "study schedule",
                ipa: "/ˈstʌdi ˈskedʒuːl/",
                pos: "n. phr.",
                meaning: "lịch học, thời khóa biểu",
                example: "The department emails us about changes in our <strong>study schedule</strong>."
              },
              {
                word: "confirmation emails",
                ipa: "/ˌkɑːnfərˈmeɪʃn ˈiːmeɪlz/",
                pos: "n. phr.",
                meaning: "email xác nhận (đơn hàng, tài khoản)",
                example: "I always receive <strong>confirmation emails</strong> after shopping online."
              },
              {
                word: "register for an online account",
                ipa: "/ˈredʒɪstər fɔːr ən ˈɑːnlaɪn əˈkaʊnt/",
                pos: "v. phr.",
                meaning: "đăng ký một tài khoản trực tuyến",
                example: "You get a code by email when you <strong>register for an online account</strong>."
              },
              {
                word: "buy something online",
                ipa: "/baɪ ˈsʌmθɪŋ ˈɑːnlaɪn/",
                pos: "v. phr.",
                meaning: "mua thứ gì đó trên mạng",
                example: "Stores send receipts whenever I <strong>buy something online</strong>."
              },
              {
                word: "online services",
                ipa: "/ˈɑːnlaɪn ˈsɜːrvɪsɪz/",
                pos: "n. phr.",
                meaning: "các dịch vụ trực tuyến",
                example: "Banking apps and <strong>online services</strong> often notify me via email."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 08: ADVERTISING
  // ==========================================================================
  {
    id: "topic-advertising",
    number: "11",
    title: "Advertising",
    titleVi: "Quảng cáo & Thói quen mua sắm",
    description:
      "Luyện 3 câu hỏi về việc chú ý đến quảng cáo xung quanh, nơi bạn thường thấy quảng cáo và trải nghiệm mua đồ vì bị thu hút bởi quảng cáo.",
    questionsCount: 3,
    questions: [
      {
        id: "ads_q1",
        num: 1,
        prompt: "Do you often notice advertisements around you?",
        analysis: {
          questionType: "Câu hỏi Yes/No về tần suất chú ý ('Do you often notice...'). Khẳng định mức độ thường gặp, nêu nơi thấy và cảm nhận hai mặt (thú vị vs phiền toái).",
          tense: "Hiện tại đơn ('Yes, quite often. I see...' hoặc 'Yes, definitely. I come across...').",
          length: "3–4 câu cân bằng (B1 ~38 từ | B2 ~45 từ), phản ánh thực tế quảng cáo trên Facebook, TikTok, YouTube."
        },
        pitfalls: [
          "Phát âm: Dễ nhấn sai trọng âm ở 'advertisements' (/ˌædvərˈtaɪzmənts/ hoặc /ədˈvɜːrtɪsmənts/), 'interrupt' (/ˌɪntəˈrʌpt/ — nhấn âm 3), 'frequently' (/ˈfriːkwəntli/) và 'discounts' (/ˈdɪskaʊnts/).",
          "Ngữ pháp: Phân biệt tính từ đuôi '-ing' (gây ra cảm giác) và '-ed' (cảm thấy) — phải nói 'others can be annoying / find them annoying' (tránh nói 'ads are annoyed').",
          "Ngữ pháp: Khi nói chung về đối tượng đếm được, nhớ dùng số nhiều ('advertisements', 'interesting products', 'special discounts', 'social media platforms')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định + Thời điểm thường thấy)",
                text: "Yes, quite often. I see advertisements almost every day, especially when I use social media or watch videos online."
              },
              {
                label: "Cảm nhận hai mặt (interesting vs annoying)",
                text: "Some advertisements are interesting, but others can be annoying because they appear too frequently."
              },
              {
                label: "Phản ứng thực tế (skip them)",
                text: "Sometimes, I just skip them."
              }
            ],
            modelAnswer:
              "Yes, <strong>quite often</strong>. I see <strong>advertisements</strong> almost every day, especially when I use <strong>social media</strong> or watch videos online. Some advertisements are interesting, but others can be <strong>annoying</strong> because they <strong>appear too frequently</strong>. Sometimes, I just <strong>skip them</strong>.",
            vocab: [
              {
                word: "quite often",
                ipa: "/kwaɪt ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "khá thường xuyên",
                example: "Yes, <strong>quite often</strong>, because I see ads every time I go online."
              },
              {
                word: "advertisements",
                ipa: "/ədˈvɜːrtɪsmənts/",
                pos: "n.",
                meaning: "các mẩu quảng cáo",
                example: "I see <strong>advertisements</strong> almost every day on my phone."
              },
              {
                word: "social media",
                ipa: "/ˈsoʊʃl ˈmiːdiə/",
                pos: "n. phr.",
                meaning: "mạng xã hội",
                example: "Many ads show up when I use <strong>social media</strong>."
              },
              {
                word: "annoying",
                ipa: "/əˈnɔɪɪŋ/",
                pos: "adj.",
                meaning: "gây khó chịu, phiền toái",
                example: "Long ads before a short video can be really <strong>annoying</strong>."
              },
              {
                word: "appear too frequently",
                ipa: "/əˈpɪr tuː ˈfriːkwəntli/",
                pos: "v. phr.",
                meaning: "xuất hiện quá thường xuyên",
                example: "Some commercials are boring because they <strong>appear too frequently</strong>."
              },
              {
                word: "skip them",
                ipa: "/skɪp ðem/",
                pos: "v. phr.",
                meaning: "bỏ qua chúng",
                example: "When ads pop up on YouTube, I usually wait and <strong>skip them</strong>."
              },
              {
                word: "watch videos online",
                ipa: "/wɑːtʃ ˈvɪdioʊz ˈɑːnlaɪn/",
                pos: "v. phr.",
                meaning: "xem video trực tuyến",
                example: "I notice a lot of ads when I <strong>watch videos online</strong>."
              },
              {
                word: "interesting",
                ipa: "/ˈɪntrəstɪŋ/",
                pos: "adj.",
                meaning: "thú vị, hấp dẫn",
                example: "Some funny ads are quite <strong>interesting</strong> to watch."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu mạnh + cụm động từ 'come across')",
                text: "Yes, definitely. I come across advertisements almost everywhere, especially on social media platforms like Facebook, TikTok, and YouTube."
              },
              {
                label: "Mặt tích cực (catch my attention + special discounts)",
                text: "Một số thu hút sự chú ý (catch my attention) vì giới thiệu sản phẩm thú vị hoặc giảm giá đặc biệt (special discounts)."
              },
              {
                label: "Mặt hạn chế (However + find them annoying + interrupt)",
                text: "Tuy nhiên đôi lúc thấy phiền (find them annoying) vì chúng làm gián đoạn (interrupt) video đang xem."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely.</strong> I <strong>come across</strong> advertisements almost everywhere, especially on <strong>social media platforms</strong> like Facebook, TikTok, and YouTube. Some of them <strong>catch my attention</strong> because they introduce interesting products or <strong>special discounts</strong>. <strong>However</strong>, I sometimes <strong>find them annoying</strong> because they <strong>interrupt</strong> the videos I'm watching.",
            vocab: [
              {
                word: "come across",
                ipa: "/kʌm əˈkrɔːs/",
                pos: "phr. v.",
                meaning: "tình cờ bắt gặp",
                example: "I <strong>come across</strong> advertisements almost everywhere I go."
              },
              {
                word: "social media platforms",
                ipa: "/ˈsoʊʃl ˈmiːdiə ˈplætfɔːrmz/",
                pos: "n. phr.",
                meaning: "các nền tảng mạng xã hội",
                example: "Brands advertise heavily on <strong>social media platforms</strong>."
              },
              {
                word: "catch my attention",
                ipa: "/kætʃ maɪ əˈtenʃn/",
                pos: "v. phr.",
                meaning: "thu hút sự chú ý của tôi",
                example: "Creative product videos easily <strong>catch my attention</strong>."
              },
              {
                word: "special discounts",
                ipa: "/ˈspeʃl ˈdɪskaʊnts/",
                pos: "n. phr.",
                meaning: "các ưu đãi giảm giá đặc biệt",
                example: "Students often click on ads offering <strong>special discounts</strong>."
              },
              {
                word: "find them annoying",
                ipa: "/faɪnd ðem əˈnɔɪɪŋ/",
                pos: "v. phr.",
                meaning: "cảm thấy chúng gây khó chịu",
                example: "I sometimes <strong>find them annoying</strong> when I am in a hurry."
              },
              {
                word: "interrupt",
                ipa: "/ˌɪntəˈrʌpt/",
                pos: "v.",
                meaning: "làm gián đoạn, chen ngang",
                example: "Mid-video ads often <strong>interrupt</strong> the clips I'm watching."
              },
              {
                word: "introduce",
                ipa: "/ˌɪntrəˈduːs/",
                pos: "v.",
                meaning: "giới thiệu",
                example: "Good commercials <strong>introduce</strong> useful new products clearly."
              },
              {
                word: "almost everywhere",
                ipa: "/ˈɔːlmoʊst ˈevriwer/",
                pos: "adv. phr.",
                meaning: "gần như ở khắp mọi nơi",
                example: "Digital ads appear <strong>almost everywhere</strong> nowadays."
              }
            ]
          }
        }
      },
      {
        id: "ads_q2",
        num: 2,
        prompt: "Where do you usually see or hear advertisements?",
        analysis: {
          questionType: "Câu hỏi nơi chốn & thói quen ('Where do you usually...'). Kể các kênh online (mạng xã hội, YouTube, TikTok) rồi mở rộng sang ngoài đời (biển quảng cáo, trung tâm thương mại).",
          tense: "Hiện tại đơn ('I usually see...' hoặc 'I mostly see...').",
          length: "2–3 câu rõ ràng (B1 ~24 từ | B2 ~47 từ), liệt kê cụ thể địa điểm trực tuyến và ngoài trời."
        },
        pitfalls: [
          "Phát âm: Hay đọc sai từ 'electronic' (/ɪˌlekˈtrɑːnɪk/ — nhấn âm 3), 'billboards' (/ˈbɪlbɔːrdz/ — âm cuối /dz/), 'clothes' (/kloʊðz/ — 1 âm tiết) và 'malls' (/mɔːlz/).",
          "Ngữ pháp: Dùng đúng giới từ địa điểm trong bài mẫu: 'on social media / websites', 'along the streets', 'in shopping malls' và dùng 'advertisements for clothes' (tránh 'advertisements of clothes').",
          "Ngữ pháp: Rút gọn mệnh đề thời gian dùng V-ing ('when watching YouTube videos or walking around...') và không bỏ '-s' ở 'platforms', 'websites', 'products'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nơi thấy nhiều nhất - social media)",
                text: "I usually see advertisements on social media, especially Facebook and TikTok."
              },
              {
                label: "E (Kênh xem video trực tuyến)",
                text: "I also see them when watching YouTube videos"
              },
              {
                label: "Mở rộng ngoài đời thực (shopping malls)",
                text: "or walking around shopping malls."
              }
            ],
            modelAnswer:
              "I usually see advertisements on <strong>social media</strong>, especially Facebook and TikTok. I also see them when <strong>watching YouTube videos</strong> or <strong>walking around</strong> <strong>shopping malls</strong>.",
            vocab: [
              {
                word: "social media",
                ipa: "/ˈsoʊʃl ˈmiːdiə/",
                pos: "n. phr.",
                meaning: "mạng xã hội",
                example: "I usually see advertisements on <strong>social media</strong> every day."
              },
              {
                word: "watching YouTube videos",
                ipa: "/ˈwɑːtʃɪŋ ˈjuːtuːb ˈvɪdioʊz/",
                pos: "v. phr.",
                meaning: "xem video trên YouTube",
                example: "Short ads often play when I am <strong>watching YouTube videos</strong>."
              },
              {
                word: "walking around",
                ipa: "/ˈwɔːkɪŋ əˈraʊnd/",
                pos: "v. phr.",
                meaning: "đi dạo quanh",
                example: "I see colorful posters when <strong>walking around</strong> the mall."
              },
              {
                word: "shopping malls",
                ipa: "/ˈʃɑːpɪŋ mɔːlz/",
                pos: "n. phr.",
                meaning: "các trung tâm thương mại",
                example: "Big <strong>shopping malls</strong> display ads on bright screens."
              },
              {
                word: "advertisements",
                ipa: "/ədˈvɜːrtɪsmənts/",
                pos: "n.",
                meaning: "quảng cáo",
                example: "There are <strong>advertisements</strong> on almost every app I use."
              },
              {
                word: "Facebook and TikTok",
                ipa: "/ˈfeɪsbʊk ænd ˈtɪktɑːk/",
                pos: "n. phr.",
                meaning: "nền tảng Facebook và TikTok",
                example: "Young people see lots of ads on <strong>Facebook and TikTok</strong>."
              },
              {
                word: "usually see",
                ipa: "/ˈjuːʒuəli siː/",
                pos: "v. phr.",
                meaning: "thường nhìn thấy",
                example: "I <strong>usually see</strong> short product ads when I go online."
              },
              {
                word: "see them when",
                ipa: "/siː ðem wen/",
                pos: "v. phr.",
                meaning: "nhìn thấy chúng khi",
                example: "I also <strong>see them when</strong> watching videos or visiting malls."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Kênh trực tuyến chính)",
                text: "I mostly see advertisements on social media platforms and websites."
              },
              {
                label: "E (Ví dụ sản phẩm hay thấy khi lướt TikTok/YouTube)",
                text: "For example, when I watch YouTube videos or scroll through TikTok, I often see advertisements for clothes, food, and electronic products."
              },
              {
                label: "Mở rộng ngoài trời (Apart from that + large billboards)",
                text: "Dùng 'Apart from that' để kể thêm biển quảng cáo lớn dọc đường phố (large billboards along the streets) và trong trung tâm thương mại."
              }
            ],
            modelAnswer:
              "I mostly see advertisements on <strong>social media platforms</strong> and websites. For example, when I watch YouTube videos or <strong>scroll through</strong> TikTok, I often see <strong>advertisements for</strong> clothes, food, and <strong>electronic products</strong>. <strong>Apart from that</strong>, I sometimes see <strong>large billboards</strong> <strong>along the streets</strong> or advertisements in <strong>shopping malls</strong>.",
            vocab: [
              {
                word: "social media platforms",
                ipa: "/ˈsoʊʃl ˈmiːdiə ˈplætfɔːrmz/",
                pos: "n. phr.",
                meaning: "các nền tảng mạng xã hội",
                example: "I mostly see ads on <strong>social media platforms</strong> and websites."
              },
              {
                word: "scroll through",
                ipa: "/skroʊl θruː/",
                pos: "phr. v.",
                meaning: "lướt xem (trên màn hình)",
                example: "Whenever I <strong>scroll through</strong> TikTok, I see new fashion ads."
              },
              {
                word: "advertisements for",
                ipa: "/ədˈvɜːrtɪsmənts fɔːr/",
                pos: "n. phr.",
                meaning: "quảng cáo cho (sản phẩm gì)",
                example: "I often see <strong>advertisements for</strong> clothes and street food."
              },
              {
                word: "electronic products",
                ipa: "/ɪˌlekˈtrɑːnɪk ˈprɑːdʌkts/",
                pos: "n. phr.",
                meaning: "các sản phẩm điện tử",
                example: "Tech brands promote <strong>electronic products</strong> on YouTube."
              },
              {
                word: "apart from that",
                ipa: "/əˈpɑːrt frʌm ðæt/",
                pos: "phr.",
                meaning: "ngoài ra, bên cạnh đó",
                example: "<strong>Apart from that</strong>, I also notice posters at bus stops."
              },
              {
                word: "large billboards",
                ipa: "/lɑːrdʒ ˈbɪlbɔːrdz/",
                pos: "n. phr.",
                meaning: "các biển quảng cáo cỡ lớn",
                example: "There are <strong>large billboards</strong> lighting up the main streets."
              },
              {
                word: "along the streets",
                ipa: "/əˈlɔːŋ ðə striːts/",
                pos: "adv. phr.",
                meaning: "dọc theo các con đường",
                example: "I see colorful banners <strong>along the streets</strong> on my way home."
              },
              {
                word: "websites",
                ipa: "/ˈwebsaɪts/",
                pos: "n.",
                meaning: "các trang web",
                example: "Banner ads appear on almost all news <strong>websites</strong>."
              }
            ]
          }
        }
      },
      {
        id: "ads_q3",
        num: 3,
        prompt: "Have you ever bought something because of an advertisement?",
        analysis: {
          questionType: "Câu hỏi trải nghiệm quá khứ ('Have you ever bought...'). Xác nhận bằng Hiện tại hoàn thành rồi kể lại câu chuyện mua hàng bằng Quá khứ đơn.",
          tense: "Hiện tại hoàn thành mở đầu ('Yes, I have.') + Quá khứ đơn kể trải nghiệm ('bought', 'looked', 'were', 'showed', 'offered', 'decided', 'worked').",
          length: "4–5 câu có cốt truyện rõ ràng (B1 ~42 từ | B2 ~61 từ), gồm món đồ đã mua, lý do bị thu hút và kết quả hài lòng."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai từ 'purchase' (/ˈpɜːrtʃəs/ — nhấn âm 1, KHÔNG đọc 'pơ-chây'), 'features' (/ˈfiːtʃərz/), 'decision' (/dɪˈsɪʒn/ — âm /ʒ/) và đuôi /t/ ở 'looked' (/lʊkt/), 'worked' (/wɜːrkt/).",
          "Ngữ pháp: Dùng 'remember + V-ing' khi nhớ lại việc đã làm ('I remember buying...', tránh 'remember to buy'); sau giới từ 'after' dùng V-ing ('after seeing', 'after checking').",
          "Ngữ pháp: Giữ nhất quán thì Quá khứ đơn khi kể lại trải nghiệm ('bought', 'looked', 'were', 'showed', 'became', 'decided', 'didn't regret') và luôn có '-s' trong 'a pair of shoes / headphones'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + E (Xác nhận + Kể món đồ đã mua)",
                text: "Yes, I have. I remember buying a pair of shoes after seeing an advertisement on Facebook."
              },
              {
                label: "R (Lý do thu hút - looked nice & on sale)",
                text: "The shoes looked really nice, and they were on sale at that time."
              },
              {
                label: "Kết quả & Cảm xúc (Luckily + happy with my purchase)",
                text: "Luckily, the quality was quite good, so I was happy with my purchase."
              }
            ],
            modelAnswer:
              "Yes, I have. I <strong>remember buying</strong> a <strong>pair of shoes</strong> after seeing an advertisement on Facebook. The shoes looked really nice, and they were <strong>on sale</strong> at that time. <strong>Luckily</strong>, the <strong>quality</strong> was quite good, so I was <strong>happy with my purchase</strong>.",
            vocab: [
              {
                word: "remember buying",
                ipa: "/rɪˈmembər ˈbaɪɪŋ/",
                pos: "v. phr.",
                meaning: "nhớ đã từng mua",
                example: "I <strong>remember buying</strong> a nice jacket after seeing a Facebook ad."
              },
              {
                word: "pair of shoes",
                ipa: "/per əv ʃuːz/",
                pos: "n. phr.",
                meaning: "một đôi giày",
                example: "I bought a <strong>pair of shoes</strong> online last month."
              },
              {
                word: "on sale",
                ipa: "/ɑːn seɪl/",
                pos: "adj. phr.",
                meaning: "đang giảm giá",
                example: "The shoes were <strong>on sale</strong> at that time, so I ordered them."
              },
              {
                word: "at that time",
                ipa: "/æt ðæt taɪm/",
                pos: "adv. phr.",
                meaning: "vào thời điểm đó",
                example: "I needed new sneakers <strong>at that time</strong>."
              },
              {
                word: "luckily",
                ipa: "/ˈlʌkɪli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Luckily</strong>, the shoes fit me well and looked great."
              },
              {
                word: "quality",
                ipa: "/ˈkwɑːləti/",
                pos: "n.",
                meaning: "chất lượng",
                example: "The <strong>quality</strong> was quite good for the price."
              },
              {
                word: "happy with my purchase",
                ipa: "/ˈhæpi wɪð maɪ ˈpɜːrtʃəs/",
                pos: "adj. phr.",
                meaning: "hài lòng với món đồ mình đã mua",
                example: "The bag arrived quickly, and I was very <strong>happy with my purchase</strong>."
              },
              {
                word: "advertisement",
                ipa: "/ˌædvərˈtaɪzmənt/",
                pos: "n.",
                meaning: "mẩu quảng cáo",
                example: "I clicked on the link after seeing an <strong>advertisement</strong> on Facebook."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + E (Mở đầu kể chuyện - There was a time when...)",
                text: "Yes, I have. There was a time when I bought a pair of headphones after seeing an advertisement on Facebook."
              },
              {
                label: "R (Điểm thuyết phục + Kiểm tra đánh giá khách hàng)",
                text: "Quảng cáo giới thiệu tính năng (features) và ưu đãi giảm giá (special discount) khiến mình hứng thú; sau khi xem đánh giá khách hàng (customer reviews) thì quyết định mua."
              },
              {
                label: "Kết quả (Fortunately + didn't regret my decision)",
                text: "May mắn là tai nghe hoạt động khá tốt nên không hối hận với quyết định của mình."
              }
            ],
            modelAnswer:
              "Yes, I have. <strong>There was a time when</strong> I bought a <strong>pair of headphones</strong> after seeing an advertisement on Facebook. The advertisement showed some of their <strong>features</strong> and <strong>offered a special discount</strong>, so I <strong>became interested in</strong> the product. After checking a few <strong>customer reviews</strong>, I decided to buy them. <strong>Fortunately</strong>, they worked quite well, so I <strong>didn't regret my decision</strong>.",
            vocab: [
              {
                word: "there was a time when",
                ipa: "/ðer wʌz ə taɪm wen/",
                pos: "phr.",
                meaning: "đã có một lần khi mà...",
                example: "<strong>There was a time when</strong> I bought a gadget from a Facebook ad."
              },
              {
                word: "pair of headphones",
                ipa: "/per əv ˈhedfoʊnz/",
                pos: "n. phr.",
                meaning: "một chiếc tai nghe chụp tai",
                example: "I ordered a wireless <strong>pair of headphones</strong> for studying."
              },
              {
                word: "features",
                ipa: "/ˈfiːtʃərz/",
                pos: "n.",
                meaning: "các tính năng",
                example: "The short video showed all the useful <strong>features</strong> of the product."
              },
              {
                word: "offered a special discount",
                ipa: "/ˈɔːfərd ə ˈspeʃl ˈdɪskaʊnt/",
                pos: "v. phr.",
                meaning: "đưa ra ưu đãi giảm giá đặc biệt",
                example: "The shop <strong>offered a special discount</strong> for first-time buyers."
              },
              {
                word: "became interested in",
                ipa: "/bɪˈkeɪm ˈɪntrəstɪd ɪn/",
                pos: "v. phr.",
                meaning: "trở nên hứng thú với",
                example: "I <strong>became interested in</strong> the product after watching the demo."
              },
              {
                word: "customer reviews",
                ipa: "/ˈkʌstəmər rɪˈvjuːz/",
                pos: "n. phr.",
                meaning: "đánh giá của khách hàng",
                example: "I always read <strong>customer reviews</strong> before buying anything online."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, the headphones worked even better than expected."
              },
              {
                word: "regret my decision",
                ipa: "/rɪˈɡret maɪ dɪˈsɪʒn/",
                pos: "v. phr.",
                meaning: "hối hận về quyết định của mình",
                example: "The quality was great, so I didn't <strong>regret my decision</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 09: YOUR BIGGEST ACHIEVEMENT
  // ==========================================================================
  {
    id: "topic-biggest-achievement",
    number: "21",
    title: "Your biggest achievement",
    titleVi: "Thành tựu lớn nhất của bản thân",
    description:
      "Luyện 3 câu hỏi về thành tựu lớn nhất bạn từng đạt được, cảm xúc khi đạt được điều đó và người hoặc yếu tố đã giúp bạn thành công.",
    questionsCount: 3,
    questions: [
      {
        id: "achievement_q1",
        num: 1,
        prompt: "What is the biggest achievement you have made so far?",
        analysis: {
          questionType: "Câu hỏi chia sẻ thành tựu cá nhân ('What is the biggest achievement...'). Nêu rõ thành tựu, cảm xúc cùng lý do nỗ lực rồi chia sẻ kỳ vọng tương lai.",
          tense: "Hiện tại đơn giới thiệu thành tựu & cảm xúc + Quá khứ đơn / Hiện tại hoàn thành nói về nỗ lực ('worked hard', 'have finally paid off') + Tương lai đơn ('will help me...').",
          length: "3 câu mạch lạc (B1 ~38 từ | B2 ~55 từ), chọn mốc gần gũi là tốt nghiệp đại học với kết quả tốt."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'achievement' (/əˈtʃiːvmənt/ — nhấn âm 2), 'graduating' (/ˈɡrædʒueɪtɪŋ/ — âm /dʒ/), 'bachelor's' (/ˈbætʃələrz/ — 3 âm tiết), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3) và 'career' (/kəˈrɪr/ — nhấn âm 2).",
          "Ngữ pháp: Sau 'My biggest achievement is...' khi nói về một hành động phải dùng V-ing ('is graduating from university', tránh 'is graduate'); giữ sở hữu cách ở 'my bachelor's degree'.",
          "Ngữ pháp: Dùng 'help + O + V nguyên mẫu' ('help me find a well-paid job and build...', tránh 'help me finding') và chia 'all my hard work and effort have finally paid off' (chủ ngữ ghép nối bằng 'and' đi với 'have')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu thẳng thành tựu lớn nhất)",
                text: "My biggest achievement is graduating from university with good grades."
              },
              {
                label: "R (Cảm xúc tự hào + Lý do nỗ lực)",
                text: "Nêu cảm xúc vui và tự hào về bản thân (happy and proud of myself) vì đã học tập, cố gắng rất nhiều (worked very hard for it)."
              },
              {
                label: "Kỳ vọng tương lai (I hope...)",
                text: "Hy vọng tấm bằng đại học (my degree) sẽ giúp tìm được một công việc tốt trong tương lai."
              }
            ],
            modelAnswer:
              "My <strong>biggest achievement</strong> is <strong>graduating from university</strong> with <strong>good grades</strong>. I'm really happy and <strong>proud of myself</strong> because I <strong>worked very hard</strong> for it. I hope my <strong>degree</strong> will help me <strong>find a good job</strong> <strong>in the future</strong>.",
            vocab: [
              {
                word: "biggest achievement",
                ipa: "/ˈbɪɡɪst əˈtʃiːvmənt/",
                pos: "n. phr.",
                meaning: "thành tựu lớn nhất",
                example: "My <strong>biggest achievement</strong> is graduating with good grades."
              },
              {
                word: "graduating from university",
                ipa: "/ˈɡrædʒueɪtɪŋ frʌm ˌjuːnɪˈvɜːrsəti/",
                pos: "n. phr.",
                meaning: "việc tốt nghiệp đại học",
                example: "<strong>Graduating from university</strong> was a proud moment for my family."
              },
              {
                word: "good grades",
                ipa: "/ɡʊd ɡreɪdz/",
                pos: "n. phr.",
                meaning: "điểm số cao, kết quả tốt",
                example: "She studied every night to get <strong>good grades</strong>."
              },
              {
                word: "proud of myself",
                ipa: "/praʊd əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "tự hào về bản thân",
                example: "I'm really happy and <strong>proud of myself</strong> after finishing my studies."
              },
              {
                word: "worked very hard",
                ipa: "/wɜːrkt ˈveri hɑːrd/",
                pos: "v. phr.",
                meaning: "đã cố gắng, nỗ lực rất nhiều",
                example: "I <strong>worked very hard</strong> for four years to earn my degree."
              },
              {
                word: "degree",
                ipa: "/dɪˈɡriː/",
                pos: "n.",
                meaning: "bằng cấp (đại học)",
                example: "I hope my <strong>degree</strong> will open many doors for me."
              },
              {
                word: "find a good job",
                ipa: "/faɪnd ə ɡʊd dʒɑːb/",
                pos: "v. phr.",
                meaning: "tìm được một công việc tốt",
                example: "Having good English skills helps students <strong>find a good job</strong>."
              },
              {
                word: "in the future",
                ipa: "/ɪn ðə ˈfjuːtʃər/",
                pos: "adv. phr.",
                meaning: "trong tương lai",
                example: "I want to build a stable life <strong>in the future</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I'd say + good academic results)",
                text: "I'd say my biggest achievement so far is graduating from university with good academic results."
              },
              {
                label: "R (Cảm xúc + Thành quả xứng đáng - finally paid off)",
                text: "Cảm thấy rất vui và tự hào vì mọi công sức và nỗ lực (hard work and effort) cuối cùng đã được đền đáp xứng đáng (have finally paid off)."
              },
              {
                label: "Kỳ vọng nghề nghiệp (bachelor's degree + well-paid job + successful career)",
                text: "Hy vọng bằng cử nhân (bachelor's degree) sẽ giúp tìm được việc lương cao và xây dựng sự nghiệp thành công trong tương lai."
              }
            ],
            modelAnswer:
              "<strong>I'd say</strong> my biggest achievement <strong>so far</strong> is graduating from university with <strong>good academic results</strong>. I feel really happy and proud of myself because all my <strong>hard work and effort</strong> have <strong>finally paid off</strong>. I hope that my <strong>bachelor's degree</strong> will help me find a <strong>well-paid job</strong> and <strong>build a successful career</strong> in the future.",
            vocab: [
              {
                word: "I'd say",
                ipa: "/aɪd seɪ/",
                pos: "phr.",
                meaning: "theo tôi thì, tôi cho rằng (mở đầu tự nhiên)",
                example: "<strong>I'd say</strong> finishing my university degree is my proudest milestone."
              },
              {
                word: "so far",
                ipa: "/soʊ fɑːr/",
                pos: "adv. phr.",
                meaning: "cho đến thời điểm hiện tại",
                example: "That is the biggest goal I have achieved <strong>so far</strong>."
              },
              {
                word: "good academic results",
                ipa: "/ɡʊd ˌækəˈdemɪk rɪˈzʌlts/",
                pos: "n. phr.",
                meaning: "kết quả học tập tốt",
                example: "She graduated from university with <strong>good academic results</strong>."
              },
              {
                word: "hard work and effort",
                ipa: "/hɑːrd wɜːrk ænd ˈefərt/",
                pos: "n. phr.",
                meaning: "sự chăm chỉ và công sức nỗ lực",
                example: "All my <strong>hard work and effort</strong> brought a great outcome."
              },
              {
                word: "finally paid off",
                ipa: "/ˈfaɪnəli peɪd ɔːf/",
                pos: "phr. v.",
                meaning: "cuối cùng đã được đền đáp xứng đáng",
                example: "Years of late-night studying have <strong>finally paid off</strong>."
              },
              {
                word: "bachelor's degree",
                ipa: "/ˈbætʃələrz dɪˈɡriː/",
                pos: "n. phr.",
                meaning: "bằng cử nhân đại học",
                example: "Earning my <strong>bachelor's degree</strong> took four years of dedication."
              },
              {
                word: "well-paid job",
                ipa: "/ˌwel ˈpeɪd dʒɑːb/",
                pos: "n. phr.",
                meaning: "công việc có mức lương cao",
                example: "Most graduates hope to find a <strong>well-paid job</strong> after college."
              },
              {
                word: "build a successful career",
                ipa: "/bɪld ə səkˈsesfl kəˈrɪr/",
                pos: "v. phr.",
                meaning: "xây dựng một sự nghiệp thành công",
                example: "Good qualifications help young people <strong>build a successful career</strong>."
              }
            ]
          }
        }
      },
      {
        id: "achievement_q2",
        num: 2,
        prompt: "How did you feel when you achieved it?",
        analysis: {
          questionType: "Câu hỏi cảm xúc trong quá khứ ('How did you feel...'). Nêu hai cảm xúc chính (nhẹ nhõm & tự hào), giải thích lý do rồi chốt lại ý nghĩa lâu dài.",
          tense: "Quá khứ đơn ('felt', 'was', 'got', 'knew', 'gave', 'made') kết hợp Quá khứ hoàn thành ('had finally completed', 'had paid off').",
          length: "3–4 câu mạch lạc (B1 ~37 từ | B2 ~61 từ), giải thích rõ vì sao vừa nhẹ nhõm vừa tự hào khi nhận bằng tốt nghiệp."
        },
        pitfalls: [
          "Phát âm: Chú ý đuôi '-ed' của 'relieved' (/rɪˈliːvd/ — âm /d/), 'completed' và 'graduated' (/ɪd/); đọc rõ 'confident' (/ˈkɒnfɪdənt/ — nhấn âm 1) và 'achievement' (/əˈtʃiːvmənt/ — nhấn âm 2).",
          "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('How did you feel...?') nên toàn bộ động từ cảm xúc và tường thuật phải chia quá khứ ('felt', 'was', 'got', 'knew', 'gave', 'made', tránh trộn Hiện tại đơn).",
          "Ngữ pháp: Dùng tính từ sau 'feel/be' và 'make + O' ('felt relieved and proud', 'made me more confident', tránh dùng danh từ 'pride / confidence'); nhớ giới từ 'confident about my future'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Cảm xúc đầu tiên - happy & proud)",
                text: "I felt really happy and proud of myself."
              },
              {
                label: "R (Lý do thấy nhẹ nhõm - relieved)",
                text: "Cảm thấy nhẹ nhõm (relieved) vì cuối cùng đã nhận được bằng cử nhân (bachelor's degree) với điểm số tốt."
              },
              {
                label: "Cảm nhận kết thúc (had paid off + great feeling)",
                text: "Biết rằng mọi công sức đã được đền đáp (had paid off), nên đó là một cảm giác tuyệt vời."
              }
            ],
            modelAnswer:
              "I felt <strong>really happy</strong> and <strong>proud of myself</strong>. I was <strong>relieved</strong> because I finally got my <strong>bachelor's degree</strong> with <strong>good grades</strong>. I knew that all my <strong>hard work</strong> had <strong>paid off</strong>, so it was a <strong>great feeling</strong>.",
            vocab: [
              {
                word: "really happy",
                ipa: "/ˈriːəli ˈhæpi/",
                pos: "adj. phr.",
                meaning: "thực sự vui mừng",
                example: "I felt <strong>really happy</strong> on my graduation day."
              },
              {
                word: "proud of myself",
                ipa: "/praʊd əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "tự hào về bản thân",
                example: "Finishing all my courses made me feel <strong>proud of myself</strong>."
              },
              {
                word: "relieved",
                ipa: "/rɪˈliːvd/",
                pos: "adj.",
                meaning: "nhẹ nhõm, trút bỏ được lo âu",
                example: "I was <strong>relieved</strong> after passing my final exams."
              },
              {
                word: "bachelor's degree",
                ipa: "/ˈbætʃələrz dɪˈɡriː/",
                pos: "n. phr.",
                meaning: "bằng cử nhân đại học",
                example: "I finally got my <strong>bachelor's degree</strong> last summer."
              },
              {
                word: "good grades",
                ipa: "/ɡʊd ɡreɪdz/",
                pos: "n. phr.",
                meaning: "điểm số cao, kết quả tốt",
                example: "Getting <strong>good grades</strong> made all my effort worthwhile."
              },
              {
                word: "hard work",
                ipa: "/hɑːrd wɜːrk/",
                pos: "n. phr.",
                meaning: "sự chăm chỉ, công sức nỗ lực",
                example: "My <strong>hard work</strong> helped me finish university on time."
              },
              {
                word: "paid off",
                ipa: "/peɪd ɔːf/",
                pos: "phr. v.",
                meaning: "đã được đền đáp xứng đáng",
                example: "I knew that all my late nights had <strong>paid off</strong>."
              },
              {
                word: "great feeling",
                ipa: "/ɡreɪt ˈfiːlɪŋ/",
                pos: "n. phr.",
                meaning: "một cảm giác tuyệt vời",
                example: "Holding my diploma for the first time was a <strong>great feeling</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Chốt cặp cảm xúc - both relieved and proud)",
                text: "I felt both relieved and proud of myself."
              },
              {
                label: "R (Giải thích tách bạch 2 cảm xúc: relieved → proud)",
                text: "Nhẹ nhõm vì đã hoàn thành bằng cấp với kết quả học tập tốt sau nhiều năm học; tự hào vì mọi công sức và nỗ lực cuối cùng đã được đền đáp."
              },
              {
                label: "Tác động lâu dài (sense of achievement + more confident)",
                text: "Mang lại cảm giác thành tựu lớn (a great sense of achievement) và giúp tự tin hơn về tương lai."
              }
            ],
            modelAnswer:
              "I felt <strong>both relieved and proud</strong> of myself. I was relieved because I had finally <strong>completed my degree</strong> and graduated with <strong>good academic results</strong> <strong>after years of studying</strong>. I also felt proud because I knew all my <strong>hard work and effort</strong> had <strong>finally paid off</strong>. It gave me a great <strong>sense of achievement</strong> and made me <strong>more confident about my future</strong>.",
            vocab: [
              {
                word: "both relieved and proud",
                ipa: "/boʊθ rɪˈliːvd ænd praʊd/",
                pos: "adj. phr.",
                meaning: "vừa nhẹ nhõm vừa tự hào",
                example: "When I graduated, I felt <strong>both relieved and proud</strong> of myself."
              },
              {
                word: "completed my degree",
                ipa: "/kəmˈpliːtɪd maɪ dɪˈɡriː/",
                pos: "v. phr.",
                meaning: "đã hoàn thành chương trình/tấm bằng đại học",
                example: "I was glad because I had finally <strong>completed my degree</strong>."
              },
              {
                word: "good academic results",
                ipa: "/ɡʊd ˌækəˈdemɪk rɪˈzʌlts/",
                pos: "n. phr.",
                meaning: "kết quả học tập tốt",
                example: "Graduating with <strong>good academic results</strong> took consistent focus."
              },
              {
                word: "after years of studying",
                ipa: "/ˈæftər jɪrz əv ˈstʌdiɪŋ/",
                pos: "adv. phr.",
                meaning: "sau nhiều năm học tập",
                example: "I felt deeply satisfied <strong>after years of studying</strong>."
              },
              {
                word: "hard work and effort",
                ipa: "/hɑːrd wɜːrk ænd ˈefərt/",
                pos: "n. phr.",
                meaning: "sự chăm chỉ và công sức nỗ lực",
                example: "All my <strong>hard work and effort</strong> led to this proud day."
              },
              {
                word: "finally paid off",
                ipa: "/ˈfaɪnəli peɪd ɔːf/",
                pos: "phr. v.",
                meaning: "cuối cùng đã được đền đáp xứng đáng",
                example: "I knew all my preparation had <strong>finally paid off</strong>."
              },
              {
                word: "sense of achievement",
                ipa: "/sens əv əˈtʃiːvmənt/",
                pos: "n. phr.",
                meaning: "cảm giác đạt được thành tựu",
                example: "Reaching that milestone gave me a strong <strong>sense of achievement</strong>."
              },
              {
                word: "more confident about my future",
                ipa: "/mɔːr ˈkɒnfɪdənt əˈbaʊt maɪ ˈfjuːtʃər/",
                pos: "adj. phr.",
                meaning: "tự tin hơn về tương lai của mình",
                example: "Graduating well made me feel <strong>more confident about my future</strong>."
              }
            ]
          }
        }
      },
      {
        id: "achievement_q3",
        num: 3,
        prompt: "Who or what helped you to reach that achievement?",
        analysis: {
          questionType: "Câu hỏi về người/yếu tố hỗ trợ trong quá khứ ('Who or what helped you...'). Nêu rõ bố mẹ và bạn bè, kể cụ thể cách mỗi bên giúp đỡ rồi bày tỏ lòng biết ơn.",
          tense: "Quá khứ đơn ('helped', 'paid', 'played', 'covered', 'made') kết hợp Hiện tại hoàn thành ('have always supported') và Quá khứ tiếp diễn ('was struggling').",
          length: "3–4 câu mạch lạc (B1 ~37 từ | B2 ~58 từ), tách rõ sự hỗ trợ tài chính/tinh thần của gia đình và đồng hành học tập của bạn bè."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'tuition' (/tuˈɪʃn/ — nhấn âm 2), 'throughout' (/θruːˈaʊt/ — âm /θ/), 'struggling' (/ˈstrʌɡlɪŋ/), 'grateful' (/ˈɡreɪtfl/) và 'journey' (/ˈdʒɜːrni/).",
          "Ngữ pháp: Dùng đúng giới từ 'thankful/grateful to someone for something' ('thankful to them for their support', 'grateful to all of them') và 'have difficulties with' / 'struggle with' + danh từ.",
          "Ngữ pháp: Chú ý thì Quá khứ tiếp diễn sau 'when' để tả bối cảnh đang gặp khó khăn ('especially when I was struggling with some subjects') và cấu trúc 'make + O + adj' ('made my university journey much easier')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu trực tiếp người giúp đỡ)",
                text: "My parents and friends helped me a lot."
              },
              {
                label: "E (Ví dụ cụ thể: bố mẹ đóng học phí + bạn bè hỗ trợ môn học)",
                text: "Bố mẹ trả học phí suốt 4 năm (paid my tuition fees), còn bạn bè giúp khi gặp khó khăn với vài môn học (had difficulties with some subjects)."
              },
              {
                label: "Cảm xúc biết ơn (thankful to ... for their support)",
                text: "I'm really thankful to them for their support."
              }
            ],
            modelAnswer:
              "My <strong>parents and friends</strong> <strong>helped me a lot</strong>. My parents <strong>paid my tuition fees</strong> for <strong>four years</strong>, and my friends helped me when I <strong>had difficulties with</strong> some <strong>subjects</strong>. I'm <strong>really thankful to</strong> them for their <strong>support</strong>.",
            vocab: [
              {
                word: "parents and friends",
                ipa: "/ˈperənts ænd frendz/",
                pos: "n. phr.",
                meaning: "bố mẹ và bạn bè",
                example: "My <strong>parents and friends</strong> always stood by my side."
              },
              {
                word: "helped me a lot",
                ipa: "/helpt miː ə lɑːt/",
                pos: "v. phr.",
                meaning: "đã giúp đỡ tôi rất nhiều",
                example: "Good study partners <strong>helped me a lot</strong> before final exams."
              },
              {
                word: "paid my tuition fees",
                ipa: "/peɪd maɪ tuˈɪʃn fiːz/",
                pos: "v. phr.",
                meaning: "đã đóng học phí cho tôi",
                example: "My parents worked hard and <strong>paid my tuition fees</strong>."
              },
              {
                word: "four years",
                ipa: "/fɔːr jɪrz/",
                pos: "n. phr.",
                meaning: "bốn năm",
                example: "I spent <strong>four years</strong> studying at university."
              },
              {
                word: "had difficulties with",
                ipa: "/hæd ˈdɪfɪkəltiz wɪð/",
                pos: "v. phr.",
                meaning: "đã gặp khó khăn với",
                example: "My classmates explained lessons whenever I <strong>had difficulties with</strong> homework."
              },
              {
                word: "subjects",
                ipa: "/ˈsʌbdʒekts/",
                pos: "n.",
                meaning: "các môn học",
                example: "Some university <strong>subjects</strong> were quite challenging at first."
              },
              {
                word: "really thankful to",
                ipa: "/ˈriːəli ˈθæŋkfl tuː/",
                pos: "adj. phr.",
                meaning: "thực sự biết ơn ai",
                example: "I'm <strong>really thankful to</strong> my family for everything."
              },
              {
                word: "support",
                ipa: "/səˈpɔːrt/",
                pos: "n.",
                meaning: "sự ủng hộ, hỗ trợ",
                example: "Their warm <strong>support</strong> gave me strength to finish my degree."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I'd say + played the biggest role)",
                text: "I'd say my parents and friends played the biggest role."
              },
              {
                label: "E (Phân tách 2 ý: bố mẹ hỗ trợ tài chính/tinh thần + bạn bè đồng hành học tập)",
                text: "Bố mẹ luôn ủng hộ và chi trả học phí suốt 4 năm đại học (covered my tuition fees throughout...); bạn bè giúp nhiều nhất là khi chật vật với vài môn học (was struggling with...)."
              },
              {
                label: "Cảm xúc & Kết quả (really grateful to + university journey much easier)",
                text: "Vô cùng biết ơn tất cả mọi người vì sự ủng hộ của họ giúp hành trình đại học dễ dàng hơn nhiều."
              }
            ],
            modelAnswer:
              "<strong>I'd say</strong> my parents and friends <strong>played the biggest role</strong>. My parents have <strong>always supported me</strong> and <strong>covered my tuition fees</strong> <strong>throughout</strong> all four years of university. My friends also helped me a lot, especially when I was <strong>struggling with</strong> some subjects. I'm <strong>really grateful to</strong> all of them because their support made my <strong>university journey</strong> <strong>much easier</strong>.",
            vocab: [
              {
                word: "played the biggest role",
                ipa: "/pleɪd ðə ˈbɪɡɪst roʊl/",
                pos: "v. phr.",
                meaning: "đóng vai trò lớn nhất",
                example: "My family <strong>played the biggest role</strong> in my success."
              },
              {
                word: "always supported me",
                ipa: "/ˈɔːlweɪz səˈpɔːrtɪd miː/",
                pos: "v. phr.",
                meaning: "luôn ủng hộ, hỗ trợ tôi",
                example: "My parents have <strong>always supported me</strong> through tough times."
              },
              {
                word: "covered my tuition fees",
                ipa: "/ˈkʌvərd maɪ tuˈɪʃn fiːz/",
                pos: "v. phr.",
                meaning: "chi trả học phí cho tôi",
                example: "They <strong>covered my tuition fees</strong> so I could focus on studying."
              },
              {
                word: "throughout",
                ipa: "/θruːˈaʊt/",
                pos: "prep.",
                meaning: "trong suốt (khoảng thời gian)",
                example: "She stayed motivated <strong>throughout</strong> all four years of college."
              },
              {
                word: "struggling with",
                ipa: "/ˈstrʌɡlɪŋ wɪð/",
                pos: "v. phr.",
                meaning: "đang chật vật, gặp khó khăn với",
                example: "My friends stayed after class when I was <strong>struggling with</strong> math."
              },
              {
                word: "really grateful to",
                ipa: "/ˈriːəli ˈɡreɪtfl tuː/",
                pos: "adj. phr.",
                meaning: "vô cùng biết ơn ai",
                example: "I'm <strong>really grateful to</strong> everyone who encouraged me."
              },
              {
                word: "university journey",
                ipa: "/ˌjuːnɪˈvɜːrsəti ˈdʒɜːrni/",
                pos: "n. phr.",
                meaning: "hành trình đại học",
                example: "Having close friends made my <strong>university journey</strong> unforgettable."
              },
              {
                word: "much easier",
                ipa: "/mʌtʃ ˈiːziər/",
                pos: "adj. phr.",
                meaning: "dễ dàng hơn nhiều",
                example: "Their encouragement made difficult semesters <strong>much easier</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  // ==========================================================================
  // ĐỀ 10–40: CHỦ ĐỀ MỚI (CHỈ CẬP NHẬT TÊN CHỦ ĐỀ & CÂU HỎI — CHƯA CÓ BÀI MẪU)
  // ==========================================================================
  {
    id: "topic-success",
    number: "22",
    title: "Success",
    titleVi: "Sự thành công",
    description: "Luyện 3 câu hỏi về trải nghiệm thành công, định nghĩa sự thành công và người thành công nhất bạn biết.",
    questionsCount: 3,
    questions: [
      {
        id: "success_q1",
        num: 1,
        prompt: "Have you ever been successful at something? Can you tell me about it?",
        analysis: {
          questionType: "Câu hỏi trải nghiệm ('Have you ever been successful at something?') kèm yêu cầu kể lại. Khẳng định dứt khoát ('Yes, definitely'), chọn thành tựu tốt nghiệp đại học loại giỏi, kể nỗ lực học tập vượt khó rồi chốt cảm xúc tự hào.",
          tense: "Hiện tại đơn giới thiệu thành tựu ('is graduating') kết hợp Quá khứ đơn kể quá trình và kết quả ('studied / put', 'tried', 'was', 'paid off', 'felt / gave').",
          length: "4 câu mạch lạc (B1 ~49 từ | B2 ~81 từ), tái sử dụng mượt ý tưởng & cụm từ 'graduating from university', 'hard work paid off', 'sense of achievement' từ chủ đề 21."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'achievements' (/əˈtʃiːvmənts/ — nhấn âm 2), 'graduating' (/ˈɡrædʒueɪtɪŋ/), 'excellent' (/ˈeksələnt/), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3), 'eventually' (/ɪˈventʃuəli/) và 'milestones' (/ˈmaɪlstoʊnz/).",
          "Ngữ pháp: Sau 'One of my biggest/greatest + danh từ số nhiều' động từ chính chia số ít ('One of my greatest achievements so far is graduating...'), và sau 'is' dùng V-ing ('graduating').",
          "Ngữ pháp: Không thêm 'but' sau 'Although' ('Although it was quite challenging at times, all my hard work eventually paid off') và dùng giới từ 'into' trong 'put a lot of effort into my studies'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Yes, definitely + graduating from university with excellent grades)",
                text: "Khẳng định và nêu thành tựu lớn nhất là tốt nghiệp đại học với điểm số xuất sắc."
              },
              {
                label: "Quá trình nỗ lực (studied very hard + tried my best + Although difficult → paid off)",
                text: "Học tập rất chăm chỉ, luôn cố gắng hết sức; dù đôi lúc khó khăn nhưng nỗ lực cuối cùng cũng được đền đáp."
              },
              {
                label: "Cảm xúc (felt really happy and proud of myself)",
                text: "Cảm thấy rất vui và tự hào về bản thân."
              }
            ],
            modelAnswer:
              "Yes, definitely. One of my <strong>biggest achievements</strong> is <strong>graduating from university</strong> with <strong>excellent grades</strong>. I <strong>studied very hard</strong> and always <strong>tried my best</strong> to get good grades. Although it was sometimes difficult, all my <strong>hard work</strong> <strong>paid off in the end</strong>. I felt really happy and <strong>proud of myself</strong>.",
            vocab: [
              {
                word: "biggest achievements",
                ipa: "/ˈbɪɡɪst əˈtʃiːvmənts/",
                pos: "n. phr.",
                meaning: "những thành tựu lớn nhất",
                example: "Passing that tough exam is one of my <strong>biggest achievements</strong>."
              },
              {
                word: "graduating from university",
                ipa: "/ˈɡrædʒueɪtɪŋ frʌm ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "tốt nghiệp đại học",
                example: "After <strong>graduating from university</strong>, I started looking for a job."
              },
              {
                word: "excellent grades",
                ipa: "/ˈeksələnt ɡreɪdz/",
                pos: "n. phr.",
                meaning: "điểm số xuất sắc",
                example: "She worked hard all semester to earn <strong>excellent grades</strong>."
              },
              {
                word: "studied very hard",
                ipa: "/ˈstʌdid ˈveri hɑːrd/",
                pos: "v. phr.",
                meaning: "học tập rất chăm chỉ",
                example: "I <strong>studied very hard</strong> for months before the final test."
              },
              {
                word: "tried my best",
                ipa: "/traɪd maɪ best/",
                pos: "v. phr.",
                meaning: "đã cố gắng hết sức mình",
                example: "Even when the course was tough, I always <strong>tried my best</strong>."
              },
              {
                word: "hard work",
                ipa: "/hɑːrd wɜːrk/",
                pos: "n. phr.",
                meaning: "sự chăm chỉ, công sức nỗ lực",
                example: "Success usually comes from patience and <strong>hard work</strong>."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp xứng đáng",
                example: "All those late nights of studying <strong>paid off in the end</strong>."
              },
              {
                word: "proud of myself",
                ipa: "/praʊd əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "tự hào về bản thân mình",
                example: "When I saw my results, I felt really <strong>proud of myself</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Yes, definitely + one of my greatest achievements so far)",
                text: "Khẳng định và giới thiệu việc tốt nghiệp đại học loại giỏi là một trong những thành tựu lớn nhất tính đến hiện tại."
              },
              {
                label: "Quá trình nỗ lực (put a lot of effort into + maintain good academic performance + eventually paid off)",
                text: "Suốt thời đại học đã dồn nhiều công sức để duy trì thành tích học tập tốt; dù đôi lúc khá thử thách nhưng cuối cùng công sức cũng được đền đáp."
              },
              {
                label: "Ý nghĩa & Cảm xúc (one of the milestones + most proud of + a great sense of achievement)",
                text: "Đó là một trong những cột mốc đáng tự hào nhất cuộc đời và mang lại cảm giác thành tựu to lớn."
              }
            ],
            modelAnswer:
              "Yes, definitely. One of my <strong>greatest achievements so far</strong> is graduating from university with excellent grades. Throughout my time at university, I <strong>put a lot of effort into</strong> my studies and tried my best to <strong>maintain good academic performance</strong>. Although it was <strong>quite challenging at times</strong>, all my hard work <strong>eventually paid off</strong>. I'd say graduating with excellent grades was <strong>one of the milestones</strong> in my life that I'm <strong>most proud of</strong>, and it gave me <strong>a great sense of achievement</strong>.",
            vocab: [
              {
                word: "greatest achievements so far",
                ipa: "/ˈɡreɪtɪst əˈtʃiːvmənts soʊ fɑːr/",
                pos: "n. phr.",
                meaning: "những thành tựu lớn nhất tính đến lúc này",
                example: "Winning a scholarship is one of my <strong>greatest achievements so far</strong>."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "đặt rất nhiều công sức / nỗ lực vào",
                example: "I <strong>put a lot of effort into</strong> preparing my graduation thesis."
              },
              {
                word: "maintain good academic performance",
                ipa: "/meɪnˈteɪn ɡʊd ˌækəˈdemɪk pərˈfɔːrməns/",
                pos: "v. phr.",
                meaning: "duy trì thành tích học tập tốt",
                example: "Balancing a part-time job while trying to <strong>maintain good academic performance</strong> isn't easy."
              },
              {
                word: "quite challenging at times",
                ipa: "/kwaɪt ˈtʃælɪndʒɪŋ æt taɪmz/",
                pos: "adj. phr.",
                meaning: "đôi lúc khá đầy thử thách / khó khăn",
                example: "Learning a new language can be <strong>quite challenging at times</strong>."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "After years of practice, his patience <strong>eventually paid off</strong>."
              },
              {
                word: "one of the milestones",
                ipa: "/wʌn əv ðə ˈmaɪlstoʊnz/",
                pos: "n. phr.",
                meaning: "một trong những cột mốc quan trọng",
                example: "Landing my first full-time job was <strong>one of the milestones</strong> in my career."
              },
              {
                word: "most proud of",
                ipa: "/moʊst praʊd əv/",
                pos: "adj. phr.",
                meaning: "tự hào nhất về",
                example: "Graduating on time is the goal that I'm <strong>most proud of</strong>."
              },
              {
                word: "a great sense of achievement",
                ipa: "/ə ɡreɪt sens əv əˈtʃiːvmənt/",
                pos: "n. phr.",
                meaning: "một cảm giác thành tựu to lớn",
                example: "Finishing my first marathon gave me <strong>a great sense of achievement</strong>."
              }
            ]
          }
        }
      },
      {
        id: "success_q2",
        num: 2,
        prompt: "What does success mean to you?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm / định nghĩa cá nhân ('What does success mean to you?'). Mở ý linh hoạt (thành công có ý nghĩa khác nhau với mỗi người), nêu định nghĩa của riêng mình (đạt được mục tiêu cá nhân), rồi chứng minh bằng ví dụ thi đậu đại học mơ ước.",
          tense: "Hiện tại đơn cho định nghĩa chung ('means', 'varies', 'consider') kết hợp Quá khứ đơn khi kể ví dụ thời cấp ba ('was', 'studied / put', 'paid off', 'got admitted').",
          length: "5 câu mạch lạc (B1 ~80 từ | B2 ~101 từ), tái sử dụng trọn khối nỗ lực học tập từ Câu 1 sang bối cảnh thi đại học cực mượt."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'varies' (/ˈveriz/), 'accomplishing' (/əˈkɑːmplɪʃɪŋ/ — nhấn âm 2), 'national' (/ˈnæʃnəl/ — vần /æ/, KHÔNG đọc 'nây-sần-nồ'), 'entrance' (/ˈentrəns/) và 'admitted' (/ədˈmɪtɪd/ — đuôi /ɪd/).",
          "Ngữ pháp: Sau 'mean' dùng V-ing khi giải thích ý nghĩa ('success means achieving / accomplishing...'), và chia động từ số ít sau 'the meaning of success' ('varies greatly').",
          "Ngữ pháp: Giữ cấu trúc bị động với 'get' và giới từ 'to' ('got admitted to my dream university') và không thêm 'but' sau 'Although'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Định nghĩa - different things to different people → achieving my personal goals)",
                text: "Thành công có ý nghĩa khác nhau với mỗi người; với mình đó là đạt được mục tiêu cá nhân."
              },
              {
                label: "E (Ví dụ cấp 3 - pass the university entrance exam & get into dream university)",
                text: "Ví dụ hồi cấp 3, mục tiêu lớn nhất là đậu kỳ thi đại học và vào ngôi trường mơ ước."
              },
              {
                label: "Nỗ lực & Chốt (studied hard + Although difficult → paid off → greatest achievements so far)",
                text: "Học chăm chỉ, cố gắng hết sức, cuối cùng được đền đáp và đó là một trong những thành tựu lớn nhất tới giờ."
              }
            ],
            modelAnswer:
              "I think success means <strong>different things to different people</strong>, but to me, success means <strong>achieving my personal goals</strong>. For example, when I was <strong>in high school</strong>, my biggest goal was to pass the <strong>university entrance exam</strong> and get into my <strong>dream university</strong>. I studied very hard and <strong>tried my best</strong> to get good grades. Although it was sometimes difficult, all my hard work <strong>paid off in the end</strong>. And to me, it is one of my <strong>greatest achievements so far</strong>.",
            vocab: [
              {
                word: "different things to different people",
                ipa: "/ˈdɪfrənt θɪŋz tuː ˈdɪfrənt ˈpiːpl/",
                pos: "n. phr.",
                meaning: "những điều khác nhau đối với những người khác nhau",
                example: "Happiness means <strong>different things to different people</strong>."
              },
              {
                word: "achieving my personal goals",
                ipa: "/əˈtʃiːvɪŋ maɪ ˈpɜːrsənl ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được các mục tiêu cá nhân của tôi",
                example: "I feel most satisfied when I'm <strong>achieving my personal goals</strong>."
              },
              {
                word: "in high school",
                ipa: "/ɪn haɪ skuːl/",
                pos: "prep. phr.",
                meaning: "hồi học cấp ba / trung học phổ thông",
                example: "When I was <strong>in high school</strong>, I loved studying English."
              },
              {
                word: "university entrance exam",
                ipa: "/ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học",
                example: "Students review carefully for the <strong>university entrance exam</strong>."
              },
              {
                word: "dream university",
                ipa: "/driːm ˌjuːnɪˈvɜːrsəti/",
                pos: "n. phr.",
                meaning: "trường đại học mơ ước",
                example: "She studied day and night to get into her <strong>dream university</strong>."
              },
              {
                word: "tried my best",
                ipa: "/traɪd maɪ best/",
                pos: "v. phr.",
                meaning: "đã cố gắng hết sức",
                example: "I <strong>tried my best</strong> on every practice test before the exam."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp",
                example: "All my effort <strong>paid off in the end</strong> when I passed."
              },
              {
                word: "greatest achievements so far",
                ipa: "/ˈɡreɪtɪst əˈtʃiːvmənts soʊ fɑːr/",
                pos: "n. phr.",
                meaning: "những thành tựu lớn nhất tính đến nay",
                example: "Winning that prize is one of my <strong>greatest achievements so far</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (varies greatly from one person to another → accomplishing the goals I've set for myself)",
                text: "Ý nghĩa của thành công thay đổi rất nhiều tùy từng người; với mình là hoàn thành các mục tiêu tự đặt ra."
              },
              {
                label: "E (Ví dụ cấp 3 - national university entrance exam + put effort + maintain academic performance)",
                text: "Ví dụ hồi cấp 3 đặt mục tiêu thi đậu kỳ thi THPT/tuyển sinh đại học quốc gia vào trường mơ ước và dồn sức duy trì học lực tốt."
              },
              {
                label: "Kết quả & Chốt (Although challenging → eventually paid off + got admitted → consider that...)",
                text: "Dù đôi lúc thử thách nhưng cuối cùng nỗ lực được đền đáp và đậu vào trường mơ ước — coi đó là một trong những thành tựu lớn nhất tới giờ."
              }
            ],
            modelAnswer:
              "I think the meaning of success <strong>varies greatly</strong> <strong>from one person to another</strong>, but to me, success means <strong>accomplishing the goals</strong> I've set for myself. For example, when I was in high school, my biggest goal was to pass the <strong>national university entrance exam</strong> and get into my dream university. I <strong>put a lot of effort into</strong> my studies and tried my best to <strong>maintain good academic performance</strong>. Although it was <strong>quite challenging at times</strong>, all my hard work eventually paid off, and I finally <strong>got admitted to</strong> my dream university. I consider that one of my greatest achievements so far.",
            vocab: [
              {
                word: "varies greatly",
                ipa: "/ˈveriz ˈɡreɪtli/",
                pos: "v. phr.",
                meaning: "thay đổi rất nhiều, khác nhau rõ rệt",
                example: "The cost of living <strong>varies greatly</strong> between big cities and small towns."
              },
              {
                word: "from one person to another",
                ipa: "/frʌm wʌn ˈpɜːrsn tuː əˈnʌðər/",
                pos: "prep. phr.",
                meaning: "từ người này sang người khác, tùy từng người",
                example: "What makes people happy differs <strong>from one person to another</strong>."
              },
              {
                word: "accomplishing the goals",
                ipa: "/əˈkɑːmplɪʃɪŋ ðə ɡoʊlz/",
                pos: "v. phr.",
                meaning: "hoàn thành / chinh phục các mục tiêu",
                example: "<strong>Accomplishing the goals</strong> I set gives me more confidence."
              },
              {
                word: "national university entrance exam",
                ipa: "/ˈnæʃnəl ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học quốc gia",
                example: "Every June, Grade 12 students take the <strong>national university entrance exam</strong>."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "dồn nhiều công sức vào",
                example: "I <strong>put a lot of effort into</strong> revising math and English."
              },
              {
                word: "maintain good academic performance",
                ipa: "/meɪnˈteɪn ɡʊd ˌækəˈdemɪk pərˈfɔːrməns/",
                pos: "v. phr.",
                meaning: "duy trì thành tích học tập tốt",
                example: "A clear study schedule helped me <strong>maintain good academic performance</strong>."
              },
              {
                word: "quite challenging at times",
                ipa: "/kwaɪt ˈtʃælɪndʒɪŋ æt taɪmz/",
                pos: "adj. phr.",
                meaning: "đôi lúc khá thử thách",
                example: "Preparing for major exams can feel <strong>quite challenging at times</strong>."
              },
              {
                word: "got admitted to",
                ipa: "/ɡɑːt ədˈmɪtɪd tuː/",
                pos: "v. phr.",
                meaning: "được nhận vào / trúng tuyển vào",
                example: "My sister was overjoyed when she <strong>got admitted to</strong> medical school."
              }
            ]
          }
        }
      },
      {
        id: "success_q3",
        num: 3,
        prompt: "Who is the most successful person you know? Why do you think so?",
        analysis: {
          questionType: "Câu hỏi miêu tả một người cụ thể kèm lý do ('Who is the most successful person you know? Why do you think so?'). Chọn nhân vật gần gũi giàu cảm xúc (ông nội/ông ngoại 70 tuổi), nêu 3 khía cạnh thành công trọn vẹn (sức khỏe tốt, con cái ổn định, tự do tài chính & tận hưởng sở thích làm vườn) rồi chốt triết lý sống không hối tiếc.",
          tense: "Hiện tại đơn mô tả cuộc sống hiện tại ('is', 'have', 'doesn't have to / no longer has to', 'consider') kết hợp Hiện tại hoàn thành cho thành tựu đạt được ('has achieved / accomplished', 'has set').",
          length: "5 câu mạch lạc (B1 ~78 từ | B2 ~97 từ), liên kết chặt định nghĩa 'accomplishing goals' từ Câu 2 và dùng mệnh đề quan hệ ', which is gardening' ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'accomplished' (/əˈkɑːmplɪʃt/ — đuôi /t/), 'stable' (/ˈsteɪbl/), 'lives' (/laɪvz/ — vần /aɪvz/, KHÔNG đọc 'líp'), 'gardening' (/ˈɡɑːrdnɪŋ/), 'regrets' (/rɪˈɡrets/) và 'definition' (/ˌdefɪˈnɪʃn/).",
          "Ngữ pháp: Dùng V-ing sau 'spend + thời gian' ('spend his free time gardening', 'spend his time doing what he loves') và chủ ngữ V-ing đi với động từ số ít ('being able to enjoy life ... is the definition of success').",
          "Ngữ pháp: Khi dùng 'no longer' không dùng thêm 'not' ('He no longer has to worry about money', tránh 'doesn't no longer'); dùng 'too many' trước danh từ đếm được số nhiều ('too many regrets')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (my grandfather + achieved most of his personal goals)",
                text: "Người thành công nhất mình biết là ông vì ông đã đạt được hầu hết các mục tiêu cá nhân."
              },
              {
                label: "3 minh chứng (70 & healthy + children have good jobs/stable lives + no money worries, gardening)",
                text: "Đã 70 tuổi nhưng vẫn khỏe mạnh, con cái có việc tốt và cuộc sống ổn định; ông không phải lo chuyện tiền bạc và có thể dành thời gian rảnh làm vườn."
              },
              {
                label: "Chốt quan điểm (enjoy life without too many regrets = a kind of success)",
                text: "Có thể tận hưởng cuộc sống mà không quá nhiều hối tiếc chính là một dạng thành công."
              }
            ],
            modelAnswer:
              "I'd say the most successful person that I know is <strong>my grandfather</strong> because he's <strong>achieved most of his personal goals</strong>. He's 70 years old now, but he's <strong>still healthy</strong>, and many of his children have <strong>good jobs and stable lives</strong>. He doesn't have to <strong>worry about money</strong> and can <strong>spend his free time gardening</strong>. I think <strong>being able to enjoy life</strong> <strong>without too many regrets</strong> is a kind of success. That's why I think he's a successful person.",
            vocab: [
              {
                word: "my grandfather",
                ipa: "/maɪ ˈɡrænfɑːðər/",
                pos: "n. phr.",
                meaning: "ông tôi (ông nội / ông ngoại)",
                example: "I always admire <strong>my grandfather</strong> for his calm and positive attitude."
              },
              {
                word: "achieved most of his personal goals",
                ipa: "/əˈtʃiːvd moʊst əv hɪz ˈpɜːrsənl ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được hầu hết các mục tiêu cá nhân của ông",
                example: "Before retiring, he had <strong>achieved most of his personal goals</strong>."
              },
              {
                word: "still healthy",
                ipa: "/stɪl ˈhelθi/",
                pos: "adj. phr.",
                meaning: "vẫn khỏe mạnh",
                example: "Because he walks every morning, he is <strong>still healthy</strong> at 70."
              },
              {
                word: "good jobs and stable lives",
                ipa: "/ɡʊd dʒɑːbz ænd ˈsteɪbl laɪvz/",
                pos: "n. phr.",
                meaning: "công việc tốt và cuộc sống ổn định",
                example: "Parents feel proud when their children have <strong>good jobs and stable lives</strong>."
              },
              {
                word: "worry about money",
                ipa: "/ˈwɜːri əˈbaʊt ˈmʌni/",
                pos: "v. phr.",
                meaning: "lo lắng về chuyện tiền bạc",
                example: "Saving early helps people not to <strong>worry about money</strong> later."
              },
              {
                word: "spend his free time gardening",
                ipa: "/spend hɪz friː taɪm ˈɡɑːrdnɪŋ/",
                pos: "v. phr.",
                meaning: "dành thời gian rảnh để làm vườn",
                example: "My grandpa loves to <strong>spend his free time gardening</strong> behind the house."
              },
              {
                word: "being able to enjoy life",
                ipa: "/ˈbiːɪŋ ˈeɪbl tuː ɪnˈdʒɔɪ laɪf/",
                pos: "n. phr.",
                meaning: "việc có thể tận hưởng cuộc sống",
                example: "To me, <strong>being able to enjoy life</strong> peacefully is priceless."
              },
              {
                word: "without too many regrets",
                ipa: "/wɪˈðaʊt tuː ˈmeni rɪˈɡrets/",
                pos: "prep. phr.",
                meaning: "không có quá nhiều điều hối tiếc",
                example: "Trying your best lets you look back <strong>without too many regrets</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (probably my grandfather + accomplished most of the goals he's set for himself)",
                text: "Người thành công nhất mình biết có lẽ là ông vì ông đã hoàn thành hầu hết các mục tiêu tự đặt ra."
              },
              {
                label: "3 minh chứng (in good health + stable lives of their own + no longer worry, doing what he loves, which is gardening)",
                text: "70 tuổi vẫn giữ sức khỏe tốt, con cái thành đạt và ổn định; ông không còn phải lo tiền bạc mà có thể dành thời gian làm điều mình thích là làm vườn."
              },
              {
                label: "Chốt quan điểm (enjoy life without having too many regrets = definition of success → consider him...)",
                text: "Tận hưởng cuộc sống mà không có quá nhiều hối tiếc chính là định nghĩa của thành công, vì thế mình xem ông là người thành công nhất."
              }
            ],
            modelAnswer:
              "I'd say the most successful person that I know is probably my grandfather because he's <strong>accomplished most of the goals</strong> he's <strong>set for himself</strong>. He's 70 years old now, but he's still <strong>in good health</strong>, and many of his children are successful and have <strong>stable lives of their own</strong>. He <strong>no longer</strong> has to worry about money and can spend his time <strong>doing what he loves</strong>, which is gardening. To me, being able to enjoy life without having too many regrets is <strong>the definition of success</strong>. That's why I <strong>consider him</strong> the most successful person I know.",
            vocab: [
              {
                word: "accomplished most of the goals",
                ipa: "/əˈkɑːmplɪʃt moʊst əv ðə ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đã hoàn thành hầu hết các mục tiêu",
                example: "By the age of 60, he had <strong>accomplished most of the goals</strong> in his life."
              },
              {
                word: "set for himself",
                ipa: "/set fɔːr hɪmˈself/",
                pos: "v. phr.",
                meaning: "tự đặt ra cho bản thân ông ấy",
                example: "He worked patiently to reach every target he had <strong>set for himself</strong>."
              },
              {
                word: "in good health",
                ipa: "/ɪn ɡʊd helθ/",
                pos: "prep. phr.",
                meaning: "có sức khỏe tốt, khỏe mạnh",
                example: "Staying active every day helps older people remain <strong>in good health</strong>."
              },
              {
                word: "stable lives of their own",
                ipa: "/ˈsteɪbl laɪvz əv ðer oʊn/",
                pos: "n. phr.",
                meaning: "cuộc sống ổn định của riêng họ",
                example: "All of his children have built <strong>stable lives of their own</strong>."
              },
              {
                word: "no longer",
                ipa: "/noʊ ˈlɔːŋɡər/",
                pos: "adv. phr.",
                meaning: "không còn ... nữa",
                example: "After retiring, he <strong>no longer</strong> has to deal with daily work stress."
              },
              {
                word: "doing what he loves",
                ipa: "/ˈduːɪŋ wʌt hiː lʌvz/",
                pos: "v. phr.",
                meaning: "làm điều mà ông ấy yêu thích",
                example: "He feels happiest when he spends each morning <strong>doing what he loves</strong>."
              },
              {
                word: "the definition of success",
                ipa: "/ðə ˌdefɪˈnɪʃn əv səkˈses/",
                pos: "n. phr.",
                meaning: "định nghĩa của sự thành công",
                example: "Living happily with family is <strong>the definition of success</strong> to me."
              },
              {
                word: "consider him",
                ipa: "/kənˈsɪdər hɪm/",
                pos: "v. phr.",
                meaning: "xem / coi ông ấy là",
                example: "Because of his wisdom and kindness, I <strong>consider him</strong> my role model."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-colors",
    number: "33",
    title: "Colors",
    titleVi: "Màu sắc",
    description: "Luyện 3 câu hỏi về màu sắc yêu thích, màu không thích và tác động của màu sắc đến tâm trạng.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "colors_q1",
        num: 1,
        prompt: "What is your favorite color? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "colors_q2",
        num: 2,
        prompt: "Are there any colors you don't like? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "colors_q3",
        num: 3,
        prompt: "Do colors affect your mood? How?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-shopping",
    number: "12",
    title: "Shopping",
    titleVi: "Mua sắm",
    description: "Luyện 3 câu hỏi về tần suất mua sắm, mua online hay tại cửa hàng và món đồ gần nhất bạn đã mua.",
    questionsCount: 3,
    questions: [
      {
        id: "shopping_q1",
        num: 1,
        prompt: "How often do you go shopping?",
        analysis: {
          questionType: "Câu hỏi tần suất ('How often do you go shopping?'). Nêu rõ tần suất đi siêu thị mỗi tuần, mục đích mua sắm rồi giải thích lợi ích tiết kiệm thời gian và quản lý chi tiêu.",
          tense: "Hiện tại đơn ('go', 'visit', 'prefer', 'saves', 'helps', 'can avoid').",
          length: "3–4 câu mạch lạc (B1 ~42 từ | B2 ~57 từ), gần gũi với thói quen đi siêu thị hằng tuần."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'supermarket' (/ˈsuːpərmɑːrkɪt/ — nhấn âm 1), 'groceries' (/ˈɡroʊsəriz/), 'budget' (/ˈbʌdʒɪt/ — âm /dʒ/), 'unnecessary' (/ʌnˈnesəseri/) và 'purchases' (/ˈpɜːrtʃəsɪz/).",
          "Ngữ pháp: Dùng V-ing sau 'prefer' và 'avoid' ('prefer doing my shopping', 'avoid making unnecessary purchases', tránh 'avoid to make'); giữ số ít sau 'It' ('saves me a lot of time and helps me...').",
          "Ngữ pháp: Dùng 'once or twice a week' (không nói 'one or two times week') và 'spend less money' (dùng 'less' trước danh từ không đếm được 'money', không dùng 'fewer')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu tần suất mua sắm)",
                text: "I usually go shopping once or twice a week."
              },
              {
                label: "E (Địa điểm & Mục đích mua sắm)",
                text: "Hay đi siêu thị gần nhà để mua thức ăn và những thứ cần thiết cho cả tuần."
              },
              {
                label: "Lợi ích (saves time & spend less money)",
                text: "Giúp tiết kiệm nhiều thời gian và tiêu ít tiền hơn."
              }
            ],
            modelAnswer:
              "I usually <strong>go shopping</strong> <strong>once or twice a week</strong>. I often go to a <strong>supermarket near my house</strong> to <strong>buy food</strong> and <strong>other things I need</strong> for the week. It <strong>saves me a lot of time</strong> and helps me <strong>spend less money</strong>.",
            vocab: [
              {
                word: "go shopping",
                ipa: "/ɡoʊ ˈʃɒpɪŋ/",
                pos: "v. phr.",
                meaning: "đi mua sắm",
                example: "I usually <strong>go shopping</strong> on Sunday mornings."
              },
              {
                word: "once or twice a week",
                ipa: "/wʌns ɔːr twaɪs ə wiːk/",
                pos: "adv. phr.",
                meaning: "một hoặc hai lần một tuần",
                example: "My family buys fresh food <strong>once or twice a week</strong>."
              },
              {
                word: "supermarket near my house",
                ipa: "/ˈsuːpərmɑːrkɪt nɪr maɪ haʊs/",
                pos: "n. phr.",
                meaning: "siêu thị gần nhà tôi",
                example: "It is easy to walk to the <strong>supermarket near my house</strong>."
              },
              {
                word: "buy food",
                ipa: "/baɪ fuːd/",
                pos: "v. phr.",
                meaning: "mua thực phẩm, thức ăn",
                example: "I go to the market early to <strong>buy food</strong> for dinner."
              },
              {
                word: "other things I need",
                ipa: "/ˈʌðər θɪŋz aɪ niːd/",
                pos: "n. phr.",
                meaning: "những thứ khác tôi cần",
                example: "I make a short list of food and <strong>other things I need</strong>."
              },
              {
                word: "saves me a lot of time",
                ipa: "/seɪvz miː ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm nhiều thời gian",
                example: "Buying everything in one visit <strong>saves me a lot of time</strong>."
              },
              {
                word: "spend less money",
                ipa: "/spend les ˈmʌni/",
                pos: "v. phr.",
                meaning: "tiêu ít tiền hơn",
                example: "Planning meals ahead helps students <strong>spend less money</strong>."
              },
              {
                word: "for the week",
                ipa: "/fɔːr ðə wiːk/",
                pos: "adv. phr.",
                meaning: "cho cả tuần",
                example: "We usually buy enough vegetables and milk <strong>for the week</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + E (Tần suất & Mua thực phẩm cho cả tuần)",
                text: "Đi siêu thị gần nhà 1–2 lần/tuần để mua đồ tạp hóa, thực phẩm cho cả tuần (buy groceries for the whole week)."
              },
              {
                label: "R (Lý do gom 1–2 lần đi - manage my budget better)",
                text: "Thích mua gọn trong 1–2 chuyến vì tiết kiệm thời gian và quản lý ngân sách tốt hơn."
              },
              {
                label: "Hệ quả (That way + avoid making unnecessary purchases)",
                text: "Nhờ vậy tránh được việc mua những món đồ không cần thiết."
              }
            ],
            modelAnswer:
              "I usually go shopping once or twice a week. I often visit a supermarket near my house to <strong>buy groceries</strong> <strong>for the whole week</strong>. I prefer <strong>doing my shopping</strong> in <strong>one or two trips</strong> because it saves me a lot of time and helps me <strong>manage my budget better</strong>. <strong>That way</strong>, I can <strong>avoid making unnecessary purchases</strong>.",
            vocab: [
              {
                word: "buy groceries",
                ipa: "/baɪ ˈɡroʊsəriz/",
                pos: "v. phr.",
                meaning: "mua đồ tạp hóa, thực phẩm hằng ngày",
                example: "I go to the supermarket every Saturday to <strong>buy groceries</strong>."
              },
              {
                word: "for the whole week",
                ipa: "/fɔːr ðə hoʊl wiːk/",
                pos: "adv. phr.",
                meaning: "cho trọn cả tuần",
                example: "We stock up on fresh fruit and meat <strong>for the whole week</strong>."
              },
              {
                word: "doing my shopping",
                ipa: "/ˈduːɪŋ maɪ ˈʃɒpɪŋ/",
                pos: "n. phr.",
                meaning: "việc mua sắm của tôi",
                example: "I prefer <strong>doing my shopping</strong> in the morning when it's quiet."
              },
              {
                word: "one or two trips",
                ipa: "/wʌn ɔːr tuː trɪps/",
                pos: "n. phr.",
                meaning: "một hoặc hai lần đi",
                example: "Finishing all errands in <strong>one or two trips</strong> is very efficient."
              },
              {
                word: "manage my budget better",
                ipa: "/ˈmænɪdʒ maɪ ˈbʌdʒɪt ˈbetər/",
                pos: "v. phr.",
                meaning: "quản lý ngân sách tốt hơn",
                example: "Writing a shopping list helps me <strong>manage my budget better</strong>."
              },
              {
                word: "that way",
                ipa: "/ðæt weɪ/",
                pos: "adv. phr.",
                meaning: "bằng cách đó, nhờ vậy",
                example: "<strong>That way</strong>, I never run out of essentials during busy days."
              },
              {
                word: "avoid making unnecessary purchases",
                ipa: "/əˈvɔɪd ˈmeɪkɪŋ ʌnˈnesəseri ˈpɜːrtʃəsɪz/",
                pos: "v. phr.",
                meaning: "tránh mua những món đồ không cần thiết",
                example: "Sticking to a list helps shoppers <strong>avoid making unnecessary purchases</strong>."
              },
              {
                word: "saves me a lot of time",
                ipa: "/seɪvz miː ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm nhiều thời gian",
                example: "Shopping near home <strong>saves me a lot of time</strong> on commuting."
              }
            ]
          }
        }
      },
      {
        id: "shopping_q2",
        num: 2,
        prompt: "Do you prefer shopping online or in stores? Why?",
        analysis: {
          questionType: "Câu hỏi lựa chọn ('Do you prefer shopping online or in stores? Why?'). Chọn rõ mua sắm trực tuyến, đưa 2 lợi ích chính (tiết kiệm tiền qua mã giảm giá + tiện lợi mọi lúc mọi nơi) rồi chốt lại.",
          tense: "Hiện tại đơn ('prefer', 'is', 'can compare', 'take advantage of', 'saves').",
          length: "4 câu mạch lạc (B1 ~35 từ | B2 ~59 từ), lập luận thực tế và dễ nhớ."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'compare' (/kəmˈper/ — nhấn âm 2), 'advantage' (/ədˈvæntɪdʒ/), 'physical' (/ˈfɪzɪkl/) và 'effort' (/ˈefərt/).",
          "Ngữ pháp: Dùng V-ing sau 'prefer' và 'without' ('prefer shopping online', 'without leaving my house', 'without having to travel to physical stores', tránh 'without leave').",
          "Ngữ pháp: Nhớ giới từ 'of' trong cụm 'take advantage of discounts' (tận dụng ưu đãi giảm giá) và chia động từ số ít sau 'This' ('This saves me a lot of time and effort')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn mua online + Lý do tiện lợi)",
                text: "I prefer shopping online because it's more convenient."
              },
              {
                label: "Lợi ích 1 (compare prices + discount codes)",
                text: "Có thể so sánh giá và dùng mã giảm giá để tiết kiệm tiền."
              },
              {
                label: "Lợi ích 2 & Chốt (shop anytime without leaving my house)",
                text: "Có thể mua bất cứ lúc nào mà không cần ra khỏi nhà, tiết kiệm rất nhiều thời gian."
              }
            ],
            modelAnswer:
              "I prefer <strong>shopping online</strong> because it's <strong>more convenient</strong>. I can <strong>compare prices</strong> and use <strong>discount codes</strong> to <strong>save money</strong>. I can also <strong>shop anytime</strong> <strong>without leaving my house</strong>. This <strong>saves me a lot of time</strong>.",
            vocab: [
              {
                word: "shopping online",
                ipa: "/ˈʃɒpɪŋ ˌɒnˈlaɪn/",
                pos: "n. phr.",
                meaning: "việc mua sắm trực tuyến",
                example: "Many young people prefer <strong>shopping online</strong> nowadays."
              },
              {
                word: "more convenient",
                ipa: "/mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "tiện lợi hơn",
                example: "Ordering daily items through an app is much <strong>more convenient</strong>."
              },
              {
                word: "compare prices",
                ipa: "/kəmˈper ˈpraɪsɪz/",
                pos: "v. phr.",
                meaning: "so sánh giá cả",
                example: "Before buying electronics, I always <strong>compare prices</strong> carefully."
              },
              {
                word: "discount codes",
                ipa: "/ˈdɪskaʊnt koʊdz/",
                pos: "n. phr.",
                meaning: "mã giảm giá",
                example: "I collect free shipping vouchers and <strong>discount codes</strong> on sale days."
              },
              {
                word: "save money",
                ipa: "/seɪv ˈmʌni/",
                pos: "v. phr.",
                meaning: "tiết kiệm tiền",
                example: "Buying during flash sales helps students <strong>save money</strong>."
              },
              {
                word: "shop anytime",
                ipa: "/ʃɒp ˈenitaɪm/",
                pos: "v. phr.",
                meaning: "mua sắm bất cứ lúc nào",
                example: "With a phone, I can <strong>shop anytime</strong>, even late at night."
              },
              {
                word: "without leaving my house",
                ipa: "/wɪˈðaʊt ˈliːvɪŋ maɪ haʊs/",
                pos: "adv. phr.",
                meaning: "mà không cần rời khỏi nhà",
                example: "I can order clothes and books <strong>without leaving my house</strong>."
              },
              {
                word: "saves me a lot of time",
                ipa: "/seɪvz miː ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm nhiều thời gian",
                example: "Avoiding traffic jams really <strong>saves me a lot of time</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (I definitely prefer shopping online)",
                text: "Chắc chắn chọn mua sắm online vì vừa tiện lợi hơn vừa giúp tiết kiệm tiền."
              },
              {
                label: "Lợi ích 1 (compare prices across different stores + take advantage of discounts)",
                text: "Dễ dàng so sánh giá giữa các cửa hàng khác nhau và tận dụng giảm giá để săn deal hời."
              },
              {
                label: "Lợi ích 2 & Chốt (Another thing I like + physical stores + time and effort)",
                text: "Có thể mua mọi lúc mọi nơi mà không phải di chuyển ra cửa hàng trực tiếp, tiết kiệm nhiều thời gian và công sức."
              }
            ],
            modelAnswer:
              "<strong>I definitely prefer</strong> shopping online because it's more convenient and helps me save money. I can easily <strong>compare prices across different stores</strong> and <strong>take advantage of discounts</strong> to <strong>get better deals</strong>. <strong>Another thing I like is that</strong> I can <strong>shop anytime and anywhere</strong> without having to travel to <strong>physical stores</strong>. This saves me a lot of <strong>time and effort</strong>.",
            vocab: [
              {
                word: "I definitely prefer",
                ipa: "/aɪ ˈdefɪnətli prɪˈfɜːr/",
                pos: "v. phr.",
                meaning: "tôi chắc chắn thích ... hơn",
                example: "<strong>I definitely prefer</strong> ordering online when it rains heavily."
              },
              {
                word: "compare prices across different stores",
                ipa: "/kəmˈper ˈpraɪsɪz əˈkrɒs ˈdɪfrənt stɔːrz/",
                pos: "v. phr.",
                meaning: "so sánh giá giữa nhiều cửa hàng khác nhau",
                example: "Online platforms make it easy to <strong>compare prices across different stores</strong>."
              },
              {
                word: "take advantage of discounts",
                ipa: "/teɪk ədˈvæntɪdʒ əv ˈdɪskaʊnts/",
                pos: "v. phr.",
                meaning: "tận dụng các chương trình giảm giá",
                example: "Smart shoppers always <strong>take advantage of discounts</strong> on special days."
              },
              {
                word: "get better deals",
                ipa: "/ɡet ˈbetər diːlz/",
                pos: "v. phr.",
                meaning: "có được mức giá / ưu đãi tốt hơn",
                example: "Checking multiple sellers helps you <strong>get better deals</strong>."
              },
              {
                word: "another thing I like is that",
                ipa: "/əˈnʌðər θɪŋ aɪ laɪk ɪz ðæt/",
                pos: "phr.",
                meaning: "một điểm nữa tôi thích là...",
                example: "<strong>Another thing I like is that</strong> delivery is super fast."
              },
              {
                word: "shop anytime and anywhere",
                ipa: "/ʃɒp ˈenitaɪm ænd ˈeniwer/",
                pos: "v. phr.",
                meaning: "mua sắm mọi lúc mọi nơi",
                example: "Busy workers can <strong>shop anytime and anywhere</strong> on their phones."
              },
              {
                word: "physical stores",
                ipa: "/ˈfɪzɪkl stɔːrz/",
                pos: "n. phr.",
                meaning: "các cửa hàng trực tiếp (cửa hàng vật lý)",
                example: "I rarely visit <strong>physical stores</strong> unless I need to try on shoes."
              },
              {
                word: "time and effort",
                ipa: "/taɪm ænd ˈefərt/",
                pos: "n. phr.",
                meaning: "thời gian và công sức",
                example: "Home delivery saves customers a lot of <strong>time and effort</strong>."
              }
            ]
          }
        }
      },
      {
        id: "shopping_q3",
        num: 3,
        prompt: "What was the last thing you bought? Why did you buy it?",
        analysis: {
          questionType: "Câu hỏi kể lại trải nghiệm quá khứ ('What was the last thing you bought? Why did you buy it?'). Nêu món đồ đã mua (tai nghe), kể lý do mua từ quảng cáo TikTok, bước xem đánh giá rồi chốt kết quả hài lòng.",
          tense: "Quá khứ đơn xuyên suốt ('bought', 'was', 'decided', 'showed', 'offered', 'became', 'worked', 'didn't regret').",
          length: "4–5 câu mạch lạc (B1 ~45 từ | B2 ~62 từ), tái sử dụng trực tiếp câu chuyện tai nghe từ chủ đề Advertising."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'headphones' (/ˈhedfoʊnz/), 'advertisement' (/ˌædvərˈtaɪzmənt/ — nhấn âm 3), 'features' (/ˈfiːtʃərz/), 'purchase' (/ˈpɜːrtʃəs/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
          "Ngữ pháp: 'headphones' luôn ở số nhiều nên dùng đại từ 'them / they' ('I bought them', 'they were on sale', 'they worked quite well', tránh dùng 'it'); dùng V-ing sau 'after' ('after seeing', 'After checking').",
          "Ngữ pháp: Nhớ giới từ 'in' trong 'became interested in the product', 'on' trong 'on sale' và 'with' trong 'happy with my purchase'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu món đồ mua gần nhất)",
                text: "The last thing I bought was a pair of headphones."
              },
              {
                label: "R (Lý do mua - thấy quảng cáo TikTok + đang giảm giá)",
                text: "Mua sau khi thấy quảng cáo trên TikTok; tai nghe trông rất đẹp và lúc đó đang giảm giá (on sale)."
              },
              {
                label: "Kết quả (Luckily + happy with my purchase)",
                text: "May mắn là chất lượng khá tốt nên rất hài lòng với món đồ đã mua."
              }
            ],
            modelAnswer:
              "The last thing I bought was a <strong>pair of headphones</strong>. I bought them <strong>after seeing an advertisement</strong> on TikTok. The headphones <strong>looked really nice</strong>, and they were <strong>on sale</strong> <strong>at that time</strong>. <strong>Luckily</strong>, the <strong>quality was quite good</strong>, so I was <strong>happy with my purchase</strong>.",
            vocab: [
              {
                word: "pair of headphones",
                ipa: "/per əv ˈhedfoʊnz/",
                pos: "n. phr.",
                meaning: "một chiếc tai nghe chụp tai",
                example: "I bought a wireless <strong>pair of headphones</strong> for studying."
              },
              {
                word: "after seeing an advertisement",
                ipa: "/ˈæftər ˈsiːɪŋ ən ˌædvərˈtaɪzmənt/",
                pos: "phr.",
                meaning: "sau khi xem một quảng cáo",
                example: "I clicked the link <strong>after seeing an advertisement</strong> online."
              },
              {
                word: "looked really nice",
                ipa: "/lʊkt ˈriːəli naɪs/",
                pos: "v. phr.",
                meaning: "trông rất đẹp",
                example: "The design and colors <strong>looked really nice</strong> in the video."
              },
              {
                word: "on sale",
                ipa: "/ɒn seɪl/",
                pos: "adj. phr.",
                meaning: "đang được giảm giá",
                example: "I ordered them immediately because they were <strong>on sale</strong>."
              },
              {
                word: "at that time",
                ipa: "/æt ðæt taɪm/",
                pos: "adv. phr.",
                meaning: "vào lúc đó",
                example: "The shop offered a big voucher <strong>at that time</strong>."
              },
              {
                word: "luckily",
                ipa: "/ˈlʌkɪli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Luckily</strong>, the package arrived safely the next day."
              },
              {
                word: "quality was quite good",
                ipa: "/ˈkwɒləti wʌz kwaɪt ɡʊd/",
                pos: "phr.",
                meaning: "chất lượng khá tốt",
                example: "Although the price was low, the <strong>quality was quite good</strong>."
              },
              {
                word: "happy with my purchase",
                ipa: "/ˈhæpi wɪð maɪ ˈpɜːrtʃəs/",
                pos: "adj. phr.",
                meaning: "hài lòng với món đồ đã mua",
                example: "The sound is clear, so I am really <strong>happy with my purchase</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Nêu món đồ & nguồn tiếp cận trên TikTok)",
                text: "Món đồ mua gần nhất là chiếc tai nghe sau khi xem quảng cáo trên TikTok."
              },
              {
                label: "R (Điểm thuyết phục + Kiểm tra đánh giá khách hàng)",
                text: "Quảng cáo giới thiệu tính năng (features) và ưu đãi giảm giá đặc biệt khiến mình hứng thú; sau khi xem vài đánh giá khách hàng (customer reviews) thì quyết định mua."
              },
              {
                label: "Kết quả (Fortunately + didn't regret my decision)",
                text: "May mắn là chúng hoạt động khá tốt nên không hối hận với quyết định của mình."
              }
            ],
            modelAnswer:
              "The last thing I bought was a pair of headphones. I <strong>decided to buy them</strong> after seeing an advertisement on TikTok. The advertisement showed some of their <strong>features</strong> and <strong>offered a special discount</strong>, so I <strong>became interested in</strong> the product. <strong>After checking a few customer reviews</strong>, I decided to buy them. <strong>Fortunately</strong>, they <strong>worked quite well</strong>, so I <strong>didn't regret my decision</strong>.",
            vocab: [
              {
                word: "decided to buy them",
                ipa: "/dɪˈsaɪdɪd tuː baɪ ðem/",
                pos: "v. phr.",
                meaning: "quyết định mua chúng",
                example: "After comparing two models, I <strong>decided to buy them</strong>."
              },
              {
                word: "features",
                ipa: "/ˈfiːtʃərz/",
                pos: "n.",
                meaning: "các tính năng",
                example: "The video highlighted useful <strong>features</strong> like noise reduction."
              },
              {
                word: "offered a special discount",
                ipa: "/ˈɔːfərd ə ˈspeʃl ˈdɪskaʊnt/",
                pos: "v. phr.",
                meaning: "đưa ra ưu đãi giảm giá đặc biệt",
                example: "The brand <strong>offered a special discount</strong> during the livestream."
              },
              {
                word: "became interested in",
                ipa: "/bɪˈkeɪm ˈɪntrəstɪd ɪn/",
                pos: "v. phr.",
                meaning: "trở nên hứng thú với",
                example: "I <strong>became interested in</strong> the product right after watching the demo."
              },
              {
                word: "after checking a few customer reviews",
                ipa: "/ˈæftər ˈtʃekɪŋ ə fjuː ˈkʌstəmər rɪˈvjuːz/",
                pos: "phr.",
                meaning: "sau khi xem qua vài đánh giá của khách hàng",
                example: "<strong>After checking a few customer reviews</strong>, I felt confident ordering."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, the battery life was even better than advertised."
              },
              {
                word: "worked quite well",
                ipa: "/wɜːrkt kwaɪt wel/",
                pos: "v. phr.",
                meaning: "hoạt động khá tốt",
                example: "The wireless connection <strong>worked quite well</strong> with my laptop."
              },
              {
                word: "didn't regret my decision",
                ipa: "/ˈdɪdnt rɪˈɡret maɪ dɪˈsɪʒn/",
                pos: "v. phr.",
                meaning: "không hối hận về quyết định của mình",
                example: "They are comfortable to wear, so I <strong>didn't regret my decision</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-numbers",
    number: "40",
    title: "Numbers",
    titleVi: "Những con số",
    description: "Luyện 3 câu hỏi về khả năng ghi nhớ số, con số may mắn và việc sử dụng con số hằng ngày.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "numbers_q1",
        num: 1,
        prompt: "Are you good at remembering numbers? Why or why not?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "numbers_q2",
        num: 2,
        prompt: "Do you have a lucky number? Why is it special to you?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "numbers_q3",
        num: 3,
        prompt: "How often do you use numbers in your daily life?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-inventions",
    number: "10",
    title: "Inventions",
    titleVi: "Những phát minh",
    description: "Luyện 3 câu hỏi về phát minh điện thoại di động, tác động đến cuộc sống và ý tưởng phát minh của bạn.",
    questionsCount: 3,
    questions: [
      {
        id: "inventions_q1",
        num: 1,
        prompt: "Do you think the mobile phone is a great invention? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think... Why?'). Khẳng định đồng tình, nêu 2 lợi ích chính (giữ liên lạc + học tập/làm việc/giải trí) rồi chốt tác động tới đời sống.",
          tense: "Hiện tại đơn ('think', 'is', 'allows', 'can use') kết hợp Hiện tại hoàn thành nhấn mạnh thay đổi tích cực ('has made our daily lives much easier').",
          length: "3–4 câu mạch lạc (B1 ~40 từ | B2 ~56 từ), tái sử dụng trực tiếp ý tưởng từ chủ đề Mobile phones."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'invention' (/ɪnˈvenʃn/ — nhấn âm 2), 'entertainment' (/ˌentərˈteɪnmənt/ — nhấn âm 3), 'convenient' (/kənˈviːniənt/ — nhấn âm 2) và 'lives' (/laɪvz/ — số nhiều của 'life', đọc vần /aɪvz/, KHÔNG đọc 'líp').",
          "Ngữ pháp: Chú ý hòa hợp chủ - vị số ít ('the mobile phone is ... it allows ... It makes / has made'); sau 'one of the + so sánh nhất' phải dùng danh từ số nhiều ('one of the greatest inventions').",
          "Ngữ pháp: Dùng cấu trúc 'allow + O + to V' ('allows people to stay in touch'); động từ 'entertain' cần tân ngữ đi kèm ('entertain ourselves') hoặc dùng danh từ sau 'for' ('for work, study and entertainment')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Khẳng định + lý do giữ liên lạc)",
                text: "Yes, definitely. I think the mobile phone is a great invention because it allows us to stay in touch with family and friends."
              },
              {
                label: "Mở rộng công dụng (use it to study, work and entertain ourselves)",
                text: "Nêu thêm 3 công dụng thiết thực hằng ngày: học tập, làm việc và giải trí."
              },
              {
                label: "Chốt tác động (makes our lives much easier)",
                text: "Khẳng định điện thoại giúp cuộc sống của chúng ta dễ dàng hơn rất nhiều."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. I think the mobile phone is a <strong>great invention</strong> because it <strong>allows us to</strong> <strong>stay in touch with</strong> <strong>family and friends</strong>. We can also <strong>use it to</strong> study, work and <strong>entertain ourselves</strong>. It <strong>makes our lives much easier</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, smartphones are essential nowadays."
              },
              {
                word: "great invention",
                ipa: "/ɡreɪt ɪnˈvenʃn/",
                pos: "n. phr.",
                meaning: "phát minh tuyệt vời",
                example: "I think the mobile phone is a <strong>great invention</strong>."
              },
              {
                word: "allows us to",
                ipa: "/əˈlaʊz ʌs tuː/",
                pos: "v. phr.",
                meaning: "cho phép chúng ta làm gì",
                example: "Technology <strong>allows us to</strong> connect quickly anywhere."
              },
              {
                word: "stay in touch with",
                ipa: "/steɪ ɪn tʌtʃ wɪð/",
                pos: "v. phr.",
                meaning: "giữ liên lạc với",
                example: "Video calls help me <strong>stay in touch with</strong> my parents."
              },
              {
                word: "family and friends",
                ipa: "/ˈfæməli ænd frendz/",
                pos: "n. phr.",
                meaning: "gia đình và bạn bè",
                example: "I message my <strong>family and friends</strong> every evening."
              },
              {
                word: "use it to",
                ipa: "/juːz ɪt tuː/",
                pos: "v. phr.",
                meaning: "dùng nó để làm gì",
                example: "Students <strong>use it to</strong> look up new words in class."
              },
              {
                word: "entertain ourselves",
                ipa: "/ˌentərˈteɪn ˌaʊərˈselvz/",
                pos: "v. phr.",
                meaning: "tự giải trí",
                example: "We can watch videos and <strong>entertain ourselves</strong> after work."
              },
              {
                word: "makes our lives much easier",
                ipa: "/meɪks aʊər laɪvz mʌtʃ ˈiːziər/",
                pos: "v. phr.",
                meaning: "làm cuộc sống của chúng ta dễ dàng hơn nhiều",
                example: "Having a smartphone really <strong>makes our lives much easier</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (one of the greatest inventions + even when they live far away)",
                text: "Điện thoại là một trong những phát minh vĩ đại nhất vì giúp mọi người giữ liên lạc kể cả khi sống xa nhau."
              },
              {
                label: "Mở rộng bằng 'Not only that' (work, study and entertainment)",
                text: "Bổ sung thêm công dụng đa năng cho công việc, học tập và giải trí."
              },
              {
                label: "Chốt bằng Hiện tại hoàn thành (has made our daily lives much easier and more convenient)",
                text: "Khẳng định điện thoại đã làm đời sống hằng ngày tiện lợi và dễ dàng hơn nhiều."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think the mobile phone is <strong>one of the greatest inventions</strong> because it <strong>allows people to</strong> stay in touch with their family and friends, <strong>even when they live far away</strong>. <strong>Not only that</strong>, we can also <strong>use it for</strong> <strong>work, study and entertainment</strong>. It <strong>has made our daily lives</strong> <strong>much easier and more convenient</strong>.",
            vocab: [
              {
                word: "one of the greatest inventions",
                ipa: "/wʌn əv ðə ˈɡreɪtɪst ɪnˈvenʃnz/",
                pos: "n. phr.",
                meaning: "một trong những phát minh vĩ đại nhất",
                example: "The Internet is <strong>one of the greatest inventions</strong> in modern history."
              },
              {
                word: "allows people to",
                ipa: "/əˈlaʊz ˈpiːpl tuː/",
                pos: "v. phr.",
                meaning: "cho phép mọi người làm gì",
                example: "A smartphone <strong>allows people to</strong> work from almost anywhere."
              },
              {
                word: "even when they live far away",
                ipa: "/ˈiːvn wen ðeɪ lɪv fɑːr əˈweɪ/",
                pos: "phr.",
                meaning: "ngay cả khi họ sống ở rất xa",
                example: "Relatives can talk face to face <strong>even when they live far away</strong>."
              },
              {
                word: "not only that",
                ipa: "/nɒt ˈoʊnli ðæt/",
                pos: "phr.",
                meaning: "không chỉ vậy, hơn thế nữa",
                example: "<strong>Not only that</strong>, mobile apps also help us manage our schedules."
              },
              {
                word: "use it for",
                ipa: "/juːz ɪt fɔːr/",
                pos: "v. phr.",
                meaning: "sử dụng nó cho mục đích gì",
                example: "Many young people <strong>use it for</strong> online shopping and banking."
              },
              {
                word: "work, study and entertainment",
                ipa: "/wɜːrk ˈstʌdi ænd ˌentərˈteɪnmənt/",
                pos: "n. phr.",
                meaning: "công việc, học tập và giải trí",
                example: "One compact device supports <strong>work, study and entertainment</strong>."
              },
              {
                word: "has made our daily lives",
                ipa: "/hæz meɪd aʊər ˈdeɪli laɪvz/",
                pos: "v. phr.",
                meaning: "đã làm cho cuộc sống hằng ngày của chúng ta",
                example: "Modern technology <strong>has made our daily lives</strong> far smoother."
              },
              {
                word: "much easier and more convenient",
                ipa: "/mʌtʃ ˈiːziər ænd mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "dễ dàng và tiện lợi hơn nhiều",
                example: "Mobile phones have made communication <strong>much easier and more convenient</strong>."
              }
            ]
          }
        }
      },
      {
        id: "inventions_q2",
        num: 2,
        prompt: "Has your mobile phone changed your life in any way? How?",
        analysis: {
          questionType: "Câu hỏi Yes/No kèm giải thích cách thức ('Has your mobile phone changed... How?'). Nêu tác động chung rồi đưa ví dụ cụ thể việc học tiếng Anh qua YouTube.",
          tense: "Hiện tại hoàn thành ('has made my daily life...') kết hợp Hiện tại đơn nêu thói quen học tập ('often use it to watch...', 'helps me improve').",
          length: "3 câu mạch lạc (B1 ~32 từ | B2 ~49 từ), tái sử dụng từ vựng học tiếng Anh rất tự nhiên."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'vocabulary' (/voʊˈkæbjəleri/ — nhấn âm 2), 'listening' (/ˈlɪsnɪŋ/ — âm 't' câm), 'improving' (/ɪmˈpruːvɪŋ/ — nhấn âm 2) và 'useful' (/ˈjuːsfl/ — âm /s/, không đọc /z/).",
          "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which + V số ít' để chỉ cả mệnh đề phía trước (', which helps me improve my listening skills', tránh dùng ', that helps').",
          "Ngữ pháp: Sau giới từ 'for' phải dùng V-ing ('a really useful tool for improving my English', tránh 'for improve'); sau 'help + O' dùng V nguyên mẫu ('helps me improve')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định + tác động chung)",
                text: "Yes, definitely. My phone makes my daily life much easier."
              },
              {
                label: "E (Ví dụ học tiếng Anh trên YouTube)",
                text: "Thường xem video tiếng Anh trên YouTube và học thêm từ vựng mới."
              },
              {
                label: "Lợi ích thêm (improve my listening skills)",
                text: "Bổ sung thêm lợi ích giúp cải thiện kỹ năng nghe."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. My phone <strong>makes my daily life much easier</strong>. I often use it to <strong>watch English videos</strong> <strong>on YouTube</strong> and <strong>learn new vocabulary</strong>. It also <strong>helps me</strong> <strong>improve my listening skills</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, my phone helps me study every day."
              },
              {
                word: "makes my daily life much easier",
                ipa: "/meɪks maɪ ˈdeɪli laɪf mʌtʃ ˈiːziər/",
                pos: "v. phr.",
                meaning: "giúp cuộc sống hằng ngày của tôi dễ dàng hơn nhiều",
                example: "Having fast internet on my phone <strong>makes my daily life much easier</strong>."
              },
              {
                word: "watch English videos",
                ipa: "/wɒtʃ ˈɪŋɡlɪʃ ˈvɪdioʊz/",
                pos: "v. phr.",
                meaning: "xem các video tiếng Anh",
                example: "I like to <strong>watch English videos</strong> before going to sleep."
              },
              {
                word: "on YouTube",
                ipa: "/ɒn ˈjuːtuːb/",
                pos: "adv. phr.",
                meaning: "trên YouTube",
                example: "There are many free English lessons <strong>on YouTube</strong>."
              },
              {
                word: "learn new vocabulary",
                ipa: "/lɜːrn nuː voʊˈkæbjəleri/",
                pos: "v. phr.",
                meaning: "học từ vựng mới",
                example: "Short clips help me <strong>learn new vocabulary</strong> easily."
              },
              {
                word: "helps me",
                ipa: "/helps miː/",
                pos: "v. phr.",
                meaning: "giúp tôi",
                example: "Practicing with audio <strong>helps me</strong> speak more clearly."
              },
              {
                word: "improve my listening skills",
                ipa: "/ɪmˈpruːv maɪ ˈlɪsnɪŋ skɪlz/",
                pos: "v. phr.",
                meaning: "cải thiện kỹ năng nghe của tôi",
                example: "Watching daily podcasts can <strong>improve my listening skills</strong>."
              },
              {
                word: "daily life",
                ipa: "/ˈdeɪli laɪf/",
                pos: "n. phr.",
                meaning: "cuộc sống hằng ngày",
                example: "A smartphone plays a big part in my <strong>daily life</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Hiện tại hoàn thành - has made my daily life much easier and more convenient)",
                text: "Điện thoại đã làm cuộc sống hằng ngày dễ dàng và tiện lợi hơn nhiều."
              },
              {
                label: "E + Mệnh đề quan hệ 'which' (English-learning videos on YouTube)",
                text: "Ví dụ thường xem video học tiếng Anh trên YouTube, giúp vừa cải thiện kỹ năng nghe vừa học từ vựng mới."
              },
              {
                label: "Chốt đánh giá (a really useful tool for improving my English)",
                text: "Khẳng định đây là công cụ thực sự hữu ích để cải thiện tiếng Anh."
              }
            ],
            modelAnswer:
              "Yes, definitely. My <strong>mobile phone</strong> <strong>has made my daily life</strong> <strong>much easier and more convenient</strong>. <strong>For example</strong>, I often use it to watch <strong>English-learning videos</strong> on YouTube, <strong>which helps me</strong> improve my listening skills and learn new vocabulary. I think it's a <strong>really useful tool</strong> <strong>for improving my English</strong>.",
            vocab: [
              {
                word: "mobile phone",
                ipa: "/ˈmoʊbl foʊn/",
                pos: "n. phr.",
                meaning: "điện thoại di động",
                example: "My <strong>mobile phone</strong> is always within reach when I study."
              },
              {
                word: "has made my daily life",
                ipa: "/hæz meɪd maɪ ˈdeɪli laɪf/",
                pos: "v. phr.",
                meaning: "đã làm cho cuộc sống hằng ngày của tôi",
                example: "Using learning apps <strong>has made my daily life</strong> more productive."
              },
              {
                word: "much easier and more convenient",
                ipa: "/mʌtʃ ˈiːziər ænd mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "dễ dàng và tiện lợi hơn nhiều",
                example: "Self-studying has become <strong>much easier and more convenient</strong>."
              },
              {
                word: "for example",
                ipa: "/fɔːr ɪɡˈzæmpl/",
                pos: "phr.",
                meaning: "ví dụ như, chẳng hạn",
                example: "<strong>For example</strong>, I review flashcards on my phone during breaks."
              },
              {
                word: "English-learning videos",
                ipa: "/ˈɪŋɡlɪʃ ˈlɜːrnɪŋ ˈvɪdioʊz/",
                pos: "n. phr.",
                meaning: "các video học tiếng Anh",
                example: "I follow several channels that post <strong>English-learning videos</strong>."
              },
              {
                word: "which helps me",
                ipa: "/wɪtʃ helps miː/",
                pos: "phr.",
                meaning: "điều mà giúp tôi",
                example: "I watch videos with subtitles, <strong>which helps me</strong> remember phrases."
              },
              {
                word: "really useful tool",
                ipa: "/ˈriːəli ˈjuːsfl tuːl/",
                pos: "n. phr.",
                meaning: "công cụ thực sự hữu ích",
                example: "A smartphone can be a <strong>really useful tool</strong> if used wisely."
              },
              {
                word: "for improving my English",
                ipa: "/fɔːr ɪmˈpruːvɪŋ maɪ ˈɪŋɡlɪʃ/",
                pos: "phr.",
                meaning: "để cải thiện tiếng Anh của tôi",
                example: "Listening to native speakers is great <strong>for improving my English</strong>."
              }
            ]
          }
        }
      },
      {
        id: "inventions_q3",
        num: 3,
        prompt: "If you were an inventor, what would you like to invent? Why?",
        analysis: {
          questionType: "Câu hỏi giả định điều kiện loại 2 ('If you were an inventor, what would you like to invent? Why?'). Nêu phát minh mong muốn (chatbot AI), lấy ví dụ cụ thể giải nghĩa tiếng Anh rồi chốt lợi ích.",
          tense: "Câu điều kiện loại 2 ('If I were..., I'd love to create...', 'that could help...', 'I could simply ask...', 'it would be...').",
          length: "3 câu mạch lạc (B1 ~45 từ | B2 ~73 từ), tái sử dụng trực tiếp ý tưởng từ chủ đề AI tools."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'inventor' (/ɪnˈventər/ — nhấn âm 2), 'chatbot' (/ˈtʃætbɒt/), 'difficulty' (/ˈdɪfɪkəlti/ — nhấn âm 1), 'expression' (/ɪkˈspreʃn/ — nhấn âm 2) và 'explain' (/ɪkˈspleɪn/).",
          "Ngữ pháp: Giữ đúng Câu điều kiện loại 2 cho tình huống giả định ở hiện tại ('If I were an inventor, I'd love to create...', 'it would be a really useful tool', tránh dùng 'will' ở vế chính).",
          "Ngữ pháp: Dùng cấu trúc 'have difficulty + V-ing' ('have difficulty understanding an English expression', tránh 'difficulty to understand') và 'ask + O + to V' ('ask it to explain the meaning and give me some examples')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu phát minh mong muốn - smart AI chatbot)",
                text: "I'd like to invent a smart AI chatbot that could help me with my daily tasks."
              },
              {
                label: "E (Ví dụ học tiếng Anh - explain the meaning & give examples)",
                text: "Nếu không hiểu một cách diễn đạt tiếng Anh nào đó thì nhờ nó giải thích nghĩa và đưa vài ví dụ."
              },
              {
                label: "Chốt đánh giá (would be very useful)",
                text: "I think it would be very useful."
              }
            ],
            modelAnswer:
              "<strong>I'd like to invent</strong> a <strong>smart AI chatbot</strong> that could <strong>help me with</strong> my <strong>daily tasks</strong>. For example, if I don't understand an <strong>English expression</strong>, I can ask it to <strong>explain the meaning</strong> and <strong>give me some examples</strong>. I think it <strong>would be very useful</strong>.",
            vocab: [
              {
                word: "I'd like to invent",
                ipa: "/aɪd laɪk tuː ɪnˈvent/",
                pos: "v. phr.",
                meaning: "tôi muốn phát minh ra",
                example: "<strong>I'd like to invent</strong> a helpful assistant for students."
              },
              {
                word: "smart AI chatbot",
                ipa: "/smɑːrt ˌeɪˈaɪ ˈtʃætbɒt/",
                pos: "n. phr.",
                meaning: "chatbot AI thông minh",
                example: "A <strong>smart AI chatbot</strong> can answer study questions instantly."
              },
              {
                word: "help me with",
                ipa: "/help miː wɪð/",
                pos: "v. phr.",
                meaning: "giúp tôi với việc gì",
                example: "Good digital tools can <strong>help me with</strong> my homework."
              },
              {
                word: "daily tasks",
                ipa: "/ˈdeɪli tæsks/",
                pos: "n. phr.",
                meaning: "các công việc hằng ngày",
                example: "I want an app that organizes all my <strong>daily tasks</strong>."
              },
              {
                word: "English expression",
                ipa: "/ˈɪŋɡlɪʃ ɪkˈspreʃn/",
                pos: "n. phr.",
                meaning: "cách diễn đạt trong tiếng Anh",
                example: "Whenever I see a new <strong>English expression</strong>, I write it down."
              },
              {
                word: "explain the meaning",
                ipa: "/ɪkˈspleɪn ðə ˈmiːnɪŋ/",
                pos: "v. phr.",
                meaning: "giải thích ý nghĩa",
                example: "The chatbot can quickly <strong>explain the meaning</strong> of hard words."
              },
              {
                word: "give me some examples",
                ipa: "/ɡɪv miː sʌm ɪɡˈzæmplz/",
                pos: "v. phr.",
                meaning: "cho tôi một vài ví dụ",
                example: "It can also <strong>give me some examples</strong> to practice in context."
              },
              {
                word: "would be very useful",
                ipa: "/wʊd bi ˈveri ˈjuːsfl/",
                pos: "v. phr.",
                meaning: "sẽ rất hữu ích",
                example: "Such an invention <strong>would be very useful</strong> for learners."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Câu điều kiện loại 2 - If I were an inventor, I'd love to create...)",
                text: "Tạo ra chatbot AI thông minh giúp giải quyết các vấn đề thường ngày và xử lý những công việc khó."
              },
              {
                label: "E (Ví dụ cụ thể - have difficulty understanding an English expression)",
                text: "Khi gặp khó khăn trong việc hiểu một cách diễn đạt tiếng Anh, chỉ cần nhờ nó giải thích nghĩa và cho vài ví dụ."
              },
              {
                label: "Chốt lý do (save me a lot of time + make my daily life much easier)",
                text: "Khẳng định đây sẽ là công cụ thực sự hữu ích vì giúp tiết kiệm nhiều thời gian và làm cuộc sống dễ dàng hơn nhiều."
              }
            ],
            modelAnswer:
              "<strong>If I were an inventor</strong>, <strong>I'd love to create</strong> a smart AI chatbot that could help me <strong>solve everyday problems</strong> and <strong>handle difficult tasks</strong>. For example, when I <strong>have difficulty understanding</strong> an English expression, I could <strong>simply ask it to</strong> explain the meaning and give me some examples. I think it would be a <strong>really useful tool</strong> because it could <strong>save me a lot of time</strong> and make my daily life much easier.",
            vocab: [
              {
                word: "if I were an inventor",
                ipa: "/ɪf aɪ wɜːr ən ɪnˈventər/",
                pos: "phr.",
                meaning: "nếu tôi là một nhà phát minh",
                example: "<strong>If I were an inventor</strong>, I would design tools that save time."
              },
              {
                word: "I'd love to create",
                ipa: "/aɪd lʌv tuː kriˈeɪt/",
                pos: "v. phr.",
                meaning: "tôi rất muốn tạo ra",
                example: "<strong>I'd love to create</strong> an app that makes learning fun."
              },
              {
                word: "solve everyday problems",
                ipa: "/sɒlv ˈevrideɪ ˈprɒbləmz/",
                pos: "v. phr.",
                meaning: "giải quyết các vấn đề thường ngày",
                example: "Good inventions always help people <strong>solve everyday problems</strong>."
              },
              {
                word: "handle difficult tasks",
                ipa: "/ˈhændl ˈdɪfɪkəlt tæsks/",
                pos: "v. phr.",
                meaning: "xử lý những công việc khó khăn",
                example: "AI tools can help workers <strong>handle difficult tasks</strong> faster."
              },
              {
                word: "have difficulty understanding",
                ipa: "/hæv ˈdɪfɪkəlti ˌʌndərˈstændɪŋ/",
                pos: "v. phr.",
                meaning: "gặp khó khăn trong việc hiểu",
                example: "When I <strong>have difficulty understanding</strong> grammar, I ask AI."
              },
              {
                word: "simply ask it to",
                ipa: "/ˈsɪmpli æsk ɪt tuː/",
                pos: "v. phr.",
                meaning: "chỉ cần yêu cầu/nhờ nó làm gì",
                example: "You can <strong>simply ask it to</strong> summarize a long article."
              },
              {
                word: "really useful tool",
                ipa: "/ˈriːəli ˈjuːsfl tuːl/",
                pos: "n. phr.",
                meaning: "công cụ thực sự hữu ích",
                example: "That chatbot would be a <strong>really useful tool</strong> for busy students."
              },
              {
                word: "save me a lot of time",
                ipa: "/seɪv miː ə lɑːt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm rất nhiều thời gian",
                example: "Getting instant explanations would <strong>save me a lot of time</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-fashion",
    number: "13",
    title: "Fashion",
    titleVi: "Thời trang",
    description: "Luyện 3 câu hỏi về thương hiệu quần áo thường mặc, xu hướng thời trang và vai trò với người trẻ.",
    questionsCount: 3,
    questions: [
      {
        id: "fashion_q1",
        num: 1,
        prompt: "What clothing brands do you usually wear? Why?",
        analysis: {
          questionType: "Câu hỏi thói quen kèm lý do ('What clothing brands do you usually wear? Why?'). Nêu thương hiệu quen thuộc (Uniqlo), kể lại lần đầu biết qua TikTok & xem đánh giá rồi chốt chất lượng hài lòng.",
          tense: "Hiện tại đơn giới thiệu thói quen ('usually wear') + Quá khứ đơn kể trải nghiệm lần đầu mua ('heard', 'caught', 'saw', 'decided', 'turned out', 'didn't regret').",
          length: "4 câu mạch lạc (B1 ~43 từ | B2 ~55 từ), tái sử dụng mượt khung kể chuyện xem review TikTok từ chủ đề Shopping."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết), 'stylish' (/ˈstaɪlɪʃ/ — vần /aɪ/), 'durable' (/ˈdʊrəbl/ — nhấn âm 1), 'several' (/ˈsevrəl/) và 'positive' (/ˈpɑːzətɪv/).",
          "Ngữ pháp: Chú ý dùng mệnh đề quan hệ không xác định có dấu phẩy (', which is a pretty well-known clothing brand', ', which were mostly positive'); dùng 'turned out to be + adj' ('turned out to be stylish and durable').",
          "Ngữ pháp: Sau 'a few' là danh từ đếm được số nhiều ('a few items', 'a few customer reviews'); giữ V-ing sau 'After' ('After reading / checking')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Thương hiệu thường mặc + Lý do)",
                text: "I usually wear Uniqlo clothes because they're nice and comfortable."
              },
              {
                label: "E (Lần đầu biết trên TikTok & đọc review)",
                text: "Biết đến hãng này lần đầu trên TikTok, đọc vài đánh giá khách hàng rồi quyết định mua vài món."
              },
              {
                label: "Kết quả (Luckily + happy with my purchase)",
                text: "May mắn là chất lượng khá tốt nên rất hài lòng với món đồ đã mua."
              }
            ],
            modelAnswer:
              "I usually wear <strong>Uniqlo clothes</strong> because they're <strong>nice and comfortable</strong>. I <strong>first heard about</strong> this brand on TikTok. <strong>After reading some customer reviews</strong>, I decided to <strong>buy a few items</strong>. <strong>Luckily</strong>, the <strong>quality was quite good</strong>, so I was <strong>happy with my purchase</strong>.",
            vocab: [
              {
                word: "Uniqlo clothes",
                ipa: "/ˈjuːnɪkloʊ kloʊðz/",
                pos: "n. phr.",
                meaning: "quần áo của hãng Uniqlo",
                example: "Many students love <strong>Uniqlo clothes</strong> for their simple style."
              },
              {
                word: "nice and comfortable",
                ipa: "/naɪs ænd ˈkʌmftəbl/",
                pos: "adj. phr.",
                meaning: "đẹp và thoải mái",
                example: "Cotton T-shirts feel really <strong>nice and comfortable</strong> in summer."
              },
              {
                word: "first heard about",
                ipa: "/fɜːrst hɜːrd əˈbaʊt/",
                pos: "v. phr.",
                meaning: "lần đầu nghe nói / biết tới",
                example: "I <strong>first heard about</strong> that local brand from a friend."
              },
              {
                word: "after reading some customer reviews",
                ipa: "/ˈæftər ˈriːdɪŋ sʌm ˈkʌstəmər rɪˈvjuːz/",
                pos: "phr.",
                meaning: "sau khi đọc một vài đánh giá của khách hàng",
                example: "<strong>After reading some customer reviews</strong>, I trusted the shop."
              },
              {
                word: "buy a few items",
                ipa: "/baɪ ə fjuː ˈaɪtəmz/",
                pos: "v. phr.",
                meaning: "mua một vài món đồ",
                example: "I went to the store to <strong>buy a few items</strong> for winter."
              },
              {
                word: "luckily",
                ipa: "/ˈlʌkɪli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Luckily</strong>, the size fit me perfectly on the first try."
              },
              {
                word: "quality was quite good",
                ipa: "/ˈkwɒləti wʌz kwaɪt ɡʊd/",
                pos: "phr.",
                meaning: "chất lượng khá tốt",
                example: "Even after many washes, the <strong>quality was quite good</strong>."
              },
              {
                word: "happy with my purchase",
                ipa: "/ˈhæpi wɪð maɪ ˈpɜːrtʃəs/",
                pos: "adj. phr.",
                meaning: "hài lòng với món đồ đã mua",
                example: "The fabric felt soft, so I was <strong>happy with my purchase</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Giới thiệu thương hiệu + mệnh đề quan hệ 'which')",
                text: "Hay mặc quần áo của Uniqlo, một thương hiệu thời trang khá nổi tiếng (pretty well-known clothing brand)."
              },
              {
                label: "E (Thu hút sự chú ý trên TikTok + kiểm tra đánh giá tích cực)",
                text: "Thấy vài quảng cáo trên TikTok nên bị thu hút; kiểm tra đánh giá khách hàng thấy đa phần tích cực thì quyết định mua."
              },
              {
                label: "Kết quả (turned out to be stylish and durable + didn't regret my decision)",
                text: "May mắn là quần áo hóa ra rất thời trang và bền nên không hối hận chút nào."
              }
            ],
            modelAnswer:
              "I usually wear clothes from Uniqlo, which is a <strong>pretty well-known clothing brand</strong>. It <strong>caught my attention</strong> because I saw <strong>several advertisements</strong> on TikTok. After checking a few customer reviews, which were <strong>mostly positive</strong>, I decided to buy them. <strong>Fortunately</strong>, the clothes <strong>turned out to be</strong> <strong>stylish and durable</strong>, so I <strong>didn't regret my decision</strong>.",
            vocab: [
              {
                word: "pretty well-known clothing brand",
                ipa: "/ˈprɪti ˌwel ˈnoʊn ˈkloʊðɪŋ brænd/",
                pos: "n. phr.",
                meaning: "thương hiệu quần áo khá nổi tiếng",
                example: "Uniqlo is a <strong>pretty well-known clothing brand</strong> in Vietnam."
              },
              {
                word: "caught my attention",
                ipa: "/kɔːt maɪ əˈtenʃn/",
                pos: "v. phr.",
                meaning: "thu hút sự chú ý của tôi",
                example: "Their neat jacket designs immediately <strong>caught my attention</strong>."
              },
              {
                word: "several advertisements",
                ipa: "/ˈsevrəl ˌædvərˈtaɪzmənts/",
                pos: "n. phr.",
                meaning: "một vài quảng cáo",
                example: "I saw <strong>several advertisements</strong> for the new collection online."
              },
              {
                word: "mostly positive",
                ipa: "/ˈmoʊstli ˈpɑːzətɪv/",
                pos: "adj. phr.",
                meaning: "phần lớn là tích cực",
                example: "The comments under the product post were <strong>mostly positive</strong>."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, the real shirt looked just like the pictures."
              },
              {
                word: "turned out to be",
                ipa: "/tɜːrnd aʊt tuː bi/",
                pos: "phr. v.",
                meaning: "hóa ra là, trở thành",
                example: "The jeans <strong>turned out to be</strong> much softer than I expected."
              },
              {
                word: "stylish and durable",
                ipa: "/ˈstaɪlɪʃ ænd ˈdʊrəbl/",
                pos: "adj. phr.",
                meaning: "thời trang và bền chắc",
                example: "I prefer clothes that are both <strong>stylish and durable</strong>."
              },
              {
                word: "didn't regret my decision",
                ipa: "/ˈdɪdnt rɪˈɡret maɪ dɪˈsɪʒn/",
                pos: "v. phr.",
                meaning: "không hối hận về quyết định của mình",
                example: "I wear that jacket every week, so I <strong>didn't regret my decision</strong>."
              }
            ]
          }
        }
      },
      {
        id: "fashion_q2",
        num: 2,
        prompt: "Do you often follow fashion trends?",
        analysis: {
          questionType: "Câu hỏi tần suất Yes/No ('Do you often follow fashion trends?'). Mở đầu tự nhiên bằng 'Not really', nêu gu ăn mặc đơn giản/thoải mái và điều kiện chỉ thử xu hướng nếu hợp phong cách cá nhân.",
          tense: "Hiện tại đơn ('prefer', 'choose', 'are', 'see', 'only try', 'suit').",
          length: "4 câu mạch lạc (B1 ~36 từ | B2 ~48 từ), tái sử dụng mượt lý do chọn Uniqlo từ câu 1."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'affordable' (/əˈfɔːrdəbl/ — nhấn âm 2), 'durable' (/ˈdʊrəbl/), 'trends' (/trendz/ — đủ âm cuối /dz/) và 'suit' (/suːt/ — KHÔNG đọc 'suýt').",
          "Ngữ pháp: Sau 'prefer + V-ing ... rather than + V-ing' cả hai vế đều dùng V-ing ('prefer wearing ... rather than following every fashion trend'); sau 'every' dùng danh từ số ít ('every fashion trend').",
          "Ngữ pháp: Chú ý động từ 'suit' không đi với giới từ ('if they suit my personal style', tránh 'suit with my style')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Trả lời tự nhiên - Not really + gu đơn giản)",
                text: "Not really. I prefer simple and comfortable clothes."
              },
              {
                label: "E (Thói quen mua Uniqlo - good quality & affordable)",
                text: "Thường mua đồ Uniqlo vì chất lượng tốt và giá cả khá phải chăng."
              },
              {
                label: "Chốt ý về xu hướng (see on TikTok, don't follow often)",
                text: "Thỉnh thoảng thấy xu hướng thời trang mới trên TikTok nhưng không chạy theo thường xuyên."
              }
            ],
            modelAnswer:
              "<strong>Not really</strong>. I prefer <strong>simple and comfortable clothes</strong>. I usually buy clothes from Uniqlo because they're <strong>good quality</strong> and <strong>quite affordable</strong>. Sometimes, I see new <strong>fashion trends</strong> on TikTok, but I <strong>don't follow them</strong> <strong>very often</strong>.",
            vocab: [
              {
                word: "not really",
                ipa: "/nɒt ˈriːəli/",
                pos: "phr.",
                meaning: "không hẳn vậy, không thường lắm",
                example: "<strong>Not really</strong>, I don't spend much time following new styles."
              },
              {
                word: "simple and comfortable clothes",
                ipa: "/ˈsɪmpl ænd ˈkʌmftəbl kloʊðz/",
                pos: "n. phr.",
                meaning: "quần áo đơn giản và thoải mái",
                example: "For everyday wear, I prefer <strong>simple and comfortable clothes</strong>."
              },
              {
                word: "good quality",
                ipa: "/ɡʊd ˈkwɒləti/",
                pos: "n. phr.",
                meaning: "chất lượng tốt",
                example: "I always check the fabric to make sure it is <strong>good quality</strong>."
              },
              {
                word: "quite affordable",
                ipa: "/kwaɪt əˈfɔːrdəbl/",
                pos: "adj. phr.",
                meaning: "giá khá phải chăng, vừa túi tiền",
                example: "Basic T-shirts from that shop are <strong>quite affordable</strong> for students."
              },
              {
                word: "fashion trends",
                ipa: "/ˈfæʃn trendz/",
                pos: "n. phr.",
                meaning: "các xu hướng thời trang",
                example: "New <strong>fashion trends</strong> change very quickly on social media."
              },
              {
                word: "don't follow them",
                ipa: "/doʊnt ˈfɑːloʊ ðem/",
                pos: "v. phr.",
                meaning: "không chạy theo chúng",
                example: "I enjoy looking at trends, but I <strong>don't follow them</strong> blindly."
              },
              {
                word: "very often",
                ipa: "/ˈveri ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "rất thường xuyên",
                example: "I don't buy trendy outfits <strong>very often</strong>."
              },
              {
                word: "usually buy",
                ipa: "/ˈjuːʒuəli baɪ/",
                pos: "v. phr.",
                meaning: "thường mua",
                example: "I <strong>usually buy</strong> basic items that never go out of style."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Not really + prefer wearing ... rather than following)",
                text: "Thích mặc đồ đơn giản, thoải mái hơn là chạy theo từng xu hướng thời trang."
              },
              {
                label: "E (well-known brands like Uniqlo + stylish, comfortable and durable)",
                text: "Thường chọn thương hiệu nổi tiếng như Uniqlo vì quần áo vừa thời trang, thoải mái lại bền."
              },
              {
                label: "Điều kiện thử xu hướng (suit my personal style)",
                text: "Thỉnh thoảng thấy trend trên TikTok nhưng chỉ thử nếu hợp với phong cách cá nhân."
              }
            ],
            modelAnswer:
              "Not really. I prefer <strong>wearing simple and comfortable clothes</strong> <strong>rather than</strong> <strong>following every fashion trend</strong>. I usually choose <strong>well-known brands</strong> like Uniqlo because their clothes are <strong>stylish, comfortable and durable</strong>. I sometimes see fashion trends on TikTok, but I <strong>only try them</strong> if they <strong>suit my personal style</strong>.",
            vocab: [
              {
                word: "wearing simple and comfortable clothes",
                ipa: "/ˈwerɪŋ ˈsɪmpl ænd ˈkʌmftəbl kloʊðz/",
                pos: "n. phr.",
                meaning: "việc mặc quần áo đơn giản và thoải mái",
                example: "I focus on <strong>wearing simple and comfortable clothes</strong> to class."
              },
              {
                word: "rather than",
                ipa: "/ˈræðər ðæn/",
                pos: "conj.",
                meaning: "hơn là, thay vì",
                example: "I choose practical outfits <strong>rather than</strong> flashy ones."
              },
              {
                word: "following every fashion trend",
                ipa: "/ˈfɑːloʊɪŋ ˈevri ˈfæʃn trend/",
                pos: "n. phr.",
                meaning: "chạy theo từng xu hướng thời trang",
                example: "<strong>Following every fashion trend</strong> can be quite expensive."
              },
              {
                word: "well-known brands",
                ipa: "/ˌwel ˈnoʊn brændz/",
                pos: "n. phr.",
                meaning: "các thương hiệu nổi tiếng",
                example: "Many shoppers trust <strong>well-known brands</strong> for consistent quality."
              },
              {
                word: "stylish, comfortable and durable",
                ipa: "/ˈstaɪlɪʃ ˈkʌmftəbl ænd ˈdʊrəbl/",
                pos: "adj. phr.",
                meaning: "thời trang, thoải mái và bền chắc",
                example: "Good everyday clothes should be <strong>stylish, comfortable and durable</strong>."
              },
              {
                word: "only try them",
                ipa: "/ˈoʊnli traɪ ðem/",
                pos: "v. phr.",
                meaning: "chỉ thử chúng",
                example: "When new colors become popular, I <strong>only try them</strong> if I like them."
              },
              {
                word: "suit my personal style",
                ipa: "/suːt maɪ ˈpɜːrsənl staɪl/",
                pos: "v. phr.",
                meaning: "phù hợp với phong cách cá nhân của tôi",
                example: "I prefer minimalist shirts because they <strong>suit my personal style</strong>."
              },
              {
                word: "personal style",
                ipa: "/ˈpɜːrsənl staɪl/",
                pos: "n. phr.",
                meaning: "phong cách cá nhân",
                example: "Knowing your own <strong>personal style</strong> makes shopping easier."
              }
            ]
          }
        }
      },
      {
        id: "fashion_q3",
        num: 3,
        prompt: "Do you think fashion is important for young people? Why or why not?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think fashion is important... Why or why not?'). Khẳng định vai trò tích cực của ăn mặc gọn gàng, nêu ví dụ rồi cân bằng lại quan điểm về giá cả.",
          tense: "Hiện tại đơn ('plays', 'helps', 'choose', 'are', 'don't think').",
          length: "3–4 câu mạch lạc (B1 ~38 từ | B2 ~64 từ), tư duy cân bằng giữa chỉn chu và không cần đắt tiền."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'impression' (/ɪmˈpreʃn/ — nhấn âm 2), 'tidy' (/ˈtaɪdi/ — vần /aɪ/), 'confident' (/ˈkɒnfɪdənt/) và 'expensive' (/ɪkˈspensɪv/ — nhấn âm 2).",
          "Ngữ pháp: Dùng cấu trúc 'help + O + V nguyên mẫu' nối chuỗi 3 động từ ('helps them look neat and tidy, feel more confident and make a good impression on others'); nhớ giới từ 'on' trong 'make a good impression on others'.",
          "Ngữ pháp: Dùng V-ing làm chủ ngữ so sánh ('looking neat and tidy is more important than wearing expensive clothes' — chia động từ số ít 'is')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Khẳng định + lợi ích tự tin, ưa nhìn)",
                text: "Yes, definitely. Fashion helps young people look good and feel more confident."
              },
              {
                label: "E (Ví dụ mặc đồ đơn giản, thời trang từ Uniqlo)",
                text: "Chẳng hạn họ có thể mặc quần áo đơn giản và thời trang từ các hãng như Uniqlo."
              },
              {
                label: "Chốt quan điểm cân bằng (neat and tidy > expensive clothes)",
                text: "Nhấn mạnh ăn mặc gọn gàng, ngăn nắp quan trọng hơn là mặc đồ đắt tiền."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. Fashion helps <strong>young people</strong> <strong>look good</strong> and <strong>feel more confident</strong>. For example, they can wear <strong>simple and stylish clothes</strong> from brands like Uniqlo. I think <strong>looking neat and tidy</strong> is <strong>more important than</strong> wearing <strong>expensive clothes</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, dressing well matters a lot for students."
              },
              {
                word: "young people",
                ipa: "/jʌŋ ˈpiːpl/",
                pos: "n. phr.",
                meaning: "những người trẻ, giới trẻ",
                example: "Fashion is a fun way for <strong>young people</strong> to express themselves."
              },
              {
                word: "look good",
                ipa: "/lʊk ɡʊd/",
                pos: "v. phr.",
                meaning: "trông đẹp, ưa nhìn",
                example: "Well-fitting clothes help anyone <strong>look good</strong> effortlessly."
              },
              {
                word: "feel more confident",
                ipa: "/fiːl mɔːr ˈkɒnfɪdənt/",
                pos: "v. phr.",
                meaning: "cảm thấy tự tin hơn",
                example: "Wearing a neat outfit makes me <strong>feel more confident</strong> in class."
              },
              {
                word: "simple and stylish clothes",
                ipa: "/ˈsɪmpl ænd ˈstaɪlɪʃ kloʊðz/",
                pos: "n. phr.",
                meaning: "quần áo đơn giản và thời trang",
                example: "Students can easily find <strong>simple and stylish clothes</strong> today."
              },
              {
                word: "looking neat and tidy",
                ipa: "/ˈlʊkɪŋ niːt ænd ˈtaɪdi/",
                pos: "n. phr.",
                meaning: "việc trông gọn gàng và chỉnh tề",
                example: "<strong>Looking neat and tidy</strong> creates a good feeling for others."
              },
              {
                word: "more important than",
                ipa: "/mɔːr ɪmˈpɔːrtnt ðæn/",
                pos: "adj. phr.",
                meaning: "quan trọng hơn là",
                example: "Comfort is often <strong>more important than</strong> high prices."
              },
              {
                word: "expensive clothes",
                ipa: "/ɪkˈspensɪv kloʊðz/",
                pos: "n. phr.",
                meaning: "quần áo đắt tiền",
                example: "You don't need <strong>expensive clothes</strong> to look nice."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (plays an important role + 3 lợi ích song song)",
                text: "Thời trang đóng vai trò quan trọng vì giúp người trẻ trông gọn gàng, tự tin hơn và tạo ấn tượng tốt với người khác."
              },
              {
                label: "E (Ví dụ chọn thương hiệu như Uniqlo)",
                text: "Nhiều bạn trẻ chọn đồ từ các hãng nổi tiếng như Uniqlo vì thời trang, thoải mái và bền."
              },
              {
                label: "Cân bằng quan điểm (However + don't have to wear expensive clothes)",
                text: "Tuy nhiên không nhất thiết phải mặc đồ đắt tiền mới trông đẹp."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think fashion <strong>plays an important role</strong> in <strong>young people's lives</strong> because it helps them <strong>look neat and tidy</strong>, feel more confident and <strong>make a good impression on others</strong>. For example, many young people <strong>choose to wear</strong> clothes from <strong>well-known brands</strong> like Uniqlo because they're <strong>stylish, comfortable and durable</strong>. However, I don't think they <strong>have to wear expensive clothes</strong> to look good.",
            vocab: [
              {
                word: "plays an important role",
                ipa: "/pleɪz ən ɪmˈpɔːrtnt roʊl/",
                pos: "v. phr.",
                meaning: "đóng một vai trò quan trọng",
                example: "Appearance often <strong>plays an important role</strong> at job interviews."
              },
              {
                word: "young people's lives",
                ipa: "/jʌŋ ˈpiːplz laɪvz/",
                pos: "n. phr.",
                meaning: "cuộc sống của giới trẻ",
                example: "Social media and fashion have a big influence on <strong>young people's lives</strong>."
              },
              {
                word: "look neat and tidy",
                ipa: "/lʊk niːt ænd ˈtaɪdi/",
                pos: "v. phr.",
                meaning: "trông gọn gàng, ngăn nắp",
                example: "Ironed shirts help students <strong>look neat and tidy</strong> at school."
              },
              {
                word: "make a good impression on others",
                ipa: "/meɪk ə ɡʊd ɪmˈpreʃn ɒn ˈʌðərz/",
                pos: "v. phr.",
                meaning: "tạo ấn tượng tốt với người khác",
                example: "Dressing appropriately helps you <strong>make a good impression on others</strong>."
              },
              {
                word: "choose to wear",
                ipa: "/tʃuːz tuː wer/",
                pos: "v. phr.",
                meaning: "lựa chọn mặc",
                example: "Many graduates <strong>choose to wear</strong> simple outfits to interviews."
              },
              {
                word: "well-known brands",
                ipa: "/ˌwel ˈnoʊn brændz/",
                pos: "n. phr.",
                meaning: "các thương hiệu nổi tiếng",
                example: "Young shoppers often pick basic items from <strong>well-known brands</strong>."
              },
              {
                word: "stylish, comfortable and durable",
                ipa: "/ˈstaɪlɪʃ ˈkʌmftəbl ænd ˈdʊrəbl/",
                pos: "adj. phr.",
                meaning: "thời trang, thoải mái và bền chắc",
                example: "Good everyday wear should be <strong>stylish, comfortable and durable</strong>."
              },
              {
                word: "have to wear expensive clothes",
                ipa: "/hæv tuː wer ɪkˈspensɪv kloʊðz/",
                pos: "v. phr.",
                meaning: "phải mặc quần áo đắt tiền",
                example: "People don't <strong>have to wear expensive clothes</strong> to feel confident."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-competitions",
    number: "23",
    title: "Competitions",
    titleVi: "Các cuộc thi",
    description: "Luyện 3 câu hỏi về cuộc thi gần nhất bạn tham gia, cảm xúc khi thi và mức độ phổ biến ở địa phương.",
    questionsCount: 3,
    questions: [
      {
        id: "competitions_q1",
        num: 1,
        prompt: "When was the last time you took part in a competition?",
        analysis: {
          questionType: "Câu hỏi trải nghiệm quá khứ ('When was the last time you took part in a competition?'). Gắn với sự kiện ai cũng có thể kể mượt (kỳ thi tuyển sinh đại học quốc gia), nêu mức độ cạnh tranh gay gắt, điểm chuẩn cao (26/30), áp lực, nỗ lực ôn thi rồi chốt kết quả trúng tuyển.",
          tense: "Quá khứ đơn xuyên suốt câu chuyện ('was', 'took / attended', 'had to compete', 'needed / was', 'studied / put', 'paid off', 'got admitted') kết hợp Hiện tại hoàn thành nhấn mạnh ('one of the most competitive competitions I've ever had').",
          length: "5 câu mạch lạc (B1 ~89 từ | B2 ~109 từ), liên kết trực tiếp với cốt truyện kỳ thi đại học ở chủ đề 22 (Success)."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'competitive' (/kəmˈpetətɪv/ — nhấn âm 2), 'compete' (/kəmˈpiːt/ — nhấn âm 2), 'millions' (/ˈmɪljənz/), 'major' (/ˈmeɪdʒər/), 'pressure' (/ˈpreʃər/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
          "Ngữ pháp: Dùng 'one of the most + adj + danh từ số nhiều + I've ever had' ('one of the most competitive competitions I've ever had') và giới từ 'with' sau 'compete' ('compete with millions of students').",
          "Ngữ pháp: Dùng V-ing sau giới từ 'for' ('the bar for getting into my chosen major') và giữ mệnh đề quan hệ không xác định ', which is...' giữa hai dấu phẩy."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + Mức độ cạnh tranh (national university entrance exam + compete with millions)",
                text: "Lần gần nhất tham gia cuộc thi là kỳ thi tuyển sinh đại học quốc gia — rất cạnh tranh vì phải thi cùng hàng triệu học sinh cả nước."
              },
              {
                label: "Mục tiêu & Áp lực (26/30 points + chosen major + under a lot of pressure → studied very hard)",
                text: "Cần khoảng 26/30 điểm để vào ngành Sư phạm tiếng Anh, chịu nhiều áp lực nên đã học rất chăm chỉ để chuẩn bị."
              },
              {
                label: "Kết quả (Luckily, hard work paid off → got into my dream university)",
                text: "May mắn là mọi công sức cuối cùng đã được đền đáp và mình đã đậu vào trường đại học mơ ước."
              }
            ],
            modelAnswer:
              "The last time I took part in a competition was when I took the <strong>national university entrance exam</strong>. It was <strong>very competitive</strong> because I had to <strong>compete with</strong> millions of students <strong>across the country</strong>. Besides, I needed around 26 out of 30 points to get into my <strong>chosen major</strong>, which is English Language Teacher Education. I was <strong>under a lot of pressure</strong> at the time, so I studied very hard to <strong>prepare for the exam</strong>. Luckily, all my hard work <strong>paid off in the end</strong>, and I got into my dream university.",
            vocab: [
              {
                word: "national university entrance exam",
                ipa: "/ˈnæʃnəl ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học quốc gia",
                example: "Taking the <strong>national university entrance exam</strong> was a huge turning point for me."
              },
              {
                word: "very competitive",
                ipa: "/ˈveri kəmˈpetətɪv/",
                pos: "adj. phr.",
                meaning: "rất mang tính cạnh tranh",
                example: "Getting into a top university is always <strong>very competitive</strong>."
              },
              {
                word: "compete with",
                ipa: "/kəmˈpiːt wɪð/",
                pos: "v. phr.",
                meaning: "cạnh tranh với, thi đấu với",
                example: "In that contest, I had to <strong>compete with</strong> strong students from other provinces."
              },
              {
                word: "across the country",
                ipa: "/əˈkrɔːs ðə ˈkʌntri/",
                pos: "prep. phr.",
                meaning: "trên khắp cả nước",
                example: "Students <strong>across the country</strong> take the exam on the same days."
              },
              {
                word: "chosen major",
                ipa: "/ˈtʃoʊzn ˈmeɪdʒər/",
                pos: "n. phr.",
                meaning: "chuyên ngành đã chọn",
                example: "I worked extra hard to get into my <strong>chosen major</strong>."
              },
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu rất nhiều áp lực",
                example: "Many Grade 12 students feel <strong>under a lot of pressure</strong> before exams."
              },
              {
                word: "prepare for the exam",
                ipa: "/prɪˈper fɔːr ði ɪɡˈzæm/",
                pos: "v. phr.",
                meaning: "ôn tập / chuẩn bị cho kỳ thi",
                example: "We spent months solving past papers to <strong>prepare for the exam</strong>."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp",
                example: "All those late study nights really <strong>paid off in the end</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + So sánh nhất (attended + one of the most competitive competitions I've ever had)",
                text: "Lần gần nhất tham gia cuộc thi là kỳ thi tuyển sinh đại học quốc gia — một trong những kỳ thi cạnh tranh khốc liệt nhất từng trải qua."
              },
              {
                label: "Mức điểm chuẩn & Nỗ lực (the bar for getting into + under a lot of pressure → put effort into studies)",
                text: "Mức điểm đầu vào ngành Sư phạm tiếng Anh khá cao (khoảng 26/30); chịu nhiều áp lực nên đã dồn sức ôn tập hết mình."
              },
              {
                label: "Kết quả (Fortunately, eventually paid off → got admitted to my first-choice university)",
                text: "May mắn là mọi nỗ lực cuối cùng được đền đáp và đã trúng tuyển trường đại học nguyện vọng 1."
              }
            ],
            modelAnswer:
              "The last time I took part in a competition was when I <strong>attended</strong> the national university entrance exam. I'd say it was <strong>one of the most competitive</strong> competitions I've ever had because I had to compete with millions of students across the country. Besides, <strong>the bar for getting into</strong> my chosen major, which is English Language Teacher Education, was <strong>quite high</strong>, at around 26 out of 30. I was under a lot of pressure at the time, so I <strong>put a lot of effort into</strong> my studies and <strong>tried my best</strong> to prepare for the exam. Fortunately, all my hard work <strong>eventually paid off</strong>, and I finally <strong>got admitted to my first-choice university</strong>.",
            vocab: [
              {
                word: "attended",
                ipa: "/əˈtendɪd/",
                pos: "v.",
                meaning: "đã tham dự",
                example: "Thousands of candidates <strong>attended</strong> the national contest that year."
              },
              {
                word: "one of the most competitive",
                ipa: "/wʌn əv ðə moʊst kəmˈpetətɪv/",
                pos: "phr.",
                meaning: "một trong những ... cạnh tranh nhất",
                example: "Medicine is <strong>one of the most competitive</strong> majors in Vietnam."
              },
              {
                word: "the bar for getting into",
                ipa: "/ðə bɑːr fɔːr ˈɡetɪŋ ˈɪntuː/",
                pos: "n. phr.",
                meaning: "mức chuẩn / ngưỡng yêu cầu để vào",
                example: "<strong>The bar for getting into</strong> top public universities keeps rising."
              },
              {
                word: "quite high",
                ipa: "/kwaɪt haɪ/",
                pos: "adj. phr.",
                meaning: "khá cao",
                example: "The admission score for that program was <strong>quite high</strong> last year."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "đặt rất nhiều nỗ lực vào",
                example: "She <strong>put a lot of effort into</strong> improving her writing skills."
              },
              {
                word: "tried my best",
                ipa: "/traɪd maɪ best/",
                pos: "v. phr.",
                meaning: "đã cố gắng hết sức mình",
                example: "Even though I felt nervous, I <strong>tried my best</strong> on test day."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "Months of disciplined revision <strong>eventually paid off</strong>."
              },
              {
                word: "got admitted to my first-choice university",
                ipa: "/ɡɑːt ədˈmɪtɪd tuː maɪ fɜːrst tʃɔɪs ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "được nhận vào trường đại học nguyện vọng 1",
                example: "My whole family celebrated when I <strong>got admitted to my first-choice university</strong>."
              }
            ]
          }
        }
      },
      {
        id: "competitions_q2",
        num: 2,
        prompt: "What was the competition about, and how did you feel?",
        analysis: {
          questionType: "Câu hỏi nối tiếp 2 vế về nội dung cuộc thi và cảm xúc ('What was the competition about, and how did you feel?'). Dùng câu chuyển mượt 'As I mentioned earlier' để tránh lặp ý gượng, nêu rõ cảm giác căng thẳng/áp lực kèm 2 lý do, rồi chốt nỗ lực và kết quả tích cực.",
          tense: "Quá khứ đơn xuyên suốt ('mentioned', 'was', 'felt', 'had to compete', 'needed', 'paid off').",
          length: "5 câu mạch lạc (B1 ~58 từ | B2 ~76 từ), tái sử dụng toàn bộ cụm cốt lõi từ Câu 1."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'mentioned' (/ˈmenʃnd/ — đuôi /d/), 'earlier' (/ˈɜːrliər/), 'stressed' (/strest/ — 1 âm tiết, đuôi /t/), 'extremely' (/ɪkˈstriːmli/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
          "Ngữ pháp: Dùng tính từ đuôi '-ed' cho cảm xúc người ('I felt really stressed', tránh 'felt stressful') và giới từ 'under' trong 'under a lot of pressure'.",
          "Ngữ pháp: Chú ý trật tự mạo từ sau 'quite' ('quite a high score', không nói 'a quite high score') và dấu phẩy sau từ nối 'Therefore,'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "Chuyển ý (As I mentioned earlier → national university entrance exam)",
                text: "Như đã đề cập trước đó, đó là kỳ thi tuyển sinh đại học quốc gia."
              },
              {
                label: "Cảm xúc & 2 lý do (felt really stressed + compete with many students + quite a high score)",
                text: "Cảm thấy rất căng thẳng vì phải cạnh tranh với nhiều học sinh cả nước và cần điểm khá cao để vào ngành đã chọn."
              },
              {
                label: "Nỗ lực & Kết quả (study very hard → Luckily, paid off in the end)",
                text: "Phải học rất chăm để vào đại học mơ ước; may mắn là cuối cùng công sức đã được đền đáp."
              }
            ],
            modelAnswer:
              "<strong>As I mentioned earlier</strong>, it was the <strong>national university entrance exam</strong>. I <strong>felt really stressed</strong> because I had to <strong>compete with</strong> many students <strong>across the country</strong>. Besides, I needed quite a high score to get into my <strong>chosen major</strong>. I had to <strong>study very hard</strong> to get into my dream university. Luckily, all my hard work <strong>paid off in the end</strong>.",
            vocab: [
              {
                word: "As I mentioned earlier",
                ipa: "/æz aɪ ˈmenʃnd ˈɜːrliər/",
                pos: "phr.",
                meaning: "như tôi đã đề cập trước đó",
                example: "<strong>As I mentioned earlier</strong>, that exam was the toughest test I've taken."
              },
              {
                word: "national university entrance exam",
                ipa: "/ˈnæʃnəl ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học quốc gia",
                example: "The <strong>national university entrance exam</strong> takes place every summer."
              },
              {
                word: "felt really stressed",
                ipa: "/felt ˈriːəli strest/",
                pos: "v. phr.",
                meaning: "cảm thấy thật sự căng thẳng",
                example: "I <strong>felt really stressed</strong> during the week before the test."
              },
              {
                word: "compete with",
                ipa: "/kəmˈpiːt wɪð/",
                pos: "v. phr.",
                meaning: "cạnh tranh với",
                example: "Applicants have to <strong>compete with</strong> thousands of other candidates."
              },
              {
                word: "across the country",
                ipa: "/əˈkrɔːs ðə ˈkʌntri/",
                pos: "prep. phr.",
                meaning: "trên khắp cả nước",
                example: "High schoolers <strong>across the country</strong> prepare for this test."
              },
              {
                word: "chosen major",
                ipa: "/ˈtʃoʊzn ˈmeɪdʒər/",
                pos: "n. phr.",
                meaning: "ngành học đã chọn",
                example: "You need strong English scores for my <strong>chosen major</strong>."
              },
              {
                word: "study very hard",
                ipa: "/ˈstʌdi ˈveri hɑːrd/",
                pos: "v. phr.",
                meaning: "học tập rất chăm chỉ",
                example: "I had to <strong>study very hard</strong> to improve my weak subjects."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp",
                example: "Staying focused for a whole year <strong>paid off in the end</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "Chuyển ý + Cảm xúc & Lý do 1 (As I mentioned earlier + felt stressed & under a lot of pressure)",
                text: "Như đã nói ở trên, đó là kỳ thi đại học quốc gia; cảm thấy rất căng thẳng và chịu nhiều áp lực vì cạnh tranh với quá nhiều học sinh."
              },
              {
                label: "Lý do 2 (Another reason was that the bar for getting into my chosen major was quite high)",
                text: "Một lý do nữa là mức điểm chuẩn vào ngành đã chọn khá cao."
              },
              {
                label: "Hành động & Kết quả (Therefore, work extremely hard + put effort → Fortunately, eventually paid off)",
                text: "Vì vậy phải học cực kỳ chăm chỉ để vào đại học nguyện vọng 1; may mắn là nỗ lực cuối cùng cũng được đền đáp."
              }
            ],
            modelAnswer:
              "As I mentioned earlier, it was the national university entrance exam. I felt really stressed and was <strong>under a lot of pressure</strong> at the time because I had to compete with so many students across the country. <strong>Another reason was that</strong> <strong>the bar for getting into</strong> my chosen major was quite high. Therefore, I had to <strong>work extremely hard</strong> and <strong>put a lot of effort into</strong> my studies to get into my <strong>first-choice university</strong>. <strong>Fortunately</strong>, all my hard work <strong>eventually paid off</strong>.",
            vocab: [
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu rất nhiều áp lực",
                example: "I was <strong>under a lot of pressure</strong> to achieve a top score."
              },
              {
                word: "another reason was that",
                ipa: "/əˈnʌðər ˈriːzn wəz ðæt/",
                pos: "phr.",
                meaning: "một lý do khác là...",
                example: "<strong>Another reason was that</strong> my parents had high hopes for me."
              },
              {
                word: "the bar for getting into",
                ipa: "/ðə bɑːr fɔːr ˈɡetɪŋ ˈɪntuː/",
                pos: "n. phr.",
                meaning: "ngưỡng điểm / mức chuẩn để vào",
                example: "<strong>The bar for getting into</strong> teacher training programs was very competitive."
              },
              {
                word: "work extremely hard",
                ipa: "/wɜːrk ɪkˈstriːmli hɑːrd/",
                pos: "v. phr.",
                meaning: "làm việc / học tập cực kỳ chăm chỉ",
                example: "Candidates must <strong>work extremely hard</strong> to stand out."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "dồn nhiều công sức vào",
                example: "I <strong>put a lot of effort into</strong> revising every chapter thoroughly."
              },
              {
                word: "first-choice university",
                ipa: "/fɜːrst tʃɔɪs ˌjuːnɪˈvɜːrsəti/",
                pos: "n. phr.",
                meaning: "trường đại học nguyện vọng 1",
                example: "Getting into my <strong>first-choice university</strong> felt like a dream come true."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, I stayed calm and finished all sections on time."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "All those hours of solving practice tests <strong>eventually paid off</strong>."
              }
            ]
          }
        }
      },
      {
        id: "competitions_q3",
        num: 3,
        prompt: "Are competitions popular in your area? Why or why not?",
        analysis: {
          questionType: "Câu hỏi xã hội Yes/No kèm lý do ('Are competitions popular in your area? Why or why not?'). Khẳng định phổ biến ở học sinh/giới trẻ, nêu ví dụ trường học trong khu phố tổ chức đa dạng cuộc thi (học thuật đến thể thao) rồi giải thích động lực tham gia (giải thưởng, thể hiện tài năng, được công nhận).",
          tense: "Hiện tại đơn diễn tả thực trạng và thói quen chung ('are', 'organise', 'take part in / tend to attract', 'offer', 'give').",
          length: "4 câu mạch lạc (B1 ~56 từ | B2 ~65 từ), dùng cấu trúc rút gọn 'ranging from ... to ...' và collocation 'attract a lot of participants', 'gain recognition' ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'neighbourhood' (/ˈneɪbərhʊd/), 'organise' (/ˈɔːrɡənaɪz/), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3), 'participants' (/pɑːrˈtɪsɪpənts/ — nhấn âm 2) và 'recognition' (/ˌrekəɡˈnɪʃn/ — nhấn âm 3).",
          "Ngữ pháp: Dùng cấu trúc 'ranging from A to B' (có V-ing 'ranging' và giới từ 'to') và giữ 3 động từ song song ('win..., show... and receive...' hoặc 'offer... and give...').",
          "Ngữ pháp: 'recognition' là danh từ không đếm được nên không thêm 'a' hay '-s' ('receive/gain recognition from others', không nói 'a recognition')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Yes, definitely + quite popular among students and young people)",
                text: "Khẳng định các cuộc thi khá phổ biến ở thành phố mình, đặc biệt trong học sinh và người trẻ."
              },
              {
                label: "E (schools in my neighbourhood organise academic contests & sports competitions)",
                text: "Ví dụ nhiều trường trong khu phố tổ chức đa dạng cuộc thi mỗi năm như thi học thuật và thi thể thao."
              },
              {
                label: "R (win valuable prizes, show their talents and receive recognition from others)",
                text: "Nhiều người tham gia vì có thể thắng giải thưởng giá trị, thể hiện tài năng và nhận được sự công nhận từ mọi người."
              }
            ],
            modelAnswer:
              "Yes, definitely. Competitions are <strong>quite popular</strong> in my city, especially among students and young people. For example, many schools <strong>in my neighbourhood</strong> <strong>organise</strong> different kinds of competitions every year, such as <strong>academic contests</strong> and sports competitions. Many people <strong>take part in</strong> these competitions because they can <strong>win valuable prizes</strong>, <strong>show their talents</strong> and <strong>receive recognition</strong> from others.",
            vocab: [
              {
                word: "quite popular",
                ipa: "/kwaɪt ˈpɑːpjələr/",
                pos: "adj. phr.",
                meaning: "khá phổ biến",
                example: "English speaking contests are <strong>quite popular</strong> among university students."
              },
              {
                word: "in my neighbourhood",
                ipa: "/ɪn maɪ ˈneɪbərhʊd/",
                pos: "prep. phr.",
                meaning: "trong khu phố / khu vực tôi sống",
                example: "Schools <strong>in my neighbourhood</strong> often hold weekend events."
              },
              {
                word: "organise",
                ipa: "/ˈɔːrɡənaɪz/",
                pos: "v.",
                meaning: "tổ chức",
                example: "Student clubs <strong>organise</strong> singing and dancing contests every spring."
              },
              {
                word: "academic contests",
                ipa: "/ˌækəˈdemɪk ˈkɑːntests/",
                pos: "n. phr.",
                meaning: "các cuộc thi học thuật",
                example: "Top learners enjoy joining math and English <strong>academic contests</strong>."
              },
              {
                word: "take part in",
                ipa: "/teɪk pɑːrt ɪn/",
                pos: "v. phr.",
                meaning: "tham gia vào",
                example: "Hundreds of students <strong>take part in</strong> the annual sports day."
              },
              {
                word: "win valuable prizes",
                ipa: "/wɪn ˈvæljuəbl ˈpraɪzɪz/",
                pos: "v. phr.",
                meaning: "giành những giải thưởng giá trị",
                example: "Competitors work hard hoping to <strong>win valuable prizes</strong>."
              },
              {
                word: "show their talents",
                ipa: "/ʃoʊ ðer ˈtælənts/",
                pos: "v. phr.",
                meaning: "thể hiện tài năng của họ",
                example: "School stages let young people <strong>show their talents</strong> confidently."
              },
              {
                word: "receive recognition",
                ipa: "/rɪˈsiːv ˌrekəɡˈnɪʃn/",
                pos: "v. phr.",
                meaning: "nhận được sự công nhận",
                example: "Winners feel proud when they <strong>receive recognition</strong> from teachers."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Yes, definitely + pretty common among students and young people)",
                text: "Các cuộc thi khá phổ biến ở thành phố mình, đặc biệt trong giới học sinh và người trẻ."
              },
              {
                label: "E (schools organise different kinds of competitions, ranging from academic contests to sporting events)",
                text: "Hằng năm nhiều trường trong khu phố tổ chức đa dạng cuộc thi, trải dài từ học thuật đến sự kiện thể thao."
              },
              {
                label: "R (tend to attract a lot of participants + offer attractive prizes + show talents & gain recognition)",
                text: "Thu hút đông đảo thí sinh vì có giải thưởng hấp dẫn và mang lại cơ hội thể hiện tài năng, được mọi người công nhận."
              }
            ],
            modelAnswer:
              "Yes, definitely. Competitions are <strong>pretty common</strong> in my city, especially among students and young people. For example, every year, many schools in my neighbourhood organise different kinds of competitions, <strong>ranging from</strong> academic contests to <strong>sporting events</strong>. These competitions <strong>tend to</strong> <strong>attract a lot of participants</strong>, probably because they <strong>offer attractive prizes</strong> and <strong>give people a chance</strong> to show their talents and <strong>gain recognition</strong> from others.",
            vocab: [
              {
                word: "pretty common",
                ipa: "/ˈprɪti ˈkɑːmən/",
                pos: "adj. phr.",
                meaning: "khá phổ biến, thường thấy",
                example: "Online quizzes and debate contests are <strong>pretty common</strong> nowadays."
              },
              {
                word: "ranging from",
                ipa: "/ˈreɪndʒɪŋ frʌm/",
                pos: "v. phr.",
                meaning: "trải dài từ ... (đến ...)",
                example: "The festival includes activities <strong>ranging from</strong> art contests to music shows."
              },
              {
                word: "sporting events",
                ipa: "/ˈspɔːrtɪŋ ɪˈvents/",
                pos: "n. phr.",
                meaning: "các sự kiện / giải đấu thể thao",
                example: "Local <strong>sporting events</strong> bring students from different schools together."
              },
              {
                word: "tend to",
                ipa: "/tend tuː/",
                pos: "v. phr.",
                meaning: "có xu hướng, thường hay",
                example: "Well-organised contests <strong>tend to</strong> receive strong community support."
              },
              {
                word: "attract a lot of participants",
                ipa: "/əˈtrækt ə lɑːt əv pɑːrˈtɪsɪpənts/",
                pos: "v. phr.",
                meaning: "thu hút rất nhiều người tham gia",
                example: "City marathons <strong>attract a lot of participants</strong> every weekend."
              },
              {
                word: "offer attractive prizes",
                ipa: "/ˈɔːfər əˈtræktɪv ˈpraɪzɪz/",
                pos: "v. phr.",
                meaning: "đưa ra những giải thưởng hấp dẫn",
                example: "Sponsors often <strong>offer attractive prizes</strong> like scholarships and laptops."
              },
              {
                word: "give people a chance",
                ipa: "/ɡɪv ˈpiːpl ə tʃæns/",
                pos: "v. phr.",
                meaning: "mang lại cho mọi người cơ hội",
                example: "Public contests <strong>give people a chance</strong> to test their abilities."
              },
              {
                word: "gain recognition",
                ipa: "/ɡeɪn ˌrekəɡˈnɪʃn/",
                pos: "v. phr.",
                meaning: "đạt được sự công nhận / ghi nhận",
                example: "Young artists enter competitions to <strong>gain recognition</strong> for their work."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-happiness",
    number: "25",
    title: "Happiness",
    titleVi: "Hạnh phúc & Tinh thần tích cực",
    description: "Luyện 3 câu hỏi về sự vui vẻ trong cuộc sống, điều làm bạn hạnh phúc và tầm quan trọng của thái độ tích cực.",
    questionsCount: 3,
    questions: [
      {
        id: "happiness_q1",
        num: 1,
        prompt: "Do you think you are an easily happy person? Why?",
        analysis: {
          questionType: "Câu hỏi tự đánh giá tính cách Yes/No kèm lý do ('Do you think you are an easily happy person? Why?'). Trả lời chân thực 'Not really' vì hay đặt mục tiêu/tiêu chuẩn cao cho bản thân, lấy ví dụ chọn ngành điểm cao hồi cấp 3 rồi chốt bài học đang tập trân trọng những gì mình đang có.",
          tense: "Hiện tại đơn cho tính cách ('I'm quite demanding', 'tend to set', 'makes') + Quá khứ đơn cho ví dụ cấp 3 ('chose', 'required', 'was') + Hiện tại tiếp diễn cho sự thay đổi ('I'm trying / learning to appreciate').",
          length: "4–5 câu mạch lạc (B1 ~68 từ | B2 ~92 từ), nổi bật với cụm thành ngữ B2 'demanding of myself', 'set the bar high', 'rather than constantly focusing on'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'demanding' (/dɪˈmændɪŋ/ — nhấn âm 2), 'required' (/rɪˈkwaɪərd/), 'expectations' (/ˌekspekˈteɪʃnz/ — nhấn âm 3), 'satisfied' (/ˈsætɪsfaɪd/) và 'appreciate' (/əˈpriːʃieɪt/ — nhấn âm 2).",
          "Ngữ pháp: Dùng giới từ 'of' trong 'demanding of myself' và 'high expectations of myself', giới từ 'with' sau 'satisfied' ('feel satisfied with what I've achieved').",
          "Ngữ pháp: Dùng V-ing sau 'instead of' và 'rather than' ('instead of always thinking about...', 'rather than constantly focusing on...') và giữ 'it' trong 'makes it difficult for me to feel satisfied'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Not really + set high goals for myself → not always easy to feel happy)",
                text: "Không hẳn vậy vì thường đặt mục tiêu cao cho bản thân nên không phải lúc nào cũng dễ thấy vui."
              },
              {
                label: "E (in high school → chose a university major that required a high score → under a lot of pressure)",
                text: "Ví dụ hồi cấp 3 chọn ngành đại học đòi hỏi điểm cao nên từng chịu rất nhiều áp lực."
              },
              {
                label: "Hướng thay đổi (That's why I'm trying to appreciate what I have instead of...)",
                text: "Vì thế hiện đang cố gắng trân trọng những gì mình có thay vì cứ nghĩ về điều chưa đạt được."
              }
            ],
            modelAnswer:
              "<strong>Not really</strong>. I often <strong>set high goals</strong> for myself, so it's not always easy for me to feel happy. For example, when I was <strong>in high school</strong>, I chose a <strong>university major</strong> that <strong>required a high score</strong> to get into. I was <strong>under a lot of pressure</strong> at the time. That's why I'm trying to <strong>appreciate what I have</strong> <strong>instead of</strong> always thinking about what I haven't achieved yet.",
            vocab: [
              {
                word: "not really",
                ipa: "/nɑːt ˈriːəli/",
                pos: "adv. phr.",
                meaning: "không hẳn vậy, không thực sự lắm",
                example: "<strong>Not really</strong>, I sometimes worry too much about small mistakes."
              },
              {
                word: "set high goals",
                ipa: "/set haɪ ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đặt ra những mục tiêu cao",
                example: "Ambitious students often <strong>set high goals</strong> for their future."
              },
              {
                word: "in high school",
                ipa: "/ɪn haɪ skuːl/",
                pos: "prep. phr.",
                meaning: "khi còn học cấp ba",
                example: "When I was <strong>in high school</strong>, I spent most weekends studying."
              },
              {
                word: "university major",
                ipa: "/ˌjuːnɪˈvɜːrsəti ˈmeɪdʒər/",
                pos: "n. phr.",
                meaning: "chuyên ngành đại học",
                example: "Choosing the right <strong>university major</strong> takes careful thought."
              },
              {
                word: "required a high score",
                ipa: "/rɪˈkwaɪərd ə haɪ skɔːr/",
                pos: "v. phr.",
                meaning: "đòi hỏi mức điểm cao",
                example: "That scholarship program <strong>required a high score</strong> in English."
              },
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu nhiều áp lực",
                example: "Setting strict targets can put you <strong>under a lot of pressure</strong>."
              },
              {
                word: "appreciate what I have",
                ipa: "/əˈpriːʃieɪt wʌt aɪ hæv/",
                pos: "v. phr.",
                meaning: "trân trọng những gì tôi đang có",
                example: "Taking time to rest helps me <strong>appreciate what I have</strong>."
              },
              {
                word: "instead of",
                ipa: "/ɪnˈsted ʌv/",
                pos: "prep.",
                meaning: "thay vì",
                example: "Focus on your progress <strong>instead of</strong> comparing yourself to others."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Not really + quite demanding of myself + tend to set the bar high)",
                text: "Không hẳn vì khá khắt khe với bản thân và hay đặt tiêu chuẩn cao cho hầu hết mọi việc mình làm."
              },
              {
                label: "E + Phân tích (chose high-score major → pressure; high expectations make it difficult to feel satisfied)",
                text: "Ví dụ hồi cấp 3 chọn ngành điểm khá cao nên chịu nhiều áp lực; kỳ vọng cao đôi khi khiến khó thấy hài lòng với những gì đã đạt."
              },
              {
                label: "Hướng thay đổi (learning to appreciate what I already have rather than constantly focusing on...)",
                text: "Vì vậy đang học cách trân trọng những gì đã có thay vì liên tục chú ý vào điều chưa đạt được."
              }
            ],
            modelAnswer:
              "Not really. I'm quite <strong>demanding of myself</strong> and <strong>tend to</strong> <strong>set the bar high</strong> for almost everything I do. For example, when I was in high school, I chose a university major that required a pretty high score to get into, so I was under a lot of pressure at the time. I think having <strong>high expectations of myself</strong> sometimes makes it difficult for me to <strong>feel satisfied with</strong> what I've achieved. That's why I'm learning to <strong>appreciate what I already have</strong> <strong>rather than</strong> <strong>constantly focusing on</strong> what I haven't achieved yet.",
            vocab: [
              {
                word: "demanding of myself",
                ipa: "/dɪˈmændɪŋ əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "khắt khe / đòi hỏi cao với bản thân",
                example: "Being too <strong>demanding of myself</strong> used to cause unnecessary stress."
              },
              {
                word: "tend to",
                ipa: "/tend tuː/",
                pos: "v. phr.",
                meaning: "có xu hướng, thường hay",
                example: "Perfectionists <strong>tend to</strong> notice small flaws before achievements."
              },
              {
                word: "set the bar high",
                ipa: "/set ðə bɑːr haɪ/",
                pos: "v. phr.",
                meaning: "đặt tiêu chuẩn cao",
                example: "It's good to <strong>set the bar high</strong>, as long as you stay balanced."
              },
              {
                word: "high expectations of myself",
                ipa: "/haɪ ˌekspekˈteɪʃnz əv maɪˈself/",
                pos: "n. phr.",
                meaning: "những kỳ vọng cao đối với bản thân",
                example: "Having <strong>high expectations of myself</strong> motivates me but can be tiring."
              },
              {
                word: "feel satisfied with",
                ipa: "/fiːl ˈsætɪsfaɪd wɪð/",
                pos: "v. phr.",
                meaning: "cảm thấy hài lòng với",
                example: "I'm learning to pause and <strong>feel satisfied with</strong> small wins."
              },
              {
                word: "appreciate what I already have",
                ipa: "/əˈpriːʃieɪt wʌt aɪ ɔːlˈredi hæv/",
                pos: "v. phr.",
                meaning: "trân trọng những gì tôi đang có sẵn",
                example: "Gratitude helps me <strong>appreciate what I already have</strong> every day."
              },
              {
                word: "rather than",
                ipa: "/ˈræðər ðæn/",
                pos: "conj.",
                meaning: "thay vì, hơn là",
                example: "I try to enjoy the journey <strong>rather than</strong> worrying about results."
              },
              {
                word: "constantly focusing on",
                ipa: "/ˈkɑːnstəntli ˈfoʊkəsɪŋ ɑːn/",
                pos: "v. phr.",
                meaning: "liên tục tập trung / chú tâm vào",
                example: "<strong>Constantly focusing on</strong> what's missing makes people unhappy."
              }
            ]
          }
        }
      },
      {
        id: "happiness_q2",
        num: 2,
        prompt: "What usually makes you happy?",
        analysis: {
          questionType: "Câu hỏi sở thích / cảm xúc cá nhân ('What usually makes you happy?'). Nêu điều mang lại hạnh phúc (đạt được mục tiêu đặt ra), minh họa bằng chính trải nghiệm đậu đại học mơ ước để tái sử dụng mượt 100% kho từ vựng Nhóm 05, rồi chốt cảm giác tự hào.",
          tense: "Hiện tại đơn cho thói quen cảm xúc ('usually feel happy when I achieve / manage to achieve') + Quá khứ đơn cho câu chuyện ví dụ ('took', 'felt', 'studied / put', 'paid off', 'gave', 'made').",
          length: "6 câu mạch lạc (B1 ~78 từ | B2 ~106 từ), kết nối hoàn hảo với chủ đề 21–24."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'achieve' (/əˈtʃiːv/ — nhấn âm 2), 'manage' (/ˈmænɪdʒ/), 'stressed' (/strest/ — đuôi /t/), 'fortunately' (/ˈfɔːrtʃənətli/) và 'achievement' (/əˈtʃiːvmənt/).",
          "Ngữ pháp: Dùng 'manage to + V nguyên mẫu' ('manage to achieve the goals I've set for myself') và nhớ 'make + O + V nguyên mẫu' ('made me feel really happy', tránh 'made me to feel').",
          "Ngữ pháp: Giữ Quá khứ đơn nhất quán xuyên suốt phần ví dụ hồi cấp 3 ('was', 'took', 'felt', 'had to', 'put', 'paid off', 'got admitted', 'gave', 'made')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (feel happy when I achieve the goals I've set for myself)",
                text: "Thường thấy hạnh phúc khi đạt được những mục tiêu mình tự đặt ra."
              },
              {
                label: "E (in high school → national university entrance exam → stressed → studied very hard)",
                text: "Ví dụ hồi cấp 3 thi tuyển sinh đại học quốc gia — rất căng thẳng vì cạnh tranh lớn nhưng đã học rất chăm chỉ."
              },
              {
                label: "Kết quả & Cảm xúc (Luckily, paid off → dream university → really happy and proud of myself)",
                text: "May mắn là nỗ lực được đền đáp, đậu đại học mơ ước và cảm thấy rất vui, tự hào về bản thân."
              }
            ],
            modelAnswer:
              "I usually feel happy when I <strong>achieve the goals</strong> I've <strong>set for myself</strong>. For example, when I was in high school, I took the <strong>national university entrance exam</strong>. I <strong>felt really stressed</strong> because I had to <strong>compete with</strong> many students across the country. However, I studied very hard and tried my best to <strong>prepare for the exam</strong>. Luckily, all my hard work <strong>paid off in the end</strong>, and I got into my dream university. I felt really happy and <strong>proud of myself</strong>.",
            vocab: [
              {
                word: "achieve the goals",
                ipa: "/əˈtʃiːv ðə ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được các mục tiêu",
                example: "Working step by step helps me <strong>achieve the goals</strong> I plan."
              },
              {
                word: "set for myself",
                ipa: "/set fɔːr maɪˈself/",
                pos: "v. phr.",
                meaning: "tự đặt ra cho bản thân",
                example: "I feel proud whenever I reach a target I <strong>set for myself</strong>."
              },
              {
                word: "national university entrance exam",
                ipa: "/ˈnæʃnəl ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học quốc gia",
                example: "Passing the <strong>national university entrance exam</strong> made my family so happy."
              },
              {
                word: "felt really stressed",
                ipa: "/felt ˈriːəli strest/",
                pos: "v. phr.",
                meaning: "cảm thấy rất căng thẳng",
                example: "Before getting the results, I <strong>felt really stressed</strong>."
              },
              {
                word: "compete with",
                ipa: "/kəmˈpiːt wɪð/",
                pos: "v. phr.",
                meaning: "cạnh tranh với",
                example: "I knew I had to <strong>compete with</strong> many talented students."
              },
              {
                word: "prepare for the exam",
                ipa: "/prɪˈper fɔːr ði ɪɡˈzæm/",
                pos: "v. phr.",
                meaning: "ôn tập chuẩn bị cho kỳ thi",
                example: "My friends and I studied together to <strong>prepare for the exam</strong>."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp",
                example: "Seeing my admission letter proved my hard work <strong>paid off in the end</strong>."
              },
              {
                word: "proud of myself",
                ipa: "/praʊd əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "tự hào về bản thân",
                example: "Finishing that difficult challenge made me truly <strong>proud of myself</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (feel happy when I manage to achieve the goals I've set for myself)",
                text: "Thường cảm thấy hạnh phúc khi xoay xở chinh phục được các mục tiêu tự đặt ra."
              },
              {
                label: "E (national university entrance exam → stressed & under a lot of pressure → put a lot of effort)",
                text: "Ví dụ hồi cấp 3 thi đại học quốc gia — vừa căng thẳng vừa áp lực nhưng đã dồn sức ôn tập hết mình."
              },
              {
                label: "Kết quả & Cảm xúc (Fortunately, eventually paid off → first-choice university → great sense of achievement)",
                text: "May mắn là nỗ lực cuối cùng được đền đáp, đậu nguyện vọng 1 — mang lại cảm giác thành tựu to lớn, vui và tự hào."
              }
            ],
            modelAnswer:
              "I usually feel happy when I <strong>manage to achieve</strong> the goals I've set for myself. For example, when I was in high school, I took the national university entrance exam. I felt really stressed and was <strong>under a lot of pressure</strong> <strong>at the time</strong> because I had to compete with so many students across the country. However, I <strong>put a lot of effort into</strong> my studies and tried my best to prepare for the exam. <strong>Fortunately</strong>, all my hard work <strong>eventually paid off</strong>, and I <strong>got admitted to my first-choice university</strong>. That gave me <strong>a great sense of achievement</strong> and made me feel really happy and proud of myself.",
            vocab: [
              {
                word: "manage to achieve",
                ipa: "/ˈmænɪdʒ tuː əˈtʃiːv/",
                pos: "v. phr.",
                meaning: "xoay xở / thành công đạt được",
                example: "Nothing beats the joy when you <strong>manage to achieve</strong> a tough goal."
              },
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu nhiều áp lực",
                example: "Even while <strong>under a lot of pressure</strong>, I kept following my study plan."
              },
              {
                word: "at the time",
                ipa: "/æt ðə taɪm/",
                pos: "adv. phr.",
                meaning: "vào thời điểm đó",
                example: "I felt exhausted <strong>at the time</strong>, but the result was worth it."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "dồn nhiều công sức vào",
                example: "Whenever I <strong>put a lot of effort into</strong> a project, I feel proud of the outcome."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, everything went better than I had expected."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "All my patience and daily revision <strong>eventually paid off</strong>."
              },
              {
                word: "got admitted to my first-choice university",
                ipa: "/ɡɑːt ədˈmɪtɪd tuː maɪ fɜːrst tʃɔɪs ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "được nhận vào trường đại học nguyện vọng 1",
                example: "The day I <strong>got admitted to my first-choice university</strong> was unforgettable."
              },
              {
                word: "a great sense of achievement",
                ipa: "/ə ɡreɪt sens əv əˈtʃiːvmənt/",
                pos: "n. phr.",
                meaning: "một cảm giác thành tựu to lớn",
                example: "Reaching my target band score gave me <strong>a great sense of achievement</strong>."
              }
            ]
          }
        }
      },
      {
        id: "happiness_q3",
        num: 3,
        prompt: "Do you think it is important to stay positive in life? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think it is important to stay positive in life? Why?'). Khẳng định dứt khoát, giải thích tác hại của suy nghĩ tiêu cực lên tinh thần, kể lại sự thay đổi tích cực của chính bản thân (từ quá khắt khe sang biết trân trọng) rồi chốt lợi ích.",
          tense: "Hiện tại đơn cho quan điểm ('is', 'can make', 'helps') + Quá khứ đơn với 'used to' cho thói quen cũ ('used to be', 'tended', 'was', 'found') + Hiện tại hoàn thành cho sự thay đổi hiện nay ('I've now learned to...').",
          length: "4–5 câu mạch lạc (B1 ~70 từ | B2 ~99 từ), tái sử dụng trọn vẹn cụm từ Câu 1 ('demanding of myself', 'set the bar high', 'appreciate what I already have')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'positive' (/ˈpɑːzətɪv/), 'exhausted' (/ɪɡˈzɔːstɪd/ — âm 'h' câm, đuôi /ɪd/), 'negatively' (/ˈneɡətɪvli/), 'mental' (/ˈmentl/) và 'ease' (/iːz/ — âm /z/).",
          "Ngữ pháp: Dùng 'used to + V nguyên mẫu' cho trạng thái trong quá khứ ('used to be quite demanding of myself') và giữ tân ngữ giả 'it' trong 'found it difficult to feel happy / satisfied'.",
          "Ngữ pháp: Phân biệt động từ 'affect' ('negatively affect our mental health', không dùng 'effect') và dùng trạng từ 'positively' sau động từ 'think' ('think more positively')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Yes, definitely + staying positive is important; negative thoughts → stressed and tired)",
                text: "Khẳng định sống tích cực rất quan trọng vì suy nghĩ tiêu cực dễ khiến ta căng thẳng và mệt mỏi."
              },
              {
                label: "E · Quá khứ (set high goals → under a lot of pressure → difficult to feel happy with what I had achieved)",
                text: "Ví dụ trước đây hay đặt mục tiêu cao nên chịu nhiều áp lực và khó thấy vui với điều đã đạt được."
              },
              {
                label: "Sự thay đổi (learned to think positively & appreciate what I already have → feel more relaxed)",
                text: "Tuy nhiên nay đã học cách nghĩ tích cực và trân trọng những gì đang có, giúp thấy thư giãn và tận hưởng cuộc sống hơn."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think <strong>staying positive</strong> is important because <strong>negative thoughts</strong> can make us feel <strong>stressed and tired</strong>. For example, in the past, I often <strong>set high goals</strong> for myself, so I was <strong>under a lot of pressure</strong> and found it difficult to feel happy with what I had achieved. However, I've now learned to <strong>think positively</strong> and <strong>appreciate what I already have</strong>. This helps me <strong>feel more relaxed</strong> and enjoy my life more.",
            vocab: [
              {
                word: "staying positive",
                ipa: "/ˈsteɪɪŋ ˈpɑːzətɪv/",
                pos: "v. phr.",
                meaning: "giữ tinh thần tích cực",
                example: "<strong>Staying positive</strong> helps students get through stressful exam weeks."
              },
              {
                word: "negative thoughts",
                ipa: "/ˈneɡətɪv θɔːts/",
                pos: "n. phr.",
                meaning: "những suy nghĩ tiêu cực",
                example: "Too many <strong>negative thoughts</strong> can quickly drain your energy."
              },
              {
                word: "stressed and tired",
                ipa: "/strest ænd ˈtaɪərd/",
                pos: "adj. phr.",
                meaning: "căng thẳng và mệt mỏi",
                example: "Worrying all day makes people feel <strong>stressed and tired</strong>."
              },
              {
                word: "set high goals",
                ipa: "/set haɪ ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đặt ra các mục tiêu cao",
                example: "In the past, I always <strong>set high goals</strong> without giving myself a break."
              },
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu rất nhiều áp lực",
                example: "When you're <strong>under a lot of pressure</strong>, it's hard to enjoy daily life."
              },
              {
                word: "think positively",
                ipa: "/θɪŋk ˈpɑːzətɪvli/",
                pos: "v. phr.",
                meaning: "suy nghĩ tích cực",
                example: "Even after a small failure, I try to <strong>think positively</strong>."
              },
              {
                word: "appreciate what I already have",
                ipa: "/əˈpriːʃieɪt wʌt aɪ ɔːlˈredi hæv/",
                pos: "v. phr.",
                meaning: "trân trọng những gì mình đang có",
                example: "Writing a journal helps me <strong>appreciate what I already have</strong>."
              },
              {
                word: "feel more relaxed",
                ipa: "/fiːl mɔːr rɪˈlækst/",
                pos: "v. phr.",
                meaning: "cảm thấy thư giãn hơn",
                example: "Letting go of perfectionism helps me <strong>feel more relaxed</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (constantly focusing on negative things → feel exhausted & negatively affect mental health)",
                text: "Giữ tinh thần tích cực rất quan trọng vì cứ tập trung vào điều tiêu cực sẽ khiến ta kiệt sức và ảnh hưởng xấu đến sức khỏe tinh thần."
              },
              {
                label: "E · Quá khứ (used to be demanding of myself & set the bar high → constantly under pressure)",
                text: "Trước kia từng rất khắt khe và đặt tiêu chuẩn cao cho mọi thứ nên luôn áp lực và khó hài lòng với thành tựu đã đạt."
              },
              {
                label: "Sự thay đổi (learned to think more positively & appreciate what I already have → feel more at ease)",
                text: "Tuy nhiên nay đã học cách suy nghĩ tích cực hơn và trân trọng hiện tại, giúp tâm trạng nhẹ nhõm và tận hưởng cuộc sống hơn."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think it's really important to stay positive in life because <strong>constantly focusing on</strong> negative things can make us <strong>feel exhausted</strong> and <strong>negatively affect our mental health</strong>. For example, in the past, I <strong>used to be</strong> quite <strong>demanding of myself</strong> and tended to <strong>set the bar high</strong> for almost everything I did. As a result, I was constantly under a lot of pressure and found it difficult to <strong>feel satisfied with</strong> what I'd achieved. However, I've now learned to think more positively and appreciate what I already have. This helps me <strong>feel more at ease</strong> and enjoy my life more.",
            vocab: [
              {
                word: "constantly focusing on",
                ipa: "/ˈkɑːnstəntli ˈfoʊkəsɪŋ ɑːn/",
                pos: "v. phr.",
                meaning: "liên tục tập trung vào",
                example: "<strong>Constantly focusing on</strong> past mistakes stops you from moving forward."
              },
              {
                word: "feel exhausted",
                ipa: "/fiːl ɪɡˈzɔːstɪd/",
                pos: "v. phr.",
                meaning: "cảm thấy kiệt sức",
                example: "Overthinking every small problem makes me <strong>feel exhausted</strong>."
              },
              {
                word: "negatively affect our mental health",
                ipa: "/ˈneɡətɪvli əˈfekt aʊər ˈmentl helθ/",
                pos: "v. phr.",
                meaning: "ảnh hưởng tiêu cực đến sức khỏe tinh thần của chúng ta",
                example: "Long-term stress can <strong>negatively affect our mental health</strong>."
              },
              {
                word: "used to be",
                ipa: "/juːst tuː biː/",
                pos: "v. phr.",
                meaning: "đã từng là (thói quen/trạng thái trước đây)",
                example: "I <strong>used to be</strong> overly worried about every exam result."
              },
              {
                word: "demanding of myself",
                ipa: "/dɪˈmændɪŋ əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "khắt khe / đòi hỏi cao với bản thân",
                example: "When I'm less <strong>demanding of myself</strong>, I learn much faster."
              },
              {
                word: "set the bar high",
                ipa: "/set ðə bɑːr haɪ/",
                pos: "v. phr.",
                meaning: "đặt tiêu chuẩn cao",
                example: "People who always <strong>set the bar high</strong> rarely give themselves credit."
              },
              {
                word: "feel satisfied with",
                ipa: "/fiːl ˈsætɪsfaɪd wɪð/",
                pos: "v. phr.",
                meaning: "cảm thấy hài lòng với",
                example: "A positive mindset makes it easier to <strong>feel satisfied with</strong> life."
              },
              {
                word: "feel more at ease",
                ipa: "/fiːl mɔːr æt iːz/",
                pos: "v. phr.",
                meaning: "cảm thấy nhẹ nhõm, thoải mái hơn",
                example: "Accepting imperfections helps me <strong>feel more at ease</strong> every day."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-foreign-languages",
    number: "39",
    title: "Foreign languages",
    titleVi: "Ngoại ngữ",
    description: "Luyện 3 câu hỏi về ngoại ngữ bạn biết nói, động lực học ngoại ngữ và ngôn ngữ muốn học trong tương lai.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "foreign_languages_q1",
        num: 1,
        prompt: "What foreign languages can you speak?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "foreign_languages_q2",
        num: 2,
        prompt: "Why do you want to learn a foreign language?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "foreign_languages_q3",
        num: 3,
        prompt: "Which foreign language would you like to learn in the future? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-breakfast",
    number: "17",
    title: "Breakfast",
    titleVi: "Bữa sáng",
    description: "Luyện 3 câu hỏi về món ăn sáng quen thuộc, ăn ở nhà hay bên ngoài và tầm quan trọng của bữa sáng.",
    questionsCount: 3,
    questions: [
      {
        id: "breakfast_q1",
        num: 1,
        prompt: "What do you usually have for breakfast?",
        analysis: {
          questionType: "Câu hỏi về thói quen hằng ngày ('What do you usually have for breakfast?'). Nêu ngay đặc điểm bữa sáng nhanh gọn vì giờ học sớm, kể món quen thuộc (bánh mì + cà phê) rồi giải thích lý do yêu thích từng món.",
          tense: "Hiện tại đơn diễn tả thói quen buổi sáng ('usually have / grab', 'start', 'eat', 'drink', 'enjoy', 'helps').",
          length: "3–4 câu mạch lạc (B1 ~42 từ | B2 ~64 từ), gắn liền với thói quen đi học lúc 7:30 sáng rất quen thuộc với sinh viên Việt Nam."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'breakfast' (/ˈbrekfəst/ — vần /e/, KHÔNG đọc 'brếch-phát'), 'affordable' (/əˈfɔːrdəbl/ — nhấn âm 2), 'delicious' (/dɪˈlɪʃəs/ — nhấn âm 2) và 'focused' (/ˈfoʊkəst/ — đuôi /t/).",
          "Ngữ pháp: Dùng giới từ 'at' trước giờ cụ thể ('start at 7:30 a.m.' / 'start at 7:30 in the morning') và giữ động từ nguyên mẫu sau 'helps me' ('helps me stay focused', 'helps me stay awake and focused').",
          "Ngữ pháp: Chú ý trật tự tính từ đứng SAU đại từ bất định 'something' ('something quick', 'something quick to eat', tránh nói 'quick something')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Thói quen nhanh gọn + lý do học sớm)",
                text: "I usually have something quick for breakfast because my classes start at 7:30 a.m."
              },
              {
                label: "E (Món cụ thể - bánh mì & cà phê)",
                text: "Thường ăn một ổ bánh mì và uống một ly cà phê."
              },
              {
                label: "Lý do từng món (affordable & delicious + stay focused)",
                text: "Bánh mì giá phải chăng và ngon, còn cà phê giúp giữ sự tập trung suốt buổi sáng."
              }
            ],
            modelAnswer:
              "I usually have <strong>something quick</strong> for breakfast because my <strong>classes start at</strong> 7:30 a.m. I usually eat a <strong>bánh mì</strong> and drink <strong>a cup of coffee</strong>. Bánh mì is <strong>affordable</strong> and <strong>delicious</strong>, and coffee helps me <strong>stay focused</strong> <strong>during the morning</strong>.",
            vocab: [
              {
                word: "something quick",
                ipa: "/ˈsʌmθɪŋ kwɪk/",
                pos: "n. phr.",
                meaning: "món gì đó nhanh gọn",
                example: "On busy mornings, I usually have <strong>something quick</strong> before class."
              },
              {
                word: "classes start at",
                ipa: "/ˈklæsɪz stɑːrt æt/",
                pos: "v. phr.",
                meaning: "tiết học bắt đầu lúc",
                example: "My morning <strong>classes start at</strong> 7:30, so I wake up early."
              },
              {
                word: "bánh mì",
                ipa: "/ˈbɑːn miː/",
                pos: "n.",
                meaning: "bánh mì Việt Nam",
                example: "A warm <strong>bánh mì</strong> is a very popular breakfast in Vietnam."
              },
              {
                word: "a cup of coffee",
                ipa: "/ə kʌp əv ˈkɔːfi/",
                pos: "n. phr.",
                meaning: "một ly cà phê",
                example: "I always drink <strong>a cup of coffee</strong> before starting my workday."
              },
              {
                word: "affordable",
                ipa: "/əˈfɔːrdəbl/",
                pos: "adj.",
                meaning: "giá cả phải chăng",
                example: "Street food near my university is tasty and very <strong>affordable</strong>."
              },
              {
                word: "delicious",
                ipa: "/dɪˈlɪʃəs/",
                pos: "adj.",
                meaning: "thơm ngon",
                example: "The bakery near my house makes <strong>delicious</strong> sandwiches every morning."
              },
              {
                word: "stay focused",
                ipa: "/steɪ ˈfoʊkəst/",
                pos: "v. phr.",
                meaning: "giữ sự tập trung",
                example: "A good breakfast helps students <strong>stay focused</strong> during long lectures."
              },
              {
                word: "during the morning",
                ipa: "/ˈdʊrɪŋ ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "trong suốt buổi sáng",
                example: "Coffee gives me enough energy to study well <strong>during the morning</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (grab something quick to eat + 7:30 in the morning)",
                text: "Thường mua vội món gì đó ăn nhanh vì lớp học bắt đầu lúc 7:30 sáng."
              },
              {
                label: "E (Most of the time + bánh mì & coffee)",
                text: "Phần lớn thời gian ăn bánh mì và uống một ly cà phê cho bữa sáng."
              },
              {
                label: "Mở rộng từng món (easy to grab on my way to school + As for coffee)",
                text: "Thích bánh mì vì rẻ, ngon, dễ mua trên đường đến trường; còn cà phê giúp tỉnh táo và tập trung suốt buổi sáng."
              }
            ],
            modelAnswer:
              "I usually <strong>grab something quick to eat</strong> because my classes start at 7:30 in the morning. <strong>Most of the time</strong>, I have a bánh mì and a cup of coffee for breakfast. I <strong>really enjoy</strong> bánh mì because it's affordable, delicious and <strong>easy to grab</strong> <strong>on my way to school</strong>. <strong>As for</strong> coffee, it helps me <strong>stay awake and focused</strong> <strong>throughout the morning</strong>.",
            vocab: [
              {
                word: "grab something quick to eat",
                ipa: "/ɡræb ˈsʌmθɪŋ kwɪk tuː iːt/",
                pos: "v. phr.",
                meaning: "mua/ăn vội món gì đó nhanh gọn",
                example: "When I wake up late, I just <strong>grab something quick to eat</strong>."
              },
              {
                word: "most of the time",
                ipa: "/moʊst əv ðə taɪm/",
                pos: "adv. phr.",
                meaning: "phần lớn thời gian, hầu hết các ngày",
                example: "<strong>Most of the time</strong>, I eat breakfast before leaving home."
              },
              {
                word: "really enjoy",
                ipa: "/ˈriːəli ɪnˈdʒɔɪ/",
                pos: "v. phr.",
                meaning: "thật sự rất thích",
                example: "I <strong>really enjoy</strong> Vietnamese iced coffee in the morning."
              },
              {
                word: "easy to grab",
                ipa: "/ˈiːzi tuː ɡræb/",
                pos: "adj. phr.",
                meaning: "dễ mua nhanh / tiện cầm đi",
                example: "Sticky rice and bánh mì are <strong>easy to grab</strong> before work."
              },
              {
                word: "on my way to school",
                ipa: "/ɒn maɪ weɪ tuː skuːl/",
                pos: "adv. phr.",
                meaning: "trên đường tôi đến trường",
                example: "I often buy a bottle of water <strong>on my way to school</strong>."
              },
              {
                word: "as for",
                ipa: "/æz fɔːr/",
                pos: "phr.",
                meaning: "còn về phần...",
                example: "<strong>As for</strong> drinks, I prefer black coffee without sugar."
              },
              {
                word: "stay awake and focused",
                ipa: "/steɪ əˈweɪk ænd ˈfoʊkəst/",
                pos: "v. phr.",
                meaning: "giữ tỉnh táo và tập trung",
                example: "Drinking coffee helps me <strong>stay awake and focused</strong> in early classes."
              },
              {
                word: "throughout the morning",
                ipa: "/θruːˈaʊt ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "xuyên suốt cả buổi sáng",
                example: "A light meal keeps me energetic <strong>throughout the morning</strong>."
              }
            ]
          }
        }
      },
      {
        id: "breakfast_q2",
        num: 2,
        prompt: "Do you prefer eating breakfast at home or outside? Why?",
        analysis: {
          questionType: "Câu hỏi lựa chọn sở thích kèm lý do ('Do you prefer ... or ...? Why?'). Chốt rõ chọn ăn bên ngoài vì tiện và tiết kiệm thời gian, dẫn ví dụ mua bánh mì + cà phê chỉ mất 4 phút rồi liên hệ lịch học bận rộn.",
          tense: "Hiện tại đơn diễn tả sở thích và thói quen hằng ngày ('prefer', 'buy / grab', 'takes', 'saves', 'don't have to').",
          length: "4 câu mạch lạc (B1 ~50 từ | B2 ~77 từ), dùng cấu trúc 'It takes me no more than...' + mệnh đề quan hệ ', which is perfect for...' rất tự nhiên ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'prefer' (/prɪˈfɜːr/ — nhấn âm 2), 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'minutes' (/ˈmɪnɪts/ — vần /ɪ/, KHÔNG đọc 'mai-nút') và 'hectic schedule' (/ˈhektɪk ˈskedʒuːl/).",
          "Ngữ pháp: Dùng V-ing sau 'prefer' và 'spend time' ('prefer having breakfast outside', 'spend time preparing food at home', tránh 'spend time to prepare').",
          "Ngữ pháp: Chú ý chia động từ số ít 'takes' và 'saves' sau 'it' ('It only takes about four minutes', 'it's much more convenient and saves me a lot of time')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn ăn ngoài + lý do tiện lợi)",
                text: "I prefer having breakfast outside because it's more convenient."
              },
              {
                label: "E (Ví dụ mua bánh mì, cà phê chỉ mất ~4 phút)",
                text: "Mỗi sáng thường mua một ổ bánh mì và một ly cà phê, chỉ mất khoảng bốn phút nên tiết kiệm nhiều thời gian."
              },
              {
                label: "Kết nối bản thân (perfect for me + busy with my studies)",
                text: "Điều này rất hợp với mình vì mình khá bận rộn với việc học."
              }
            ],
            modelAnswer:
              "I <strong>prefer having breakfast outside</strong> because it's <strong>more convenient</strong>. <strong>For example</strong>, I usually buy a bánh mì and a cup of coffee <strong>every morning</strong>. It <strong>only takes about</strong> four minutes, so I can <strong>save a lot of time</strong>. This is <strong>perfect for me</strong> because I'm <strong>quite busy with my studies</strong>.",
            vocab: [
              {
                word: "prefer having breakfast outside",
                ipa: "/prɪˈfɜːr ˈhævɪŋ ˈbrekfəst ˌaʊtˈsaɪd/",
                pos: "v. phr.",
                meaning: "thích ăn sáng bên ngoài hơn",
                example: "Many students <strong>prefer having breakfast outside</strong> on weekdays."
              },
              {
                word: "more convenient",
                ipa: "/mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "tiện lợi hơn",
                example: "Buying breakfast near the school gate is much <strong>more convenient</strong>."
              },
              {
                word: "for example",
                ipa: "/fɔːr ɪɡˈzæmpl/",
                pos: "phr.",
                meaning: "ví dụ như",
                example: "<strong>For example</strong>, I can pick up a sandwich in just a few minutes."
              },
              {
                word: "every morning",
                ipa: "/ˈevri ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "mỗi buổi sáng",
                example: "The coffee stall opens at 6 a.m. <strong>every morning</strong>."
              },
              {
                word: "only takes about",
                ipa: "/ˈoʊnli teɪks əˈbaʊt/",
                pos: "v. phr.",
                meaning: "chỉ mất khoảng",
                example: "Walking from my room to the food stall <strong>only takes about</strong> three minutes."
              },
              {
                word: "save a lot of time",
                ipa: "/seɪv ə lɒt əv taɪm/",
                pos: "v. phr.",
                meaning: "tiết kiệm nhiều thời gian",
                example: "Eating out in the morning helps me <strong>save a lot of time</strong>."
              },
              {
                word: "perfect for me",
                ipa: "/ˈpɜːrfɪkt fɔːr miː/",
                pos: "adj. phr.",
                meaning: "hoàn toàn phù hợp với tôi",
                example: "A quick and cheap breakfast is <strong>perfect for me</strong>."
              },
              {
                word: "quite busy with my studies",
                ipa: "/kwaɪt ˈbɪzi wɪð maɪ ˈstʌdiz/",
                pos: "adj. phr.",
                meaning: "khá bận rộn với việc học",
                example: "This semester, I'm <strong>quite busy with my studies</strong> and exams."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (much more convenient + saves me a lot of time)",
                text: "Thích ăn sáng bên ngoài hơn vì tiện lợi hơn nhiều và tiết kiệm rất nhiều thời gian."
              },
              {
                label: "E (nearby food stall + no more than four minutes + hectic schedule)",
                text: "Mỗi sáng mua bánh mì và cà phê ở quầy đồ ăn gần đó chỉ mất không quá 4 phút, rất hợp với người có lịch trình bận rộn."
              },
              {
                label: "F (don't have to spend time preparing food → get to school on time)",
                text: "Không phải tốn thời gian nấu nướng ở nhà nên có thể đến trường đúng giờ."
              }
            ],
            modelAnswer:
              "I prefer having breakfast outside because it's <strong>much more convenient</strong> and <strong>saves me a lot of time</strong>. For example, I usually grab a bánh mì and a cup of coffee from a <strong>nearby food stall</strong> every morning. It takes me <strong>no more than</strong> four minutes to get my breakfast, which is <strong>perfect for</strong> someone with a <strong>hectic schedule</strong> like me. I don't have to <strong>spend time preparing food</strong> at home, so I can <strong>get to school on time</strong>.",
            vocab: [
              {
                word: "much more convenient",
                ipa: "/mʌtʃ mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "tiện lợi hơn nhiều",
                example: "Grabbing breakfast near campus is <strong>much more convenient</strong> than cooking."
              },
              {
                word: "saves me a lot of time",
                ipa: "/seɪvz miː ə lɒt əv taɪm/",
                pos: "v. phr.",
                meaning: "giúp tôi tiết kiệm rất nhiều thời gian",
                example: "Not having to wash dishes in the morning <strong>saves me a lot of time</strong>."
              },
              {
                word: "nearby food stall",
                ipa: "/ˌnɪrˈbaɪ fuːd stɔːl/",
                pos: "n. phr.",
                meaning: "quầy đồ ăn gần đó",
                example: "I always buy warm bánh mì from a <strong>nearby food stall</strong>."
              },
              {
                word: "no more than",
                ipa: "/noʊ mɔːr ðæn/",
                pos: "phr.",
                meaning: "không quá, nhiều nhất là",
                example: "It takes <strong>no more than</strong> five minutes to order my breakfast."
              },
              {
                word: "perfect for",
                ipa: "/ˈpɜːrfɪkt fɔːr/",
                pos: "adj. phr.",
                meaning: "hoàn toàn phù hợp cho",
                example: "A quick takeaway meal is <strong>perfect for</strong> busy university students."
              },
              {
                word: "hectic schedule",
                ipa: "/ˈhektɪk ˈskedʒuːl/",
                pos: "n. phr.",
                meaning: "lịch trình bận rộn, dày đặc",
                example: "With my <strong>hectic schedule</strong>, I rarely have time to cook at home."
              },
              {
                word: "spend time preparing food",
                ipa: "/spend taɪm prɪˈperɪŋ fuːd/",
                pos: "v. phr.",
                meaning: "tốn thời gian chuẩn bị đồ ăn",
                example: "I don't want to <strong>spend time preparing food</strong> early in the morning."
              },
              {
                word: "get to school on time",
                ipa: "/ɡet tuː skuːl ɒn taɪm/",
                pos: "v. phr.",
                meaning: "đến trường đúng giờ",
                example: "Leaving early helps me avoid traffic and <strong>get to school on time</strong>."
              }
            ]
          }
        }
      },
      {
        id: "breakfast_q3",
        num: 3,
        prompt: "Do you think breakfast is the most important meal of the day? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think ...? Why?'). Đồng ý dứt khoát ('Yes, definitely'), nêu 2 lợi ích chính (năng lượng + tập trung), lấy ví dụ cá nhân mỗi khi bỏ bữa rồi chốt thói quen cố gắng không bỏ bữa sáng.",
          tense: "Hiện tại đơn diễn tả chân lý chung và trải nghiệm lặp lại ('gives', 'helps', 'skip', 'feel', 'tend to', 'try not to').",
          length: "4 câu mạch lạc (B1 ~51 từ | B2 ~61 từ), đối chiếu cấu trúc B1 ('find it difficult to concentrate') với B2 ('tend to feel tired and have difficulty concentrating')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'energy' (/ˈenərdʒi/ — nhấn âm 1), 'concentrate' (/ˈkɑːnsntreɪt/ — nhấn âm 1) và 'difficulty' (/ˈdɪfɪkəlti/).",
          "Ngữ pháp: Chú ý sự khác biệt giữa 'find it difficult to + V nguyên mẫu' ('find it difficult to concentrate') ở B1 và 'have difficulty + V-ing' ('have difficulty concentrating') ở B2.",
          "Ngữ pháp: Dùng dạng phủ định 'try not to + V nguyên mẫu' ('try not to skip / miss this meal', tránh nói 'try to not skip' hay 'try not skipping')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Yes, definitely + energy & focus better)",
                text: "Yes, definitely. Bữa sáng rất quan trọng vì cung cấp năng lượng bắt đầu ngày mới và giúp tập trung tốt hơn vào công việc hay việc học."
              },
              {
                label: "E (whenever I skip breakfast → tired & difficult to concentrate)",
                text: "Ví dụ, mỗi khi bỏ bữa sáng thì thường thấy mệt và khó tập trung."
              },
              {
                label: "Kết luận (So, I try not to skip this meal)",
                text: "Vì vậy mình luôn cố gắng không bỏ bữa ăn này."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. I think breakfast is very important because it <strong>gives us energy</strong> to <strong>start the day</strong> and helps us <strong>focus better</strong> on our <strong>work or studies</strong>. For example, whenever I <strong>skip breakfast</strong>, I often <strong>feel tired</strong> and <strong>find it difficult to concentrate</strong>. So, I try not to skip this meal.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, having breakfast makes my morning much better."
              },
              {
                word: "gives us energy",
                ipa: "/ɡɪvz ʌs ˈenərdʒi/",
                pos: "v. phr.",
                meaning: "cung cấp năng lượng cho chúng ta",
                example: "Healthy food in the morning <strong>gives us energy</strong> for the whole day."
              },
              {
                word: "start the day",
                ipa: "/stɑːrt ðə deɪ/",
                pos: "v. phr.",
                meaning: "bắt đầu ngày mới",
                example: "Eating a light meal is a great way to <strong>start the day</strong>."
              },
              {
                word: "focus better",
                ipa: "/ˈfoʊkəs ˈbetər/",
                pos: "v. phr.",
                meaning: "tập trung tốt hơn",
                example: "When I eat breakfast, I can <strong>focus better</strong> in class."
              },
              {
                word: "work or studies",
                ipa: "/wɜːrk ɔːr ˈstʌdiz/",
                pos: "n. phr.",
                meaning: "công việc hay việc học",
                example: "Good habits help people perform well in their <strong>work or studies</strong>."
              },
              {
                word: "skip breakfast",
                ipa: "/skɪp ˈbrekfəst/",
                pos: "v. phr.",
                meaning: "bỏ bữa sáng",
                example: "Many busy students <strong>skip breakfast</strong> when they wake up late."
              },
              {
                word: "feel tired",
                ipa: "/fiːl ˈtaɪərd/",
                pos: "v. phr.",
                meaning: "cảm thấy mệt mỏi",
                example: "If I don't eat in the morning, I quickly <strong>feel tired</strong>."
              },
              {
                word: "find it difficult to concentrate",
                ipa: "/faɪnd ɪt ˈdɪfɪkəlt tuː ˈkɑːnsntreɪt/",
                pos: "v. phr.",
                meaning: "thấy khó tập trung",
                example: "When I'm hungry, I <strong>find it difficult to concentrate</strong> on lessons."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (Yes, definitely + very important meal + energy we need)",
                text: "Chắc chắn rồi. Bữa sáng là bữa ăn rất quan trọng vì cung cấp nguồn năng lượng cần thiết để bắt đầu ngày mới."
              },
              {
                label: "R2 (stay focused & concentrate better on work or studies)",
                text: "Nó cũng giúp duy trì sự tập trung và tập trung hiệu quả hơn vào công việc hay việc học."
              },
              {
                label: "E + Kết luận (whenever I skip breakfast + have difficulty concentrating → That's why)",
                text: "Mỗi khi bỏ bữa sáng thường có xu hướng mệt mỏi và khó tập trung, nên luôn cố gắng không bỏ lỡ bữa này."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think breakfast is a <strong>very important meal</strong> because it <strong>gives us the energy we need</strong> to start the day. It also helps us <strong>stay focused</strong> and <strong>concentrate better</strong> on our work or studies. For example, <strong>whenever I skip breakfast</strong>, I <strong>tend to feel tired</strong> and <strong>have difficulty concentrating</strong>. That's why I <strong>try not to miss</strong> this meal.",
            vocab: [
              {
                word: "very important meal",
                ipa: "/ˈveri ɪmˈpɔːrtnt miːl/",
                pos: "n. phr.",
                meaning: "một bữa ăn rất quan trọng",
                example: "Doctors often say breakfast is a <strong>very important meal</strong> for students."
              },
              {
                word: "gives us the energy we need",
                ipa: "/ɡɪvz ʌs ði ˈenərdʒi wiː niːd/",
                pos: "v. phr.",
                meaning: "cung cấp nguồn năng lượng ta cần",
                example: "A balanced breakfast <strong>gives us the energy we need</strong> to stay active."
              },
              {
                word: "stay focused",
                ipa: "/steɪ ˈfoʊkəst/",
                pos: "v. phr.",
                meaning: "duy trì sự tập trung",
                example: "Eating on time helps me <strong>stay focused</strong> during morning meetings."
              },
              {
                word: "concentrate better",
                ipa: "/ˈkɑːnsntreɪt ˈbetər/",
                pos: "v. phr.",
                meaning: "tập trung hiệu quả hơn",
                example: "Students who eat breakfast usually <strong>concentrate better</strong> in exams."
              },
              {
                word: "whenever I skip breakfast",
                ipa: "/wenˈevər aɪ skɪp ˈbrekfəst/",
                pos: "phr.",
                meaning: "bất cứ khi nào tôi bỏ bữa sáng",
                example: "<strong>Whenever I skip breakfast</strong>, my stomach starts hurting by 10 a.m."
              },
              {
                word: "tend to feel tired",
                ipa: "/tend tuː fiːl ˈtaɪərd/",
                pos: "v. phr.",
                meaning: "có xu hướng cảm thấy mệt mỏi",
                example: "Without enough food or sleep, I <strong>tend to feel tired</strong> very quickly."
              },
              {
                word: "have difficulty concentrating",
                ipa: "/hæv ˈdɪfɪkəlti ˈkɑːnsntreɪtɪŋ/",
                pos: "v. phr.",
                meaning: "gặp khó khăn trong việc tập trung",
                example: "Many learners <strong>have difficulty concentrating</strong> when they study hungry."
              },
              {
                word: "try not to miss",
                ipa: "/traɪ nɒt tuː mɪs/",
                pos: "v. phr.",
                meaning: "cố gắng không bỏ lỡ",
                example: "Even on busy weekdays, I <strong>try not to miss</strong> my morning meal."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-home-decoration",
    number: "34",
    title: "Home decoration",
    titleVi: "Trang trí nhà cửa & Phòng ở",
    description: "Luyện 3 câu hỏi về cách trang trí phòng, màu sắc yêu thích khi trang trí nhà và màu phổ biến ở nước bạn.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "home_decoration_q1",
        num: 1,
        prompt: "How do you like to decorate your room?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "home_decoration_q2",
        num: 2,
        prompt: "What is your favorite color for home decoration? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "home_decoration_q3",
        num: 3,
        prompt: "What colors are popular among people in your country? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-zoos",
    number: "06",
    title: "Zoos",
    titleVi: "Sở thú",
    description: "Luyện 3 câu hỏi về lần gần nhất đi sở thú, loài vật yêu thích và lợi ích của sở thú đối với trẻ em.",
    questionsCount: 3,
    questions: [
      {
        id: "zoos_q1",
        num: 1,
        prompt: "When was the last time you went to a zoo?",
        analysis: {
          questionType: "Câu hỏi kể lại trải nghiệm quá khứ ('When was the last time...'). Nêu rõ thời điểm, địa điểm, người đi cùng, các loài vật đã thấy và cảm nhận về chuyến đi.",
          tense: "Quá khứ đơn xuyên suốt ('went', 'was', 'saw', 'had') kết hợp Hiện tại đơn khi nói điều hiếm gặp ('rarely get to see in real life').",
          length: "3 câu mạch lạc (B1 ~45 từ | B2 ~67 từ), lấy bối cảnh quen thuộc là Thảo Cầm Viên TP.HCM."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'botanical' (/bəˈtænɪkl/ — nhấn âm 2), 'giraffes' (/dʒəˈræfs/ — nhấn âm 2), 'elephants' (/ˈelɪfənts/), 'fortunately' (/ˈfɔːrtʃənətli/) và 'rarely' (/ˈrerli/).",
          "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('When was the last time...?') nên giữ toàn bộ động từ kể chuyện ở quá khứ ('went', 'was', 'saw', 'had a chance'); dùng đúng cấu trúc 'have fun + V-ing' ('had a lot of fun walking around').",
          "Ngữ pháp: Nhớ thêm '-s' ở danh từ số nhiều sau 'many' và 'such as' ('many different kinds of animals', 'monkeys, giraffes and elephants')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Thời điểm + Địa điểm + Người đi cùng)",
                text: "Actually, I went to the zoo and botanical garden in Ho Chi Minh City last month with my wife."
              },
              {
                label: "E (Liệt kê loài vật đã thấy - such as)",
                text: "Kể một vài loài vật thú vị đã thấy như khỉ, hươu cao cổ và voi (monkeys, giraffes and elephants)."
              },
              {
                label: "Cảm xúc / Kết quả (had a lot of fun walking around)",
                text: "Thời tiết nắng đẹp nên đi dạo quanh sở thú rất vui."
              }
            ],
            modelAnswer:
              "<strong>Actually</strong>, I went to the <strong>zoo and botanical garden</strong> in Ho Chi Minh City <strong>last month</strong> with my wife. I saw many <strong>interesting animals</strong>, <strong>such as</strong> <strong>monkeys, giraffes and elephants</strong>. The weather was sunny, so we <strong>had a lot of fun</strong> <strong>walking around</strong> the zoo.",
            vocab: [
              {
                word: "actually",
                ipa: "/ˈæktʃuəli/",
                pos: "adv.",
                meaning: "thật ra thì",
                example: "<strong>Actually</strong>, I visited the city zoo with my family last month."
              },
              {
                word: "zoo and botanical garden",
                ipa: "/zuː ænd bəˈtænɪkl ˈɡɑːrdn/",
                pos: "n. phr.",
                meaning: "thảo cầm viên, sở thú và vườn bách thảo",
                example: "The <strong>zoo and botanical garden</strong> in Ho Chi Minh City is very famous."
              },
              {
                word: "last month",
                ipa: "/læst mʌnθ/",
                pos: "adv. phr.",
                meaning: "tháng trước",
                example: "We went on a short weekend trip <strong>last month</strong>."
              },
              {
                word: "interesting animals",
                ipa: "/ˈɪntrəstɪŋ ˈænɪmlz/",
                pos: "n. phr.",
                meaning: "những loài động vật thú vị",
                example: "Children love seeing many <strong>interesting animals</strong> at the zoo."
              },
              {
                word: "such as",
                ipa: "/sʌtʃ æz/",
                pos: "phr.",
                meaning: "chẳng hạn như, ví dụ như",
                example: "I saw wild animals, <strong>such as</strong> tigers, bears and zebras."
              },
              {
                word: "monkeys, giraffes and elephants",
                ipa: "/ˈmʌŋkiz dʒəˈræfs ænd ˈelɪfənts/",
                pos: "n. phr.",
                meaning: "khỉ, hươu cao cổ và voi",
                example: "The zoo is home to <strong>monkeys, giraffes and elephants</strong>."
              },
              {
                word: "had a lot of fun",
                ipa: "/hæd ə lɑːt əv fʌn/",
                pos: "v. phr.",
                meaning: "đã có rất nhiều niềm vui",
                example: "We <strong>had a lot of fun</strong> taking photos together there."
              },
              {
                word: "walking around",
                ipa: "/ˈwɔːkɪŋ əˈraʊnd/",
                pos: "v. phr.",
                meaning: "đi dạo xung quanh",
                example: "We spent two hours <strong>walking around</strong> the shady park."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu kể trải nghiệm gần đây)",
                text: "Actually, I went to the zoo and botanical garden in Ho Chi Minh City last month with my wife."
              },
              {
                label: "R + E (Lý do thú vị + Mệnh đề quan hệ 'that I rarely get to see')",
                text: "Trải nghiệm rất thú vị vì có cơ hội tận mắt nhìn thấy nhiều loài động vật hiếm khi gặp ngoài đời thực (rarely get to see in real life)."
              },
              {
                label: "Kết quả (Fortunately + dry and sunny)",
                text: "May mắn là thời tiết khô ráo và có nắng nên cả hai đã có khoảng thời gian thật sự tuyệt vời."
              }
            ],
            modelAnswer:
              "Actually, I went to the zoo and botanical garden in Ho Chi Minh City last month with my wife. It was a <strong>really interesting experience</strong> because I <strong>had a chance to</strong> see <strong>many different kinds of animals</strong> that I <strong>rarely get to see</strong> <strong>in real life</strong>, such as monkeys, giraffes and elephants. <strong>Fortunately</strong>, the weather was <strong>dry and sunny</strong>, so we <strong>had a really great time</strong> there.",
            vocab: [
              {
                word: "really interesting experience",
                ipa: "/ˈriːəli ˈɪntrəstɪŋ ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "một trải nghiệm thực sự thú vị",
                example: "Visiting the wildlife park was a <strong>really interesting experience</strong>."
              },
              {
                word: "had a chance to",
                ipa: "/hæd ə tʃæns tuː/",
                pos: "v. phr.",
                meaning: "đã có cơ hội làm gì",
                example: "I <strong>had a chance to</strong> take close-up photos of the elephants."
              },
              {
                word: "many different kinds of animals",
                ipa: "/ˈmeni ˈdɪfrənt kaɪndz əv ˈænɪmlz/",
                pos: "n. phr.",
                meaning: "nhiều loài động vật khác nhau",
                example: "The park cares for <strong>many different kinds of animals</strong>."
              },
              {
                word: "rarely get to see",
                ipa: "/ˈrerli ɡet tuː siː/",
                pos: "v. phr.",
                meaning: "hiếm khi có dịp nhìn thấy",
                example: "City residents <strong>rarely get to see</strong> wild species up close."
              },
              {
                word: "in real life",
                ipa: "/ɪn rɪəl laɪf/",
                pos: "adv. phr.",
                meaning: "ngoài đời thực",
                example: "Seeing a giraffe <strong>in real life</strong> is much more exciting than on TV."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, it didn't rain during our afternoon walk."
              },
              {
                word: "dry and sunny",
                ipa: "/draɪ ænd ˈsʌni/",
                pos: "adj. phr.",
                meaning: "khô ráo và có nắng",
                example: "Outdoor visits are much better when the weather is <strong>dry and sunny</strong>."
              },
              {
                word: "had a really great time",
                ipa: "/hæd ə ˈriːəli ɡreɪt taɪm/",
                pos: "v. phr.",
                meaning: "đã có khoảng thời gian thực sự tuyệt vời",
                example: "My wife and I <strong>had a really great time</strong> exploring the garden."
              }
            ]
          }
        }
      },
      {
        id: "zoos_q2",
        num: 2,
        prompt: "What is your favorite animal at the zoo? Why?",
        analysis: {
          questionType: "Câu hỏi sở thích kèm lý do ('What is your favorite animal... Why?'). Nêu rõ loài vật yêu thích, miêu tả ấn tượng kèm kỷ niệm cho ăn trực tiếp rồi chốt cảm nhận.",
          tense: "Hiện tại đơn giới thiệu sở thích ('is', 'rarely see') + Quá khứ đơn kể kỷ niệm đi sở thú ('was impressed', 'visited', 'had a chance to feed') + Tương lai đơn ('I'll definitely remember').",
          length: "4 câu mạch lạc (B1 ~40 từ | B2 ~65 từ), kết nối mượt với bối cảnh chuyến đi sở thú ở câu 1."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'giraffe' (/dʒəˈræf/ — nhấn âm 2, âm /dʒ/), 'impressed' (/ɪmˈprest/ — đuôi /t/), 'surprisingly' (/sərˈpraɪzɪŋli/), 'fascinating' (/ˈfæsɪneɪtɪŋ/) và 'huge' (/hjuːdʒ/ — có âm /j/).",
          "Ngữ pháp: Phân biệt tính từ đuôi '-ed' cho cảm xúc người ('I was really impressed by it') với đuôi '-ing' cho đặc điểm sự vật ('they're surprisingly huge and fascinating').",
          "Ngữ pháp: Dùng 'What's more,' để bổ sung ý cùng chiều ở B2 và dùng đại từ 'one' thay thế danh từ đã nhắc trước đó ('had a chance to feed one' = cho một con ăn) để tránh lặp từ."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Chọn hươu cao cổ + Lý do đơn giản)",
                text: "My favourite animal is the giraffe because it's very big and friendly."
              },
              {
                label: "E (Kỷ niệm cho hươu ăn cùng vợ)",
                text: "Hiếm khi thấy hươu cao cổ ngoài đời thực; khi đi sở thú cùng vợ đã có cơ hội cho một con ăn (feed one)."
              },
              {
                label: "Cảm nhận (Chốt câu)",
                text: "It was a really wonderful experience."
              }
            ],
            modelAnswer:
              "My <strong>favourite animal</strong> is the <strong>giraffe</strong> because it's <strong>very big and friendly</strong>. I <strong>rarely see</strong> giraffes <strong>in real life</strong>. When I visited the zoo with my wife, we <strong>had a chance to</strong> <strong>feed one</strong>. It was a really <strong>wonderful experience</strong>.",
            vocab: [
              {
                word: "favourite animal",
                ipa: "/ˈfeɪvərɪt ˈænɪml/",
                pos: "n. phr.",
                meaning: "loài động vật yêu thích",
                example: "My <strong>favourite animal</strong> at the zoo is definitely the giraffe."
              },
              {
                word: "giraffe",
                ipa: "/dʒəˈræf/",
                pos: "n.",
                meaning: "hươu cao cổ",
                example: "A <strong>giraffe</strong> has a very long neck to reach high leaves."
              },
              {
                word: "very big and friendly",
                ipa: "/ˈveri bɪɡ ænd ˈfrendli/",
                pos: "adj. phr.",
                meaning: "rất to lớn và thân thiện",
                example: "Elephants and giraffes look <strong>very big and friendly</strong>."
              },
              {
                word: "rarely see",
                ipa: "/ˈrerli siː/",
                pos: "v. phr.",
                meaning: "hiếm khi nhìn thấy",
                example: "People living in big cities <strong>rarely see</strong> wild animals."
              },
              {
                word: "in real life",
                ipa: "/ɪn rɪəl laɪf/",
                pos: "adv. phr.",
                meaning: "ngoài đời thực",
                example: "It was my first time seeing a giraffe <strong>in real life</strong>."
              },
              {
                word: "had a chance to",
                ipa: "/hæd ə tʃæns tuː/",
                pos: "v. phr.",
                meaning: "đã có cơ hội làm gì",
                example: "During our visit, we <strong>had a chance to</strong> take lots of photos."
              },
              {
                word: "feed one",
                ipa: "/fiːd wʌn/",
                pos: "v. phr.",
                meaning: "cho một con ăn",
                example: "I bought some carrots at the gate so I could <strong>feed one</strong>."
              },
              {
                word: "wonderful experience",
                ipa: "/ˈwʌndərfl ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "trải nghiệm tuyệt vời",
                example: "Feeding giraffes up close was a really <strong>wonderful experience</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (I'd say + really impressed by + surprisingly huge and fascinating)",
                text: "Ấn tượng mạnh với hươu cao cổ vì hiếm khi gặp ngoài đời thực và chúng to lớn, cuốn hút đến bất ngờ."
              },
              {
                label: "E mở rộng (What's more + feed one during our visit)",
                text: "Thêm nữa, hai vợ chồng còn có cơ hội cho hươu cao cổ ăn ngay trong chuyến tham quan."
              },
              {
                label: "Chốt cảm xúc mạnh (such a wonderful experience + definitely remember it)",
                text: "Đó là trải nghiệm tuyệt vời đến mức chắc chắn sẽ nhớ mãi trong thời gian dài."
              }
            ],
            modelAnswer:
              "<strong>I'd say</strong> the giraffe is my favourite animal. I was <strong>really impressed by</strong> it when I visited the zoo because I <strong>rarely get to see</strong> giraffes in real life, and they're <strong>surprisingly huge and fascinating</strong>. <strong>What's more</strong>, my wife and I had a chance to feed one <strong>during our visit</strong>. It was <strong>such a wonderful experience</strong>, and I'll <strong>definitely remember it</strong> for a long time.",
            vocab: [
              {
                word: "I'd say",
                ipa: "/aɪd seɪ/",
                pos: "phr.",
                meaning: "theo tôi thì, tôi cho rằng",
                example: "<strong>I'd say</strong> the giraffe stands out the most at the zoo."
              },
              {
                word: "really impressed by",
                ipa: "/ˈriːəli ɪmˈprest baɪ/",
                pos: "adj. phr.",
                meaning: "thực sự ấn tượng bởi",
                example: "I was <strong>really impressed by</strong> how tall and gentle they were."
              },
              {
                word: "rarely get to see",
                ipa: "/ˈrerli ɡet tuː siː/",
                pos: "v. phr.",
                meaning: "hiếm khi có dịp nhìn thấy",
                example: "Most people <strong>rarely get to see</strong> African wildlife up close."
              },
              {
                word: "surprisingly huge and fascinating",
                ipa: "/sərˈpraɪzɪŋli hjuːdʒ ænd ˈfæsɪneɪtɪŋ/",
                pos: "adj. phr.",
                meaning: "to lớn và cuốn hút đến bất ngờ",
                example: "Standing next to them, I realized they are <strong>surprisingly huge and fascinating</strong>."
              },
              {
                word: "what's more",
                ipa: "/wʌts mɔːr/",
                pos: "phr.",
                meaning: "hơn nữa, thêm vào đó",
                example: "<strong>What's more</strong>, the zoo staff let visitors feed them safely."
              },
              {
                word: "during our visit",
                ipa: "/ˈdʊrɪŋ aʊər ˈvɪzɪt/",
                pos: "adv. phr.",
                meaning: "trong suốt chuyến tham quan của chúng tôi",
                example: "We learned many fun facts <strong>during our visit</strong>."
              },
              {
                word: "such a wonderful experience",
                ipa: "/sʌtʃ ə ˈwʌndərfl ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "một trải nghiệm thật sự tuyệt vời",
                example: "Interacting with gentle animals was <strong>such a wonderful experience</strong>."
              },
              {
                word: "definitely remember it",
                ipa: "/ˈdefɪnətli rɪˈmembər ɪt/",
                pos: "v. phr.",
                meaning: "chắc chắn sẽ nhớ mãi điều đó",
                example: "That afternoon was so special that I'll <strong>definitely remember it</strong>."
              }
            ]
          }
        }
      },
      {
        id: "zoos_q3",
        num: 3,
        prompt: "Do you think zoos are good places for children to visit? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think... Why?'). Khẳng định đồng tình, nêu 2 lợi ích (tận mắt quan sát + học hỏi về thiên nhiên) rồi chốt lại.",
          tense: "Hiện tại đơn ('think', 'give', 'rarely see', 'can learn', 'are endangered', 'is').",
          length: "4–5 câu mạch lạc (B1 ~55 từ | B2 ~71 từ), nhấn mạnh giá trị vừa vui vừa mang tính giáo dục (educational)."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'observing' (/əbˈzɜːrvɪŋ/ — nhấn âm 2), 'wildlife' (/ˈwaɪldlaɪf/), 'species' (/ˈspiːʃiːz/ — số ít và số nhiều viết giống nhau), 'endangered' (/ɪnˈdeɪndʒərd/) và 'educational' (/ˌedʒuˈkeɪʃənl/).",
          "Ngữ pháp: Sau giới từ 'By' phải dùng V-ing ('By observing these animals', tránh 'By observe'); giữ trật tự câu trần thuật trong mệnh đề danh ngữ ('what they eat', 'where they live', 'why some species are endangered' — không đảo ngữ).",
          "Ngữ pháp: Chú ý 'children' đã là số nhiều (không thêm '-s'); dùng đúng cụm 'have a positive impact on + N' ('have a positive impact on children')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định rõ quan điểm)",
                text: "Yes, definitely. I think zoos are very good for children."
              },
              {
                label: "R + E (2 lợi ích chính: tận mắt thấy + học thêm kiến thức)",
                text: "Cho trẻ cơ hội thấy nhiều loài vật hiếm gặp ngoài đời thực và học thêm chúng ăn gì, sống ở đâu."
              },
              {
                label: "Chốt đánh giá (both fun and educational)",
                text: "Đi sở thú vừa vui vừa có tính giáo dục cho trẻ nhỏ."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. I think zoos are <strong>very good for children</strong>. They <strong>give children a chance to</strong> see <strong>many different animals</strong> that they <strong>rarely see</strong> in real life. They can also <strong>learn more about</strong> animals, such as <strong>what they eat and where they live</strong>. I think visiting a zoo is <strong>both fun and educational</strong> for children.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, kids always love weekend trips to the zoo."
              },
              {
                word: "very good for children",
                ipa: "/ˈveri ɡʊd fɔːr ˈtʃɪldrən/",
                pos: "adj. phr.",
                meaning: "rất tốt cho trẻ em",
                example: "Outdoor learning places are <strong>very good for children</strong>."
              },
              {
                word: "give children a chance to",
                ipa: "/ɡɪv ˈtʃɪldrən ə tʃæns tuː/",
                pos: "v. phr.",
                meaning: "cho trẻ em cơ hội làm gì",
                example: "Zoos <strong>give children a chance to</strong> explore the natural world."
              },
              {
                word: "many different animals",
                ipa: "/ˈmeni ˈdɪfrənt ˈænɪmlz/",
                pos: "n. phr.",
                meaning: "nhiều loài động vật khác nhau",
                example: "Kids get excited when they see <strong>many different animals</strong>."
              },
              {
                word: "rarely see",
                ipa: "/ˈrerli siː/",
                pos: "v. phr.",
                meaning: "hiếm khi nhìn thấy",
                example: "Students can see animals that they <strong>rarely see</strong> in the city."
              },
              {
                word: "learn more about",
                ipa: "/lɜːrn mɔːr əˈbaʊt/",
                pos: "v. phr.",
                meaning: "học hỏi thêm về",
                example: "School trips help kids <strong>learn more about</strong> nature."
              },
              {
                word: "what they eat and where they live",
                ipa: "/wʌt ðeɪ iːt ænd wer ðeɪ lɪv/",
                pos: "phr.",
                meaning: "chúng ăn gì và sống ở đâu",
                example: "Information boards show <strong>what they eat and where they live</strong>."
              },
              {
                word: "both fun and educational",
                ipa: "/boʊθ fʌn ænd ˌedʒuˈkeɪʃənl/",
                pos: "adj. phr.",
                meaning: "vừa vui vừa mang tính giáo dục",
                example: "Visiting a zoo is <strong>both fun and educational</strong> for young kids."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (have a positive impact on children + mệnh đề quan hệ)",
                text: "Sở thú tạo tác động tích cực vì cho trẻ cơ hội tận mắt nhìn thấy nhiều loài động vật hiếm khi gặp ngoài đời thực."
              },
              {
                label: "E mở rộng (By observing... + nature and wildlife + endangered species)",
                text: "Qua việc quan sát, trẻ học thêm về thiên nhiên, động vật hoang dã và lý do một số loài đang có nguy cơ tuyệt chủng."
              },
              {
                label: "Chốt đánh giá (interesting and educational experience)",
                text: "Đó là một trải nghiệm vừa thú vị vừa giàu tính giáo dục cho trẻ em."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think zoos can <strong>have a positive impact on</strong> children because they give children a chance to see <strong>many different kinds of animals</strong> that they <strong>rarely get to see</strong> in real life. <strong>By observing these animals</strong>, they can learn more about <strong>nature and wildlife</strong>, such as <strong>how different animals live</strong>, what they eat and why <strong>some species are endangered</strong>. I think it's an <strong>interesting and educational experience</strong> for children.",
            vocab: [
              {
                word: "have a positive impact on",
                ipa: "/hæv ə ˈpɑːzətɪv ˈɪmpækt ɒn/",
                pos: "v. phr.",
                meaning: "tạo ra tác động tích cực đến",
                example: "Real-life trips can <strong>have a positive impact on</strong> children's curiosity."
              },
              {
                word: "many different kinds of animals",
                ipa: "/ˈmeni ˈdɪfrənt kaɪndz əv ˈænɪmlz/",
                pos: "n. phr.",
                meaning: "nhiều loài động vật khác nhau",
                example: "Children are amazed by <strong>many different kinds of animals</strong> at the zoo."
              },
              {
                word: "rarely get to see",
                ipa: "/ˈrerli ɡet tuː siː/",
                pos: "v. phr.",
                meaning: "hiếm khi có dịp nhìn thấy",
                example: "Zoos showcase creatures that kids <strong>rarely get to see</strong> outside books."
              },
              {
                word: "by observing these animals",
                ipa: "/baɪ əbˈzɜːrvɪŋ ðiːz ˈænɪmlz/",
                pos: "phr.",
                meaning: "bằng cách quan sát những loài vật này",
                example: "<strong>By observing these animals</strong>, children develop love for nature."
              },
              {
                word: "nature and wildlife",
                ipa: "/ˈneɪtʃər ænd ˈwaɪldlaɪf/",
                pos: "n. phr.",
                meaning: "thiên nhiên và động vật hoang dã",
                example: "Early visits teach kids to care about <strong>nature and wildlife</strong>."
              },
              {
                word: "how different animals live",
                ipa: "/haʊ ˈdɪfrənt ˈænɪmlz lɪv/",
                pos: "phr.",
                meaning: "cách các loài động vật khác nhau sinh sống",
                example: "Guides explain <strong>how different animals live</strong> in their habitats."
              },
              {
                word: "some species are endangered",
                ipa: "/sʌm ˈspiːʃiːz ɑːr ɪnˈdeɪndʒərd/",
                pos: "phr.",
                meaning: "một số loài đang có nguy cơ tuyệt chủng",
                example: "Students learn why <strong>some species are endangered</strong> today."
              },
              {
                word: "interesting and educational experience",
                ipa: "/ˈɪntrəstɪŋ ænd ˌedʒuˈkeɪʃənl ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "một trải nghiệm thú vị và giàu tính giáo dục",
                example: "A family trip to the zoo is an <strong>interesting and educational experience</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-walking",
    number: "20",
    title: "Walking",
    titleVi: "Đi bộ",
    description: "Luyện 3 câu hỏi về thói quen đi bộ, địa điểm thích đi bộ và xu hướng đi bộ ít hơn hiện nay.",
    questionsCount: 3,
    questions: [
      {
        id: "walking_q1",
        num: 1,
        prompt: "Do you often go for a walk? Why or why not?",
        analysis: {
          questionType: "Câu hỏi tần suất Yes/No kèm lý do ('Do you often go for a walk? Why or why not?'). Trả lời thực tế 'Yes, but not very often' do bận học, nêu ngoại lệ buổi sáng không có tiết sẽ đi bộ ở công viên gần nhà rồi chốt lợi ích thư giãn và tràn đầy năng lượng.",
          tense: "Hiện tại đơn diễn tả thói quen và cảm nhận ('I'm quite busy', 'don't have', 'usually go for a walk', 'helps me feel').",
          length: "3 câu mạch lạc (B1 ~50 từ | B2 ~62 từ), tái sử dụng mượt cụm từ 'not very often', 'busy with my studies', 'feel relaxed' từ chủ đề Nấu ăn & Thời tiết."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'often' (/ˈɔːfn/ — âm 't' thường câm), 'walk' (/wɔːk/ — âm 'l' câm), 'exercise' (/ˈeksərsaɪz/ — nhấn âm 1), 'refreshed' (/rɪˈfreʃt/ — đuôi /t/) và 'energetic' (/ˌenərˈdʒetɪk/ — nhấn âm 3).",
          "Ngữ pháp: Giữ mạo từ 'a' trong 'go for a walk' và phân biệt tính từ đuôi '-ing' cho hoạt động ('find walking quite relaxing') với đuôi '-ed' cho cảm xúc người ('feel relaxed / feel refreshed').",
          "Ngữ pháp: Dùng động từ nguyên mẫu sau 'helps me' ('helps me feel relaxed / refreshed', tránh 'helps me feeling') và giữ 'much' trước danh từ không đếm được 'free time' ('don't have much free time')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Yes, but not very often + busy with my studies)",
                text: "Có nhưng không thường xuyên lắm vì khá bận rộn với việc học."
              },
              {
                label: "Ngoại lệ buổi sáng (However, when I don't have any classes → park near my house)",
                text: "Tuy nhiên, khi không có tiết học buổi sáng thì thường đi bộ ở công viên gần nhà."
              },
              {
                label: "Lợi ích (a good way to exercise + feel relaxed and full of energy)",
                text: "Đó là cách tập thể dục hay, giúp cảm thấy thư giãn và tràn đầy năng lượng."
              }
            ],
            modelAnswer:
              "Yes, but <strong>not very often</strong> because I'm quite <strong>busy with my studies</strong>. However, when I don't have any classes <strong>in the morning</strong>, I usually <strong>go for a walk</strong> in the park <strong>near my house</strong>. It's <strong>a good way to exercise</strong>, and it helps me <strong>feel relaxed</strong> and <strong>full of energy</strong>.",
            vocab: [
              {
                word: "not very often",
                ipa: "/nɑːt ˈveri ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "không thường xuyên lắm",
                example: "I go jogging, but <strong>not very often</strong> during exam week."
              },
              {
                word: "busy with my studies",
                ipa: "/ˈbɪzi wɪð maɪ ˈstʌdiz/",
                pos: "adj. phr.",
                meaning: "bận rộn với việc học",
                example: "On weekdays, I'm usually <strong>busy with my studies</strong> at university."
              },
              {
                word: "in the morning",
                ipa: "/ɪn ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "vào buổi sáng",
                example: "Walking <strong>in the morning</strong> feels cool and peaceful."
              },
              {
                word: "go for a walk",
                ipa: "/ɡoʊ fɔːr ə wɔːk/",
                pos: "v. phr.",
                meaning: "đi dạo, đi bộ",
                example: "After dinner, my parents often <strong>go for a walk</strong> together."
              },
              {
                word: "near my house",
                ipa: "/nɪr maɪ haʊs/",
                pos: "prep. phr.",
                meaning: "gần nhà tôi",
                example: "There is a quiet small park <strong>near my house</strong>."
              },
              {
                word: "a good way to exercise",
                ipa: "/ə ɡʊd weɪ tuː ˈeksərsaɪz/",
                pos: "n. phr.",
                meaning: "một cách tập thể dục tốt",
                example: "Cycling to school is <strong>a good way to exercise</strong> every day."
              },
              {
                word: "feel relaxed",
                ipa: "/fiːl rɪˈlækst/",
                pos: "v. phr.",
                meaning: "cảm thấy thư giãn",
                example: "Listening to soft music helps me <strong>feel relaxed</strong> after class."
              },
              {
                word: "full of energy",
                ipa: "/fʊl əv ˈenərdʒi/",
                pos: "adj. phr.",
                meaning: "tràn đầy năng lượng",
                example: "After a good night's sleep, I wake up <strong>full of energy</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (not very often + usually quite busy + don't have much free time)",
                text: "Có nhưng không thường xuyên lắm vì thường khá bận học và không có nhiều thời gian rảnh."
              },
              {
                label: "Ngoại lệ (However, whenever I don't have any classes → as a form of exercise)",
                text: "Tuy nhiên, bất cứ khi nào buổi sáng không có lớp thì hay đi bộ ở công viên gần nhà như một hình thức tập thể dục."
              },
              {
                label: "Cảm nhận & Lợi ích (find walking quite relaxing + feel refreshed and energetic throughout the day)",
                text: "Thấy đi bộ khá thư giãn, giúp cảm thấy sảng khoái và tràn đầy năng lượng suốt cả ngày."
              }
            ],
            modelAnswer:
              "Yes, but not very often because I'm <strong>usually quite busy</strong> with my studies and don't have <strong>much free time</strong>. However, <strong>whenever I don't have any classes</strong> in the morning, I usually go for a walk in the park near my house <strong>as a form of exercise</strong>. I <strong>find walking quite relaxing</strong>, and it helps me <strong>feel refreshed</strong> and <strong>energetic</strong> <strong>throughout the day</strong>.",
            vocab: [
              {
                word: "usually quite busy",
                ipa: "/ˈjuːʒuəli kwaɪt ˈbɪzi/",
                pos: "adj. phr.",
                meaning: "thường khá bận rộn",
                example: "I'm <strong>usually quite busy</strong> with assignments from Monday to Friday."
              },
              {
                word: "much free time",
                ipa: "/mʌtʃ friː taɪm/",
                pos: "n. phr.",
                meaning: "nhiều thời gian rảnh",
                example: "University students don't have <strong>much free time</strong> before final exams."
              },
              {
                word: "whenever I don't have any classes",
                ipa: "/wenˈevər aɪ doʊnt hæv ˈeni ˈklæsɪz/",
                pos: "phr.",
                meaning: "bất cứ khi nào tôi không có tiết học",
                example: "<strong>Whenever I don't have any classes</strong>, I spend an hour outdoors."
              },
              {
                word: "as a form of exercise",
                ipa: "/æz ə fɔːrm əv ˈeksərsaɪz/",
                pos: "prep. phr.",
                meaning: "như một hình thức tập thể dục",
                example: "Many older people walk daily <strong>as a form of exercise</strong>."
              },
              {
                word: "find walking quite relaxing",
                ipa: "/faɪnd ˈwɔːkɪŋ kwaɪt rɪˈlæksɪŋ/",
                pos: "v. phr.",
                meaning: "thấy việc đi bộ khá thư giãn",
                example: "After staring at screens all day, I <strong>find walking quite relaxing</strong>."
              },
              {
                word: "feel refreshed",
                ipa: "/fiːl rɪˈfreʃt/",
                pos: "v. phr.",
                meaning: "cảm thấy tỉnh táo, sảng khoái",
                example: "A short morning walk makes me <strong>feel refreshed</strong> before studying."
              },
              {
                word: "energetic",
                ipa: "/ˌenərˈdʒetɪk/",
                pos: "adj.",
                meaning: "tràn đầy năng lượng, năng động",
                example: "Regular exercise helps me stay active and <strong>energetic</strong>."
              },
              {
                word: "throughout the day",
                ipa: "/θruːˈaʊt ðə deɪ/",
                pos: "adv. phr.",
                meaning: "suốt cả ngày",
                example: "Drinking enough water keeps my mind clear <strong>throughout the day</strong>."
              }
            ]
          }
        }
      },
      {
        id: "walking_q2",
        num: 2,
        prompt: "Where do you usually like to walk?",
        analysis: {
          questionType: "Câu hỏi địa điểm quen thuộc ('Where do you usually like to walk?'). Nêu ngay địa điểm cụ thể (công viên gần nhà / trong khu phố), mô tả không gian xanh rộng rãi rồi bổ sung khung giờ đi buổi sáng (6–7 giờ) để tận hưởng nắng nhẹ và không khí trong lành.",
          tense: "Hiện tại đơn diễn tả địa điểm và thói quen ('usually go for walks', 'is', 'makes', 'tend to go', 'enjoy', 'find').",
          length: "3–4 câu mạch lạc (B1 ~54 từ | B2 ~77 từ), sử dụng mệnh đề quan hệ nối ý ', which makes it...' và cụm tự nhiên 'tend to', 'breathing in the fresh air' ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'neighbourhood' (/ˈneɪbərhʊd/ — âm 'gh' câm), 'spaces' (/ˈspeɪsɪz/), 'gentle' (/ˈdʒentl/ — âm /dʒ/), 'sunlight' (/ˈsʌnlaɪt/) và 'breathing' (/ˈbriːðɪŋ/ — âm /ð/).",
          "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which makes it...' để chỉ cả vế trước (tránh ', that makes') và chia động từ số ít 'makes'.",
          "Ngữ pháp: Dùng V-ing song song sau 'enjoy' ('enjoy the gentle morning sunlight and breathing in the fresh air') và giữ 'the fresh air' không đếm được (không thêm 'a')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Địa điểm - park near my house)",
                text: "Thường đi bộ ở công viên gần nhà."
              },
              {
                label: "Mô tả công viên (a large park + a lot of green spaces → great place)",
                text: "Công viên rộng, có nhiều mảng xanh nên là nơi tuyệt vời để đi bộ và tập thể dục."
              },
              {
                label: "Khung giờ & Lý do (early in the morning, 6–7 a.m. + morning sunlight & fresh air)",
                text: "Hay đi vào sáng sớm tầm 6–7 giờ vì thích nắng sáng và không khí trong lành."
              }
            ],
            modelAnswer:
              "I usually <strong>go for walks</strong> in the park <strong>near my house</strong>. It's <strong>a large park</strong> with a lot of <strong>green spaces</strong>, so it's <strong>a great place</strong> to walk and exercise. I usually go there <strong>early in the morning</strong>, around 6 or 7 a.m. because I enjoy the <strong>morning sunlight</strong> and <strong>the fresh air</strong>.",
            vocab: [
              {
                word: "go for walks",
                ipa: "/ɡoʊ fɔːr wɔːks/",
                pos: "v. phr.",
                meaning: "đi bộ, đi dạo (thói quen)",
                example: "Many local people <strong>go for walks</strong> around the lake every morning."
              },
              {
                word: "near my house",
                ipa: "/nɪr maɪ haʊs/",
                pos: "prep. phr.",
                meaning: "gần nhà tôi",
                example: "It only takes five minutes to reach the park <strong>near my house</strong>."
              },
              {
                word: "a large park",
                ipa: "/ə lɑːrdʒ pɑːrk/",
                pos: "n. phr.",
                meaning: "một công viên rộng lớn",
                example: "We're lucky to live next to <strong>a large park</strong> with shady trees."
              },
              {
                word: "green spaces",
                ipa: "/ɡriːn ˈspeɪsɪz/",
                pos: "n. phr.",
                meaning: "không gian xanh, mảng xanh",
                example: "Big cities need more <strong>green spaces</strong> for people to relax."
              },
              {
                word: "a great place",
                ipa: "/ə ɡreɪt pleɪs/",
                pos: "n. phr.",
                meaning: "một địa điểm tuyệt vời",
                example: "The riverside is <strong>a great place</strong> to walk and take photos."
              },
              {
                word: "early in the morning",
                ipa: "/ˈɜːrli ɪn ðə ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "vào sáng sớm",
                example: "The streets are quiet and cool <strong>early in the morning</strong>."
              },
              {
                word: "morning sunlight",
                ipa: "/ˈmɔːrnɪŋ ˈsʌnlaɪt/",
                pos: "n. phr.",
                meaning: "ánh nắng buổi sáng",
                example: "I feel happier when I enjoy the warm <strong>morning sunlight</strong>."
              },
              {
                word: "the fresh air",
                ipa: "/ðə freʃ er/",
                pos: "n. phr.",
                meaning: "bầu không khí trong lành",
                example: "Walking under the trees lets me enjoy <strong>the fresh air</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Địa điểm - the park in my neighbourhood)",
                text: "Thường đi bộ ở công viên trong khu phố nơi mình sống."
              },
              {
                label: "Mô tả + Mệnh đề quan hệ (huge park + plenty of green spaces, which makes it...)",
                text: "Công viên rất rộng với nhiều mảng xanh, khiến nơi đây trở thành địa điểm hoàn hảo để đi bộ và tập thể dục."
              },
              {
                label: "Khung giờ & Cảm nhận (tend to go 6–7 a.m. + gentle sunlight & fresh air → great way to start my day)",
                text: "Thường đi vào sáng sớm 6–7 giờ để tận hưởng nắng sáng dịu nhẹ, hít thở không khí trong lành — cách tuyệt vời để bắt đầu ngày mới."
              }
            ],
            modelAnswer:
              "I usually go for walks in the park <strong>in my neighbourhood</strong>. It's a huge park with <strong>plenty of green spaces</strong>, which makes it <strong>a perfect place</strong> to go for a walk and <strong>get some exercise</strong>. I <strong>tend to</strong> go there early in the morning, usually around 6 or 7 a.m. because I really enjoy the <strong>gentle morning sunlight</strong> and <strong>breathing in the fresh air</strong> while walking. I find it <strong>a great way to start my day</strong>.",
            vocab: [
              {
                word: "in my neighbourhood",
                ipa: "/ɪn maɪ ˈneɪbərhʊd/",
                pos: "prep. phr.",
                meaning: "trong khu phố của tôi",
                example: "There are several quiet parks and cafes <strong>in my neighbourhood</strong>."
              },
              {
                word: "plenty of green spaces",
                ipa: "/ˈplenti əv ɡriːn ˈspeɪsɪz/",
                pos: "n. phr.",
                meaning: "rất nhiều không gian xanh",
                example: "I love walking in areas with <strong>plenty of green spaces</strong> and tall trees."
              },
              {
                word: "a perfect place",
                ipa: "/ə ˈpɜːrfɪkt pleɪs/",
                pos: "n. phr.",
                meaning: "một nơi hoàn hảo / lý tưởng",
                example: "That quiet lakeside path is <strong>a perfect place</strong> to unwind."
              },
              {
                word: "get some exercise",
                ipa: "/ɡet sʌm ˈeksərsaɪz/",
                pos: "v. phr.",
                meaning: "tập thể dục một chút, vận động",
                example: "Even a twenty-minute walk helps me <strong>get some exercise</strong>."
              },
              {
                word: "tend to",
                ipa: "/tend tuː/",
                pos: "v. phr.",
                meaning: "có xu hướng, thường hay",
                example: "I <strong>tend to</strong> walk early before the weather gets too hot."
              },
              {
                word: "gentle morning sunlight",
                ipa: "/ˈdʒentl ˈmɔːrnɪŋ ˈsʌnlaɪt/",
                pos: "n. phr.",
                meaning: "ánh nắng ban mai dịu nhẹ",
                example: "Walking in the <strong>gentle morning sunlight</strong> puts me in a good mood."
              },
              {
                word: "breathing in the fresh air",
                ipa: "/ˈbriːðɪŋ ɪn ðə freʃ er/",
                pos: "v. phr.",
                meaning: "hít thở bầu không khí trong lành",
                example: "I love <strong>breathing in the fresh air</strong> at the park before class."
              },
              {
                word: "a great way to start my day",
                ipa: "/ə ɡreɪt weɪ tuː stɑːrt maɪ deɪ/",
                pos: "n. phr.",
                meaning: "một cách tuyệt vời để bắt đầu ngày mới",
                example: "A peaceful morning walk is <strong>a great way to start my day</strong>."
              }
            ]
          }
        }
      },
      {
        id: "walking_q3",
        num: 3,
        prompt: "Do you think people walk less nowadays than in the past? Why?",
        analysis: {
          questionType: "Câu hỏi so sánh xu hướng hiện tại – quá khứ kèm lý do ('Do you think people walk less nowadays than in the past? Why?'). Đồng tình rõ ràng ('Yes, I think so'), nêu 2 nguyên nhân sát thực tế (phương tiện cá nhân xe máy/ô tô + công nghệ mua sắm/đặt đồ ăn online) rồi chốt hệ quả.",
          tense: "Hiện tại đơn cho xu hướng hiện nay ('seem to walk', 'have / own', 'tend to use', 'can easily shop') kết hợp Quá khứ đơn để so sánh ở B2 ('than they did in the past').",
          length: "4–5 câu mạch lạc (B1 ~60 từ | B2 ~82 từ), kết nối mượt từ vựng chủ đề Mua sắm ('shop online', 'without leaving their homes', 'from the comfort of their own homes')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'vehicles' (/ˈviːəklz/ — âm 'h' câm), 'distances' (/ˈdɪstənsɪz/), 'technology' (/tekˈnɑːlədʒi/ — nhấn âm 2), 'comfort' (/ˈkʌmfərt/) và 'opportunities' (/ˌɑːpərˈtuːnətiz/).",
          "Ngữ pháp: Sau giới từ 'instead of' và 'without' phải dùng V-ing ('instead of walking', 'without leaving their homes'); dùng 'fewer' trước danh từ đếm được số nhiều ('fewer opportunities', tránh 'less opportunities').",
          "Ngữ pháp: Giữ đúng cấu trúc 'seem to + V nguyên mẫu' ('seem to walk less'), 'tend to + V' ('tend to use') và 'even when + V-ing' ('even when travelling short distances')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R1 (Yes, I think so + motorbike or car → vehicles for short distances)",
                text: "Đồng tình vì hầu hết mọi người có xe máy hoặc ô tô và hay dùng chúng thay vì đi bộ, kể cả quãng đường ngắn."
              },
              {
                label: "R2 (Besides + shop online & order food without leaving their homes)",
                text: "Bên cạnh đó, mọi người dễ dàng mua sắm online và đặt đồ ăn mà không cần ra khỏi nhà."
              },
              {
                label: "Hệ quả (As a result, don't need to walk as much as before)",
                text: "Kết quả là họ không cần đi bộ nhiều như trước nữa."
              }
            ],
            modelAnswer:
              "Yes, I think so. People nowadays <strong>seem to</strong> walk less than in the past because most people have <strong>a motorbike or a car</strong>. They often use these <strong>vehicles</strong> <strong>instead of</strong> walking, even for <strong>short distances</strong>. Besides, people can easily <strong>shop online</strong> and <strong>order food</strong> <strong>without leaving their homes</strong>. As a result, they don't need to walk as much as before.",
            vocab: [
              {
                word: "seem to",
                ipa: "/siːm tuː/",
                pos: "v. phr.",
                meaning: "có vẻ như, dường như",
                example: "Young people today <strong>seem to</strong> spend more time indoors."
              },
              {
                word: "a motorbike or a car",
                ipa: "/ə ˈmoʊtərbaɪk ɔːr ə kɑːr/",
                pos: "n. phr.",
                meaning: "một chiếc xe máy hoặc ô tô",
                example: "Almost every family in my city has <strong>a motorbike or a car</strong>."
              },
              {
                word: "vehicles",
                ipa: "/ˈviːəklz/",
                pos: "n.",
                meaning: "các phương tiện giao thông",
                example: "People rely on personal <strong>vehicles</strong> to go to work and school."
              },
              {
                word: "instead of",
                ipa: "/ɪnˈsted ʌv/",
                pos: "prep.",
                meaning: "thay vì",
                example: "Many students ride motorbikes <strong>instead of</strong> walking to nearby shops."
              },
              {
                word: "short distances",
                ipa: "/ʃɔːrt ˈdɪstənsɪz/",
                pos: "n. phr.",
                meaning: "những quãng đường ngắn",
                example: "Walking is healthier and faster for <strong>short distances</strong>."
              },
              {
                word: "shop online",
                ipa: "/ʃɑːp ˌɑːnˈlaɪn/",
                pos: "v. phr.",
                meaning: "mua sắm trực tuyến",
                example: "Busy people prefer to <strong>shop online</strong> to save time."
              },
              {
                word: "order food",
                ipa: "/ˈɔːrdər fuːd/",
                pos: "v. phr.",
                meaning: "đặt đồ ăn (giao tận nơi)",
                example: "When it rains heavily, I usually <strong>order food</strong> through an app."
              },
              {
                word: "without leaving their homes",
                ipa: "/wɪˈðaʊt ˈliːvɪŋ ðer hoʊmz/",
                pos: "prep. phr.",
                meaning: "mà không cần rời khỏi nhà",
                example: "People can buy groceries <strong>without leaving their homes</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (walk less than they did + own at least a motorbike/car → get around)",
                text: "Đồng tình vì hầu hết mọi người sở hữu ít nhất một chiếc xe máy hay ô tô và hay dùng chúng để di chuyển ngay cả quãng đường ngắn."
              },
              {
                label: "R2 (Another reason is that + development of technology → from the comfort of their own homes)",
                text: "Lý do nữa là nhờ công nghệ phát triển, mọi người dễ dàng mua sắm online hay đặt đồ ăn ngay tại nhà."
              },
              {
                label: "Hệ quả (As a result, fewer opportunities to walk in their daily lives)",
                text: "Kết quả là họ có ít cơ hội đi bộ hơn trong cuộc sống hằng ngày."
              }
            ],
            modelAnswer:
              "Yes, I think so. People nowadays seem to walk less than they did in the past, probably because most people <strong>own at least</strong> a motorbike or a car. They tend to use these vehicles to <strong>get around</strong> instead of walking, even when <strong>travelling short distances</strong>. <strong>Another reason is that</strong> with <strong>the development of technology</strong>, people can easily shop online or order food <strong>from the comfort of their own homes</strong>. As a result, they have <strong>fewer opportunities</strong> to walk <strong>in their daily lives</strong>.",
            vocab: [
              {
                word: "own at least",
                ipa: "/oʊn æt liːst/",
                pos: "v. phr.",
                meaning: "sở hữu ít nhất",
                example: "Most urban households <strong>own at least</strong> one motorbike nowadays."
              },
              {
                word: "get around",
                ipa: "/ɡet əˈraʊnd/",
                pos: "phr. v.",
                meaning: "di chuyển, đi lại quanh khu vực",
                example: "A motorbike makes it quick to <strong>get around</strong> a crowded city."
              },
              {
                word: "travelling short distances",
                ipa: "/ˈtrævəlɪŋ ʃɔːrt ˈdɪstənsɪz/",
                pos: "v. phr.",
                meaning: "di chuyển những quãng đường ngắn",
                example: "People still drive even when <strong>travelling short distances</strong> to the market."
              },
              {
                word: "another reason is that",
                ipa: "/əˈnʌðər ˈriːzn ɪz ðæt/",
                pos: "phr.",
                meaning: "một lý do khác là...",
                example: "<strong>Another reason is that</strong> food delivery apps are extremely convenient."
              },
              {
                word: "the development of technology",
                ipa: "/ðə dɪˈveləpmənt əv tekˈnɑːlədʒi/",
                pos: "n. phr.",
                meaning: "sự phát triển của công nghệ",
                example: "With <strong>the development of technology</strong>, daily tasks require less physical effort."
              },
              {
                word: "from the comfort of their own homes",
                ipa: "/frʌm ðə ˈkʌmfərt əv ðer oʊn hoʊmz/",
                pos: "prep. phr.",
                meaning: "ngay tại sự thoải mái trong chính ngôi nhà của họ",
                example: "Shoppers can buy almost anything <strong>from the comfort of their own homes</strong>."
              },
              {
                word: "fewer opportunities",
                ipa: "/ˈfjuːər ˌɑːpərˈtuːnətiz/",
                pos: "n. phr.",
                meaning: "ít cơ hội hơn",
                example: "Office workers have <strong>fewer opportunities</strong> to stay active during the week."
              },
              {
                word: "in their daily lives",
                ipa: "/ɪn ðer ˈdeɪli laɪvz/",
                pos: "prep. phr.",
                meaning: "trong cuộc sống hằng ngày của họ",
                example: "People should add a short walk <strong>in their daily lives</strong> to stay healthy."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-bags",
    number: "15",
    title: "Bags",
    titleVi: "Túi xách & Túi tái sử dụng",
    description: "Luyện 3 câu hỏi về loại túi mang hằng ngày, thói quen dùng túi ni-lông và sử dụng túi tái sử dụng.",
    questionsCount: 3,
    questions: [
      {
        id: "bags_q1",
        num: 1,
        prompt: "What kind of bag do you usually carry every day?",
        analysis: {
          questionType: "Câu hỏi thói quen ('What kind of bag do you usually carry every day?'). Nêu loại túi (ba lô), liệt kê đồ mang theo hằng ngày, giới thiệu thương hiệu (Uniqlo) rồi nêu ưu điểm nổi bật.",
          tense: "Hiện tại đơn ('carry', 'is', 'like') kết hợp Hiện tại hoàn thành tiếp diễn ('I've been using it for a while').",
          length: "4 câu mạch lạc (B1 ~45 từ | B2 ~69 từ), liên kết mượt với thương hiệu Uniqlo trong Nhóm 03."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'spacious' (/ˈspeɪʃəs/ — nhấn âm 1, âm /ʃ/), 'stationery' (/ˈsteɪʃəneri/ — văn phòng phẩm), 'lightweight' (/ˈlaɪtweɪt/), 'durable' (/ˈdʊrəbl/) và 'design' (/dɪˈzaɪn/ — âm /z/).",
          "Ngữ pháp: Chú ý 'stationery' là danh từ không đếm được (không thêm '-s'); cấu trúc 'adj + enough + to V' ('spacious enough to hold everything I need', tránh 'enough spacious').",
          "Ngữ pháp: Cấu trúc nhấn mạnh 'What I really like about it is that...' đi với động từ số ít 'is', và Hiện tại hoàn thành tiếp diễn 'I've been using it for a while' cho hành động kéo dài từ quá khứ đến hiện tại."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + E (Loại túi + đồ mang bên trong)",
                text: "Thường đeo ba lô vì đựng được mọi thứ cần thiết như laptop, sạc, văn phòng phẩm và tài liệu."
              },
              {
                label: "Thương hiệu & Ưu điểm (Uniqlo · lightweight, simple and durable)",
                text: "Ba lô của hãng Uniqlo nổi tiếng; rất thích vì nhẹ, đơn giản và bền."
              },
              {
                label: "Chốt cảm nhận (very useful for my daily activities)",
                text: "Nó rất hữu ích cho các hoạt động hằng ngày của tôi."
              }
            ],
            modelAnswer:
              "I usually <strong>carry a backpack</strong> because I can <strong>put everything I need inside</strong>, such as my <strong>laptop, chargers, stationery and documents</strong>. It's from Uniqlo, a <strong>famous fashion brand</strong>. I really like it because it's <strong>lightweight, simple and durable</strong>. It's <strong>very useful</strong> for my <strong>daily activities</strong>.",
            vocab: [
              {
                word: "carry a backpack",
                ipa: "/ˈkæri ə ˈbækpæk/",
                pos: "v. phr.",
                meaning: "đeo / mang theo một chiếc ba lô",
                example: "Most university students <strong>carry a backpack</strong> to class."
              },
              {
                word: "put everything I need inside",
                ipa: "/pʊt ˈevriθɪŋ aɪ niːd ˌɪnˈsaɪd/",
                pos: "v. phr.",
                meaning: "bỏ mọi thứ tôi cần vào bên trong",
                example: "My bag is big enough so I can <strong>put everything I need inside</strong>."
              },
              {
                word: "laptop, chargers, stationery and documents",
                ipa: "/ˈlæptɑːp ˈtʃɑːrdʒərz ˈsteɪʃəneri ænd ˈdɑːkjumənts/",
                pos: "n. phr.",
                meaning: "laptop, bộ sạc, văn phòng phẩm và tài liệu",
                example: "Every morning I pack my <strong>laptop, chargers, stationery and documents</strong>."
              },
              {
                word: "famous fashion brand",
                ipa: "/ˈfeɪməs ˈfæʃn brænd/",
                pos: "n. phr.",
                meaning: "thương hiệu thời trang nổi tiếng",
                example: "Uniqlo is a <strong>famous fashion brand</strong> loved by young people."
              },
              {
                word: "lightweight, simple and durable",
                ipa: "/ˈlaɪtweɪt ˈsɪmpl ænd ˈdʊrəbl/",
                pos: "adj. phr.",
                meaning: "nhẹ, đơn giản và bền chắc",
                example: "A good school bag should be <strong>lightweight, simple and durable</strong>."
              },
              {
                word: "very useful",
                ipa: "/ˈveri ˈjuːsfl/",
                pos: "adj. phr.",
                meaning: "rất hữu ích",
                example: "Having extra side pockets is <strong>very useful</strong> for a water bottle."
              },
              {
                word: "daily activities",
                ipa: "/ˈdeɪli ækˈtɪvətiz/",
                pos: "n. phr.",
                meaning: "các hoạt động hằng ngày",
                example: "A sturdy backpack supports all of my <strong>daily activities</strong>."
              },
              {
                word: "stationery",
                ipa: "/ˈsteɪʃəneri/",
                pos: "n.",
                meaning: "văn phòng phẩm (bút, sổ, thước...)",
                example: "I keep my pens and <strong>stationery</strong> in a small pouch."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + E (spacious enough to hold everything I need)",
                text: "Thường mang ba lô vì đủ rộng để chứa mọi thứ cho hoạt động hằng ngày như laptop, sạc, văn phòng phẩm và tài liệu quan trọng."
              },
              {
                label: "Mệnh đề nhấn mạnh (What I really like about it is that...)",
                text: "Ba lô hãng Uniqlo; điểm thích nhất là nhẹ, thiết kế gọn gàng đơn giản và khá bền."
              },
              {
                label: "Trải nghiệm thực tế (I've been using it for a while)",
                text: "Đã dùng một thời gian rồi và thật sự rất hài lòng với nó."
              }
            ],
            modelAnswer:
              "I usually carry a backpack because it's <strong>spacious enough to hold</strong> everything I need for my daily activities, such as my laptop, chargers, stationery and <strong>important documents</strong>. My backpack is from Uniqlo, a <strong>well-known fashion brand</strong>. <strong>What I really like about it is that</strong> it's lightweight, has a <strong>simple and neat design</strong>, and is <strong>quite durable</strong>. <strong>I've been using it for a while</strong>, and I'm <strong>really happy with it</strong>.",
            vocab: [
              {
                word: "spacious enough to hold",
                ipa: "/ˈspeɪʃəs ɪˈnʌf tuː hoʊld/",
                pos: "adj. phr.",
                meaning: "đủ rộng rãi để chứa đựng",
                example: "I chose a backpack that is <strong>spacious enough to hold</strong> my laptop."
              },
              {
                word: "important documents",
                ipa: "/ɪmˈpɔːrtnt ˈdɑːkjumənts/",
                pos: "n. phr.",
                meaning: "những tài liệu quan trọng",
                example: "I keep my ID card and <strong>important documents</strong> in an inner zip pocket."
              },
              {
                word: "well-known fashion brand",
                ipa: "/ˌwel ˈnoʊn ˈfæʃn brænd/",
                pos: "n. phr.",
                meaning: "thương hiệu thời trang nổi tiếng",
                example: "I bought this backpack from a <strong>well-known fashion brand</strong>."
              },
              {
                word: "what I really like about it is that",
                ipa: "/wʌt aɪ ˈriːəli laɪk əˈbaʊt ɪt ɪz ðæt/",
                pos: "phr.",
                meaning: "điều tôi thật sự thích ở nó là...",
                example: "<strong>What I really like about it is that</strong> it protects my laptop from rain."
              },
              {
                word: "simple and neat design",
                ipa: "/ˈsɪmpl ænd niːt dɪˈzaɪn/",
                pos: "n. phr.",
                meaning: "thiết kế đơn giản và gọn gàng",
                example: "Its <strong>simple and neat design</strong> matches any outfit I wear."
              },
              {
                word: "quite durable",
                ipa: "/kwaɪt ˈdʊrəbl/",
                pos: "adj. phr.",
                meaning: "khá bền chắc",
                example: "The fabric feels thick and <strong>quite durable</strong> even with heavy books."
              },
              {
                word: "I've been using it for a while",
                ipa: "/aɪv bɪn ˈjuːzɪŋ ɪt fɔːr ə waɪl/",
                pos: "phr.",
                meaning: "tôi đã sử dụng nó được một thời gian rồi",
                example: "<strong>I've been using it for a while</strong>, and it still looks brand new."
              },
              {
                word: "really happy with it",
                ipa: "/ˈriːəli ˈhæpi wɪð ɪt/",
                pos: "adj. phr.",
                meaning: "thật sự rất hài lòng với nó",
                example: "It was affordable and practical, so I'm <strong>really happy with it</strong>."
              }
            ]
          }
        }
      },
      {
        id: "bags_q2",
        num: 2,
        prompt: "Do you often use plastic bags when you go shopping?",
        analysis: {
          questionType: "Câu hỏi tần suất Yes/No ('Do you often use plastic bags...'). Trả lời chân thực (có, khá thường xuyên), nêu 2 tình huống thực tế quen thuộc (chợ truyền thống & siêu thị) rồi giải thích lý do tiện lợi.",
          tense: "Hiện tại đơn ('go', 'put', 'ask', 'choose', 'are').",
          length: "4 câu mạch lạc (B1 ~48 từ | B2 ~66 từ), mô tả cực sát thực tế đi chợ và siêu thị ở Việt Nam."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'vendors' (/ˈvendərz/), 'cashiers' (/kæˈʃɪrz/ — nhấn âm 2, âm /ʃ/), 'whether' (/ˈweðər/ — đọc giống 'weather'), 'purchases' (/ˈpɜːrtʃəsɪz/) và 'cardboard' (/ˈkɑːrdbɔːrd/).",
          "Ngữ pháp: Chú ý câu bị động nhờ vả / dịch vụ 'have + O + V3' ('have my purchases packed in plastic bags'); giữ trật tự câu trần thuật sau 'whether' ('ask whether I'd like...', không đảo ngữ).",
          "Ngữ pháp: Dùng giới từ 'into' cho hành động bỏ đồ vào túi ('put the things I buy into plastic bags') và 'in' cho trạng thái đóng gói ('packed in plastic bags')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Trả lời thẳng - Yes, I do)",
                text: "Yes, I do."
              },
              {
                label: "E (2 tình huống thực tế: đi chợ & đi siêu thị)",
                text: "Ở chợ người bán thường bỏ đồ vào túi ni-lông; ở siêu thị thu ngân hỏi muốn lấy túi ni-lông hay thùng giấy."
              },
              {
                label: "Lý do chọn (convenient and easy to carry)",
                text: "Thường chọn túi ni-lông vì chúng tiện lợi và dễ xách."
              }
            ],
            modelAnswer:
              "Yes, I do. When I go to the <strong>local market</strong>, <strong>sellers</strong> usually <strong>put the things I buy into</strong> <strong>plastic bags</strong>. At supermarkets, <strong>cashiers</strong> often <strong>ask me whether</strong> I want a plastic bag or a <strong>cardboard box</strong>. I usually choose plastic bags because they're <strong>convenient and easy to carry</strong>.",
            vocab: [
              {
                word: "local market",
                ipa: "/ˈloʊkl ˈmɑːrkɪt/",
                pos: "n. phr.",
                meaning: "chợ địa phương, chợ truyền thống",
                example: "My mom buys fresh vegetables at the <strong>local market</strong> every morning."
              },
              {
                word: "sellers",
                ipa: "/ˈselərz/",
                pos: "n.",
                meaning: "những người bán hàng",
                example: "Market <strong>sellers</strong> usually pack fruit in small plastic bags."
              },
              {
                word: "put the things I buy into",
                ipa: "/pʊt ðə θɪŋz aɪ baɪ ˈɪntuː/",
                pos: "v. phr.",
                meaning: "bỏ những thứ tôi mua vào trong",
                example: "They quickly <strong>put the things I buy into</strong> separate bags."
              },
              {
                word: "plastic bags",
                ipa: "/ˈplæstɪk bæɡz/",
                pos: "n. phr.",
                meaning: "túi ni-lông, túi nhựa",
                example: "Many shoppers still receive free <strong>plastic bags</strong> at checkout."
              },
              {
                word: "cashiers",
                ipa: "/kæˈʃɪrz/",
                pos: "n.",
                meaning: "nhân viên thu ngân",
                example: "Supermarket <strong>cashiers</strong> scan items and pack them quickly."
              },
              {
                word: "ask me whether",
                ipa: "/æsk miː ˈweðər/",
                pos: "v. phr.",
                meaning: "hỏi tôi xem liệu...",
                example: "Staff often <strong>ask me whether</strong> I brought my own shopping bag."
              },
              {
                word: "cardboard box",
                ipa: "/ˈkɑːrdbɔːrd bɒks/",
                pos: "n. phr.",
                meaning: "thùng giấy các-tông",
                example: "For heavy drinks, a <strong>cardboard box</strong> is safer than a bag."
              },
              {
                word: "convenient and easy to carry",
                ipa: "/kənˈviːniənt ænd ˈiːzi tuː ˈkæri/",
                pos: "adj. phr.",
                meaning: "tiện lợi và dễ mang xách",
                example: "Light bags are <strong>convenient and easy to carry</strong> on a motorbike."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Trả lời tự nhiên - Yes, quite often)",
                text: "Yes, quite often."
              },
              {
                label: "E (Đi chợ với 'vendors' & Đi siêu thị/trung tâm thương mại với 'have my purchases packed')",
                text: "Ở chợ tiểu thương bỏ sẵn vào túi ni-lông; ở siêu thị hoặc TTTM thu ngân hỏi muốn đóng gói bằng túi ni-lông hay thùng các-tông."
              },
              {
                label: "Lý do (Most of the time + easier to carry around)",
                text: "Phần lớn thời gian chọn túi ni-lông vì tiện lợi hơn và dễ mang theo xung quanh hơn."
              }
            ],
            modelAnswer:
              "Yes, <strong>quite often</strong>. When I go to the local market, <strong>the vendors</strong> usually put the things I buy into plastic bags. When I go to a supermarket or <strong>shopping mall</strong>, the cashiers often ask whether I'd like to <strong>have my purchases packed in</strong> plastic bags or a cardboard box. <strong>Most of the time</strong>, I choose plastic bags because they're <strong>more convenient</strong> and <strong>easier to carry around</strong>.",
            vocab: [
              {
                word: "quite often",
                ipa: "/kwaɪt ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "khá thường xuyên",
                example: "I end up using single-use bags <strong>quite often</strong> when buying street food."
              },
              {
                word: "the vendors",
                ipa: "/ðə ˈvendərz/",
                pos: "n. phr.",
                meaning: "các tiểu thương, người bán hàng (ở chợ/lề đường)",
                example: "<strong>The vendors</strong> at the morning market are always very friendly."
              },
              {
                word: "shopping mall",
                ipa: "/ˈʃɒpɪŋ mɔːl/",
                pos: "n. phr.",
                meaning: "trung tâm thương mại",
                example: "We went to a large <strong>shopping mall</strong> on Sunday afternoon."
              },
              {
                word: "have my purchases packed in",
                ipa: "/hæv maɪ ˈpɜːrtʃəsɪz pækt ɪn/",
                pos: "v. phr.",
                meaning: "nhờ đóng gói đồ đã mua vào trong",
                example: "I usually ask to <strong>have my purchases packed in</strong> one big bag."
              },
              {
                word: "most of the time",
                ipa: "/moʊst əv ðə taɪm/",
                pos: "adv. phr.",
                meaning: "phần lớn thời gian, hầu hết mọi lúc",
                example: "<strong>Most of the time</strong>, I forget to bring a cloth bag with me."
              },
              {
                word: "more convenient",
                ipa: "/mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "tiện lợi hơn",
                example: "Plastic bags feel <strong>more convenient</strong> when I ride a motorbike."
              },
              {
                word: "easier to carry around",
                ipa: "/ˈiːziər tuː ˈkæri əˈraʊnd/",
                pos: "adj. phr.",
                meaning: "dễ dàng xách/mang đi xung quanh hơn",
                example: "Compared to a bulky box, bags are much <strong>easier to carry around</strong>."
              },
              {
                word: "cardboard box",
                ipa: "/ˈkɑːrdbɔːrd bɒks/",
                pos: "n. phr.",
                meaning: "thùng giấy các-tông",
                example: "Supermarkets provide a free <strong>cardboard box</strong> for large orders."
              }
            ]
          }
        }
      },
      {
        id: "bags_q3",
        num: 3,
        prompt: "Do you think people should use reusable bags instead of plastic bags? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think people should... Why?'). Khẳng định đồng tình, nêu 3 lợi ích rõ ràng (thân thiện môi trường + dùng nhiều lần + bền đựng nhiều đồ).",
          tense: "Hiện tại đơn kết hợp động từ khuyết thiếu ('should use', 'can be used', 'don't have to throw', 'can hold').",
          length: "3 câu mạch lạc (B1 ~41 từ | B2 ~57 từ), kết nối trực tiếp sang chủ đề Recycling ở Nhóm 08."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'reusable' (/ˌriːˈjuːzəbl/ — âm /z/), 'environmentally' (/ɪnˌvaɪrənˈmentəli/), 'waste' (/weɪst/ — âm cuối /st/), 'throw' (/θroʊ/ — âm /θ/) và 'groceries' (/ˈɡroʊsəriz/).",
          "Ngữ pháp: Dùng đại từ thay thế 'ones' để tránh lặp từ 'bags' ('instead of plastic ones', 'reusable ones can be used many times'); sau 'instead of' phải dùng V-ing ('instead of throwing them away').",
          "Ngữ pháp: Chú ý bị động với động từ khuyết thiếu ('can be used many times') và cụm động từ 'throw + đại từ + away' (đặt 'them' ở giữa: 'throw them away', không nói 'throw away them')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R1 (Khẳng định + bảo vệ môi trường & giảm rác nhựa)",
                text: "Đồng tình vì túi tái sử dụng tốt cho môi trường hơn và giúp giảm rác thải nhựa."
              },
              {
                label: "R2 (Dùng nhiều lần thay vì vứt bỏ)",
                text: "Có thể dùng nhiều lần thay vì vứt đi ngay sau khi mua sắm."
              },
              {
                label: "R3 (Bền và đựng được nhiều thực phẩm)",
                text: "Chúng cũng bền và đựng được rất nhiều đồ tạp hóa (a lot of groceries)."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. People should use <strong>reusable bags</strong> because they're <strong>better for the environment</strong> and help <strong>reduce plastic waste</strong>. We can <strong>use them many times</strong> <strong>instead of</strong> <strong>throwing them away</strong> after shopping. They're also durable and can carry <strong>a lot of groceries</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, switching to cloth bags is a smart habit."
              },
              {
                word: "reusable bags",
                ipa: "/ˌriːˈjuːzəbl bæɡz/",
                pos: "n. phr.",
                meaning: "túi có thể tái sử dụng nhiều lần",
                example: "More shoppers are bringing <strong>reusable bags</strong> to supermarkets."
              },
              {
                word: "better for the environment",
                ipa: "/ˈbetər fɔːr ði ɪnˈvaɪrənmənt/",
                pos: "adj. phr.",
                meaning: "tốt hơn cho môi trường",
                example: "Using cloth totes is much <strong>better for the environment</strong>."
              },
              {
                word: "reduce plastic waste",
                ipa: "/rɪˈduːs ˈplæstɪk weɪst/",
                pos: "v. phr.",
                meaning: "giảm thiểu rác thải nhựa",
                example: "Small daily choices can help <strong>reduce plastic waste</strong>."
              },
              {
                word: "use them many times",
                ipa: "/juːz ðem ˈmeni taɪmz/",
                pos: "v. phr.",
                meaning: "sử dụng chúng nhiều lần",
                example: "Canvas bags are washable so we can <strong>use them many times</strong>."
              },
              {
                word: "instead of",
                ipa: "/ɪnˈsted ʌv/",
                pos: "prep.",
                meaning: "thay vì",
                example: "I carry a tote bag <strong>instead of</strong> asking for plastic bags."
              },
              {
                word: "throwing them away",
                ipa: "/ˈθroʊɪŋ ðem əˈweɪ/",
                pos: "phr. v.",
                meaning: "vứt bỏ chúng đi",
                example: "We should reuse shopping bags instead of <strong>throwing them away</strong>."
              },
              {
                word: "a lot of groceries",
                ipa: "/ə lɑːt əv ˈɡroʊsəriz/",
                pos: "n. phr.",
                meaning: "rất nhiều đồ tạp hóa / thực phẩm",
                example: "Strong fabric bags easily hold <strong>a lot of groceries</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (instead of plastic ones + environmentally friendly)",
                text: "Nên dùng túi tái sử dụng thay vì túi nhựa vì thân thiện với môi trường hơn và giảm rác thải nhựa."
              },
              {
                label: "R2 (Unlike plastic bags + bị động 'can be used many times')",
                text: "Khác với túi nhựa, túi tái sử dụng dùng được nhiều lần nên không phải vứt đi sau mỗi lần đi mua sắm."
              },
              {
                label: "R3 (Not only that + durable + hold plenty of groceries)",
                text: "Không chỉ vậy, chúng còn khá bền và đựng được rất nhiều thực phẩm."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think people should use reusable bags <strong>instead of plastic ones</strong> because they're more <strong>environmentally friendly</strong> and help reduce plastic waste. <strong>Unlike plastic bags</strong>, <strong>reusable ones</strong> <strong>can be used many times</strong>, so we don't have to throw them away <strong>after every shopping trip</strong>. <strong>Not only that</strong>, they're quite durable and can <strong>hold plenty of groceries</strong>.",
            vocab: [
              {
                word: "instead of plastic ones",
                ipa: "/ɪnˈsted ʌv ˈplæstɪk wʌnz/",
                pos: "phr.",
                meaning: "thay vì những chiếc túi nhựa",
                example: "I try to bring cloth bags <strong>instead of plastic ones</strong>."
              },
              {
                word: "environmentally friendly",
                ipa: "/ɪnˌvaɪrənˈmentəli ˈfrendli/",
                pos: "adj. phr.",
                meaning: "thân thiện với môi trường",
                example: "Choosing <strong>environmentally friendly</strong> products protects nature."
              },
              {
                word: "unlike plastic bags",
                ipa: "/ˌʌnˈlaɪk ˈplæstɪk bæɡz/",
                pos: "phr.",
                meaning: "không giống như túi ni-lông",
                example: "<strong>Unlike plastic bags</strong>, canvas bags rarely tear easily."
              },
              {
                word: "reusable ones",
                ipa: "/ˌriːˈjuːzəbl wʌnz/",
                pos: "n. phr.",
                meaning: "những chiếc túi tái sử dụng",
                example: "I keep two <strong>reusable ones</strong> inside my motorbike trunk."
              },
              {
                word: "can be used many times",
                ipa: "/kæn bi juːzd ˈmeni taɪmz/",
                pos: "v. phr.",
                meaning: "có thể được sử dụng nhiều lần",
                example: "Quality shopping totes <strong>can be used many times</strong> over the years."
              },
              {
                word: "after every shopping trip",
                ipa: "/ˈæftər ˈevri ˈʃɒpɪŋ trɪp/",
                pos: "adv. phr.",
                meaning: "sau mỗi chuyến đi mua sắm",
                example: "We stop throwing away bags <strong>after every shopping trip</strong>."
              },
              {
                word: "not only that",
                ipa: "/nɒt ˈoʊnli ðæt/",
                pos: "phr.",
                meaning: "không chỉ vậy, hơn thế nữa",
                example: "<strong>Not only that</strong>, reusable bags look much neater to carry."
              },
              {
                word: "hold plenty of groceries",
                ipa: "/hoʊld ˈplenti əv ˈɡroʊsəriz/",
                pos: "v. phr.",
                meaning: "chứa được rất nhiều đồ tạp hóa",
                example: "One large tote can <strong>hold plenty of groceries</strong> comfortably."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-farming-in-vietnam",
    number: "38",
    title: "Farming in Vietnam",
    titleVi: "Nông nghiệp ở Việt Nam",
    description: "Luyện 3 câu hỏi về vai trò của nông nghiệp, trải nghiệm làm nông và sự quan tâm của giới trẻ hiện nay.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "farming_q1",
        num: 1,
        prompt: "Is farming important in Vietnam? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "farming_q2",
        num: 2,
        prompt: "Have you ever done any farm work? What was it like?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "farming_q3",
        num: 3,
        prompt: "Do you think young people in Vietnam are interested in farming nowadays? Why or why not?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-clothes",
    number: "14",
    title: "Clothes",
    titleVi: "Quần áo & Trang phục",
    description: "Luyện 3 câu hỏi về màu sắc trang phục yêu thích, quần áo mặc hằng ngày và mối liên hệ với tính cách.",
    questionsCount: 3,
    questions: [
      {
        id: "clothes_q1",
        num: 1,
        prompt: "Do you prefer wearing bright-colored or dark-colored clothes? Why?",
        analysis: {
          questionType: "Câu hỏi lựa chọn ('Do you prefer wearing bright-colored or dark-colored clothes? Why?'). Chọn rõ đồ tối màu (đen, xám), nêu 2 lý do (dễ phối đồ tiết kiệm thời gian + trông gọn gàng tự tin).",
          tense: "Hiện tại đơn ('prefer', 'are', 'don't have to', 'give', 'makes').",
          length: "3–4 câu mạch lạc (B1 ~42 từ | B2 ~54 từ), câu chữ tự nhiên và dễ áp dụng ngay."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'colored' (/ˈkʌlərd/ — vần /ʌ/, 2 âm tiết), 'clothes' (/kloʊðz/ — chỉ 1 âm tiết, không đọc 'cờ-lâu-dơt'), 'outfit' (/ˈaʊtfɪt/) và 'especially' (/ɪˈspeʃəli/).",
          "Ngữ pháp: Dùng V-ing sau 'prefer' và 'spend time' ('prefer wearing dark-colored clothes', 'spend too much time choosing what to wear', tránh 'spend time to choose').",
          "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which + V số ít' cho cả vế trước (', which makes me feel comfortable and confident') và 'mix and match with other items' (phối đồ)."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Chọn đồ tối màu - đen và xám)",
                text: "I prefer wearing dark-colored clothes, especially black and grey."
              },
              {
                label: "R1 (Dễ phối đồ → tiết kiệm thời gian chọn trang phục)",
                text: "Dễ phối với quần áo khác nên không tốn nhiều thời gian chọn đồ."
              },
              {
                label: "R2 & Chốt (look simple and neat)",
                text: "Trông đơn giản và gọn gàng, đó là lý do mặc chúng khá thường xuyên."
              }
            ],
            modelAnswer:
              "I prefer <strong>wearing dark-colored clothes</strong>, especially <strong>black and grey</strong>. They're <strong>easy to match</strong> with other clothes, so I don't have to <strong>spend much time</strong> <strong>choosing an outfit</strong>. I also think they <strong>look simple and neat</strong>. <strong>That's why</strong> I wear them <strong>quite often</strong>.",
            vocab: [
              {
                word: "wearing dark-colored clothes",
                ipa: "/ˈwerɪŋ ˈdɑːrk ˈkʌlərd kloʊðz/",
                pos: "n. phr.",
                meaning: "việc mặc quần áo tối màu",
                example: "I prefer <strong>wearing dark-colored clothes</strong> to school every day."
              },
              {
                word: "black and grey",
                ipa: "/blæk ænd ɡreɪ/",
                pos: "n. phr.",
                meaning: "màu đen và màu xám",
                example: "Most of my everyday shirts are <strong>black and grey</strong>."
              },
              {
                word: "easy to match",
                ipa: "/ˈiːzi tuː mætʃ/",
                pos: "adj. phr.",
                meaning: "dễ phối hợp",
                example: "Dark jeans are very <strong>easy to match</strong> with any T-shirt."
              },
              {
                word: "spend much time",
                ipa: "/spend mʌtʃ taɪm/",
                pos: "v. phr.",
                meaning: "tốn nhiều thời gian",
                example: "I don't like to <strong>spend much time</strong> getting dressed in the morning."
              },
              {
                word: "choosing an outfit",
                ipa: "/ˈtʃuːzɪŋ ən ˈaʊtfɪt/",
                pos: "n. phr.",
                meaning: "chọn một bộ trang phục",
                example: "Simple colors save me minutes when <strong>choosing an outfit</strong>."
              },
              {
                word: "look simple and neat",
                ipa: "/lʊk ˈsɪmpl ænd niːt/",
                pos: "v. phr.",
                meaning: "trông đơn giản và gọn gàng",
                example: "Dark polo shirts always <strong>look simple and neat</strong>."
              },
              {
                word: "that's why",
                ipa: "/ðæts waɪ/",
                pos: "phr.",
                meaning: "đó là lý do tại sao",
                example: "<strong>That's why</strong> my wardrobe is full of dark colors."
              },
              {
                word: "quite often",
                ipa: "/kwaɪt ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "khá thường xuyên",
                example: "I wear grey hoodies <strong>quite often</strong> on cool days."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Chọn đồ tối màu - especially black and grey)",
                text: "I prefer wearing dark-colored clothes, especially black and grey."
              },
              {
                label: "R1 (One reason is that + mix and match with other items)",
                text: "Dễ phối với các món đồ khác nên không phải tốn quá nhiều thời gian chọn xem mặc gì."
              },
              {
                label: "R2 + Cảm xúc (Besides + neat and simple look + , which makes me...)",
                text: "Ngoài ra còn tạo vẻ ngoài gọn gàng, tối giản giúp mình thấy thoải mái và tự tin."
              }
            ],
            modelAnswer:
              "I prefer wearing dark-colored clothes, especially black and grey. <strong>One reason is that</strong> they're easy to <strong>mix and match</strong> with <strong>other items</strong>, so I don't have to spend too much time <strong>choosing what to wear</strong>. <strong>Besides</strong>, I think dark-colored clothes give me a <strong>neat and simple look</strong>, <strong>which makes me</strong> feel <strong>comfortable and confident</strong>.",
            vocab: [
              {
                word: "one reason is that",
                ipa: "/wʌn ˈriːzn ɪz ðæt/",
                pos: "phr.",
                meaning: "một lý do là...",
                example: "<strong>One reason is that</strong> dark fabrics don't show stains easily."
              },
              {
                word: "mix and match",
                ipa: "/mɪks ænd mætʃ/",
                pos: "v. phr.",
                meaning: "phối đồ linh hoạt",
                example: "Basic colors are super easy to <strong>mix and match</strong> every day."
              },
              {
                word: "other items",
                ipa: "/ˈʌðər ˈaɪtəmz/",
                pos: "n. phr.",
                meaning: "những món đồ khác",
                example: "A black jacket goes well with almost all <strong>other items</strong>."
              },
              {
                word: "choosing what to wear",
                ipa: "/ˈtʃuːzɪŋ wʌt tuː wer/",
                pos: "n. phr.",
                meaning: "chọn xem nên mặc gì",
                example: "I hate wasting half an hour <strong>choosing what to wear</strong>."
              },
              {
                word: "besides",
                ipa: "/bɪˈsaɪdz/",
                pos: "adv.",
                meaning: "bên cạnh đó, ngoài ra",
                example: "<strong>Besides</strong>, dark outfits fit both casual and formal events."
              },
              {
                word: "neat and simple look",
                ipa: "/niːt ænd ˈsɪmpl lʊk/",
                pos: "n. phr.",
                meaning: "vẻ ngoài gọn gàng và tối giản",
                example: "Plain shirts always give me a <strong>neat and simple look</strong>."
              },
              {
                word: "which makes me",
                ipa: "/wɪtʃ meɪks miː/",
                pos: "phr.",
                meaning: "điều mà khiến tôi",
                example: "They fit really well, <strong>which makes me</strong> feel relaxed all day."
              },
              {
                word: "comfortable and confident",
                ipa: "/ˈkʌmftəbl ænd ˈkɒnfɪdənt/",
                pos: "adj. phr.",
                meaning: "thoải mái và tự tin",
                example: "Wearing clothes I like helps me feel <strong>comfortable and confident</strong>."
              }
            ]
          }
        }
      },
      {
        id: "clothes_q2",
        num: 2,
        prompt: "What kind of clothes do you usually wear every day?",
        analysis: {
          questionType: "Câu hỏi thói quen ('What kind of clothes do you usually wear every day?'). Mở đầu linh hoạt 'It depends on the situation' rồi chia 2 bối cảnh rõ rệt: ở nhà/đi chơi (đồ thường ngày) ↔ đi học/có hẹn (đồ lịch sự).",
          tense: "Hiện tại đơn ('depends', 'wear', 'go for', 'tend to wear', 'helps').",
          length: "3–4 câu mạch lạc (B1 ~49 từ | B2 ~74 từ), tương phản rõ bằng 'However'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'casual' (/ˈkæʒuəl/ — âm /ʒ/), 'trousers' (/ˈtraʊzərz/), 'appointment' (/əˈpɔɪntmənt/ — nhấn âm 2), 'formal' (/ˈfɔːrml/) và 'presentable' (/prɪˈzentəbl/ — nhấn âm 2).",
          "Ngữ pháp: Nhớ dùng số nhiều với đồ mặc cặp ống ('shorts', 'jeans', 'trousers', không nói 'a trouser' hoặc 'short'); cấu trúc song song sau 'when I'm' ('at home or hanging out with my friends').",
          "Ngữ pháp: Dùng 'usually go for + N' (thường chọn) và 'tend to + V' ('tend to wear something a bit more formal'); so sánh hơn của tính từ ngắn 'neat' là 'neater' ('look neater and more presentable')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Mở đầu linh hoạt - It depends on the situation)",
                text: "It depends on the situation."
              },
              {
                label: "Bối cảnh 1 (Ở nhà / Đi chơi → casual clothes)",
                text: "Mặc đồ thoải mái như áo thun, áo polo, quần short vì rất dễ chịu."
              },
              {
                label: "Bối cảnh 2 (However · Đi học / Gặp ai đó → shirts and trousers)",
                text: "Thích mặc áo sơ mi và quần tây để trông gọn gàng, chỉnh tề (neat and tidy)."
              }
            ],
            modelAnswer:
              "<strong>It depends on the situation</strong>. When I'm <strong>at home</strong> or going out with my friends, I usually wear <strong>casual clothes</strong> like <strong>T-shirts, polo shirts and shorts</strong> because they're <strong>comfortable</strong>. <strong>However</strong>, when I go to school or meet someone, I prefer wearing <strong>shirts and trousers</strong> to <strong>look neat and tidy</strong>.",
            vocab: [
              {
                word: "it depends on the situation",
                ipa: "/ɪt dɪˈpendz ɒn ðə ˌsɪtʃuˈeɪʃn/",
                pos: "phr.",
                meaning: "còn tùy thuộc vào hoàn cảnh/tình huống",
                example: "What I wear each morning really <strong>depends on the situation</strong>."
              },
              {
                word: "at home",
                ipa: "/æt hoʊm/",
                pos: "adv. phr.",
                meaning: "ở nhà",
                example: "I always wear soft cotton clothes when I relax <strong>at home</strong>."
              },
              {
                word: "casual clothes",
                ipa: "/ˈkæʒuəl kloʊðz/",
                pos: "n. phr.",
                meaning: "trang phục thường ngày, thoải mái",
                example: "Students usually wear <strong>casual clothes</strong> on weekends."
              },
              {
                word: "T-shirts, polo shirts and shorts",
                ipa: "/ˈtiːʃɜːrts ˈpoʊloʊ ʃɜːrts ænd ʃɔːrts/",
                pos: "n. phr.",
                meaning: "áo thun, áo polo và quần đùi",
                example: "In hot weather, <strong>T-shirts, polo shirts and shorts</strong> are ideal."
              },
              {
                word: "comfortable",
                ipa: "/ˈkʌmftəbl/",
                pos: "adj.",
                meaning: "thoải mái, dễ chịu",
                example: "Loose clothes are super <strong>comfortable</strong> for hanging out."
              },
              {
                word: "however",
                ipa: "/haʊˈevər/",
                pos: "adv.",
                meaning: "tuy nhiên",
                example: "<strong>However</strong>, I dress more carefully for presentations."
              },
              {
                word: "shirts and trousers",
                ipa: "/ʃɜːrts ænd ˈtraʊzərz/",
                pos: "n. phr.",
                meaning: "áo sơ mi và quần tây",
                example: "I wear clean <strong>shirts and trousers</strong> when meeting teachers."
              },
              {
                word: "look neat and tidy",
                ipa: "/lʊk niːt ænd ˈtaɪdi/",
                pos: "v. phr.",
                meaning: "trông gọn gàng, ngăn nắp",
                example: "Ironing my shirt helps me <strong>look neat and tidy</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (I would say it depends on the situation)",
                text: "I would say it depends on the situation."
              },
              {
                label: "Bối cảnh 1 (usually go for casual clothes + easy to wear)",
                text: "Khi ở nhà hoặc đi chơi với bạn, thường chọn đồ thoải mái như áo polo, quần short, quần jeans vì thoải mái và dễ mặc."
              },
              {
                label: "Bối cảnh 2 & Chốt (have an appointment + tend to wear + more presentable)",
                text: "Khi đi học hay có cuộc hẹn thì có xu hướng mặc trang trọng hơn chút như sơ mi, quần tây để trông gọn gàng và lịch sự hơn."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> it depends on the situation. When I'm at home or <strong>hanging out with my friends</strong>, I <strong>usually go for</strong> casual clothes, such as polo shirts, shorts or jeans, because they're comfortable and <strong>easy to wear</strong>. However, when I go to school or <strong>have an appointment</strong> with someone, I <strong>tend to wear</strong> <strong>something a bit more formal</strong>, like a shirt and trousers. I think this helps me look <strong>neater and more presentable</strong>.",
            vocab: [
              {
                word: "I would say",
                ipa: "/aɪ wʊd seɪ/",
                pos: "phr.",
                meaning: "theo tôi thì, tôi cho rằng",
                example: "<strong>I would say</strong> comfort is my top priority at home."
              },
              {
                word: "hanging out with my friends",
                ipa: "/ˈhæŋɪŋ aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi chơi, tụ tập cùng bạn bè",
                example: "I wear jeans and sneakers when <strong>hanging out with my friends</strong>."
              },
              {
                word: "usually go for",
                ipa: "/ˈjuːʒuəli ɡoʊ fɔːr/",
                pos: "phr. v.",
                meaning: "thường lựa chọn",
                example: "On busy mornings, I <strong>usually go for</strong> a simple polo shirt."
              },
              {
                word: "easy to wear",
                ipa: "/ˈiːzi tuː wer/",
                pos: "adj. phr.",
                meaning: "dễ mặc, không cầu kỳ",
                example: "Cotton polo shirts are lightweight and <strong>easy to wear</strong>."
              },
              {
                word: "have an appointment",
                ipa: "/hæv ən əˈpɔɪntmənt/",
                pos: "v. phr.",
                meaning: "có một cuộc hẹn",
                example: "I always check my outfit when I <strong>have an appointment</strong>."
              },
              {
                word: "tend to wear",
                ipa: "/tend tuː wer/",
                pos: "v. phr.",
                meaning: "có xu hướng mặc",
                example: "For formal meetings, I <strong>tend to wear</strong> neutral colors."
              },
              {
                word: "something a bit more formal",
                ipa: "/ˈsʌmθɪŋ ə bɪt mɔːr ˈfɔːrml/",
                pos: "n. phr.",
                meaning: "trang phục trang trọng hơn một chút",
                example: "I switch to <strong>something a bit more formal</strong> at university."
              },
              {
                word: "neater and more presentable",
                ipa: "/ˈniːtər ænd mɔːr prɪˈzentəbl/",
                pos: "adj. phr.",
                meaning: "gọn gàng và chỉnh tề, lịch sự hơn",
                example: "A tucked-in shirt makes you look <strong>neater and more presentable</strong>."
              }
            ]
          }
        }
      },
      {
        id: "clothes_q3",
        num: 3,
        prompt: "Do you think the clothes people wear can show their personality? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think... Why?'). Đồng ý ở mức vừa phải ('somehow'), so sánh 2 kiểu ăn mặc (lịch sự ↔ thường ngày) rồi chốt góc nhìn khách quan không đánh giá hoàn toàn qua vẻ ngoài.",
          tense: "Hiện tại đơn kết hợp động từ khuyết thiếu diễn đạt phỏng đoán mềm ('can reflect', 'might appear', 'may seem').",
          length: "4–5 câu mạch lạc (B1 ~53 từ | B2 ~63 từ), dùng các từ giảm nhẹ (hedging) rất tự nhiên như 'somehow', 'might', 'may'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'personality' (/ˌpɜːrsəˈnæləti/ — nhấn âm 3), 'reflect' (/rɪˈflekt/ — nhấn âm 2), 'serious' (/ˈsɪriəs/), 'professional' (/prəˈfeʃənl/) và 'judge' (/dʒʌdʒ/).",
          "Ngữ pháp: Chú ý hòa hợp động từ trong mệnh đề quan hệ với chủ ngữ số ít 'someone' ('someone who often wears... might appear') so với số nhiều 'people / those' ('people who frequently wear... may seem').",
          "Ngữ pháp: Dùng cấu trúc 'appear to be + adj' ('might appear to be quite serious or professional') và 'judge someone's personality by + N' ('just by the way they dress')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Đồng tình mức vừa phải - somehow show)",
                text: "Yes, I think so. I think clothes can somehow show a person's personality."
              },
              {
                label: "E (So sánh 2 nhóm: sơ mi quần tây ↔ đồ thường ngày)",
                text: "Người hay mặc sơ mi quần tây trông khá nghiêm túc; ngược lại người mặc đồ thường ngày trông thân thiện và dễ gần hơn."
              },
              {
                label: "Cân bằng quan điểm (However + can't tell us everything)",
                text: "Tuy nhiên quần áo không thể nói lên tất cả về một con người."
              }
            ],
            modelAnswer:
              "Yes, I think so. I think clothes can <strong>somehow</strong> <strong>show a person's personality</strong>. For example, people who often wear <strong>shirts and trousers</strong> may <strong>look quite serious</strong>. <strong>On the other hand</strong>, those who wear <strong>casual clothes</strong> may seem more <strong>friendly and easy-going</strong>. However, I don't think clothes can <strong>tell us everything</strong> about a person.",
            vocab: [
              {
                word: "somehow",
                ipa: "/ˈsʌmhaʊ/",
                pos: "adv.",
                meaning: "phần nào đó, theo một cách nào đó",
                example: "Our daily choices can <strong>somehow</strong> show what we like."
              },
              {
                word: "show a person's personality",
                ipa: "/ʃoʊ ə ˈpɜːrsnz ˌpɜːrsəˈnæləti/",
                pos: "v. phr.",
                meaning: "thể hiện tính cách của một người",
                example: "Colors and styles can <strong>show a person's personality</strong>."
              },
              {
                word: "shirts and trousers",
                ipa: "/ʃɜːrts ænd ˈtraʊzərz/",
                pos: "n. phr.",
                meaning: "áo sơ mi và quần tây",
                example: "Office workers often wear <strong>shirts and trousers</strong>."
              },
              {
                word: "look quite serious",
                ipa: "/lʊk kwaɪt ˈsɪriəs/",
                pos: "v. phr.",
                meaning: "trông khá nghiêm túc",
                example: "Formal dark suits can make someone <strong>look quite serious</strong>."
              },
              {
                word: "on the other hand",
                ipa: "/ɒn ði ˈʌðər hænd/",
                pos: "phr.",
                meaning: "mặt khác, ngược lại",
                example: "<strong>On the other hand</strong>, bright colors often look cheerful."
              },
              {
                word: "casual clothes",
                ipa: "/ˈkæʒuəl kloʊðz/",
                pos: "n. phr.",
                meaning: "trang phục thường ngày",
                example: "Students in <strong>casual clothes</strong> look relaxed and approachable."
              },
              {
                word: "friendly and easy-going",
                ipa: "/ˈfrendli ænd ˌiːzi ˈɡoʊɪŋ/",
                pos: "adj. phr.",
                meaning: "thân thiện và dễ gần, thoải mái",
                example: "People in simple T-shirts often seem <strong>friendly and easy-going</strong>."
              },
              {
                word: "tell us everything",
                ipa: "/tel ʌs ˈevriθɪŋ/",
                pos: "v. phr.",
                meaning: "nói cho chúng ta biết mọi thứ",
                example: "First impressions cannot <strong>tell us everything</strong> about someone."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Khẳng định mềm - somehow reflect their personality)",
                text: "Tin rằng quần áo mọi người mặc phần nào có thể phản ánh tính cách của họ."
              },
              {
                label: "E (So sánh 2 nhóm: serious or professional ↔ friendly and easy-going)",
                text: "Người hay mặc sơ mi quần tây có vẻ nghiêm túc, chuyên nghiệp; mặt khác người hay mặc đồ thường ngày trông thân thiện, dễ gần hơn."
              },
              {
                label: "Cân bằng quan điểm (However + judge someone's personality just by the way they dress)",
                text: "Tuy nhiên không thể đánh giá tính cách một người chỉ qua cách họ ăn mặc."
              }
            ],
            modelAnswer:
              "Yes, I think so. I believe the clothes people wear can somehow <strong>reflect their personality</strong>. For example, someone who often wears shirts and trousers might <strong>appear to be</strong> quite <strong>serious or professional</strong>. On the other hand, people who <strong>frequently wear</strong> casual clothes <strong>may seem</strong> more friendly and easy-going. However, I don't think we can <strong>judge someone's personality</strong> <strong>just by</strong> <strong>the way they dress</strong>.",
            vocab: [
              {
                word: "reflect their personality",
                ipa: "/rɪˈflekt ðer ˌpɜːrsəˈnæləti/",
                pos: "v. phr.",
                meaning: "phản ánh tính cách của họ",
                example: "People's clothing choices often <strong>reflect their personality</strong>."
              },
              {
                word: "appear to be",
                ipa: "/əˈpɪr tuː bi/",
                pos: "v. phr.",
                meaning: "có vẻ như là, trông có vẻ",
                example: "Someone in a neat suit might <strong>appear to be</strong> very disciplined."
              },
              {
                word: "serious or professional",
                ipa: "/ˈsɪriəs ɔːr prəˈfeʃənl/",
                pos: "adj. phr.",
                meaning: "nghiêm túc hoặc chuyên nghiệp",
                example: "Formal outfits help candidates look <strong>serious or professional</strong>."
              },
              {
                word: "frequently wear",
                ipa: "/ˈfriːkwəntli wer/",
                pos: "v. phr.",
                meaning: "thường xuyên mặc",
                example: "Young people <strong>frequently wear</strong> sneakers and hoodies to class."
              },
              {
                word: "may seem",
                ipa: "/meɪ siːm/",
                pos: "v. phr.",
                meaning: "có thể trông có vẻ",
                example: "Relaxed outfits <strong>may seem</strong> more welcoming to new friends."
              },
              {
                word: "judge someone's personality",
                ipa: "/dʒʌdʒ ˈsʌmwʌnz ˌpɜːrsəˈnæləti/",
                pos: "v. phr.",
                meaning: "đánh giá tính cách của ai đó",
                example: "It is unfair to <strong>judge someone's personality</strong> too quickly."
              },
              {
                word: "just by",
                ipa: "/dʒʌst baɪ/",
                pos: "phr.",
                meaning: "chỉ dựa vào, chỉ qua",
                example: "You cannot know a person well <strong>just by</strong> their appearance."
              },
              {
                word: "the way they dress",
                ipa: "/ðə weɪ ðeɪ dres/",
                pos: "n. phr.",
                meaning: "cách họ ăn mặc",
                example: "A person's kindness matters much more than <strong>the way they dress</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-saving-money",
    number: "16",
    title: "Saving money",
    titleVi: "Tiết kiệm tiền",
    description: "Luyện 3 câu hỏi về thói quen tiết kiệm tiền hồi nhỏ, mục đích tiết kiệm và giáo dục trẻ em tiết kiệm.",
    questionsCount: 3,
    questions: [
      {
        id: "saving_money_q1",
        num: 1,
        prompt: "Did you save money when you were a child?",
        analysis: {
          questionType: "Câu hỏi quá khứ Yes/No ('Did you save money when you were a child?'). Mở đầu tự nhiên bằng 'No, not really', giải thích bối cảnh hồi nhỏ chỉ nhận tiền ăn sáng rồi chốt cột mốc bắt đầu tiết kiệm từ khi vào đại học.",
          tense: "Quá khứ đơn xuyên suốt ('was', 'gave', 'didn't let', 'wasn't aware', 'started', 'began', 'entered').",
          length: "4 câu mạch lạc (B1 ~44 từ | B2 ~68 từ), dùng cấu trúc nhấn mạnh 'It wasn't until ... that ...' rất ấn tượng ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'amount' (/əˈmaʊnt/ — nhấn âm 2), 'pocket' (/ˈpɒkɪt/), 'aware' (/əˈwer/ — nhấn âm 2), 'importance' (/ɪmˈpɔːrtns/) và 'university' (/ˌjuːnɪˈvɜːrsəti/).",
          "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('Did you save...?') nên giữ đúng thì quá khứ ('gave', 'didn't know', 'wasn't aware', 'started', 'began'); dùng 'let + O + V nguyên mẫu' ('let me manage my own money', tránh 'let me to manage').",
          "Ngữ pháp: Dùng 'aware of + N/V-ing' ('aware of the importance of managing money or saving...') và cấu trúc chẻ 'It wasn't until + mệnh đề quá khứ + that + mệnh đề quá khứ' ('It wasn't until I started university that I began to save money')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Trả lời thẳng - No, not really)",
                text: "No, not really."
              },
              {
                label: "R (Bối cảnh hồi nhỏ - a little pocket money)",
                text: "Hồi nhỏ bố mẹ chỉ cho ít tiền tiêu vặt để mua đồ ăn sáng trước khi đi học, lúc đó chưa biết cách quản lý hay tiết kiệm tiền."
              },
              {
                label: "Cột mốc thay đổi (entered university)",
                text: "Chỉ bắt đầu tiết kiệm tiền khi vào đại học."
              }
            ],
            modelAnswer:
              "<strong>No, not really</strong>. When I was a child, my parents only gave me <strong>a little pocket money</strong> to <strong>buy breakfast before school</strong>. I didn't really know how to <strong>manage or save money</strong> <strong>at that time</strong>. I only <strong>started saving money</strong> when I <strong>entered university</strong>.",
            vocab: [
              {
                word: "no, not really",
                ipa: "/noʊ nɒt ˈriːəli/",
                pos: "phr.",
                meaning: "không, không hẳn vậy",
                example: "<strong>No, not really</strong>, I rarely saved money as a kid."
              },
              {
                word: "a little pocket money",
                ipa: "/ə ˈlɪtl ˈpɒkɪt ˈmʌni/",
                pos: "n. phr.",
                meaning: "một ít tiền tiêu vặt",
                example: "My parents gave me <strong>a little pocket money</strong> each morning."
              },
              {
                word: "buy breakfast before school",
                ipa: "/baɪ ˈbrekfəst bɪˈfɔːr skuːl/",
                pos: "v. phr.",
                meaning: "mua đồ ăn sáng trước khi đi học",
                example: "I used that money to <strong>buy breakfast before school</strong>."
              },
              {
                word: "manage or save money",
                ipa: "/ˈmænɪdʒ ɔːr seɪv ˈmʌni/",
                pos: "v. phr.",
                meaning: "quản lý hay tiết kiệm tiền",
                example: "Young kids often don't know how to <strong>manage or save money</strong>."
              },
              {
                word: "at that time",
                ipa: "/æt ðæt taɪm/",
                pos: "adv. phr.",
                meaning: "vào thời điểm đó",
                example: "I only cared about snacks and toys <strong>at that time</strong>."
              },
              {
                word: "started saving money",
                ipa: "/ˈstɑːrtɪd ˈseɪvɪŋ ˈmʌni/",
                pos: "v. phr.",
                meaning: "bắt đầu tiết kiệm tiền",
                example: "I <strong>started saving money</strong> when I lived away from home."
              },
              {
                word: "entered university",
                ipa: "/ˈentərd ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "bắt đầu vào đại học",
                example: "Life became more independent after I <strong>entered university</strong>."
              },
              {
                word: "when I was a child",
                ipa: "/wen aɪ wʌz ə tʃaɪld/",
                pos: "phr.",
                meaning: "khi tôi còn là một đứa trẻ",
                example: "<strong>When I was a child</strong>, my mom bought everything for me."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (No, not really + didn't let me manage my own money)",
                text: "Hồi nhỏ bố mẹ không để tự quản lý tiền, chỉ cho một khoản tiền tiêu vặt nhỏ mua đồ ăn sáng."
              },
              {
                label: "R2 (At that age + wasn't really aware of the importance of...)",
                text: "Ở tuổi đó chưa thật sự nhận thức được tầm quan trọng của việc quản lý tiền hay tiết kiệm cho tương lai."
              },
              {
                label: "Cột mốc nâng cao (It wasn't until I started university that...)",
                text: "Mãi đến khi vào đại học mới bắt đầu tiết kiệm và tự quản lý chi tiêu của mình."
              }
            ],
            modelAnswer:
              "No, not really. When I was a child, my parents didn't really let me <strong>manage my own money</strong>. They only gave me a <strong>small amount of pocket money</strong> to buy breakfast before school. <strong>At that age</strong>, I wasn't really <strong>aware of the importance of</strong> managing money or <strong>saving for the future</strong>. <strong>It wasn't until</strong> I started university <strong>that</strong> I began to save money and <strong>manage my own spending</strong>.",
            vocab: [
              {
                word: "manage my own money",
                ipa: "/ˈmænɪdʒ maɪ oʊn ˈmʌni/",
                pos: "v. phr.",
                meaning: "tự quản lý tiền của bản thân",
                example: "Moving to the city taught me how to <strong>manage my own money</strong>."
              },
              {
                word: "small amount of pocket money",
                ipa: "/smɔːl əˈmaʊnt əv ˈpɒkɪt ˈmʌni/",
                pos: "n. phr.",
                meaning: "một khoản tiền tiêu vặt nhỏ",
                example: "I received a <strong>small amount of pocket money</strong> every week."
              },
              {
                word: "at that age",
                ipa: "/æt ðæt eɪdʒ/",
                pos: "adv. phr.",
                meaning: "ở độ tuổi đó",
                example: "<strong>At that age</strong>, most kids prefer spending money on snacks."
              },
              {
                word: "aware of the importance of",
                ipa: "/əˈwer əv ði ɪmˈpɔːrtns ʌv/",
                pos: "adj. phr.",
                meaning: "nhận thức được tầm quan trọng của",
                example: "As a teenager, I wasn't <strong>aware of the importance of</strong> budgeting."
              },
              {
                word: "saving for the future",
                ipa: "/ˈseɪvɪŋ fɔːr ðə ˈfjuːtʃər/",
                pos: "n. phr.",
                meaning: "việc tiết kiệm cho tương lai",
                example: "<strong>Saving for the future</strong> gives adults real peace of mind."
              },
              {
                word: "it wasn't until",
                ipa: "/ɪt ˈwʌznt ənˈtɪl/",
                pos: "phr.",
                meaning: "mãi cho đến khi ... (thì mới...)",
                example: "<strong>It wasn't until</strong> I started university that I began to save money."
              },
              {
                word: "manage my own spending",
                ipa: "/ˈmænɪdʒ maɪ oʊn ˈspendɪŋ/",
                pos: "v. phr.",
                meaning: "tự quản lý chi tiêu của mình",
                example: "Living in a dorm forced me to <strong>manage my own spending</strong>."
              },
              {
                word: "began to save money",
                ipa: "/bɪˈɡæn tuː seɪv ˈmʌni/",
                pos: "v. phr.",
                meaning: "đã bắt đầu tiết kiệm tiền",
                example: "After getting my first part-time job, I <strong>began to save money</strong>."
              }
            ]
          }
        }
      },
      {
        id: "saving_money_q2",
        num: 2,
        prompt: "What did you usually save money for?",
        analysis: {
          questionType: "Câu hỏi về mục đích trong quá khứ ('What did you usually save money for?'). Nêu mục đích chung (chi tiêu cá nhân / đồ muốn mua), kể ví dụ cụ thể mua điện thoại năm ngoái rồi bổ sung thói quen dự phòng hiện tại.",
          tense: "Quá khứ đơn kể mục đích & ví dụ năm ngoái ('saved', 'wanted', 'tried', 'took', 'was able to afford') + Hiện tại đơn nói thói quen hiện nay ('also try to put some money aside').",
          length: "4 câu mạch lạc (B1 ~55 từ | B2 ~75 từ), câu chuyện làm thêm mua điện thoại cực kỳ gần gũi với sinh viên."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'expenses' (/ɪkˈspensɪz/ — nhấn âm 2), 'eventually' (/ɪˈventʃuəli/ — nhấn âm 2), 'afford' (/əˈfɔːrd/ — nhấn âm 2) và 'aside' (/əˈsaɪd/).",
          "Ngữ pháp: Chú ý cụm 'as much + danh từ không đếm được + as possible' ('save as much money as possible', tránh 'as many money'); dùng đúng 'be able to afford + N' ('was able to afford the phone').",
          "Ngữ pháp: Sau 'in case' dùng thì Hiện tại đơn khi nói phòng ngừa tương lai ('in case I need it in the future', tránh 'in case I will need it')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Mục đích chung)",
                text: "I usually saved money to buy things I wanted."
              },
              {
                label: "E (Ví dụ năm ngoái làm thêm mua điện thoại mới)",
                text: "Năm ngoái muốn mua smartphone mới nên tiết kiệm và đi làm thêm kiếm thêm tiền; cuối cùng cũng đủ tiền mua chiếc mình thích."
              },
              {
                label: "Thói quen hiện tại (in case I need it)",
                text: "Cũng tiết kiệm một ít tiền cho tương lai phòng khi cần đến."
              }
            ],
            modelAnswer:
              "I usually <strong>saved money</strong> to <strong>buy things I wanted</strong>. For example, last year, I wanted a <strong>new smartphone</strong>, so I saved money and <strong>took a part-time job</strong> to <strong>earn extra money</strong>. Finally, I <strong>had enough money</strong> to buy the phone I liked. I also save some money <strong>for the future</strong> <strong>in case I need it</strong>.",
            vocab: [
              {
                word: "saved money",
                ipa: "/seɪvd ˈmʌni/",
                pos: "v. phr.",
                meaning: "đã tiết kiệm tiền",
                example: "I <strong>saved money</strong> for months to buy a good laptop."
              },
              {
                word: "buy things I wanted",
                ipa: "/baɪ θɪŋz aɪ ˈwɒntɪd/",
                pos: "v. phr.",
                meaning: "mua những món đồ tôi muốn",
                example: "Saving monthly allowed me to <strong>buy things I wanted</strong> without debt."
              },
              {
                word: "new smartphone",
                ipa: "/nuː ˈsmɑːrtfoʊn/",
                pos: "n. phr.",
                meaning: "chiếc điện thoại thông minh mới",
                example: "My goal last year was to buy a <strong>new smartphone</strong>."
              },
              {
                word: "took a part-time job",
                ipa: "/tʊk ə ˌpɑːrt ˈtaɪm dʒɑːb/",
                pos: "v. phr.",
                meaning: "đã nhận một công việc làm thêm bán thời gian",
                example: "I <strong>took a part-time job</strong> at a cafe after my classes."
              },
              {
                word: "earn extra money",
                ipa: "/ɜːrn ˈekstrə ˈmʌni/",
                pos: "v. phr.",
                meaning: "kiếm thêm tiền",
                example: "Tutoring younger students helped me <strong>earn extra money</strong>."
              },
              {
                word: "had enough money",
                ipa: "/hæd ɪˈnʌf ˈmʌni/",
                pos: "v. phr.",
                meaning: "đã có đủ tiền",
                example: "After six months, I finally <strong>had enough money</strong> for the trip."
              },
              {
                word: "for the future",
                ipa: "/fɔːr ðə ˈfjuːtʃər/",
                pos: "adv. phr.",
                meaning: "cho tương lai",
                example: "It is wise to keep some savings <strong>for the future</strong>."
              },
              {
                word: "in case I need it",
                ipa: "/ɪn keɪs aɪ niːd ɪt/",
                pos: "phr.",
                meaning: "phòng trường hợp tôi cần đến nó",
                example: "I always keep an emergency fund <strong>in case I need it</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mục đích chung - personal expenses)",
                text: "Thường tiết kiệm cho các chi phí cá nhân (personal expenses) hoặc những món muốn mua."
              },
              {
                label: "E (Ví dụ năm ngoái: save as much money as possible + afford the phone)",
                text: "Muốn mua smartphone mới nên cố tiết kiệm nhiều nhất có thể, thậm chí đi làm thêm; cuối cùng đủ khả năng mua chiếc mình thích."
              },
              {
                label: "Mở rộng hiện tại (Besides that + put some money aside)",
                text: "Bên cạnh đó, cũng cố gắng để dành một khoản tiền phòng khi cần trong tương lai."
              }
            ],
            modelAnswer:
              "I usually saved money for <strong>personal expenses</strong> or things I wanted to buy. For example, last year, I really wanted to get a new smartphone, so I tried to <strong>save as much money as possible</strong> and even took a part-time job to <strong>earn some extra money</strong>. <strong>Eventually</strong>, I was <strong>able to afford</strong> the phone I really liked. <strong>Besides that</strong>, I also try to <strong>put some money aside</strong> <strong>in case I need it in the future</strong>.",
            vocab: [
              {
                word: "personal expenses",
                ipa: "/ˈpɜːrsənl ɪkˈspensɪz/",
                pos: "n. phr.",
                meaning: "các chi phí cá nhân",
                example: "My part-time income covers most of my <strong>personal expenses</strong>."
              },
              {
                word: "save as much money as possible",
                ipa: "/seɪv æz mʌtʃ ˈmʌni æz ˈpɒsəbl/",
                pos: "v. phr.",
                meaning: "tiết kiệm nhiều tiền nhất có thể",
                example: "I cooked at home to <strong>save as much money as possible</strong>."
              },
              {
                word: "earn some extra money",
                ipa: "/ɜːrn sʌm ˈekstrə ˈmʌni/",
                pos: "v. phr.",
                meaning: "kiếm thêm một khoản tiền phụ",
                example: "Many students work on weekends to <strong>earn some extra money</strong>."
              },
              {
                word: "eventually",
                ipa: "/ɪˈventʃuəli/",
                pos: "adv.",
                meaning: "cuối cùng thì, rốt cuộc",
                example: "<strong>Eventually</strong>, all my careful budgeting paid off."
              },
              {
                word: "able to afford",
                ipa: "/ˈeɪbl tuː əˈfɔːrd/",
                pos: "adj. phr.",
                meaning: "có đủ khả năng chi trả",
                example: "After working all summer, I was <strong>able to afford</strong> a new phone."
              },
              {
                word: "besides that",
                ipa: "/bɪˈsaɪdz ðæt/",
                pos: "phr.",
                meaning: "bên cạnh đó, ngoài ra",
                example: "<strong>Besides that</strong>, saving money makes me feel more independent."
              },
              {
                word: "put some money aside",
                ipa: "/pʊt sʌm ˈmʌni əˈsaɪd/",
                pos: "v. phr.",
                meaning: "để dành, cất riêng một khoản tiền",
                example: "Every month, I try to <strong>put some money aside</strong> for emergencies."
              },
              {
                word: "in case I need it in the future",
                ipa: "/ɪn keɪs aɪ niːd ɪt ɪn ðə ˈfjuːtʃər/",
                pos: "phr.",
                meaning: "phòng khi tôi cần đến nó trong tương lai",
                example: "I keep part of my savings untouched <strong>in case I need it in the future</strong>."
              }
            ]
          }
        }
      },
      {
        id: "saving_money_q3",
        num: 3,
        prompt: "Do you think children should learn to save money? Why or why not?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think children should... Why or why not?'). Khẳng định đồng tình, nêu các kỹ năng tài chính thực tế trẻ học được rồi chốt giá trị lâu dài về tinh thần trách nhiệm.",
          tense: "Hiện tại đơn kết hợp động từ khuyết thiếu ('should learn', 'helps', 'can learn', 'teaches', 'will benefit').",
          length: "3–4 câu mạch lạc (B1 ~46 từ | B2 ~62 từ), cấu trúc rõ ràng với 'More importantly,' ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'financial' (/faɪˈnænʃl/ — nhấn âm 2), 'unnecessary' (/ʌnˈnesəseri/), 'responsible' (/rɪˈspɒnsəbl/ — nhấn âm 2) và 'benefit' (/ˈbenɪfɪt/ — nhấn âm 1).",
          "Ngữ pháp: Dùng V-ing sau 'avoid' ('avoid buying unnecessary things', tránh 'avoid to buy'); dùng giới từ 'with' sau 'responsible' ('responsible with money') và 'for' sau 'save up' ('save up for things they really want').",
          "Ngữ pháp: Dùng động từ nguyên mẫu sau 'help + O' ('helps them develop good financial habits') và 'to V' sau 'teach + O' ('teaches them to be more responsible')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Khẳng định đồng tình)",
                text: "Yes, definitely. Children should learn to save money when they're young."
              },
              {
                label: "R (Lợi ích cụ thể: quản lý tiền, tránh mua đồ thừa, để dành mua thứ thích)",
                text: "Giúp quản lý tiền, tránh mua thứ không cần thiết và để dành mua món đồ thật sự muốn."
              },
              {
                label: "Chốt giá trị lâu dài (a good habit that will benefit them)",
                text: "Đó là một thói quen tốt sẽ mang lại lợi ích cho các em trong tương lai."
              }
            ],
            modelAnswer:
              "<strong>Yes, definitely</strong>. Children should <strong>learn to save money</strong> <strong>when they're young</strong>. It helps them <strong>manage their money</strong> and <strong>avoid buying unnecessary things</strong>. They can also <strong>save up for</strong> things they really want. I think this is a <strong>good habit</strong> that will <strong>benefit them in the future</strong>.",
            vocab: [
              {
                word: "yes, definitely",
                ipa: "/jes ˈdefɪnətli/",
                pos: "phr.",
                meaning: "vâng, chắc chắn rồi",
                example: "<strong>Yes, definitely</strong>, saving is an essential life skill."
              },
              {
                word: "learn to save money",
                ipa: "/lɜːrn tuː seɪv ˈmʌni/",
                pos: "v. phr.",
                meaning: "học cách tiết kiệm tiền",
                example: "Parents should help kids <strong>learn to save money</strong> step by step."
              },
              {
                word: "when they're young",
                ipa: "/wen ðer jʌŋ/",
                pos: "phr.",
                meaning: "khi các em còn nhỏ",
                example: "Good habits are easier to build <strong>when they're young</strong>."
              },
              {
                word: "manage their money",
                ipa: "/ˈmænɪdʒ ðer ˈmʌni/",
                pos: "v. phr.",
                meaning: "quản lý tiền bạc của mình",
                example: "Having a piggy bank teaches kids how to <strong>manage their money</strong>."
              },
              {
                word: "avoid buying unnecessary things",
                ipa: "/əˈvɔɪd ˈbaɪɪŋ ʌnˈnesəseri θɪŋz/",
                pos: "v. phr.",
                meaning: "tránh mua những thứ không cần thiết",
                example: "Thinking before spending helps kids <strong>avoid buying unnecessary things</strong>."
              },
              {
                word: "save up for",
                ipa: "/seɪv ʌp fɔːr/",
                pos: "phr. v.",
                meaning: "tiết kiệm dần để mua",
                example: "Children feel proud when they <strong>save up for</strong> a new bicycle."
              },
              {
                word: "good habit",
                ipa: "/ɡʊd ˈhæbɪt/",
                pos: "n. phr.",
                meaning: "một thói quen tốt",
                example: "Putting aside pocket money every week is a <strong>good habit</strong>."
              },
              {
                word: "benefit them in the future",
                ipa: "/ˈbenɪfɪt ðem ɪn ðə ˈfjuːtʃər/",
                pos: "v. phr.",
                meaning: "mang lại lợi ích cho họ trong tương lai",
                example: "Learning patience early will <strong>benefit them in the future</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (from an early age + develop good financial habits)",
                text: "Trẻ em nên học cách tiết kiệm từ sớm vì điều đó giúp hình thành thói quen tài chính tốt."
              },
              {
                label: "R2 (3 kỹ năng cụ thể: manage money, avoid unnecessary spending, save up)",
                text: "Các em học được cách quản lý tiền, tránh chi tiêu không cần thiết và để dành cho những thứ thật sự muốn."
              },
              {
                label: "Chốt nâng cao (More importantly + responsible with money)",
                text: "Quan trọng hơn, điều này dạy trẻ có trách nhiệm hơn với tiền bạc và hiểu tầm quan trọng của việc tiết kiệm cho tương lai."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think children should learn how to save money <strong>from an early age</strong> because it helps them <strong>develop good financial habits</strong>. They can learn how to manage their money, <strong>avoid unnecessary spending</strong> and <strong>save up for</strong> things they really want. <strong>More importantly</strong>, this teaches them to be <strong>more responsible with money</strong> and <strong>understand the importance of</strong> <strong>saving for the future</strong>.",
            vocab: [
              {
                word: "from an early age",
                ipa: "/frʌm ən ˈɜːrli eɪdʒ/",
                pos: "adv. phr.",
                meaning: "từ khi còn nhỏ, từ độ tuổi rất sớm",
                example: "Kids should learn basic money skills <strong>from an early age</strong>."
              },
              {
                word: "develop good financial habits",
                ipa: "/dɪˈveləp ɡʊd faɪˈnænʃl ˈhæbɪts/",
                pos: "v. phr.",
                meaning: "hình thành các thói quen tài chính tốt",
                example: "Tracking pocket money helps children <strong>develop good financial habits</strong>."
              },
              {
                word: "avoid unnecessary spending",
                ipa: "/əˈvɔɪd ʌnˈnesəseri ˈspendɪŋ/",
                pos: "v. phr.",
                meaning: "tránh chi tiêu không cần thiết",
                example: "Setting a weekly limit helps everyone <strong>avoid unnecessary spending</strong>."
              },
              {
                word: "save up for",
                ipa: "/seɪv ʌp fɔːr/",
                pos: "phr. v.",
                meaning: "dành dụm, tích góp để mua",
                example: "Learning to <strong>save up for</strong> big goals builds patience."
              },
              {
                word: "more importantly",
                ipa: "/mɔːr ɪmˈpɔːrtntli/",
                pos: "adv. phr.",
                meaning: "quan trọng hơn là",
                example: "<strong>More importantly</strong>, children learn to appreciate their parents' hard work."
              },
              {
                word: "more responsible with money",
                ipa: "/mɔːr rɪˈspɒnsəbl wɪð ˈmʌni/",
                pos: "adj. phr.",
                meaning: "có trách nhiệm hơn với tiền bạc",
                example: "Managing a small allowance makes teenagers <strong>more responsible with money</strong>."
              },
              {
                word: "understand the importance of",
                ipa: "/ˌʌndərˈstænd ði ɪmˈpɔːrtns ʌv/",
                pos: "v. phr.",
                meaning: "hiểu được tầm quan trọng của",
                example: "Early lessons help kids <strong>understand the importance of</strong> planning ahead."
              },
              {
                word: "saving for the future",
                ipa: "/ˈseɪvɪŋ fɔːr ðə ˈfjuːtʃər/",
                pos: "n. phr.",
                meaning: "việc tiết kiệm cho tương lai",
                example: "<strong>Saving for the future</strong> prepares young people for adulthood."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-difficulties-in-life",
    number: "24",
    title: "Difficulties in life",
    titleVi: "Khó khăn trong cuộc sống",
    description: "Luyện 3 câu hỏi về khó khăn lớn từng trải qua, cách vượt qua và người bạn thường tìm đến nhờ giúp đỡ.",
    questionsCount: 3,
    questions: [
      {
        id: "difficulties_q1",
        num: 1,
        prompt: "Have you ever faced any big difficulties in your life?",
        analysis: {
          questionType: "Câu hỏi trải nghiệm quá khứ ('Have you ever faced any big difficulties in your life?'). Khẳng định dứt khoát ('Yes, definitely'), tái sử dụng ngay thử thách kỳ thi tuyển sinh đại học quốc gia (cạnh tranh cao, điểm chuẩn 26/30, căng thẳng áp lực) rồi chốt sự nỗ lực và kết quả xứng đáng.",
          tense: "Quá khứ đơn kể trải nghiệm ('was', 'had to compete', 'felt', 'studied / put', 'paid off', 'got admitted') kết hợp Hiện tại hoàn thành mở đầu ('challenges I've faced', 'experiences I've ever had').",
          length: "5–6 câu mạch lạc (B1 ~80 từ | B2 ~109 từ), kết nối mượt từ vựng và ý tưởng với chủ đề 22–23."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'challenges' (/ˈtʃælɪndʒɪz/), 'faced' (/feɪst/ — đuôi /t/), 'competitive' (/kəmˈpetətɪv/), 'experiences' (/ɪkˈspɪriənsɪz/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
          "Ngữ pháp: Sau 'One of the biggest + danh từ số nhiều' dùng động từ số ít ('was') và dùng V-ing cho hành động làm bổ ngữ ('was taking the national university entrance exam').",
          "Ngữ pháp: Dùng Hiện tại hoàn thành với 'ever' sau so sánh nhất ('one of the most competitive experiences I've ever had') và giữ giới từ 'to' trong 'got admitted to'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Yes, definitely + one of the biggest challenges was taking the entrance exam)",
                text: "Khẳng định và chọn thử thách lớn nhất là kỳ thi tuyển sinh đại học quốc gia."
              },
              {
                label: "Khó khăn & Cảm xúc (compete with many students + 26/30 points → stressed & under pressure)",
                text: "Phải cạnh tranh với nhiều thí sinh cả nước và cần 26/30 điểm vào ngành chọn nên rất căng thẳng, áp lực."
              },
              {
                label: "Nỗ lực & Kết quả (However, studied very hard → Luckily, paid off → dream university)",
                text: "Tuy nhiên đã học rất chăm chỉ, cuối cùng công sức được đền đáp và đậu đại học mơ ước."
              }
            ],
            modelAnswer:
              "Yes, definitely. One of the <strong>biggest challenges</strong> in my life was taking the <strong>national university entrance exam</strong>. I had to <strong>compete with</strong> many students across the country and needed around 26 out of 30 points to get into my <strong>chosen major</strong>. I <strong>felt really stressed</strong> and was <strong>under a lot of pressure</strong> at the time. However, I studied very hard and tried my best to <strong>prepare for the exam</strong>. Luckily, all my hard work <strong>paid off in the end</strong>, and I got into my dream university.",
            vocab: [
              {
                word: "biggest challenges",
                ipa: "/ˈbɪɡɪst ˈtʃælɪndʒɪz/",
                pos: "n. phr.",
                meaning: "những thử thách lớn nhất",
                example: "Moving to a new city alone was one of my <strong>biggest challenges</strong>."
              },
              {
                word: "national university entrance exam",
                ipa: "/ˈnæʃnəl ˌjuːnɪˈvɜːrsəti ˈentrəns ɪɡˈzæm/",
                pos: "n. phr.",
                meaning: "kỳ thi tuyển sinh đại học quốc gia",
                example: "Preparing for the <strong>national university entrance exam</strong> tested my patience."
              },
              {
                word: "compete with",
                ipa: "/kəmˈpiːt wɪð/",
                pos: "v. phr.",
                meaning: "cạnh tranh với",
                example: "Students had to <strong>compete with</strong> thousands of strong applicants."
              },
              {
                word: "chosen major",
                ipa: "/ˈtʃoʊzn ˈmeɪdʒər/",
                pos: "n. phr.",
                meaning: "chuyên ngành đã chọn",
                example: "I needed high marks in three subjects for my <strong>chosen major</strong>."
              },
              {
                word: "felt really stressed",
                ipa: "/felt ˈriːəli strest/",
                pos: "v. phr.",
                meaning: "cảm thấy rất căng thẳng",
                example: "Whenever mock test scores dropped, I <strong>felt really stressed</strong>."
              },
              {
                word: "under a lot of pressure",
                ipa: "/ˈʌndər ə lɑːt əv ˈpreʃər/",
                pos: "prep. phr.",
                meaning: "chịu rất nhiều áp lực",
                example: "I was <strong>under a lot of pressure</strong> during my final year of high school."
              },
              {
                word: "prepare for the exam",
                ipa: "/prɪˈper fɔːr ði ɪɡˈzæm/",
                pos: "v. phr.",
                meaning: "chuẩn bị cho kỳ thi",
                example: "I made a strict timetable to <strong>prepare for the exam</strong>."
              },
              {
                word: "paid off in the end",
                ipa: "/peɪd ɔːf ɪn ði end/",
                pos: "v. phr.",
                meaning: "cuối cùng đã được đền đáp",
                example: "Never giving up really <strong>paid off in the end</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (challenges I've faced + one of the most competitive experiences I've ever had)",
                text: "Một trong những thử thách lớn nhất từng đối mặt là kỳ thi đại học quốc gia — trải nghiệm cạnh tranh nhất từng có."
              },
              {
                label: "Áp lực (the bar for getting into was quite high + felt stressed & under pressure)",
                text: "Điểm chuẩn vào ngành đã chọn khá cao (26/30) khiến mình rất căng thẳng và áp lực vào lúc đó."
              },
              {
                label: "Nỗ lực & Kết quả (However, put a lot of effort → Fortunately, eventually paid off → first-choice university)",
                text: "Tuy nhiên đã dồn hết tâm sức ôn thi; may mắn là nỗ lực cuối cùng được đền đáp và đậu nguyện vọng 1."
              }
            ],
            modelAnswer:
              "Yes, definitely. One of the biggest <strong>challenges I've faced</strong> in my life was taking the national university entrance exam. It was one of the <strong>most competitive experiences</strong> I've ever had because I had to compete with so many students across the country. Besides, <strong>the bar for getting into</strong> my chosen major was <strong>quite high</strong>, at around 26 out of 30. I felt really stressed and was under a lot of pressure at the time. However, I <strong>put a lot of effort into</strong> my studies and tried my best to prepare for the exam. <strong>Fortunately</strong>, all my hard work <strong>eventually paid off</strong>, and I <strong>got admitted to my first-choice university</strong>.",
            vocab: [
              {
                word: "challenges I've faced",
                ipa: "/ˈtʃælɪndʒɪz aɪv feɪst/",
                pos: "n. phr.",
                meaning: "những thử thách tôi từng đối mặt",
                example: "That period was one of the hardest <strong>challenges I've faced</strong>."
              },
              {
                word: "most competitive experiences",
                ipa: "/moʊst kəmˈpetətɪv ɪkˈspɪriənsɪz/",
                pos: "n. phr.",
                meaning: "những trải nghiệm cạnh tranh nhất",
                example: "Applying for that scholarship was one of my <strong>most competitive experiences</strong>."
              },
              {
                word: "the bar for getting into",
                ipa: "/ðə bɑːr fɔːr ˈɡetɪŋ ˈɪntuː/",
                pos: "n. phr.",
                meaning: "mức chuẩn đầu vào để vào",
                example: "<strong>The bar for getting into</strong> top universities is very demanding."
              },
              {
                word: "quite high",
                ipa: "/kwaɪt haɪ/",
                pos: "adj. phr.",
                meaning: "khá cao",
                example: "Expectations from my teachers were <strong>quite high</strong> that year."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "dồn nhiều công sức vào",
                example: "I <strong>put a lot of effort into</strong> mastering grammar and reading."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, my family supported me through every stressful week."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "Staying disciplined every day <strong>eventually paid off</strong>."
              },
              {
                word: "got admitted to my first-choice university",
                ipa: "/ɡɑːt ədˈmɪtɪd tuː maɪ fɜːrst tʃɔɪs ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "trúng tuyển vào trường đại học nguyện vọng 1",
                example: "I felt deeply relieved when I <strong>got admitted to my first-choice university</strong>."
              }
            ]
          }
        }
      },
      {
        id: "difficulties_q2",
        num: 2,
        prompt: "How did you overcome those difficulties?",
        analysis: {
          questionType: "Câu hỏi giải pháp/cách xử lý quá khứ ('How did you overcome those difficulties?'). Nêu 3 bước hành động cực thực tế (đặt mục tiêu rõ ràng, dành thời gian ôn bài & làm đề, chia nhỏ mục tiêu lớn thành từng bước nhỏ) rồi nêu tác dụng giảm áp lực và kết quả thành công.",
          tense: "Quá khứ đơn xuyên suốt câu chuyện ('set', 'tried / put', 'spent', 'divided / broke down', 'helped', 'paid off', 'got').",
          length: "5 câu mạch lạc (B1 ~70 từ | B2 ~82 từ), nổi bật ở B2 với cụm động từ 'broke my final goal down into', 'manageable steps', 'avoid feeling overwhelmed or burned out'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'overcome' (/ˌoʊvərˈkʌm/ — nhấn âm 3), 'specific' (/spəˈsɪfɪk/ — nhấn âm 2), 'manageable' (/ˈmænɪdʒəbl/), 'overwhelmed' (/ˌoʊvərˈwelmd/ — đuôi /d/) và 'motivated' (/ˈmoʊtɪveɪtɪd/).",
          "Ngữ pháp: Dùng V-ing sau 'spend + thời gian' ('spent most of my free time reviewing ... and doing practice tests') và sau 'avoid' ('avoid feeling overwhelmed or burned out', tránh 'avoid to feel').",
          "Ngữ pháp: Dùng động từ nguyên mẫu sau 'helped me' ('helped me feel less stressed / avoid feeling...') và nhớ quá khứ của 'set' vẫn là 'set', quá khứ của 'break' là 'broke'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "Bước 1 & 2 (set clear goals + spent free time reviewing lessons & doing practice tests)",
                text: "Đặt mục tiêu rõ ràng và dành phần lớn thời gian rảnh để ôn bài và làm đề luyện tập."
              },
              {
                label: "Bước 3 (divided my big goal into smaller goals → one at a time)",
                text: "Chia mục tiêu lớn thành các mục tiêu nhỏ hơn và hoàn thành từng bước một."
              },
              {
                label: "Tác dụng & Kết quả (feel less stressed & stay motivated → Luckily, paid off → dream university)",
                text: "Cách này giúp bớt căng thẳng, giữ động lực và cuối cùng đậu đại học mơ ước."
              }
            ],
            modelAnswer:
              "To <strong>overcome those difficulties</strong>, I <strong>set clear goals</strong> for myself and tried my best to achieve them. I spent most of my free time <strong>reviewing my lessons</strong> and <strong>doing practice tests</strong>. I also <strong>divided my big goal</strong> into smaller goals and tried to achieve them <strong>one at a time</strong>. This helped me <strong>feel less stressed</strong> and <strong>stay motivated</strong>. Luckily, all my hard work paid off in the end, and I got into my dream university.",
            vocab: [
              {
                word: "overcome those difficulties",
                ipa: "/ˌoʊvərˈkʌm ðoʊz ˈdɪfɪkəltiz/",
                pos: "v. phr.",
                meaning: "vượt qua những khó khăn đó",
                example: "Having a clear plan helped me <strong>overcome those difficulties</strong>."
              },
              {
                word: "set clear goals",
                ipa: "/set klɪr ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đặt ra những mục tiêu rõ ràng",
                example: "Before each semester, I <strong>set clear goals</strong> for every subject."
              },
              {
                word: "reviewing my lessons",
                ipa: "/rɪˈvjuːɪŋ maɪ ˈlesnz/",
                pos: "v. phr.",
                meaning: "ôn lại các bài học của tôi",
                example: "I spent two hours every evening <strong>reviewing my lessons</strong>."
              },
              {
                word: "doing practice tests",
                ipa: "/ˈduːɪŋ ˈpræktɪs tests/",
                pos: "v. phr.",
                meaning: "làm các bài thi thử / đề luyện tập",
                example: "<strong>Doing practice tests</strong> helped me manage my exam time better."
              },
              {
                word: "divided my big goal",
                ipa: "/dɪˈvaɪdɪd maɪ bɪɡ ɡoʊl/",
                pos: "v. phr.",
                meaning: "chia nhỏ mục tiêu lớn của tôi",
                example: "I <strong>divided my big goal</strong> into weekly study checklists."
              },
              {
                word: "one at a time",
                ipa: "/wʌn æt ə taɪm/",
                pos: "adv. phr.",
                meaning: "từng cái một, từng bước một",
                example: "It's much easier to solve difficult problems <strong>one at a time</strong>."
              },
              {
                word: "feel less stressed",
                ipa: "/fiːl les strest/",
                pos: "v. phr.",
                meaning: "cảm thấy bớt căng thẳng hơn",
                example: "Planning ahead always helps me <strong>feel less stressed</strong>."
              },
              {
                word: "stay motivated",
                ipa: "/steɪ ˈmoʊtɪveɪtɪd/",
                pos: "v. phr.",
                meaning: "duy trì động lực",
                example: "Celebrating small wins helped me <strong>stay motivated</strong> all year."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "Bước 1 & 2 (set specific goals + put effort + spent free time reviewing lessons & doing practice tests)",
                text: "Đặt mục tiêu cụ thể, dồn công sức ôn bài và làm đề luyện tập trong phần lớn thời gian rảnh."
              },
              {
                label: "Bước 3 (broke my final goal down into smaller, more manageable steps → one at a time)",
                text: "Chia nhỏ mục tiêu cuối cùng thành các bước nhỏ dễ kiểm soát hơn và chinh phục từng bước một."
              },
              {
                label: "Tác dụng & Kết quả (avoid feeling overwhelmed or burned out → Fortunately, eventually paid off)",
                text: "Giúp tránh cảm giác quá tải hay kiệt sức; cuối cùng công sức được đền đáp và đậu nguyện vọng 1."
              }
            ],
            modelAnswer:
              "To overcome those difficulties, I <strong>set specific goals</strong> for myself and <strong>put a lot of effort into</strong> achieving them. I spent most of my free time reviewing my lessons and doing practice tests to prepare for the exam. Besides, I also <strong>broke my final goal down into</strong> smaller, more <strong>manageable steps</strong> and tried to achieve them one at a time. This helped me <strong>avoid feeling overwhelmed</strong> or <strong>burned out</strong>. Fortunately, all my hard work <strong>eventually paid off</strong>, and I <strong>got admitted to my first-choice university</strong>.",
            vocab: [
              {
                word: "set specific goals",
                ipa: "/set spəˈsɪfɪk ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đặt ra các mục tiêu cụ thể",
                example: "It's more effective to <strong>set specific goals</strong> for each week."
              },
              {
                word: "put a lot of effort into",
                ipa: "/pʊt ə lɑːt əv ˈefərt ˈɪntuː/",
                pos: "v. phr.",
                meaning: "dồn nhiều công sức vào",
                example: "She <strong>put a lot of effort into</strong> improving her weak skills."
              },
              {
                word: "broke my final goal down into",
                ipa: "/broʊk maɪ ˈfaɪnl ɡoʊl daʊn ˈɪntuː/",
                pos: "phr. v.",
                meaning: "chia nhỏ mục tiêu cuối cùng thành",
                example: "I <strong>broke my final goal down into</strong> simple daily targets."
              },
              {
                word: "manageable steps",
                ipa: "/ˈmænɪdʒəbl steps/",
                pos: "n. phr.",
                meaning: "các bước nhỏ dễ kiểm soát / vừa sức",
                example: "Large projects feel much easier when split into <strong>manageable steps</strong>."
              },
              {
                word: "avoid feeling overwhelmed",
                ipa: "/əˈvɔɪd ˈfiːlɪŋ ˌoʊvərˈwelmd/",
                pos: "v. phr.",
                meaning: "tránh cảm giác bị choáng ngợp / quá tải",
                example: "Taking short breaks helps students <strong>avoid feeling overwhelmed</strong>."
              },
              {
                word: "burned out",
                ipa: "/bɜːrnd aʊt/",
                pos: "adj. phr.",
                meaning: "kiệt sức, cạn kiệt năng lượng",
                example: "Studying without rest can quickly leave you <strong>burned out</strong>."
              },
              {
                word: "eventually paid off",
                ipa: "/ɪˈventʃuəli peɪd ɔːf/",
                pos: "v. phr.",
                meaning: "cuối cùng cũng được đền đáp",
                example: "Following that study routine <strong>eventually paid off</strong>."
              },
              {
                word: "got admitted to my first-choice university",
                ipa: "/ɡɑːt ədˈmɪtɪd tuː maɪ fɜːrst tʃɔɪs ˌjuːnɪˈvɜːrsəti/",
                pos: "v. phr.",
                meaning: "được nhận vào trường đại học nguyện vọng 1",
                example: "After months of hard work, I <strong>got admitted to my first-choice university</strong>."
              }
            ]
          }
        }
      },
      {
        id: "difficulties_q3",
        num: 3,
        prompt: "Who do you usually ask for help when you have a problem? Why?",
        analysis: {
          questionType: "Câu hỏi về người hỗ trợ kèm lý do ('Who do you usually ask for help when you have a problem? Why?'). Nêu ngay đối tượng (một người bạn thân lớn tuổi hơn), trình bày 2 phẩm chất (giàu kinh nghiệm sống + biết lắng nghe không phán xét), kể ví dụ thực tế suýt chia tay người yêu rồi chốt kết quả.",
          tense: "Hiện tại đơn mô tả thói quen và tính cách bạn ('usually ask / turn to', 'is', 'has', 'allows') kết hợp Quá khứ đơn cho câu chuyện ví dụ ('was', 'broke up', 'turned to', 'told', 'listened', 'gave', 'managed').",
          length: "6 câu mạch lạc (B1 ~85 từ | B2 ~109 từ), ghi điểm B2 với mệnh đề quan hệ ', which allows me to...', thành ngữ 'as a last resort' và 'avoid the worst-case scenario'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'advice' (/ədˈvaɪs/ — âm cuối /s/, tránh nhầm động từ 'advise' /z/), 'listener' (/ˈlɪsnər/ — âm 't' câm), 'judged' (/dʒʌdʒd/), 'resort' (/rɪˈzɔːrt/) và 'scenario' (/səˈnerioʊ/).",
          "Ngữ pháp: 'advice' là danh từ không đếm được nên dùng 'useful/valuable advice' hoặc 'some valuable advice' (KHÔNG nói 'an advice' hay 'advices').",
          "Ngữ pháp: Dùng 'turn to + người + for advice', 'without + V-ing' ('without feeling judged'), 'allow + O + to V' ('allows me to share my thoughts') và 'Thanks to + N' ('Thanks to his support')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (one of my close friends → older, more life experience + a good listener)",
                text: "Thường nhờ một người bạn thân vì anh ấy lớn tuổi hơn, nhiều kinh nghiệm sống và biết lắng nghe."
              },
              {
                label: "E (there was a time when I almost broke up with my girlfriend → asked him for advice)",
                text: "Ví dụ từng có lúc suýt chia tay bạn gái nên đã hỏi lời khuyên của anh ấy."
              },
              {
                label: "Hành động & Kết quả (told me to calm down & deal with the problem → Thanks to his support, didn't break up)",
                text: "Anh ấy khuyên bình tĩnh và giúp mình giải quyết vấn đề; nhờ vậy hai đứa đã không chia tay."
              }
            ],
            modelAnswer:
              "I usually ask one of my <strong>close friends</strong> for help when I have a problem. He's older than me and has more <strong>life experience</strong>, so he can give me <strong>useful advice</strong>. He's also <strong>a good listener</strong>, so I <strong>feel comfortable sharing</strong> my problems with him. For example, there was a time when I almost <strong>broke up with</strong> my girlfriend, so I asked him for advice. He told me to <strong>calm down</strong> and helped me <strong>deal with the problem</strong>. Thanks to his support, we didn't break up.",
            vocab: [
              {
                word: "close friends",
                ipa: "/kloʊs frendz/",
                pos: "n. phr.",
                meaning: "những người bạn thân",
                example: "Having a few <strong>close friends</strong> makes hard times easier to handle."
              },
              {
                word: "life experience",
                ipa: "/laɪf ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "kinh nghiệm sống",
                example: "Older friends often give wiser answers because of their <strong>life experience</strong>."
              },
              {
                word: "useful advice",
                ipa: "/ˈjuːsfl ədˈvaɪs/",
                pos: "n. phr.",
                meaning: "lời khuyên hữu ích",
                example: "My mentor always gives me <strong>useful advice</strong> about study and work."
              },
              {
                word: "a good listener",
                ipa: "/ə ɡʊd ˈlɪsnər/",
                pos: "n. phr.",
                meaning: "một người biết lắng nghe",
                example: "Being <strong>a good listener</strong> is one of the best qualities in a friend."
              },
              {
                word: "feel comfortable sharing",
                ipa: "/fiːl ˈkʌmftəbl ˈʃerɪŋ/",
                pos: "v. phr.",
                meaning: "cảm thấy thoải mái khi chia sẻ",
                example: "I <strong>feel comfortable sharing</strong> personal stories with people I trust."
              },
              {
                word: "broke up with",
                ipa: "/broʊk ʌp wɪð/",
                pos: "phr. v.",
                meaning: "đã chia tay với",
                example: "He was really sad after he <strong>broke up with</strong> his girlfriend."
              },
              {
                word: "calm down",
                ipa: "/kɑːm daʊn/",
                pos: "phr. v.",
                meaning: "bình tĩnh lại",
                example: "Take a deep breath and <strong>calm down</strong> before making any decision."
              },
              {
                word: "deal with the problem",
                ipa: "/diːl wɪð ðə ˈprɑːbləm/",
                pos: "v. phr.",
                meaning: "giải quyết / xử lý vấn đề",
                example: "Talking openly helped us <strong>deal with the problem</strong> together."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (turn to a close friend → a few years older + really good listener, which allows me to share without feeling judged)",
                text: "Thường tìm đến một người bạn thân lớn hơn vài tuổi, nhiều kinh nghiệm sống và cực kỳ biết lắng nghe nên mình thoải mái chia sẻ mà không sợ bị phán xét."
              },
              {
                label: "E (almost broke up with my girlfriend → turned to him for advice as a last resort)",
                text: "Ví dụ từng có lần suýt chia tay bạn gái và không biết làm sao nên tìm đến anh ấy như giải pháp cuối cùng."
              },
              {
                label: "Kết quả (calm down + valuable advice → Thanks to his support, managed to avoid the worst-case scenario)",
                text: "Anh ấy khuyên bình tĩnh, lắng nghe và cho lời khuyên quý giá; nhờ vậy mình tránh được kịch bản tệ nhất."
              }
            ],
            modelAnswer:
              "I usually <strong>turn to</strong> one of my close friends whenever I have a problem. He's <strong>a few years older</strong> than me and has more life experience, so he can give me useful advice. He's also a really good listener, which <strong>allows me to share my thoughts</strong> <strong>without feeling judged</strong>. For example, there was a time when I almost broke up with my girlfriend and didn't know what to do, so I turned to him for advice <strong>as a last resort</strong>. He told me to calm down, listened to my problems and gave me some <strong>valuable advice</strong>. Thanks to his support, I <strong>managed to</strong> <strong>avoid the worst-case scenario</strong>.",
            vocab: [
              {
                word: "turn to",
                ipa: "/tɜːrn tuː/",
                pos: "phr. v.",
                meaning: "tìm đến (ai đó để nhờ giúp đỡ / lời khuyên)",
                example: "Whenever I face a tough decision, I <strong>turn to</strong> my older brother."
              },
              {
                word: "a few years older",
                ipa: "/ə fjuː jɪrz ˈoʊldər/",
                pos: "adj. phr.",
                meaning: "lớn hơn vài tuổi",
                example: "My best friend is <strong>a few years older</strong> and much calmer than me."
              },
              {
                word: "allows me to share my thoughts",
                ipa: "/əˈlaʊz miː tuː ʃer maɪ θɔːts/",
                pos: "v. phr.",
                meaning: "cho phép tôi chia sẻ suy nghĩ của mình",
                example: "His kindness <strong>allows me to share my thoughts</strong> honestly."
              },
              {
                word: "without feeling judged",
                ipa: "/wɪˈðaʊt ˈfiːlɪŋ dʒʌdʒd/",
                pos: "prep. phr.",
                meaning: "mà không cảm thấy bị phán xét",
                example: "True friends let you open up <strong>without feeling judged</strong>."
              },
              {
                word: "as a last resort",
                ipa: "/æz ə læst rɪˈzɔːrt/",
                pos: "prep. phr.",
                meaning: "như một giải pháp / cứu cánh cuối cùng",
                example: "I only borrow money from friends <strong>as a last resort</strong>."
              },
              {
                word: "valuable advice",
                ipa: "/ˈvæljuəbl ədˈvaɪs/",
                pos: "n. phr.",
                meaning: "những lời khuyên quý giá",
                example: "My teacher gave me some <strong>valuable advice</strong> before the interview."
              },
              {
                word: "managed to",
                ipa: "/ˈmænɪdʒd tuː/",
                pos: "v. phr.",
                meaning: "đã xoay xở / thành công làm được",
                example: "With his help, I <strong>managed to</strong> fix the misunderstanding."
              },
              {
                word: "avoid the worst-case scenario",
                ipa: "/əˈvɔɪd ðə wɜːrst keɪs səˈnerioʊ/",
                pos: "v. phr.",
                meaning: "tránh được kịch bản / tình huống tệ nhất",
                example: "Preparing a backup plan helps us <strong>avoid the worst-case scenario</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-making-plans",
    number: "27",
    title: "Making plans",
    titleVi: "Lập kế hoạch",
    description: "Luyện 3 câu hỏi về thói quen lập kế hoạch hằng ngày, việc thay đổi kế hoạch phút chót và ích lợi của việc chuẩn bị trước.",
    questionsCount: 3,
    questions: [
      {
        id: "making_plans_q1",
        num: 1,
        prompt: "Do you often make plans for your daily life?",
        analysis: {
          questionType: "Câu hỏi tần suất Yes/No ('Do you often make plans for your daily life?'). Khẳng định rõ ràng ('Yes, definitely'), giải thích lý do do có nhiều mục tiêu cần chinh phục, mô tả cách lập kế hoạch chi tiết & chia nhỏ mục tiêu rồi chốt lợi ích giữ tập trung và tránh quá tải.",
          tense: "Hiện tại đơn diễn tả thói quen hằng ngày ('set / I'm demanding', 'tend to make', 'divide / break down', 'helps') kết hợp Hiện tại hoàn thành ('the goals I've set for myself').",
          length: "4 câu mạch lạc (B1 ~57 từ | B2 ~70 từ), tái sử dụng mượt 100% kho từ vựng Nhóm 05 ('demanding of myself', 'manageable steps', 'overwhelmed or burned out')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'demanding' (/dɪˈmændɪŋ/ — nhấn âm 2), 'detailed' (/ˈdiːteɪld/), 'accomplish' (/əˈkɑːmplɪʃ/ — nhấn âm 2), 'manageable' (/ˈmænɪdʒəbl/) và 'overwhelmed' (/ˌoʊvərˈwelmd/).",
          "Ngữ pháp: Dùng V-ing sau giới từ 'without' ('without feeling overwhelmed or burned out') và động từ nguyên mẫu sau 'helps me' ('helps me stay focused and motivated').",
          "Ngữ pháp: Chú ý tách tân ngữ trong cụm động từ 'break each major goal down into smaller, more manageable steps' và giữ 'one at a time'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (Yes, definitely + set high goals for myself → make detailed plans)",
                text: "Có, vì thường đặt mục tiêu cao và có nhiều thứ muốn đạt được nên hay lập kế hoạch chi tiết."
              },
              {
                label: "Cách làm (divide a big goal into smaller goals → achieve them one at a time)",
                text: "Thường chia mục tiêu lớn thành các mục tiêu nhỏ hơn và hoàn thành từng bước một."
              },
              {
                label: "Lợi ích (helps me feel less stressed and stay focused)",
                text: "Cách này giúp bớt căng thẳng và giữ sự tập trung."
              }
            ],
            modelAnswer:
              "Yes, definitely. I often <strong>set high goals</strong> for myself, so there are many things I <strong>want to achieve</strong>. That's why I usually <strong>make detailed plans</strong> to <strong>achieve my goals</strong>. I often <strong>divide a big goal</strong> into smaller goals and try to achieve them <strong>one at a time</strong>. This helps me <strong>feel less stressed</strong> and <strong>stay focused</strong>.",
            vocab: [
              {
                word: "set high goals",
                ipa: "/set haɪ ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đặt ra các mục tiêu cao",
                example: "Because I <strong>set high goals</strong>, I need to organize my time carefully."
              },
              {
                word: "want to achieve",
                ipa: "/wɑːnt tuː əˈtʃiːv/",
                pos: "v. phr.",
                meaning: "muốn đạt được",
                example: "I write down every skill I <strong>want to achieve</strong> this year."
              },
              {
                word: "make detailed plans",
                ipa: "/meɪk ˈdiːteɪld plænz/",
                pos: "v. phr.",
                meaning: "lập các kế hoạch chi tiết",
                example: "Before exam month, I always <strong>make detailed plans</strong> for each week."
              },
              {
                word: "achieve my goals",
                ipa: "/əˈtʃiːv maɪ ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được các mục tiêu của tôi",
                example: "Following a daily checklist helps me <strong>achieve my goals</strong> faster."
              },
              {
                word: "divide a big goal",
                ipa: "/dɪˈvaɪd ə bɪɡ ɡoʊl/",
                pos: "v. phr.",
                meaning: "chia nhỏ một mục tiêu lớn",
                example: "It's smart to <strong>divide a big goal</strong> into simple weekly tasks."
              },
              {
                word: "one at a time",
                ipa: "/wʌn æt ə taɪm/",
                pos: "adv. phr.",
                meaning: "từng cái một, từng bước một",
                example: "I finish my assignments <strong>one at a time</strong> so I don't panic."
              },
              {
                word: "feel less stressed",
                ipa: "/fiːl les strest/",
                pos: "v. phr.",
                meaning: "cảm thấy bớt căng thẳng hơn",
                example: "Knowing my schedule clearly helps me <strong>feel less stressed</strong>."
              },
              {
                word: "stay focused",
                ipa: "/steɪ ˈfoʊkəst/",
                pos: "v. phr.",
                meaning: "giữ sự tập trung",
                example: "A clear to-do list helps me <strong>stay focused</strong> all morning."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Yes, definitely + demanding of myself → tend to make detailed plans to accomplish goals)",
                text: "Có, vì khá khắt khe với bản thân và có nhiều mục tiêu nên hay lập kế hoạch chi tiết để hoàn thành mục tiêu tự đặt ra."
              },
              {
                label: "Cách làm (break each major goal down into smaller, more manageable steps → complete one at a time)",
                text: "Thường chia mỗi mục tiêu lớn thành từng bước nhỏ dễ quản lý hơn và hoàn thành lần lượt từng bước."
              },
              {
                label: "Lợi ích (stay focused and motivated without feeling overwhelmed or burned out)",
                text: "Giúp duy trì sự tập trung và động lực mà không bị quá tải hay kiệt sức."
              }
            ],
            modelAnswer:
              "Yes, definitely. I'm quite <strong>demanding of myself</strong>, so there are a lot of goals I want to achieve. That's why I <strong>tend to</strong> make detailed plans to help me <strong>accomplish the goals</strong> I've set for myself. I usually <strong>break each major goal down into</strong> smaller, more <strong>manageable steps</strong> and try to complete them one at a time. This helps me <strong>stay focused and motivated</strong> <strong>without feeling overwhelmed</strong> or <strong>burned out</strong>.",
            vocab: [
              {
                word: "demanding of myself",
                ipa: "/dɪˈmændɪŋ əv maɪˈself/",
                pos: "adj. phr.",
                meaning: "khắt khe / đòi hỏi cao với bản thân",
                example: "I'm quite <strong>demanding of myself</strong> when it comes to study targets."
              },
              {
                word: "tend to",
                ipa: "/tend tuː/",
                pos: "v. phr.",
                meaning: "có xu hướng, thường hay",
                example: "I <strong>tend to</strong> plan my entire week every Sunday evening."
              },
              {
                word: "accomplish the goals",
                ipa: "/əˈkɑːmplɪʃ ðə ɡoʊlz/",
                pos: "v. phr.",
                meaning: "hoàn thành các mục tiêu",
                example: "Good time management helps me <strong>accomplish the goals</strong> I set."
              },
              {
                word: "break each major goal down into",
                ipa: "/breɪk iːtʃ ˈmeɪdʒər ɡoʊl daʊn ˈɪntuː/",
                pos: "phr. v.",
                meaning: "chia nhỏ mỗi mục tiêu lớn thành",
                example: "I always <strong>break each major goal down into</strong> clear daily habits."
              },
              {
                word: "manageable steps",
                ipa: "/ˈmænɪdʒəbl steps/",
                pos: "n. phr.",
                meaning: "các bước nhỏ vừa sức / dễ kiểm soát",
                example: "Turning a thesis into <strong>manageable steps</strong> saves a lot of stress."
              },
              {
                word: "stay focused and motivated",
                ipa: "/steɪ ˈfoʊkəst ænd ˈmoʊtɪveɪtɪd/",
                pos: "v. phr.",
                meaning: "giữ tập trung và duy trì động lực",
                example: "Tracking small milestones helps me <strong>stay focused and motivated</strong>."
              },
              {
                word: "without feeling overwhelmed",
                ipa: "/wɪˈðaʊt ˈfiːlɪŋ ˌoʊvərˈwelmd/",
                pos: "prep. phr.",
                meaning: "mà không cảm thấy quá tải / choáng ngợp",
                example: "A realistic routine lets me study <strong>without feeling overwhelmed</strong>."
              },
              {
                word: "burned out",
                ipa: "/bɜːrnd aʊt/",
                pos: "adj. phr.",
                meaning: "kiệt sức, cạn kiệt tinh thần",
                example: "Working nonstop without breaks will leave anyone <strong>burned out</strong>."
              }
            ]
          }
        }
      },
      {
        id: "making_plans_q2",
        num: 2,
        prompt: "Have you ever changed your plans at the last minute? Why?",
        analysis: {
          questionType: "Câu hỏi trải nghiệm quá khứ ('Have you ever changed your plans at the last minute? Why?'). Khẳng định ngắn gọn ('Yes, I have'), kể ngay tình huống thực tế tuần trước hẹn đi cà phê với bạn thì gặp mưa rào bất chợt nên phải hủy phút chót rồi chốt cảm giác tiếc nuối.",
          tense: "Quá khứ tiếp diễn cho dự định bị gián đoạn ('was planning to', 'was really looking forward to') kết hợp Quá khứ đơn cho sự cố thời tiết ('was sunny', 'started / had', 'had to cancel', 'felt / found').",
          length: "4–5 câu mạch lạc (B1 ~55 từ | B2 ~76 từ), tái sử dụng mượt cụm từ thời tiết Nhóm 01 ('sudden shower', 'get caught in the rain', 'get completely soaked')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'suddenly' (/ˈsʌdnli/), 'heavily' (/ˈhevɪli/), 'soaked' (/soʊkt/ — 1 âm tiết, đuôi /t/), 'cancel' (/ˈkænsl/) và 'disappointing' (/ˌdɪsəˈpɔɪntɪŋ/).",
          "Ngữ pháp: Phân biệt tính từ đuôi '-ed' cho cảm xúc người ('I felt quite disappointed') với đuôi '-ing' cho sự việc ('I found it quite disappointing', tránh nhầm ngược).",
          "Ngữ pháp: Sau 'look forward to' phải dùng V-ing ('was really looking forward to spending time with them', tránh 'to spend') và dùng đúng cụm 'at the last minute'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + Bối cảnh (Yes, I have + Last week, was planning to go out for coffee with my friends)",
                text: "Có; tuần trước dự định đi uống cà phê với bạn bè."
              },
              {
                label: "Sự cố thời tiết (sunny at the time → suddenly started raining heavily → didn't want to get wet)",
                text: "Lúc đó đang nắng nhưng vài phút sau bất ngờ mưa to, không muốn bị ướt nên phải hủy hẹn phút chót."
              },
              {
                label: "Cảm xúc (I felt quite disappointed)",
                text: "Cảm thấy khá thất vọng."
              }
            ],
            modelAnswer:
              "Yes, I have. Last week, I <strong>was planning to</strong> <strong>go out for coffee</strong> with my friends. It was sunny <strong>at the time</strong>, but <strong>a few minutes later</strong>, it suddenly started <strong>raining heavily</strong>. I didn't want to <strong>get wet</strong>, so I had to <strong>cancel my plans</strong> with my friends <strong>at the last minute</strong>. I felt quite disappointed.",
            vocab: [
              {
                word: "was planning to",
                ipa: "/wəz ˈplænɪŋ tuː/",
                pos: "v. phr.",
                meaning: "đã đang dự định làm gì",
                example: "I <strong>was planning to</strong> visit the park before the rain started."
              },
              {
                word: "go out for coffee",
                ipa: "/ɡoʊ aʊt fɔːr ˈkɔːfi/",
                pos: "v. phr.",
                meaning: "ra ngoài uống cà phê",
                example: "We love to <strong>go out for coffee</strong> on Sunday mornings."
              },
              {
                word: "at the time",
                ipa: "/æt ðə taɪm/",
                pos: "adv. phr.",
                meaning: "vào lúc đó",
                example: "The sky looked completely clear <strong>at the time</strong>."
              },
              {
                word: "a few minutes later",
                ipa: "/ə fjuː ˈmɪnɪts ˈleɪtər/",
                pos: "adv. phr.",
                meaning: "vài phút sau đó",
                example: "Everything seemed calm, but <strong>a few minutes later</strong> the wind picked up."
              },
              {
                word: "raining heavily",
                ipa: "/ˈreɪnɪŋ ˈhevɪli/",
                pos: "v. phr.",
                meaning: "mưa rất to",
                example: "We stayed indoors because it was <strong>raining heavily</strong> outside."
              },
              {
                word: "get wet",
                ipa: "/ɡet wet/",
                pos: "v. phr.",
                meaning: "bị ướt (mưa)",
                example: "Bring a raincoat on your motorbike so you don't <strong>get wet</strong>."
              },
              {
                word: "cancel my plans",
                ipa: "/ˈkænsl maɪ plænz/",
                pos: "v. phr.",
                meaning: "hủy bỏ kế hoạch của tôi",
                example: "When I caught a cold, I had to <strong>cancel my plans</strong> for the weekend."
              },
              {
                word: "at the last minute",
                ipa: "/æt ðə læst ˈmɪnɪt/",
                pos: "adv. phr.",
                meaning: "vào phút chót",
                example: "I hate changing appointments <strong>at the last minute</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + Bối cảnh (Yes, I have. In fact, just last week, was planning to go out for coffee)",
                text: "Có; thật ra ngay tuần trước đã dự định ra ngoài uống cà phê với bạn."
              },
              {
                label: "Sự cố (a sudden shower → didn't want to get caught in the rain and get completely soaked → cancel at the last minute)",
                text: "Trời đang nắng thì vài phút sau đổ mưa rào bất chợt; sợ mắc mưa ướt sũng nên đành hủy hẹn phút chót."
              },
              {
                label: "Cảm xúc (found it quite disappointing because I was really looking forward to spending time with them)",
                text: "Thấy khá hụt hẫng vì đã rất mong chờ được gặp gỡ, dành thời gian bên bạn bè."
              }
            ],
            modelAnswer:
              "Yes, I have. <strong>In fact</strong>, <strong>just last week</strong>, I was planning to go out for coffee with my friends. It was sunny at the time, but just a few minutes later, we had <strong>a sudden shower</strong>. I didn't want to <strong>get caught in the rain</strong> and <strong>get completely soaked</strong>, so I had to cancel my plans with my friends at the last minute. I <strong>found it quite disappointing</strong> because I was really <strong>looking forward to</strong> <strong>spending time with them</strong>.",
            vocab: [
              {
                word: "in fact",
                ipa: "/ɪn fækt/",
                pos: "adv. phr.",
                meaning: "thực tế là, thật ra thì",
                example: "<strong>In fact</strong>, bad weather made me reschedule two meetings this month."
              },
              {
                word: "just last week",
                ipa: "/dʒʌst læst wiːk/",
                pos: "adv. phr.",
                meaning: "ngay tuần trước thôi",
                example: "<strong>Just last week</strong>, we had to move our picnic indoors."
              },
              {
                word: "a sudden shower",
                ipa: "/ə ˈsʌdn ˈʃaʊər/",
                pos: "n. phr.",
                meaning: "một cơn mưa rào bất chợt",
                example: "In the rainy season, <strong>a sudden shower</strong> can ruin outdoor plans."
              },
              {
                word: "get caught in the rain",
                ipa: "/ɡet kɔːt ɪn ðə reɪn/",
                pos: "v. phr.",
                meaning: "bị mắc mưa",
                example: "I forgot my umbrella and didn't want to <strong>get caught in the rain</strong>."
              },
              {
                word: "get completely soaked",
                ipa: "/ɡet kəmˈpliːtli soʊkt/",
                pos: "v. phr.",
                meaning: "bị ướt sũng hoàn toàn",
                example: "Riding through a storm makes you <strong>get completely soaked</strong>."
              },
              {
                word: "found it quite disappointing",
                ipa: "/faʊnd ɪt kwaɪt ˌdɪsəˈpɔɪntɪŋ/",
                pos: "v. phr.",
                meaning: "thấy điều đó khá đáng thất vọng",
                example: "We <strong>found it quite disappointing</strong> when the concert was delayed."
              },
              {
                word: "looking forward to",
                ipa: "/ˈlʊkɪŋ ˈfɔːrwərd tuː/",
                pos: "phr. v.",
                meaning: "mong chờ, hào hứng đón đợi",
                example: "I was really <strong>looking forward to</strong> catching up with my classmates."
              },
              {
                word: "spending time with them",
                ipa: "/ˈspendɪŋ taɪm wɪð ðem/",
                pos: "v. phr.",
                meaning: "dành thời gian ở bên họ",
                example: "Even after a busy week, I always enjoy <strong>spending time with them</strong>."
              }
            ]
          }
        }
      },
      {
        id: "making_plans_q3",
        num: 3,
        prompt: "Do you think it is important to plan ahead? Why or why not?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think it is important to plan ahead? Why or why not?'). Khẳng định tầm quan trọng của việc lên kế hoạch trước, nêu 3 lợi ích rõ ràng (đạt mục tiêu dễ hơn, biết chính xác cần làm gì, chia nhỏ mục tiêu để giữ tập trung & tránh quá tải).",
          tense: "Hiện tại đơn diễn tả quan điểm và lợi ích chung ('is', 'helps', 'have', 'know', 'can divide / break down').",
          length: "4 câu mạch lạc (B1 ~57 từ | B2 ~69 từ), liên kết nhịp nhàng với Câu 1 để học viên thuộc một khung ý dùng cho nhiều câu."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'ahead' (/əˈhed/ — nhấn âm 2), 'exactly' (/ɪɡˈzæktli/), 'ourselves' (/ˌaʊərˈselvz/), 'manageable' (/ˈmænɪdʒəbl/) và 'overwhelmed' (/ˌoʊvərˈwelmd/).",
          "Ngữ pháp: Dùng đại từ phản thân số nhiều 'ourselves' khớp với chủ ngữ 'we' ('the goals we've set for ourselves') và dùng V-ing sau 'without' ('without feeling too stressed / overwhelmed').",
          "Ngữ pháp: Dùng động từ nguyên mẫu sau 'helps us' ('helps us achieve...', 'helps us stay focused and motivated') và giữ trật tự trần thuật trong 'know exactly what we need to do'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R1 (Yes, definitely + plan ahead → achieve our goals more easily)",
                text: "Rất quan trọng vì lên kế hoạch trước giúp đạt mục tiêu dễ dàng hơn."
              },
              {
                label: "R2 (clear plan → know exactly what to do + divide a big goal into smaller goals)",
                text: "Khi có kế hoạch rõ ràng sẽ biết chính xác phải làm gì và có thể chia mục tiêu lớn thành từng bước nhỏ."
              },
              {
                label: "Lợi ích (helps us stay focused and motivated without feeling too stressed)",
                text: "Giúp giữ tập trung và động lực mà không cảm thấy quá căng thẳng."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think it's important to <strong>plan ahead</strong> because it helps us <strong>achieve our goals</strong> <strong>more easily</strong>. When we have <strong>a clear plan</strong>, we <strong>know exactly what to do</strong>. We can also <strong>divide a big goal</strong> into smaller goals and try to achieve them <strong>one at a time</strong>. This helps us <strong>stay focused and motivated</strong> without feeling too stressed.",
            vocab: [
              {
                word: "plan ahead",
                ipa: "/plæn əˈhed/",
                pos: "v. phr.",
                meaning: "lên kế hoạch trước",
                example: "If you <strong>plan ahead</strong>, you won't rush at the last minute."
              },
              {
                word: "achieve our goals",
                ipa: "/əˈtʃiːv aʊər ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được các mục tiêu của chúng ta",
                example: "Clear daily steps help us <strong>achieve our goals</strong> step by step."
              },
              {
                word: "more easily",
                ipa: "/mɔːr ˈiːzəli/",
                pos: "adv. phr.",
                meaning: "một cách dễ dàng hơn",
                example: "Preparing early helps students pass exams <strong>more easily</strong>."
              },
              {
                word: "a clear plan",
                ipa: "/ə klɪr plæn/",
                pos: "n. phr.",
                meaning: "một kế hoạch rõ ràng",
                example: "Starting the day with <strong>a clear plan</strong> saves a lot of time."
              },
              {
                word: "know exactly what to do",
                ipa: "/noʊ ɪɡˈzæktli wʌt tuː duː/",
                pos: "v. phr.",
                meaning: "biết chính xác phải làm gì",
                example: "With a checklist, I <strong>know exactly what to do</strong> each morning."
              },
              {
                word: "divide a big goal",
                ipa: "/dɪˈvaɪd ə bɪɡ ɡoʊl/",
                pos: "v. phr.",
                meaning: "chia nhỏ một mục tiêu lớn",
                example: "We can <strong>divide a big goal</strong> into smaller tasks every week."
              },
              {
                word: "one at a time",
                ipa: "/wʌn æt ə taɪm/",
                pos: "adv. phr.",
                meaning: "từng việc một, từng bước một",
                example: "Doing tasks <strong>one at a time</strong> improves our results."
              },
              {
                word: "stay focused and motivated",
                ipa: "/steɪ ˈfoʊkəst ænd ˈmoʊtɪveɪtɪd/",
                pos: "v. phr.",
                meaning: "giữ sự tập trung và có động lực",
                example: "Small achievements help learners <strong>stay focused and motivated</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (important to plan ahead → achieve the goals we've set for ourselves much easier)",
                text: "Lập kế hoạch trước rất quan trọng vì giúp ta đạt các mục tiêu tự đặt ra dễ dàng hơn nhiều."
              },
              {
                label: "R2 (detailed plan → know exactly what we need to do + break our goal down into manageable steps)",
                text: "Khi có kế hoạch chi tiết, ta biết rõ việc cần làm và chia nhỏ mục tiêu thành từng bước vừa sức để hoàn thành lần lượt."
              },
              {
                label: "Lợi ích (stay focused and motivated without feeling overwhelmed or burned out)",
                text: "Giúp giữ tập trung và động lực mà không bị quá tải hay kiệt sức."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think it's really important to plan ahead because it helps us <strong>achieve the goals</strong> we've <strong>set for ourselves</strong> much easier. When we have <strong>a detailed plan</strong>, we know exactly <strong>what we need to do</strong>. Besides, we can <strong>break our goal down into</strong> smaller, more <strong>manageable steps</strong> and try to complete them one at a time. This helps us stay focused and motivated <strong>without feeling overwhelmed</strong> or <strong>burned out</strong>.",
            vocab: [
              {
                word: "achieve the goals",
                ipa: "/əˈtʃiːv ðə ɡoʊlz/",
                pos: "v. phr.",
                meaning: "đạt được những mục tiêu",
                example: "Planning early makes it easier to <strong>achieve the goals</strong> we care about."
              },
              {
                word: "set for ourselves",
                ipa: "/set fɔːr ˌaʊərˈselvz/",
                pos: "v. phr.",
                meaning: "tự đặt ra cho chính chúng ta",
                example: "We feel proud when we reach the targets we've <strong>set for ourselves</strong>."
              },
              {
                word: "a detailed plan",
                ipa: "/ə ˈdiːteɪld plæn/",
                pos: "n. phr.",
                meaning: "một kế hoạch chi tiết",
                example: "Having <strong>a detailed plan</strong> keeps our group project right on track."
              },
              {
                word: "what we need to do",
                ipa: "/wʌt wiː niːd tuː duː/",
                pos: "n. phr.",
                meaning: "những gì chúng ta cần làm",
                example: "Writing a schedule shows us <strong>what we need to do</strong> first."
              },
              {
                word: "break our goal down into",
                ipa: "/breɪk aʊər ɡoʊl daʊn ˈɪntuː/",
                pos: "phr. v.",
                meaning: "chia nhỏ mục tiêu của chúng ta thành",
                example: "We can <strong>break our goal down into</strong> short weekly milestones."
              },
              {
                word: "manageable steps",
                ipa: "/ˈmænɪdʒəbl steps/",
                pos: "n. phr.",
                meaning: "những bước nhỏ dễ kiểm soát",
                example: "Even difficult exams feel doable in <strong>manageable steps</strong>."
              },
              {
                word: "without feeling overwhelmed",
                ipa: "/wɪˈðaʊt ˈfiːlɪŋ ˌoʊvərˈwelmd/",
                pos: "prep. phr.",
                meaning: "mà không cảm thấy quá tải",
                example: "Planning ahead lets us meet tight deadlines <strong>without feeling overwhelmed</strong>."
              },
              {
                word: "burned out",
                ipa: "/bɜːrnd aʊt/",
                pos: "adj. phr.",
                meaning: "kiệt sức, mệt mỏi tinh thần",
                example: "Balancing study and rest prevents students from getting <strong>burned out</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-outdoor-activities",
    number: "05",
    title: "Outdoor activities",
    titleVi: "Hoạt động ngoài trời",
    description: "Luyện 3 câu hỏi về các hoạt động ngoài trời yêu thích, chơi một mình hay cùng mọi người và tần suất tham gia.",
    questionsCount: 3,
    questions: [
      {
        id: "outdoor_activities_q1",
        num: 1,
        prompt: "What outdoor activities do you enjoy?",
        analysis: {
          questionType: "Câu hỏi sở thích ('What outdoor activities do you enjoy?'). Nêu hoạt động yêu thích (đi du lịch cùng bạn), giải thích lý do rồi kể ngắn 1 chuyến đi thực tế để minh họa.",
          tense: "Hiện tại đơn nêu sở thích ('enjoy', 'helps') + Quá khứ đơn kể ví dụ chuyến đi Đà Lạt năm ngoái ('went', 'visited', 'tried', 'explored', 'made').",
          length: "4 câu mạch lạc (B1 ~43 từ | B2 ~61 từ), tái sử dụng trực tiếp ý tưởng & từ vựng từ chủ đề Travelling và Trips."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'attractions' (/əˈtrækʃnz/ — nhấn âm 2), 'explored' (/ɪkˈsplɔːrd/ — âm cuối /d/) và 'memories' (/ˈmeməriz/).",
          "Ngữ pháp: Sau 'enjoy' phải dùng V-ing ('enjoy travelling', 'enjoy going on trips', tránh 'enjoy to go'); giữ Quá khứ đơn đồng nhất trong câu kể chuyến đi năm ngoái ('went', 'visited', 'tried', 'explored', 'made').",
          "Ngữ pháp: Phân biệt 'such a(n) + adj + danh từ đếm được số ít' ('such a wonderful experience') với 'so + adj' ('so wonderful')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Nêu hoạt động ngoài trời yêu thích)",
                text: "I enjoy travelling with my friends."
              },
              {
                label: "R (Lý do - thư giãn & tạm rời nhịp sống thường ngày)",
                text: "Giúp thư giãn và nghỉ ngơi khỏi lịch trình hằng ngày (take a break from my daily routine)."
              },
              {
                label: "E (Ví dụ chuyến đi Đà Lạt năm ngoái)",
                text: "Kể ngắn hoạt động đã làm cùng bạn: tham quan nơi nổi tiếng, thử đồ ăn địa phương và tạo nhiều kỷ niệm đẹp."
              }
            ],
            modelAnswer:
              "I enjoy <strong>travelling with my friends</strong>. It helps me <strong>relax</strong> and <strong>take a break from</strong> my <strong>daily routine</strong>. Last year, I <strong>went to Da Lat</strong> with my friends. We visited some <strong>famous places</strong>, <strong>tried local food</strong> and <strong>made lots of great memories</strong> together.",
            vocab: [
              {
                word: "travelling with my friends",
                ipa: "/ˈtrævəlɪŋ wɪð maɪ frendz/",
                pos: "n. phr.",
                meaning: "đi du lịch cùng bạn bè",
                example: "I enjoy <strong>travelling with my friends</strong> whenever we have free time."
              },
              {
                word: "relax",
                ipa: "/rɪˈlæks/",
                pos: "v.",
                meaning: "thư giãn, nghỉ ngơi",
                example: "Spending time outdoors helps me <strong>relax</strong> after busy weeks."
              },
              {
                word: "take a break from",
                ipa: "/teɪk ə breɪk frʌm/",
                pos: "v. phr.",
                meaning: "tạm nghỉ ngơi khỏi",
                example: "Weekend trips help students <strong>take a break from</strong> studying."
              },
              {
                word: "daily routine",
                ipa: "/ˈdeɪli ruːˈtiːn/",
                pos: "n. phr.",
                meaning: "nhịp sống / thói quen hằng ngày",
                example: "Going on a trip gives me a break from my <strong>daily routine</strong>."
              },
              {
                word: "went to Da Lat",
                ipa: "/went tuː dɑː lɑːt/",
                pos: "v. phr.",
                meaning: "đã đi Đà Lạt",
                example: "Last summer, my friends and I <strong>went to Da Lat</strong> for three days."
              },
              {
                word: "famous places",
                ipa: "/ˈfeɪməs ˈpleɪsɪz/",
                pos: "n. phr.",
                meaning: "những địa điểm nổi tiếng",
                example: "We visited some <strong>famous places</strong> and took lots of photos."
              },
              {
                word: "tried local food",
                ipa: "/traɪd ˈloʊkl fuːd/",
                pos: "v. phr.",
                meaning: "đã thử các món ăn địa phương",
                example: "At the night market, we <strong>tried local food</strong> together."
              },
              {
                word: "made lots of great memories",
                ipa: "/meɪd lɑːts əv ɡreɪt ˈmeməriz/",
                pos: "v. phr.",
                meaning: "đã tạo nên rất nhiều kỷ niệm đẹp",
                example: "We laughed all day and <strong>made lots of great memories</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (going on trips + take a break from my daily routine)",
                text: "Rất thích đi du lịch cùng bạn bè vì giúp tạm gác lại nhịp sống hằng ngày."
              },
              {
                label: "E (Ví dụ chuyến đi Đà Lạt với nhóm bạn)",
                text: "Cùng nhóm bạn (group of friends) ghé các điểm tham quan nổi tiếng (famous attractions), thử đặc sản và khám phá thành phố."
              },
              {
                label: "Cảm nhận (such a wonderful experience + great memories)",
                text: "Trải nghiệm thật sự tuyệt vời và cả nhóm đã có rất nhiều kỷ niệm đẹp bên nhau."
              }
            ],
            modelAnswer:
              "I really enjoy <strong>going on trips</strong> with my friends because it helps me <strong>take a break from my daily routine</strong>. <strong>For example</strong>, last year, I went to Da Lat with my <strong>group of friends</strong>. We visited some <strong>famous attractions</strong>, tried local food and <strong>explored the city</strong> together. It was <strong>such a wonderful experience</strong>, and we made lots of <strong>great memories</strong> together.",
            vocab: [
              {
                word: "going on trips",
                ipa: "/ˈɡoʊɪŋ ɒn trɪps/",
                pos: "v. phr.",
                meaning: "đi du lịch, đi chơi xa",
                example: "I really enjoy <strong>going on trips</strong> to cooler mountain towns."
              },
              {
                word: "take a break from my daily routine",
                ipa: "/teɪk ə breɪk frʌm maɪ ˈdeɪli ruːˈtiːn/",
                pos: "v. phr.",
                meaning: "tạm nghỉ ngơi khỏi nhịp sống hằng ngày",
                example: "Travelling lets me <strong>take a break from my daily routine</strong>."
              },
              {
                word: "for example",
                ipa: "/fɔːr ɪɡˈzæmpl/",
                pos: "phr.",
                meaning: "ví dụ như",
                example: "<strong>For example</strong>, we planned a short holiday after final exams."
              },
              {
                word: "group of friends",
                ipa: "/ɡruːp əv frendz/",
                pos: "n. phr.",
                meaning: "nhóm bạn",
                example: "Going with a close <strong>group of friends</strong> makes every trip livelier."
              },
              {
                word: "famous attractions",
                ipa: "/ˈfeɪməs əˈtrækʃnz/",
                pos: "n. phr.",
                meaning: "các điểm tham quan nổi tiếng",
                example: "We spent the morning visiting <strong>famous attractions</strong> around town."
              },
              {
                word: "explored the city",
                ipa: "/ɪkˈsplɔːrd ðə ˈsɪti/",
                pos: "v. phr.",
                meaning: "đã khám phá thành phố",
                example: "We rented motorbikes and <strong>explored the city</strong> together."
              },
              {
                word: "such a wonderful experience",
                ipa: "/sʌtʃ ə ˈwʌndərfl ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "một trải nghiệm thật sự tuyệt vời",
                example: "Watching the sunrise in the hills was <strong>such a wonderful experience</strong>."
              },
              {
                word: "great memories",
                ipa: "/ɡreɪt ˈmeməriz/",
                pos: "n. phr.",
                meaning: "những kỷ niệm tuyệt đẹp",
                example: "Outdoor trips always leave us with <strong>great memories</strong>."
              }
            ]
          }
        }
      },
      {
        id: "outdoor_activities_q2",
        num: 2,
        prompt: "Do you prefer doing outdoor activities alone or with other people? Why?",
        analysis: {
          questionType: "Câu hỏi lựa chọn ('Do you prefer... alone or with other people?'). Áp dụng cách trả lời linh hoạt 'It depends on the activity' rồi chia 2 vế rõ ràng: đi du lịch cùng bạn ↔ đi bộ một mình.",
          tense: "Hiện tại đơn ('depends', 'prefer', 'can visit', 'enjoy', 'like').",
          length: "3–4 câu mạch lạc (B1 ~41 từ | B2 ~71 từ), tạo sự tương phản tự nhiên bằng 'However' / 'On the other hand'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'activity' (/ækˈtɪvəti/ — nhấn âm 2), 'rather' (/ˈræðər/ — âm /ð/), 'enjoyable' (/ɪnˈdʒɔɪəbl/), 'personal' (/ˈpɜːrsənl/) và 'pace' (/peɪs/ — âm cuối /s/).",
          "Ngữ pháp: Chia động từ số ít 'It depends on the activity' (không quên '-s' và giới từ 'on'); dùng V-ing sau 'when it comes to', 'prefer', 'rather than' và 'enjoy' ('when it comes to travelling', 'prefer going on trips ... rather than travelling alone').",
          "Ngữ pháp: Giữ cấu trúc song song sau 'like': 'like having some personal time and being able to go at my own pace' (cả hai vế đều dùng V-ing)."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Mở đầu linh hoạt - It depends on the activity)",
                text: "It depends on the activity."
              },
              {
                label: "Vế 1 (Đi du lịch cùng bạn bè)",
                text: "Thích đi du lịch cùng bạn vì vui hơn, có thể tham quan nhiều nơi và chụp ảnh cùng nhau."
              },
              {
                label: "Vế 2 đối lập (However + going for walks alone)",
                text: "Tuy nhiên lại thích đi bộ một mình để tận hưởng khoảng thời gian yên tĩnh và thư giãn."
              }
            ],
            modelAnswer:
              "<strong>It depends on</strong> the activity. I prefer <strong>travelling with my friends</strong> because it's more fun, and we can <strong>visit different places</strong> and <strong>take photos together</strong>. <strong>However</strong>, I like <strong>going for walks alone</strong> because I can enjoy some <strong>quiet time</strong> and <strong>relax</strong>.",
            vocab: [
              {
                word: "it depends on",
                ipa: "/ɪt dɪˈpendz ɒn/",
                pos: "v. phr.",
                meaning: "còn tùy thuộc vào",
                example: "<strong>It depends on</strong> my mood and the type of activity."
              },
              {
                word: "travelling with my friends",
                ipa: "/ˈtrævəlɪŋ wɪð maɪ frendz/",
                pos: "n. phr.",
                meaning: "đi du lịch cùng bạn bè",
                example: "I prefer <strong>travelling with my friends</strong> because we share the fun."
              },
              {
                word: "visit different places",
                ipa: "/ˈvɪzɪt ˈdɪfrənt ˈpleɪsɪz/",
                pos: "v. phr.",
                meaning: "tham quan nhiều địa điểm khác nhau",
                example: "During holidays, we love to <strong>visit different places</strong> together."
              },
              {
                word: "take photos together",
                ipa: "/teɪk ˈfoʊtoʊz təˈɡeðər/",
                pos: "v. phr.",
                meaning: "chụp ảnh cùng nhau",
                example: "We always stop at nice views to <strong>take photos together</strong>."
              },
              {
                word: "however",
                ipa: "/haʊˈevər/",
                pos: "adv.",
                meaning: "tuy nhiên",
                example: "<strong>However</strong>, sometimes I prefer spending a quiet evening alone."
              },
              {
                word: "going for walks alone",
                ipa: "/ˈɡoʊɪŋ fɔːr wɔːks əˈloʊn/",
                pos: "n. phr.",
                meaning: "việc đi bộ một mình",
                example: "<strong>Going for walks alone</strong> in the morning clears my head."
              },
              {
                word: "quiet time",
                ipa: "/ˈkwaɪət taɪm/",
                pos: "n. phr.",
                meaning: "khoảng thời gian yên tĩnh",
                example: "Walking in the park gives me some peaceful <strong>quiet time</strong>."
              },
              {
                word: "relax",
                ipa: "/rɪˈlæks/",
                pos: "v.",
                meaning: "thư giãn",
                example: "Listening to soft music while walking helps me <strong>relax</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu tự nhiên - I would say it depends on...)",
                text: "I would say it depends on the activity."
              },
              {
                label: "Vế 1 (When it comes to travelling + prefer ... rather than)",
                text: "Với du lịch thì thích đi cùng bạn hơn đi một mình vì vui, thú vị, dễ chụp ảnh và tạo kỷ niệm đẹp."
              },
              {
                label: "Vế 2 đối lập (On the other hand + personal time + go at my own pace)",
                text: "Mặt khác, lại thích đi bộ một mình để có thời gian riêng tư và đi theo nhịp độ của riêng mình."
              }
            ],
            modelAnswer:
              "<strong>I would say</strong> it depends on the activity. For example, <strong>when it comes to</strong> travelling, I prefer going on trips with my friends <strong>rather than</strong> travelling alone because it's more <strong>fun and enjoyable</strong>. We can visit <strong>famous attractions</strong>, take photos together and <strong>create wonderful memories</strong>. <strong>On the other hand</strong>, I enjoy going for walks alone because I like having some personal time and being able to <strong>go at my own pace</strong>.",
            vocab: [
              {
                word: "I would say",
                ipa: "/aɪ wʊd seɪ/",
                pos: "phr.",
                meaning: "tôi cho rằng, theo tôi thì",
                example: "<strong>I would say</strong> both solo and group activities have their own benefits."
              },
              {
                word: "when it comes to",
                ipa: "/wen ɪt kʌmz tuː/",
                pos: "phr.",
                meaning: "khi nhắc đến, đối với việc",
                example: "<strong>When it comes to</strong> sightseeing, I always prefer going with friends."
              },
              {
                word: "rather than",
                ipa: "/ˈræðər ðæn/",
                pos: "conj.",
                meaning: "hơn là, thay vì",
                example: "I prefer travelling with a group <strong>rather than</strong> going alone."
              },
              {
                word: "fun and enjoyable",
                ipa: "/fʌn ænd ɪnˈdʒɔɪəbl/",
                pos: "adj. phr.",
                meaning: "vui vẻ và thú vị",
                example: "Sharing meals and stories makes the trip <strong>fun and enjoyable</strong>."
              },
              {
                word: "famous attractions",
                ipa: "/ˈfeɪməs əˈtrækʃnz/",
                pos: "n. phr.",
                meaning: "các điểm tham quan nổi tiếng",
                example: "Tourists love visiting <strong>famous attractions</strong> in central Vietnam."
              },
              {
                word: "create wonderful memories",
                ipa: "/kriˈeɪt ˈwʌndərfl ˈmeməriz/",
                pos: "v. phr.",
                meaning: "tạo nên những kỷ niệm tuyệt đẹp",
                example: "Outdoor adventures help friends <strong>create wonderful memories</strong>."
              },
              {
                word: "on the other hand",
                ipa: "/ɒn ði ˈʌðər hænd/",
                pos: "phr.",
                meaning: "mặt khác, ngược lại",
                example: "<strong>On the other hand</strong>, jogging alone helps me recharge quietly."
              },
              {
                word: "go at my own pace",
                ipa: "/ɡoʊ æt maɪ oʊn peɪs/",
                pos: "v. phr.",
                meaning: "đi theo nhịp độ/tốc độ của riêng mình",
                example: "Walking by myself lets me <strong>go at my own pace</strong>."
              }
            ]
          }
        }
      },
      {
        id: "outdoor_activities_q3",
        num: 3,
        prompt: "How often do you take part in outdoor activities?",
        analysis: {
          questionType: "Câu hỏi tần suất ('How often...'). Tiếp tục áp dụng 'It depends on the activity' và tách 2 mức tần suất rõ rệt: hằng ngày (đi bộ buổi sáng) ↔ cuối tuần (uống cà phê với bạn thân).",
          tense: "Hiện tại đơn ('depends', 'go', 'have', 'do', 'enjoy', 'are').",
          length: "3 câu mạch lạc (B1 ~46 từ | B2 ~54 từ), cấu trúc rõ ràng, dễ nói trôi chảy."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'habit' (/ˈhæbɪt/ — nhấn âm 1), 'basis' (/ˈbeɪsɪs/ — âm cuối /s/), 'coffee' (/ˈkɔːfi/), 'busy' (/ˈbɪzi/ — vần /ɪ/, KHÔNG đọc 'bu-zi') và 'weekends' (/ˈwiːkendz/).",
          "Ngữ pháp: Dùng V-ing sau 'have a habit of' và 'enjoy' ('have a habit of going for a walk', 'enjoy going out for coffee'); nhớ mạo từ 'a' trong 'go for a walk' và 'on a daily basis'.",
          "Ngữ pháp: Phân biệt giới từ thời gian: 'every morning' (không dùng 'in/on'), 'at weekends' (Anh-Anh) / 'on weekends' (Anh-Mỹ), và 'during the week' (trong tuần)."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Mở đầu linh hoạt - It depends on the activity)",
                text: "It depends on the activity."
              },
              {
                label: "Tần suất hằng ngày (go for a walk every morning)",
                text: "Ví dụ đi bộ mỗi sáng nên thực hiện hoạt động này mỗi ngày (every day)."
              },
              {
                label: "Tần suất cuối tuần (go out for coffee at weekends)",
                text: "Cũng hay đi uống cà phê với vài người bạn thân nhưng chỉ đi được vào cuối tuần vì trong tuần bận."
              }
            ],
            modelAnswer:
              "<strong>It depends on</strong> the activity. For example, I <strong>go for a walk</strong> <strong>every morning</strong>, so I do it <strong>every day</strong>. I also <strong>go out for coffee</strong> with some of my <strong>close friends</strong>, but we can only do that <strong>at weekends</strong> because we're <strong>busy during the week</strong>.",
            vocab: [
              {
                word: "it depends on",
                ipa: "/ɪt dɪˈpendz ɒn/",
                pos: "v. phr.",
                meaning: "còn tùy thuộc vào",
                example: "<strong>It depends on</strong> how much free time I have each week."
              },
              {
                word: "go for a walk",
                ipa: "/ɡoʊ fɔːr ə wɔːk/",
                pos: "v. phr.",
                meaning: "đi dạo, đi bộ",
                example: "I <strong>go for a walk</strong> around my neighborhood before breakfast."
              },
              {
                word: "every morning",
                ipa: "/ˈevri ˈmɔːrnɪŋ/",
                pos: "adv. phr.",
                meaning: "mỗi buổi sáng",
                example: "I wake up early <strong>every morning</strong> to exercise."
              },
              {
                word: "every day",
                ipa: "/ˈevri deɪ/",
                pos: "adv. phr.",
                meaning: "mỗi ngày, hằng ngày",
                example: "Getting fresh air <strong>every day</strong> keeps me healthy."
              },
              {
                word: "go out for coffee",
                ipa: "/ɡoʊ aʊt fɔːr ˈkɔːfi/",
                pos: "v. phr.",
                meaning: "ra ngoài uống cà phê",
                example: "On Sunday mornings, we love to <strong>go out for coffee</strong>."
              },
              {
                word: "close friends",
                ipa: "/kloʊs frendz/",
                pos: "n. phr.",
                meaning: "những người bạn thân",
                example: "Catching up with <strong>close friends</strong> always cheers me up."
              },
              {
                word: "at weekends",
                ipa: "/æt ˈwiːkendz/",
                pos: "adv. phr.",
                meaning: "vào dịp cuối tuần",
                example: "I have more time for outdoor hobbies <strong>at weekends</strong>."
              },
              {
                word: "busy during the week",
                ipa: "/ˈbɪzi ˈdʊrɪŋ ðə wiːk/",
                pos: "adj. phr.",
                meaning: "bận rộn trong tuần",
                example: "Most office workers are really <strong>busy during the week</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Mở đầu linh hoạt)",
                text: "It depends on the activity."
              },
              {
                label: "Tần suất hằng ngày nâng cấp (have a habit of + on a daily basis)",
                text: "Có thói quen đi bộ mỗi sáng (have a habit of going for a walk) và duy trì đều đặn hằng ngày (on a daily basis)."
              },
              {
                label: "Tần suất cuối tuần (enjoy going out for coffee + at weekends)",
                text: "Cũng thích ra ngoài uống cà phê với vài người bạn thân, nhưng chỉ sắp xếp được vào cuối tuần vì trong tuần khá bận."
              }
            ],
            modelAnswer:
              "It depends on the activity. For example, I <strong>have a habit of</strong> <strong>going for a walk</strong> every morning, and I do that <strong>on a daily basis</strong>. I also <strong>enjoy going out for coffee</strong> with <strong>some of my close friends</strong>, but we can <strong>only do that</strong> at weekends because we're <strong>quite busy</strong> <strong>during the week</strong>.",
            vocab: [
              {
                word: "have a habit of",
                ipa: "/hæv ə ˈhæbɪt əv/",
                pos: "v. phr.",
                meaning: "có thói quen làm gì",
                example: "I <strong>have a habit of</strong> stretching before my morning walk."
              },
              {
                word: "going for a walk",
                ipa: "/ˈɡoʊɪŋ fɔːr ə wɔːk/",
                pos: "n. phr.",
                meaning: "việc đi bộ, đi dạo",
                example: "<strong>Going for a walk</strong> early in the day boosts my energy."
              },
              {
                word: "on a daily basis",
                ipa: "/ɒn ə ˈdeɪli ˈbeɪsɪs/",
                pos: "adv. phr.",
                meaning: "hằng ngày, đều đặn mỗi ngày",
                example: "I try to stay active outdoors <strong>on a daily basis</strong>."
              },
              {
                word: "enjoy going out for coffee",
                ipa: "/ɪnˈdʒɔɪ ˈɡoʊɪŋ aʊt fɔːr ˈkɔːfi/",
                pos: "v. phr.",
                meaning: "thích ra ngoài uống cà phê",
                example: "I <strong>enjoy going out for coffee</strong> to chat and unwind."
              },
              {
                word: "some of my close friends",
                ipa: "/sʌm əv maɪ kloʊs frendz/",
                pos: "n. phr.",
                meaning: "một vài người bạn thân của tôi",
                example: "I usually meet <strong>some of my close friends</strong> on Saturday mornings."
              },
              {
                word: "only do that",
                ipa: "/ˈoʊnli duː ðæt/",
                pos: "v. phr.",
                meaning: "chỉ có thể làm điều đó",
                example: "Because of work, we can <strong>only do that</strong> once or twice a week."
              },
              {
                word: "quite busy",
                ipa: "/kwaɪt ˈbɪzi/",
                pos: "adj. phr.",
                meaning: "khá bận rộn",
                example: "My schedule is <strong>quite busy</strong> from Monday to Friday."
              },
              {
                word: "during the week",
                ipa: "/ˈdʊrɪŋ ðə wiːk/",
                pos: "adv. phr.",
                meaning: "trong các ngày trong tuần",
                example: "I barely have time to hang out <strong>during the week</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-your-neighborhood",
    number: "30",
    title: "Your neighborhood",
    titleVi: "Khu phố nơi bạn sống",
    description: "Luyện 3 câu hỏi miêu tả khu phố đang sống, điểm bạn thích nhất và những thay đổi trong vài năm gần đây.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "neighborhood_q1",
        num: 1,
        prompt: "Can you describe the neighborhood where you live?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "neighborhood_q2",
        num: 2,
        prompt: "What do you like most about your neighborhood?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "neighborhood_q3",
        num: 3,
        prompt: "Has your neighborhood changed much in recent years? How?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-cartoons",
    number: "35",
    title: "Cartoons",
    titleVi: "Phim hoạt hình",
    description: "Luyện 3 câu hỏi về thói quen xem hoạt hình, thể loại yêu thích và cảm giác khi xem hoạt hình.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "cartoons_q1",
        num: 1,
        prompt: "Do you often watch cartoons?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "cartoons_q2",
        num: 2,
        prompt: "What kinds of cartoons do you like to watch?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "cartoons_q3",
        num: 3,
        prompt: "How do you feel when you watch cartoons? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-your-neighbors",
    number: "29",
    title: "Your neighbors",
    titleVi: "Hàng xóm của bạn",
    description: "Luyện 3 câu hỏi về mức độ quen biết hàng xóm, tần suất trò chuyện/giúp đỡ và tầm quan trọng của tình làng nghĩa xóm.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "neighbors_q1",
        num: 1,
        prompt: "How well do you know your neighbors?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "neighbors_q2",
        num: 2,
        prompt: "How often do you talk to or help your neighbors?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "neighbors_q3",
        num: 3,
        prompt: "Do you think it is important to have a good relationship with your neighbors? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-teamwork",
    number: "32",
    title: "Teamwork",
    titleVi: "Làm việc nhóm",
    description: "Luyện 3 câu hỏi về làm việc độc lập hay theo nhóm, khó khăn khi làm nhóm và tố chất của một thành viên tốt.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "teamwork_q1",
        num: 1,
        prompt: "Do you prefer working alone or working in a team? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "teamwork_q2",
        num: 2,
        prompt: "What problems do people often face when working in a group?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "teamwork_q3",
        num: 3,
        prompt: "In your opinion, what makes a good team member?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-balanced-diet",
    number: "18",
    title: "A balanced diet",
    titleVi: "Chế độ ăn cân bằng",
    description: "Luyện 3 câu hỏi về chế độ ăn hằng ngày và việc duy trì ăn uống lành mạnh của giới trẻ hiện nay.",
    questionsCount: 3,
    questions: [
      {
        id: "balanced_diet_q1",
        num: 1,
        prompt: "Do you think you have a balanced diet? Why or why not?",
        analysis: {
          questionType: "Câu hỏi tự đánh giá Yes/No kèm lý do ('Do you think you have a balanced diet? Why or why not?'). Trả lời thẳng thắn chưa cân bằng vì bận học, hay bỏ bữa sáng/ăn ngoài và ít ăn rau quả, rồi chốt nỗ lực cải thiện tích cực.",
          tense: "Hiện tại đơn nói thói quen hiện tại ('don't think', 'skip', 'eat out', 'don't eat') + Hiện tại tiếp diễn nêu nỗ lực đang thực hiện ('I'm trying to improve / change...').",
          length: "4–5 câu mạch lạc (B1 ~46 từ | B2 ~65 từ), tái sử dụng mượt nhóm từ chủ đề Bữa sáng ('busy with my studies', 'skip breakfast', 'more convenient')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'balanced' (/ˈbælənst/ — đuôi /t/), 'diet' (/ˈdaɪət/ — 2 âm tiết), 'vegetables' (/ˈvedʒtəblz/ — chỉ 3 âm tiết, KHÔNG đọc 've-ge-tây-bồ') và 'fruit' (/fruːt/ — KHÔNG đọc 'phờ-ruýt').",
          "Ngữ pháp: 'fruit' thường dùng ở dạng không đếm được khi nói chung, đi cùng 'vegetables' số nhiều ('don't eat enough fruit and vegetables'); đặt 'enough' đứng TRƯỚC danh từ.",
          "Ngữ pháp: Dùng Hiện tại tiếp diễn 'I'm trying to + V nguyên mẫu' để diễn tả sự thay đổi đang cố gắng thực hiện ('trying to improve my eating habits', 'trying to change my diet for the better')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R1 (No, not really + busy with my studies)",
                text: "No, not really. Vì khá bận với việc học nên thường bỏ bữa sáng hoặc ăn ngoài cho tiện."
              },
              {
                label: "R2 (don't eat enough fruit and vegetables)",
                text: "Cũng không ăn đủ trái cây và rau củ."
              },
              {
                label: "Hướng cải thiện (trying to improve my eating habits)",
                text: "Biết thói quen này không lành mạnh nên đang cố gắng cải thiện thói quen ăn uống."
              }
            ],
            modelAnswer:
              "<strong>No, not really</strong>. I'm quite <strong>busy with my studies</strong>, so I often <strong>skip breakfast</strong> or <strong>eat out</strong> because it's <strong>more convenient</strong>. I also don't eat enough <strong>fruit and vegetables</strong>. I know this is <strong>not healthy</strong>, so I'm trying to <strong>improve my eating habits</strong>.",
            vocab: [
              {
                word: "no, not really",
                ipa: "/noʊ nɒt ˈriːəli/",
                pos: "phr.",
                meaning: "không, không hẳn vậy",
                example: "<strong>No, not really</strong>, my daily meals are still quite irregular."
              },
              {
                word: "busy with my studies",
                ipa: "/ˈbɪzi wɪð maɪ ˈstʌdiz/",
                pos: "adj. phr.",
                meaning: "bận rộn với việc học",
                example: "When I'm <strong>busy with my studies</strong>, I rarely cook at home."
              },
              {
                word: "skip breakfast",
                ipa: "/skɪp ˈbrekfəst/",
                pos: "v. phr.",
                meaning: "bỏ bữa sáng",
                example: "Students often <strong>skip breakfast</strong> when they wake up late."
              },
              {
                word: "eat out",
                ipa: "/iːt aʊt/",
                pos: "phr. v.",
                meaning: "ăn ở ngoài (quán/nhà hàng)",
                example: "I usually <strong>eat out</strong> near my campus on weekdays."
              },
              {
                word: "more convenient",
                ipa: "/mɔːr kənˈviːniənt/",
                pos: "adj. phr.",
                meaning: "tiện lợi hơn",
                example: "Ordering food online is much <strong>more convenient</strong> during exam week."
              },
              {
                word: "fruit and vegetables",
                ipa: "/fruːt ænd ˈvedʒtəblz/",
                pos: "n. phr.",
                meaning: "trái cây và rau củ",
                example: "Doctors advise us to eat fresh <strong>fruit and vegetables</strong> every day."
              },
              {
                word: "not healthy",
                ipa: "/nɒt ˈhelθi/",
                pos: "adj. phr.",
                meaning: "không lành mạnh, không tốt cho sức khỏe",
                example: "Eating fast food every night is <strong>not healthy</strong> at all."
              },
              {
                word: "improve my eating habits",
                ipa: "/ɪmˈpruːv maɪ ˈiːtɪŋ ˈhæbɪts/",
                pos: "v. phr.",
                meaning: "cải thiện thói quen ăn uống",
                example: "I'm cooking more at home to <strong>improve my eating habits</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (Not really + balanced diet at the moment + busy with studies)",
                text: "Chưa thật sự cân bằng ở thời điểm hiện tại vì khá bận với việc học."
              },
              {
                label: "R2 (Most of the time + skip breakfast & eat out + Besides, fruit and vegetables)",
                text: "Phần lớn thời gian hay bỏ bữa sáng và ăn ngoài cho tiện; ngoài ra cũng không ăn đủ trái cây và rau củ."
              },
              {
                label: "Hướng cải thiện (not a healthy eating habit → change my diet for the better)",
                text: "Biết đây không phải thói quen ăn uống lành mạnh nên đang cố gắng thay đổi chế độ ăn theo hướng tốt hơn."
              }
            ],
            modelAnswer:
              "<strong>Not really</strong>. I don't think I have a very <strong>balanced diet</strong> <strong>at the moment</strong> because I'm quite busy with my studies. <strong>Most of the time</strong>, I skip breakfast and eat out because it's more convenient. <strong>Besides</strong>, I don't eat <strong>enough fruit and vegetables</strong>. I know this is not a <strong>healthy eating habit</strong>, so I'm trying to <strong>change my diet for the better</strong>.",
            vocab: [
              {
                word: "not really",
                ipa: "/nɒt ˈriːəli/",
                pos: "phr.",
                meaning: "không hẳn vậy",
                example: "<strong>Not really</strong>, I still eat too much fast food on busy days."
              },
              {
                word: "balanced diet",
                ipa: "/ˈbælənst ˈdaɪət/",
                pos: "n. phr.",
                meaning: "chế độ ăn cân bằng",
                example: "A <strong>balanced diet</strong> includes protein, carbs, fruit, and vegetables."
              },
              {
                word: "at the moment",
                ipa: "/æt ðə ˈmoʊmənt/",
                pos: "adv. phr.",
                meaning: "ở thời điểm hiện tại",
                example: "I have a very packed schedule <strong>at the moment</strong>."
              },
              {
                word: "most of the time",
                ipa: "/moʊst əv ðə taɪm/",
                pos: "adv. phr.",
                meaning: "phần lớn thời gian, hầu hết các ngày",
                example: "<strong>Most of the time</strong>, I buy lunch from a shop near school."
              },
              {
                word: "besides",
                ipa: "/bɪˈsaɪdz/",
                pos: "adv.",
                meaning: "bên cạnh đó, ngoài ra",
                example: "<strong>Besides</strong>, I also need to drink more water every day."
              },
              {
                word: "enough fruit and vegetables",
                ipa: "/ɪˈnʌf fruːt ænd ˈvedʒtəblz/",
                pos: "n. phr.",
                meaning: "đủ trái cây và rau củ",
                example: "Busy students rarely eat <strong>enough fruit and vegetables</strong>."
              },
              {
                word: "healthy eating habit",
                ipa: "/ˈhelθi ˈiːtɪŋ ˈhæbɪt/",
                pos: "n. phr.",
                meaning: "thói quen ăn uống lành mạnh",
                example: "Having breakfast regularly is a <strong>healthy eating habit</strong>."
              },
              {
                word: "change my diet for the better",
                ipa: "/tʃeɪndʒ maɪ ˈdaɪət fɔːr ðə ˈbetər/",
                pos: "v. phr.",
                meaning: "thay đổi chế độ ăn theo hướng tốt hơn",
                example: "I'm eating less fried food to <strong>change my diet for the better</strong>."
              }
            ]
          }
        }
      },
      {
        id: "balanced_diet_q2",
        num: 2,
        prompt: "What do you usually eat in a normal day?",
        analysis: {
          questionType: "Câu hỏi liệt kê thói quen theo trình tự thời gian ('What do you usually eat in a normal day?'). Triển khai cực kỳ rõ ràng theo 3 bữa: Sáng (For breakfast) → Trưa (For lunch) → Tối (For dinner / As for dinner) rồi chốt lý do thích ăn tối ở nhà.",
          tense: "Hiện tại đơn diễn tả lịch trình ăn uống hằng ngày ('have / grab', 'skip', 'eat out', 'buy', 'prefer').",
          length: "5 câu mạch lạc (B1 ~52 từ | B2 ~77 từ), tái sử dụng gần như toàn bộ ý của chủ đề Bữa sáng (bánh mì + cà phê + nearby food stall)."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'breakfast' (/ˈbrekfəst/), 'altogether' (/ˌɔːltəˈɡeðər/ — nhấn âm 3), 'takeaway' (/ˈteɪkəweɪ/), 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết) và 'proper' (/ˈprɑːpər/).",
          "Ngữ pháp: Không dùng mạo từ 'a/the' trước tên bữa ăn trong cụm 'For breakfast / For lunch / For dinner' (tránh 'For the breakfast').",
          "Ngữ pháp: Dùng V-ing sau 'prefer' ('I prefer eating at home', tránh 'prefer eat'); 'takeaway food' là danh từ không đếm được nên dùng 'some takeaway food' (không dùng 'a takeaway food')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "Bữa sáng (For breakfast + bánh mì & coffee / skip if too busy)",
                text: "Bữa sáng thường ăn bánh mì và uống cà phê; thỉnh thoảng bỏ bữa nếu quá bận."
              },
              {
                label: "Bữa trưa (For lunch + eat out or buy takeaway food)",
                text: "Bữa trưa thường đi ăn ngoài với bạn bè hoặc mua đồ ăn mang về."
              },
              {
                label: "Bữa tối & lý do (For dinner + home-cooked meals + more comfortable)",
                text: "Bữa tối thường ăn cơm nhà; thích ăn ở nhà vì thoải mái hơn."
              }
            ],
            modelAnswer:
              "<strong>For breakfast</strong>, I usually have a bánh mì and <strong>a cup of coffee</strong>. Sometimes, I skip breakfast if I'm <strong>too busy</strong>. <strong>For lunch</strong>, I often <strong>eat out with my friends</strong> or buy <strong>takeaway food</strong>. For dinner, I usually have <strong>home-cooked meals</strong>. I prefer eating at home because it's <strong>more comfortable</strong>.",
            vocab: [
              {
                word: "for breakfast",
                ipa: "/fɔːr ˈbrekfəst/",
                pos: "phr.",
                meaning: "cho bữa sáng, vào bữa sáng",
                example: "<strong>For breakfast</strong>, I usually eat something light and quick."
              },
              {
                word: "a cup of coffee",
                ipa: "/ə kʌp əv ˈkɔːfi/",
                pos: "n. phr.",
                meaning: "một ly cà phê",
                example: "My father starts every morning with <strong>a cup of coffee</strong>."
              },
              {
                word: "too busy",
                ipa: "/tuː ˈbɪzi/",
                pos: "adj. phr.",
                meaning: "quá bận rộn",
                example: "I order delivery whenever I'm <strong>too busy</strong> to cook."
              },
              {
                word: "for lunch",
                ipa: "/fɔːr lʌntʃ/",
                pos: "phr.",
                meaning: "cho bữa trưa, vào bữa trưa",
                example: "<strong>For lunch</strong>, students often eat rice or noodles near campus."
              },
              {
                word: "eat out with my friends",
                ipa: "/iːt aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi ăn ngoài cùng bạn bè",
                example: "After morning classes, I like to <strong>eat out with my friends</strong>."
              },
              {
                word: "takeaway food",
                ipa: "/ˈteɪkəweɪ fuːd/",
                pos: "n. phr.",
                meaning: "đồ ăn mua mang về",
                example: "Buying <strong>takeaway food</strong> saves a lot of time at noon."
              },
              {
                word: "home-cooked meals",
                ipa: "/ˌhoʊm kʊkt miːlz/",
                pos: "n. phr.",
                meaning: "những bữa cơm nhà tự nấu",
                example: "Nothing feels better than warm <strong>home-cooked meals</strong> after school."
              },
              {
                word: "more comfortable",
                ipa: "/mɔːr ˈkʌmftəbl/",
                pos: "adj. phr.",
                meaning: "thoải mái hơn",
                example: "Having dinner with family at home feels much <strong>more comfortable</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "Bữa sáng (nearby food stall + skip breakfast altogether)",
                text: "Bữa sáng thường ghé quầy đồ ăn gần đó mua bánh mì và cà phê; đôi khi còn bỏ hẳn bữa sáng nếu quá bận."
              },
              {
                label: "Bữa trưa (eat out with friends / buy some takeaway food + convenient)",
                text: "Bữa trưa hay ăn ngoài cùng bạn hoặc mua đồ mang về vì tiện lợi hơn."
              },
              {
                label: "Bữa tối (As for dinner + home-cooked meals + enjoy a proper meal)",
                text: "Còn bữa tối thường ăn cơm nhà vì buổi tối rảnh hơn và có thể thưởng thức một bữa ăn đàng hoàng."
              }
            ],
            modelAnswer:
              "For breakfast, I usually grab a bánh mì and a cup of coffee from a <strong>nearby food stall</strong>. Sometimes, I even <strong>skip breakfast altogether</strong> if I'm too busy. For lunch, I often eat out with my friends or <strong>buy some takeaway food</strong> because it's more convenient. <strong>As for</strong> dinner, I usually have home-cooked meals. I <strong>prefer eating at home</strong> <strong>in the evening</strong> because I have <strong>more free time</strong> and I can <strong>enjoy a proper meal</strong>.",
            vocab: [
              {
                word: "nearby food stall",
                ipa: "/ˌnɪrˈbaɪ fuːd stɔːl/",
                pos: "n. phr.",
                meaning: "quầy đồ ăn gần đó",
                example: "I stop by a <strong>nearby food stall</strong> every weekday morning."
              },
              {
                word: "skip breakfast altogether",
                ipa: "/skɪp ˈbrekfəst ˌɔːltəˈɡeðər/",
                pos: "v. phr.",
                meaning: "bỏ hẳn bữa sáng luôn",
                example: "When I oversleep, I sometimes <strong>skip breakfast altogether</strong>."
              },
              {
                word: "buy some takeaway food",
                ipa: "/baɪ sʌm ˈteɪkəweɪ fuːd/",
                pos: "v. phr.",
                meaning: "mua ít đồ ăn mang về",
                example: "If the canteen is crowded, I just <strong>buy some takeaway food</strong>."
              },
              {
                word: "as for",
                ipa: "/æz fɔːr/",
                pos: "phr.",
                meaning: "còn về phần...",
                example: "<strong>As for</strong> dinner, my family always tries to eat together."
              },
              {
                word: "prefer eating at home",
                ipa: "/prɪˈfɜːr ˈiːtɪŋ æt hoʊm/",
                pos: "v. phr.",
                meaning: "thích ăn ở nhà hơn",
                example: "After a tiring day, I <strong>prefer eating at home</strong> instead of going out."
              },
              {
                word: "in the evening",
                ipa: "/ɪn ði ˈiːvnɪŋ/",
                pos: "adv. phr.",
                meaning: "vào buổi tối",
                example: "I have time to cook fresh soup and rice <strong>in the evening</strong>."
              },
              {
                word: "more free time",
                ipa: "/mɔːr friː taɪm/",
                pos: "n. phr.",
                meaning: "nhiều thời gian rảnh hơn",
                example: "On weekends, I have <strong>more free time</strong> to prepare healthy dishes."
              },
              {
                word: "enjoy a proper meal",
                ipa: "/ɪnˈdʒɔɪ ə ˈprɑːpər miːl/",
                pos: "v. phr.",
                meaning: "thưởng thức một bữa ăn đàng hoàng, tử tế",
                example: "Dinner is the only time I can sit down and <strong>enjoy a proper meal</strong>."
              }
            ]
          }
        }
      },
      {
        id: "balanced_diet_q3",
        num: 3,
        prompt: "Is it easy for young people to keep a balanced diet these days? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm có điều kiện ('Is it easy for young people to keep a balanced diet these days? Why?'). Dùng chiến lược phân chia 2 nhóm đối tượng ('It depends on...') rất thông minh: thiếu niên sống cùng bố mẹ (dễ hơn) ↔ sinh viên/người trẻ đi làm ở riêng (khó hơn).",
          tense: "Hiện tại đơn nêu thực tế xã hội hiện nay ('depends', 'live', 'cook / prepare', 'care', 'may find', 'can be').",
          length: "3–4 câu mạch lạc (B1 ~48 từ | B2 ~76 từ), đối chiếu 2 nhóm bằng 'However' và cấu trúc 'too busy to + V'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'situation' (/ˌsɪtʃuˈeɪʃn/ — nhấn âm 3), 'maintain' (/meɪnˈteɪn/ — nhấn âm 2), 'nutrition' (/nuˈtrɪʃn/ — nhấn âm 2), 'independently' (/ˌɪndɪˈpendəntli/) và 'challenge' (/ˈtʃælɪndʒ/).",
          "Ngữ pháp: Chia động từ số ít 'it depends on' (không quên '-s' và giới từ 'on'); dùng cấu trúc 'too + adj + to V' ('too busy to cook / prepare healthy meals', tránh 'too busy for cooking').",
          "Ngữ pháp: Dùng mệnh đề quan hệ 'who' cho người ('Teenagers who live with their parents', 'young people who live independently') và giữ danh từ đếm được có mạo từ 'a' trong 'a real challenge'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Trả lời linh hoạt - It depends on the situation)",
                text: "I think it depends on the situation."
              },
              {
                label: "Nhóm 1 (Teenagers live with parents → more balanced diet)",
                text: "Thiếu niên sống cùng bố mẹ thường có chế độ ăn cân bằng hơn vì bố mẹ nấu cho ăn."
              },
              {
                label: "Nhóm 2 đối lập (However, university students & young working adults)",
                text: "Tuy nhiên sinh viên và người trẻ đi làm có thể thấy khó vì thường quá bận để nấu bữa ăn lành mạnh ở nhà."
              }
            ],
            modelAnswer:
              "I think it <strong>depends on the situation</strong>. Teenagers who <strong>live with their parents</strong> usually have a <strong>more balanced diet</strong> because their parents <strong>cook for them</strong>. However, <strong>university students</strong> and <strong>young working adults</strong> may <strong>find it difficult</strong> because they're often too busy to cook <strong>healthy meals</strong> at home.",
            vocab: [
              {
                word: "depends on the situation",
                ipa: "/dɪˈpendz ɒn ðə ˌsɪtʃuˈeɪʃn/",
                pos: "v. phr.",
                meaning: "tùy thuộc vào hoàn cảnh/tình huống",
                example: "Whether eating healthy is easy or not really <strong>depends on the situation</strong>."
              },
              {
                word: "live with their parents",
                ipa: "/lɪv wɪð ðer ˈperənts/",
                pos: "v. phr.",
                meaning: "sống cùng bố mẹ",
                example: "High school students who <strong>live with their parents</strong> usually eat on time."
              },
              {
                word: "more balanced diet",
                ipa: "/mɔːr ˈbælənst ˈdaɪət/",
                pos: "n. phr.",
                meaning: "chế độ ăn cân bằng hơn",
                example: "Cooking at home helps people keep a <strong>more balanced diet</strong>."
              },
              {
                word: "cook for them",
                ipa: "/kʊk fɔːr ðem/",
                pos: "v. phr.",
                meaning: "nấu ăn cho họ",
                example: "Young teenagers are lucky because their parents <strong>cook for them</strong>."
              },
              {
                word: "university students",
                ipa: "/ˌjuːnɪˈvɜːrsəti ˈstuːdnts/",
                pos: "n. phr.",
                meaning: "sinh viên đại học",
                example: "Many <strong>university students</strong> live far from home and eat instant noodles."
              },
              {
                word: "young working adults",
                ipa: "/jʌŋ ˈwɜːrkɪŋ əˈdʌlts/",
                pos: "n. phr.",
                meaning: "người trẻ đã đi làm",
                example: "<strong>Young working adults</strong> often work late and order fast food."
              },
              {
                word: "find it difficult",
                ipa: "/faɪnd ɪt ˈdɪfɪkəlt/",
                pos: "v. phr.",
                meaning: "cảm thấy khó khăn",
                example: "Busy office workers often <strong>find it difficult</strong> to eat regularly."
              },
              {
                word: "healthy meals",
                ipa: "/ˈhelθi miːlz/",
                pos: "n. phr.",
                meaning: "những bữa ăn lành mạnh",
                example: "Preparing <strong>healthy meals</strong> takes both time and planning."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (It depends on their living situation)",
                text: "Tùy thuộc vào hoàn cảnh sống của từng bạn trẻ."
              },
              {
                label: "Nhóm 1 (live with parents → easier to maintain a balanced diet + nutrition)",
                text: "Thiếu niên sống với bố mẹ dễ duy trì chế độ ăn cân bằng hơn vì bố mẹ nấu ăn và quan tâm đến dinh dưỡng."
              },
              {
                label: "Nhóm 2 đối lập (However, live independently → too busy to prepare → a real challenge)",
                text: "Còn người trẻ sống tự lập (sinh viên, người đi làm) thường quá bận để chuẩn bị bữa lành mạnh nên duy trì chế độ ăn cân bằng là thử thách thật sự."
              }
            ],
            modelAnswer:
              "I think it depends on their <strong>living situation</strong>. For example, if teenagers live with their parents, it's usually easier for them to <strong>maintain a balanced diet</strong> because their parents <strong>prepare meals</strong> for them and <strong>care about their nutrition</strong>. However, for young people who <strong>live independently</strong>, such as university students or young working adults, it can be <strong>quite difficult</strong>. They're often <strong>too busy to prepare</strong> healthy meals, so maintaining a balanced diet can be <strong>a real challenge</strong>.",
            vocab: [
              {
                word: "living situation",
                ipa: "/ˈlɪvɪŋ ˌsɪtʃuˈeɪʃn/",
                pos: "n. phr.",
                meaning: "hoàn cảnh sống",
                example: "A student's eating habits depend a lot on their <strong>living situation</strong>."
              },
              {
                word: "maintain a balanced diet",
                ipa: "/meɪnˈteɪn ə ˈbælənst ˈdaɪət/",
                pos: "v. phr.",
                meaning: "duy trì chế độ ăn cân bằng",
                example: "It takes discipline to <strong>maintain a balanced diet</strong> every week."
              },
              {
                word: "prepare meals",
                ipa: "/prɪˈper miːlz/",
                pos: "v. phr.",
                meaning: "chuẩn bị các bữa ăn",
                example: "My mom wakes up early to <strong>prepare meals</strong> for the whole family."
              },
              {
                word: "care about their nutrition",
                ipa: "/ker əˈbaʊt ðer nuˈtrɪʃn/",
                pos: "v. phr.",
                meaning: "quan tâm đến dinh dưỡng của họ",
                example: "Parents always <strong>care about their nutrition</strong> and buy fresh food."
              },
              {
                word: "live independently",
                ipa: "/lɪv ˌɪndɪˈpendəntli/",
                pos: "v. phr.",
                meaning: "sống tự lập / ở riêng",
                example: "Students who <strong>live independently</strong> have to manage both studies and cooking."
              },
              {
                word: "quite difficult",
                ipa: "/kwaɪt ˈdɪfɪkəlt/",
                pos: "adj. phr.",
                meaning: "khá khó khăn",
                example: "Cooking every day after work can be <strong>quite difficult</strong>."
              },
              {
                word: "too busy to prepare",
                ipa: "/tuː ˈbɪzi tuː prɪˈper/",
                pos: "adj. phr.",
                meaning: "quá bận để chuẩn bị",
                example: "Many young employees are <strong>too busy to prepare</strong> lunch for work."
              },
              {
                word: "a real challenge",
                ipa: "/ə rɪəl ˈtʃælɪndʒ/",
                pos: "n. phr.",
                meaning: "một thử thách thật sự",
                example: "Eating well on a tight budget can be <strong>a real challenge</strong> for students."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-parties",
    number: "31",
    title: "Parties",
    titleVi: "Các bữa tiệc",
    description: "Luyện 3 câu hỏi về sở thích đi tiệc, bữa tiệc gần nhất bạn tham dự và tiệc lớn hay buổi tụ tập nhỏ.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "parties_q1",
        num: 1,
        prompt: "Do you like going to parties? Why or why not?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "parties_q2",
        num: 2,
        prompt: "What was the last party you went to like?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "parties_q3",
        num: 3,
        prompt: "Do you prefer big parties or small gatherings? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-recycling",
    number: "37",
    title: "Recycling",
    titleVi: "Tái chế rác thải",
    description: "Luyện 3 câu hỏi về thói quen tái chế hằng ngày, các vật dụng thường tái chế và cách khuyến khích mọi người tái chế.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "recycling_q1",
        num: 1,
        prompt: "Do you recycle things in your daily life?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "recycling_q2",
        num: 2,
        prompt: "What kinds of things do people in your area often recycle?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "recycling_q3",
        num: 3,
        prompt: "What can be done to encourage more people to recycle?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-your-friends",
    number: "28",
    title: "Your friends",
    titleVi: "Bạn bè của bạn",
    description: "Luyện 3 câu hỏi về những người bạn thân, hoạt động thường làm cùng nhau và phẩm chất của một người bạn tốt.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "friends_q1",
        num: 1,
        prompt: "Do you have many close friends? Why or why not?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "friends_q2",
        num: 2,
        prompt: "What do you usually do with your friends?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "friends_q3",
        num: 3,
        prompt: "What qualities do you think a good friend should have?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-your-memories",
    number: "26",
    title: "Your memories",
    titleVi: "Kỷ niệm của bạn",
    description: "Luyện 3 câu hỏi về ký ức tuổi thơ vui nhất, thói quen lưu giữ kỷ vật và ý nghĩa của việc nhớ về quá khứ.",
    questionsCount: 3,
    questions: [
      {
        id: "memories_q1",
        num: 1,
        prompt: "What is your happiest childhood memory?",
        analysis: {
          questionType: "Câu hỏi kể kỷ niệm tuổi thơ ('What is your happiest childhood memory?'). Tái sử dụng cực khéo câu chuyện đi Thảo Cầm Viên từ chủ đề 06 (Zoos) kèm các loài vật ấn tượng và thời tiết khô ráo có nắng từ chủ đề 03–04.",
          tense: "Hiện tại đơn giới thiệu kỷ niệm ('is visiting / is the time') kết hợp Quá khứ đơn kể chi tiết chuyến đi ('visited', 'was', 'had', 'saw / got to see').",
          length: "4 câu mạch lạc (B1 ~62 từ | B2 ~82 từ), liên kết chéo mượt giữa Nhóm 01 (Zoos & Weather) và Nhóm 05 (Your memories)."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'childhood' (/ˈtʃaɪldhʊd/), 'botanical' (/bəˈtænɪkl/ — nhấn âm 2), 'giraffes' (/dʒəˈræfs/), 'rarely' (/ˈrerli/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
          "Ngữ pháp: Sau 'One of my happiest + danh từ số nhiều' chia động từ số ít 'is' ('One of my happiest childhood memories is the time I visited...').",
          "Ngữ pháp: Dùng V-ing sau 'had a really great time' ('had a really great time walking around and watching the animals', tránh 'to walk') và giữ Quá khứ đơn đồng nhất."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (My happiest childhood memory is visiting the zoo with my family at age 7)",
                text: "Kỷ niệm tuổi thơ vui nhất là chuyến đi sở thú cùng gia đình năm lên 7 tuổi."
              },
              {
                label: "Trải nghiệm (interesting experience + see many different kinds of animals: monkeys, giraffes, elephants)",
                text: "Trải nghiệm rất thú vị vì có cơ hội tận mắt thấy khỉ, hươu cao cổ, voi mà ngoài đời hiếm gặp."
              },
              {
                label: "Thời tiết & Cảm nhận (dry and sunny → had a really great time there)",
                text: "Hôm đó trời khô ráo và có nắng nên cả nhà đã có khoảng thời gian thật sự tuyệt vời."
              }
            ],
            modelAnswer:
              "My happiest <strong>childhood memory</strong> is <strong>visiting the zoo</strong> with my family when I was seven years old. It was a really <strong>interesting experience</strong> because I <strong>had a chance to see</strong> many <strong>different kinds of animals</strong>, such as monkeys, giraffes and elephants. I <strong>rarely saw</strong> these animals <strong>in real life</strong>. The weather was <strong>dry and sunny</strong>, so we had a really great time there.",
            vocab: [
              {
                word: "childhood memory",
                ipa: "/ˈtʃaɪldhʊd ˈmeməri/",
                pos: "n. phr.",
                meaning: "ký ức / kỷ niệm tuổi thơ",
                example: "Flying kites with my cousins is my favorite <strong>childhood memory</strong>."
              },
              {
                word: "visiting the zoo",
                ipa: "/ˈvɪzɪtɪŋ ðə zuː/",
                pos: "v. phr.",
                meaning: "đi tham quan sở thú",
                example: "As a kid, I always felt excited about <strong>visiting the zoo</strong>."
              },
              {
                word: "interesting experience",
                ipa: "/ˈɪntrəstɪŋ ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "trải nghiệm thú vị",
                example: "Feeding a giraffe for the first time was a really <strong>interesting experience</strong>."
              },
              {
                word: "had a chance to see",
                ipa: "/hæd ə tʃæns tuː siː/",
                pos: "v. phr.",
                meaning: "đã có cơ hội nhìn thấy",
                example: "During the trip, I <strong>had a chance to see</strong> many wild animals."
              },
              {
                word: "different kinds of animals",
                ipa: "/ˈdɪfrənt kaɪndz əv ˈænɪmlz/",
                pos: "n. phr.",
                meaning: "nhiều loài động vật khác nhau",
                example: "The park is home to <strong>different kinds of animals</strong> and birds."
              },
              {
                word: "rarely saw",
                ipa: "/ˈrerli sɔː/",
                pos: "v. phr.",
                meaning: "hiếm khi nhìn thấy",
                example: "Living in the city, I <strong>rarely saw</strong> elephants or giraffes."
              },
              {
                word: "in real life",
                ipa: "/ɪn riːl laɪf/",
                pos: "prep. phr.",
                meaning: "ngoài đời thực",
                example: "Seeing wild animals <strong>in real life</strong> is much cooler than on TV."
              },
              {
                word: "dry and sunny",
                ipa: "/draɪ ænd ˈsʌni/",
                pos: "adj. phr.",
                meaning: "khô ráo và có nắng",
                example: "Because it was <strong>dry and sunny</strong>, we could walk around comfortably."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (One of my happiest childhood memories + zoo and botanical garden with family at age 7)",
                text: "Một trong những kỷ niệm tuổi thơ vui nhất là lần đi Thảo Cầm Viên cùng gia đình hồi 7 tuổi."
              },
              {
                label: "Trải nghiệm (many different kinds of animals that I rarely got to see in real life)",
                text: "Trải nghiệm thú vị vì được thấy nhiều loài vật hiếm khi gặp ngoài đời thực như khỉ, hươu cao cổ và voi."
              },
              {
                label: "Thời tiết & Chốt (Fortunately, dry and sunny that day → great time walking around & watching the animals)",
                text: "May mắn là hôm đó trời khô ráo và nắng đẹp nên cả nhà có khoảng thời gian tuyệt vời dạo quanh ngắm thú."
              }
            ],
            modelAnswer:
              "<strong>One of my happiest childhood memories</strong> is <strong>the time I visited</strong> the <strong>zoo and botanical garden</strong> with my family when I was seven years old. It was a really interesting experience because I had a chance to see many different kinds of animals that I <strong>rarely got to see</strong> in real life, such as monkeys, giraffes and elephants. <strong>Fortunately</strong>, the weather was dry and sunny <strong>that day</strong>, so we had a really great time <strong>walking around</strong> and <strong>watching the animals</strong>. We had a really great time there.",
            vocab: [
              {
                word: "one of my happiest childhood memories",
                ipa: "/wʌn əv maɪ ˈhæpiɪst ˈtʃaɪldhʊd ˈmeməriz/",
                pos: "n. phr.",
                meaning: "một trong những kỷ niệm tuổi thơ vui nhất của tôi",
                example: "<strong>One of my happiest childhood memories</strong> is a family trip to the beach."
              },
              {
                word: "the time I visited",
                ipa: "/ðə taɪm aɪ ˈvɪzɪtɪd/",
                pos: "n. phr.",
                meaning: "lần tôi đi tham quan",
                example: "I still clearly remember <strong>the time I visited</strong> my grandparents' farm."
              },
              {
                word: "zoo and botanical garden",
                ipa: "/zuː ænd bəˈtænɪkl ˈɡɑːrdn/",
                pos: "n. phr.",
                meaning: "Thảo Cầm Viên (sở thú và vườn bách thảo)",
                example: "Families often spend Sunday mornings at the <strong>zoo and botanical garden</strong>."
              },
              {
                word: "rarely got to see",
                ipa: "/ˈrerli ɡɑːt tuː siː/",
                pos: "v. phr.",
                meaning: "hiếm khi có dịp nhìn thấy",
                example: "I saw exotic birds that I <strong>rarely got to see</strong> in daily life."
              },
              {
                word: "fortunately",
                ipa: "/ˈfɔːrtʃənətli/",
                pos: "adv.",
                meaning: "may mắn thay",
                example: "<strong>Fortunately</strong>, it didn't rain at all during our family outing."
              },
              {
                word: "that day",
                ipa: "/ðæt deɪ/",
                pos: "adv. phr.",
                meaning: "vào ngày hôm đó",
                example: "Everyone in my family was in a great mood <strong>that day</strong>."
              },
              {
                word: "walking around",
                ipa: "/ˈwɔːkɪŋ əˈraʊnd/",
                pos: "v. phr.",
                meaning: "đi dạo quanh",
                example: "We spent hours <strong>walking around</strong> the shady paths together."
              },
              {
                word: "watching the animals",
                ipa: "/ˈwɑːtʃɪŋ ði ˈænɪmlz/",
                pos: "v. phr.",
                meaning: "ngắm nhìn các loài động vật",
                example: "Children love standing by the fence and <strong>watching the animals</strong>."
              }
            ]
          }
        }
      },
      {
        id: "memories_q2",
        num: 2,
        prompt: "Do you often keep things that remind you of special memories? Why?",
        analysis: {
          questionType: "Câu hỏi thói quen Yes/No kèm lý do ('Do you often keep things that remind you of special memories? Why?'). Khẳng định dứt khoát, nêu lý do mang giá trị tinh thần lớn (sentimental value), dẫn ví dụ tấm ảnh chụp cùng gia đình bên hươu cao cổ ở Thảo Cầm Viên (nối trực tiếp Câu 1) rồi chốt cảm xúc mỗi khi xem lại.",
          tense: "Hiện tại đơn cho thói quen và cảm xúc ('keep', 'hold', 'look at', 'feel', 'reminds / brings back') kết hợp Quá khứ đơn cho bối cảnh chụp ảnh ('took', 'visited', 'had').",
          length: "4–5 câu mạch lạc (B1 ~64 từ | B2 ~82 từ), ghi điểm B2 với collocation 'hold a lot of sentimental value' và cụm động từ 'brings back memories'."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'remind' (/rɪˈmaɪnd/ — nhấn âm 2), 'sentimental' (/ˌsentɪˈmentl/ — nhấn âm 3), 'value' (/ˈvæljuː/), 'botanical' (/bəˈtænɪkl/) và 'giraffes' (/dʒəˈræfs/).",
          "Ngữ pháp: Nhớ giới từ 'of' trong 'remind + O + of + N' ('remind me of special memories', 'reminds me of the great time') và 'brings back memories of + N'.",
          "Ngữ pháp: Sau 'one of the' luôn dùng danh từ số nhiều ('one of the giraffes at the zoo', không dùng 'one of the giraffe') và dùng Hiện tại đơn sau 'Whenever'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Yes, definitely + often keep things that remind me of special memories)",
                text: "Có, thường giữ lại những đồ vật gợi nhớ kỷ niệm đặc biệt."
              },
              {
                label: "E (still keep a photo from the zoo in Ho Chi Minh City — family standing next to a giraffe)",
                text: "Ví dụ vẫn giữ tấm ảnh chụp cùng gia đình khi đi sở thú ở TP. HCM, đứng cạnh một con hươu cao cổ."
              },
              {
                label: "Cảm xúc (Whenever I look at it, feel really happy → reminds me of the great time)",
                text: "Mỗi khi nhìn lại ảnh đều thấy rất vui vì nó gợi nhớ khoảng thời gian tuyệt vời bên gia đình."
              }
            ],
            modelAnswer:
              "Yes, definitely. I often <strong>keep things</strong> that <strong>remind me of</strong> <strong>special memories</strong>. For example, I <strong>still keep a photo</strong> that I <strong>took with my family</strong> when we visited the zoo in Ho Chi Minh City. In the photo, my family is <strong>standing next to</strong> a giraffe. <strong>Whenever I look at it</strong>, I feel really happy because it reminds me of <strong>the great time</strong> I had with my family.",
            vocab: [
              {
                word: "keep things",
                ipa: "/kiːp θɪŋz/",
                pos: "v. phr.",
                meaning: "giữ lại những món đồ / kỷ vật",
                example: "I like to <strong>keep things</strong> like old tickets and handwritten letters."
              },
              {
                word: "remind me of",
                ipa: "/rɪˈmaɪnd miː əv/",
                pos: "v. phr.",
                meaning: "gợi tôi nhớ về",
                example: "Old photos always <strong>remind me of</strong> happy school days."
              },
              {
                word: "special memories",
                ipa: "/ˈspeʃl ˈmeməriz/",
                pos: "n. phr.",
                meaning: "những kỷ niệm đặc biệt",
                example: "Small souvenirs help us keep <strong>special memories</strong> alive."
              },
              {
                word: "still keep a photo",
                ipa: "/stɪl kiːp ə ˈfoʊtoʊ/",
                pos: "v. phr.",
                meaning: "vẫn còn giữ một tấm ảnh",
                example: "I <strong>still keep a photo</strong> from my graduation ceremony on my desk."
              },
              {
                word: "took with my family",
                ipa: "/tʊk wɪð maɪ ˈfæməli/",
                pos: "v. phr.",
                meaning: "đã chụp cùng gia đình tôi",
                example: "My favorite picture is the one I <strong>took with my family</strong> in Da Lat."
              },
              {
                word: "standing next to",
                ipa: "/ˈstændɪŋ nekst tuː/",
                pos: "v. phr.",
                meaning: "đang đứng ngay cạnh",
                example: "In that picture, my little sister is <strong>standing next to</strong> my dad."
              },
              {
                word: "whenever I look at it",
                ipa: "/wenˈevər aɪ lʊk æt ɪt/",
                pos: "phr.",
                meaning: "bất cứ khi nào tôi nhìn vào nó",
                example: "<strong>Whenever I look at it</strong>, I can't help smiling."
              },
              {
                word: "the great time",
                ipa: "/ðə ɡreɪt taɪm/",
                pos: "n. phr.",
                meaning: "khoảng thời gian tuyệt vời",
                example: "That postcard reminds me of <strong>the great time</strong> we spent together."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (Yes, definitely + hold a lot of sentimental value for me)",
                text: "Có, thường giữ kỷ vật vì chúng mang rất nhiều giá trị tinh thần đối với mình."
              },
              {
                label: "E (photo from zoo and botanical garden in HCMC — family standing next to one of the giraffes)",
                text: "Ví dụ vẫn giữ tấm ảnh chụp cùng gia đình khi đi Thảo Cầm Viên ở TP. HCM, đứng cạnh một trong những chú hươu cao cổ."
              },
              {
                label: "Cảm xúc (Whenever I look at that photo → brings back memories of that wonderful experience)",
                text: "Bất cứ khi nào ngắm lại bức ảnh ấy đều thấy rất vui vì nó gợi lại ký ức về trải nghiệm tuyệt vời đó."
              }
            ],
            modelAnswer:
              "Yes, definitely. I often keep things that remind me of special memories because they <strong>hold a lot of sentimental value</strong> for me. For example, I still keep a photo that I took with my family when we visited the <strong>zoo and botanical garden</strong> in Ho Chi Minh City. It's <strong>a photo of my family</strong> standing next to <strong>one of the giraffes</strong> <strong>at the zoo</strong>. <strong>Whenever I look at that photo</strong>, I feel really happy because it <strong>brings back memories</strong> of <strong>that wonderful experience</strong>.",
            vocab: [
              {
                word: "hold a lot of sentimental value",
                ipa: "/hoʊld ə lɑːt əv ˌsentɪˈmentl ˈvæljuː/",
                pos: "v. phr.",
                meaning: "mang rất nhiều giá trị tinh thần / tình cảm",
                example: "Handwritten birthday cards <strong>hold a lot of sentimental value</strong> for me."
              },
              {
                word: "zoo and botanical garden",
                ipa: "/zuː ænd bəˈtænɪkl ˈɡɑːrdn/",
                pos: "n. phr.",
                meaning: "Thảo Cầm Viên (sở thú và vườn bách thảo)",
                example: "We took dozens of photos at the <strong>zoo and botanical garden</strong>."
              },
              {
                word: "a photo of my family",
                ipa: "/ə ˈfoʊtoʊ əv maɪ ˈfæməli/",
                pos: "n. phr.",
                meaning: "một tấm ảnh của gia đình tôi",
                example: "I keep <strong>a photo of my family</strong> inside my wallet."
              },
              {
                word: "one of the giraffes",
                ipa: "/wʌn əv ðə dʒəˈræfs/",
                pos: "n. phr.",
                meaning: "một trong những con hươu cao cổ",
                example: "My brother laughed as <strong>one of the giraffes</strong> leaned down for leaves."
              },
              {
                word: "at the zoo",
                ipa: "/æt ðə zuː/",
                pos: "prep. phr.",
                meaning: "ở sở thú",
                example: "We spent the whole sunny morning taking pictures <strong>at the zoo</strong>."
              },
              {
                word: "whenever I look at that photo",
                ipa: "/wenˈevər aɪ lʊk æt ðæt ˈfoʊtoʊ/",
                pos: "phr.",
                meaning: "bất cứ khi nào tôi ngắm bức ảnh đó",
                example: "<strong>Whenever I look at that photo</strong>, I feel warm inside."
              },
              {
                word: "brings back memories",
                ipa: "/brɪŋz bæk ˈmeməriz/",
                pos: "phr. v.",
                meaning: "gợi lại những ký ức",
                example: "That old song always <strong>brings back memories</strong> of high school."
              },
              {
                word: "that wonderful experience",
                ipa: "/ðæt ˈwʌndərfl ɪkˈspɪriəns/",
                pos: "n. phr.",
                meaning: "trải nghiệm tuyệt vời đó",
                example: "Looking at our travel album reminds me of <strong>that wonderful experience</strong>."
              }
            ]
          }
        }
      },
      {
        id: "memories_q3",
        num: 3,
        prompt: "Do you think it is important to remember the past? Why or why not?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm cân bằng 2 mặt ('Do you think it is important to remember the past? Why or why not?'). Khẳng định cần nhớ cả trải nghiệm tốt lẫn xấu: kỷ niệm đẹp giúp tích cực và biết trân trọng hiện tại, sai lầm quá khứ giúp rút kinh nghiệm tránh lặp lại, cả hai đều định hình con người hôm nay.",
          tense: "Hiện tại đơn diễn tả chân lý và quan điểm chung ('is', 'look back on', 'tend to feel', 'allows', 'believe', 'play').",
          length: "4 câu mạch lạc (B1 ~56 từ | B2 ~76 từ), đối chiếu cực đẹp giữa 2 mặt bằng 'On the other hand' và chốt ý sâu sắc 'play an important role in shaping who we are today' ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'experiences' (/ɪkˈspɪriənsɪz/), 'whether' (/ˈweðər/ — đọc giống 'weather'), 'appreciate' (/əˈpriːʃieɪt/), 'mistakes' (/mɪˈsteɪks/) và 'shaping' (/ˈʃeɪpɪŋ/).",
          "Ngữ pháp: Dùng V-ing sau 'avoid' ('avoid making the same mistakes', tránh 'avoid to make') và sau giới từ 'in' ('play an important role in shaping who we are today').",
          "Ngữ pháp: Phân biệt 'allow + O + to V' ('allows us to learn from them', có 'to') với 'make/help + O + V nguyên mẫu' ('make us feel more positive', 'help us appreciate')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Yes, definitely + important to remember both good and bad experiences from the past)",
                text: "Có, rất quan trọng khi nhớ cả những trải nghiệm tốt lẫn xấu trong quá khứ."
              },
              {
                label: "2 khía cạnh (happy memories → feel positive & appreciate; past mistakes → learn & avoid)",
                text: "Kỷ niệm đẹp giúp sống tích cực và trân trọng hiện tại; sai lầm quá khứ giúp rút bài học và tránh lặp lại."
              },
              {
                label: "Kết luận (both good and bad experiences help us become better people)",
                text: "Cả trải nghiệm vui lẫn buồn đều giúp chúng ta trở thành người tốt hơn."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think it's important to remember <strong>both good and bad experiences</strong> <strong>from the past</strong>. <strong>Happy memories</strong> can make us <strong>feel more positive</strong> and help us <strong>appreciate what we have</strong>. Besides, we can <strong>learn from our past mistakes</strong> and <strong>avoid making the same mistakes</strong> in the future. I think both good and bad experiences help us <strong>become better people</strong>.",
            vocab: [
              {
                word: "both good and bad experiences",
                ipa: "/boʊθ ɡʊd ænd bæd ɪkˈspɪriənsɪz/",
                pos: "n. phr.",
                meaning: "cả những trải nghiệm tốt lẫn xấu",
                example: "We grow stronger through <strong>both good and bad experiences</strong>."
              },
              {
                word: "from the past",
                ipa: "/frʌm ðə pæst/",
                pos: "prep. phr.",
                meaning: "từ quá khứ, trong quá khứ",
                example: "Stories <strong>from the past</strong> often teach us valuable lessons."
              },
              {
                word: "happy memories",
                ipa: "/ˈhæpi ˈmeməriz/",
                pos: "n. phr.",
                meaning: "những kỷ niệm vui vẻ / hạnh phúc",
                example: "Thinking about <strong>happy memories</strong> cheers me up on hard days."
              },
              {
                word: "feel more positive",
                ipa: "/fiːl mɔːr ˈpɑːzətɪv/",
                pos: "v. phr.",
                meaning: "cảm thấy tích cực hơn",
                example: "Recalling past achievements helps me <strong>feel more positive</strong>."
              },
              {
                word: "appreciate what we have",
                ipa: "/əˈpriːʃieɪt wʌt wiː hæv/",
                pos: "v. phr.",
                meaning: "trân trọng những gì chúng ta có",
                example: "Remembering hard times helps us <strong>appreciate what we have</strong> now."
              },
              {
                word: "learn from our past mistakes",
                ipa: "/lɜːrn frʌm aʊər pæst mɪˈsteɪks/",
                pos: "v. phr.",
                meaning: "học hỏi từ những sai lầm trong quá khứ",
                example: "It's wise to <strong>learn from our past mistakes</strong> instead of hiding them."
              },
              {
                word: "avoid making the same mistakes",
                ipa: "/əˈvɔɪd ˈmeɪkɪŋ ðə seɪm mɪˈsteɪks/",
                pos: "v. phr.",
                meaning: "tránh lặp lại những sai lầm tương tự",
                example: "Reviewing old exams helps students <strong>avoid making the same mistakes</strong>."
              },
              {
                word: "become better people",
                ipa: "/bɪˈkʌm ˈbetər ˈpiːpl/",
                pos: "v. phr.",
                meaning: "trở thành những người tốt đẹp hơn",
                example: "Reflecting on our actions helps us <strong>become better people</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (important to remember our past experiences, whether they're good or bad)",
                text: "Rất quan trọng khi ghi nhớ trải nghiệm quá khứ, dù chúng tốt hay xấu."
              },
              {
                label: "2 khía cạnh đối chiếu (look back on happy memories → tend to feel positive; On the other hand, past mistakes → learn & avoid)",
                text: "Nhìn lại kỷ niệm vui giúp tích cực và trân trọng hiện tại; mặt khác, nhớ sai lầm quá khứ giúp học hỏi và tránh lặp lại."
              },
              {
                label: "Kết luận (both good and bad experiences play an important role in shaping who we are today)",
                text: "Cả trải nghiệm tốt lẫn xấu đều đóng vai trò quan trọng trong việc định hình con người chúng ta hôm nay."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think it's really important to remember our <strong>past experiences</strong>, <strong>whether they're good or bad</strong>. When we <strong>look back on</strong> happy memories, we <strong>tend to</strong> feel more positive, and these memories can help us <strong>appreciate what we already have</strong>. <strong>On the other hand</strong>, remembering our past mistakes allows us to learn from them and avoid making the same mistakes in the future. I believe both good and bad experiences <strong>play an important role</strong> in <strong>shaping who we are today</strong>.",
            vocab: [
              {
                word: "past experiences",
                ipa: "/pæst ɪkˈspɪriənsɪz/",
                pos: "n. phr.",
                meaning: "những trải nghiệm trong quá khứ",
                example: "Our <strong>past experiences</strong> guide how we make decisions today."
              },
              {
                word: "whether they're good or bad",
                ipa: "/ˈweðər ðer ɡʊd ɔːr bæd/",
                pos: "phr.",
                meaning: "cho dù chúng tốt hay xấu",
                example: "All memories teach us something, <strong>whether they're good or bad</strong>."
              },
              {
                word: "look back on",
                ipa: "/lʊk bæk ɑːn/",
                pos: "phr. v.",
                meaning: "nhìn lại, hồi tưởng về",
                example: "I love to <strong>look back on</strong> my university years with a smile."
              },
              {
                word: "tend to",
                ipa: "/tend tuː/",
                pos: "v. phr.",
                meaning: "có xu hướng, thường hay",
                example: "When we remember joyful moments, we <strong>tend to</strong> feel calmer."
              },
              {
                word: "appreciate what we already have",
                ipa: "/əˈpriːʃieɪt wʌt wiː ɔːlˈredi hæv/",
                pos: "v. phr.",
                meaning: "trân trọng những gì chúng ta đang có sẵn",
                example: "Family memories remind us to <strong>appreciate what we already have</strong>."
              },
              {
                word: "on the other hand",
                ipa: "/ɑːn ði ˈʌðər hænd/",
                pos: "adv. phr.",
                meaning: "mặt khác",
                example: "<strong>On the other hand</strong>, painful lessons make us much wiser."
              },
              {
                word: "play an important role",
                ipa: "/pleɪ ən ɪmˈpɔːrtnt roʊl/",
                pos: "v. phr.",
                meaning: "đóng một vai trò quan trọng",
                example: "Early challenges <strong>play an important role</strong> in building confidence."
              },
              {
                word: "shaping who we are today",
                ipa: "/ˈʃeɪpɪŋ huː wiː ɑːr təˈdeɪ/",
                pos: "v. phr.",
                meaning: "định hình con người chúng ta ngày hôm nay",
                example: "Every choice we make contributes to <strong>shaping who we are today</strong>."
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "topic-public-places",
    number: "36",
    title: "Public places",
    titleVi: "Địa điểm công cộng",
    description: "Luyện 3 câu hỏi về nơi công cộng bạn hay đến, nơi bạn tránh đến và một trải nghiệm đáng nhớ.",
    questionsCount: 3,
    contentPending: true,
    questions: [
      {
        id: "public_places_q1",
        num: 1,
        prompt: "What public place do you often go to? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "public_places_q2",
        num: 2,
        prompt: "Is there any public place that you try to avoid? Why?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      },
      {
        id: "public_places_q3",
        num: 3,
        prompt: "Can you tell me about a memorable experience you had in a public place?",
        analysis: { questionType: "", tense: "", length: "" },
        pitfalls: [],
        levels: { b1: { strategy: [], modelAnswer: "", vocab: [] }, b2: { strategy: [], modelAnswer: "", vocab: [] } }
      }
    ]
  },

  {
    id: "topic-cooking",
    number: "19",
    title: "Cooking",
    titleVi: "Nấu ăn",
    description: "Luyện 3 câu hỏi về thói quen nấu ăn ở nhà, món ăn nấu ngon nhất và việc người trẻ nên học nấu ăn.",
    questionsCount: 3,
    questions: [
      {
        id: "cooking_q1",
        num: 1,
        prompt: "Do you often cook at home? Why or why not?",
        analysis: {
          questionType: "Câu hỏi tần suất Yes/No kèm lý do ('Do you often cook at home? Why or why not?'). Trả lời thực tế 'Yes, but not very often', giải thích do bận học nên hay ăn ngoài/mua đồ mang về, rồi chốt cố gắng nấu khi có thời gian rảnh.",
          tense: "Hiện tại đơn diễn tả thói quen hằng ngày ('eat out', 'buy', 'don't have', 'try to cook / prepare').",
          length: "3–4 câu mạch lạc (B1 ~45 từ | B2 ~49 từ), tái sử dụng mượt chuỗi cụm từ chủ đề Chế độ ăn cân bằng ('busy with my studies', 'eat out with my friends', 'takeaway food', 'home-cooked meals')."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'often' (/ˈɔːfn/ — âm 't' thường câm), 'studies' (/ˈstʌdiz/), 'takeaway' (/ˈteɪkəweɪ/), 'prepare' (/prɪˈper/ — nhấn âm 2) và 'whenever' (/wenˈevər/).",
          "Ngữ pháp: 'time' là danh từ không đếm được nên dùng 'don't have much time to + V' (tránh 'many time'); 'takeaway food' cũng không đếm được nên dùng 'buy takeaway food / buy some takeaway food' (không dùng 'a takeaway food').",
          "Ngữ pháp: Dùng 'try to + V nguyên mẫu' ('try to cook at home', 'try to prepare my own meals') và giữ Hiện tại đơn sau 'when / whenever'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A (Trả lời thực tế - Yes, but not very often)",
                text: "Yes, but not very often."
              },
              {
                label: "R (busy with studies → eat out / buy takeaway food, don't have much time)",
                text: "Thường bận học nên hay đi ăn ngoài với bạn hoặc mua đồ ăn mang về, không có nhiều thời gian nấu ở nhà."
              },
              {
                label: "Ngoại lệ tích cực (However, when I have more free time → prepare my own meals)",
                text: "Tuy nhiên, khi có nhiều thời gian rảnh hơn thì vẫn cố gắng tự chuẩn bị bữa ăn."
              }
            ],
            modelAnswer:
              "Yes, but <strong>not very often</strong>. I'm usually <strong>busy with my studies</strong>, so I often <strong>eat out with my friends</strong> or <strong>buy takeaway food</strong>. I don't have <strong>much time</strong> to <strong>cook at home</strong>. However, when I have <strong>more free time</strong>, I try to <strong>prepare my own meals</strong>.",
            vocab: [
              {
                word: "not very often",
                ipa: "/nɒt ˈveri ˈɔːfn/",
                pos: "adv. phr.",
                meaning: "không thường xuyên lắm",
                example: "I know how to cook, but <strong>not very often</strong> during exam week."
              },
              {
                word: "busy with my studies",
                ipa: "/ˈbɪzi wɪð maɪ ˈstʌdiz/",
                pos: "adj. phr.",
                meaning: "bận rộn với việc học",
                example: "I'm usually <strong>busy with my studies</strong> from Monday to Friday."
              },
              {
                word: "eat out with my friends",
                ipa: "/iːt aʊt wɪð maɪ frendz/",
                pos: "v. phr.",
                meaning: "đi ăn ngoài cùng bạn bè",
                example: "After class, I often <strong>eat out with my friends</strong> near school."
              },
              {
                word: "buy takeaway food",
                ipa: "/baɪ ˈteɪkəweɪ fuːd/",
                pos: "v. phr.",
                meaning: "mua đồ ăn mang về",
                example: "When I feel tired, I just <strong>buy takeaway food</strong> on my way home."
              },
              {
                word: "much time",
                ipa: "/mʌtʃ taɪm/",
                pos: "n. phr.",
                meaning: "nhiều thời gian",
                example: "Students don't have <strong>much time</strong> to go to the market every day."
              },
              {
                word: "cook at home",
                ipa: "/kʊk æt hoʊm/",
                pos: "v. phr.",
                meaning: "nấu ăn ở nhà",
                example: "My parents prefer to <strong>cook at home</strong> to save money."
              },
              {
                word: "more free time",
                ipa: "/mɔːr friː taɪm/",
                pos: "n. phr.",
                meaning: "nhiều thời gian rảnh hơn",
                example: "At weekends, I have <strong>more free time</strong> to try new recipes."
              },
              {
                word: "prepare my own meals",
                ipa: "/prɪˈper maɪ oʊn miːlz/",
                pos: "v. phr.",
                meaning: "tự chuẩn bị các bữa ăn của mình",
                example: "I like to <strong>prepare my own meals</strong> because it feels healthier."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A (Yes, but not very often)",
                text: "Có nấu nhưng không thường xuyên lắm."
              },
              {
                label: "R (Most of the time + eat out / takeaway food + busy with studies + home-cooked meals)",
                text: "Phần lớn thời gian hay ăn ngoài cùng bạn hoặc mua đồ mang về vì thường khá bận học và không có nhiều thời gian nấu cơm nhà."
              },
              {
                label: "Ngoại lệ (However, whenever I have free time → try to cook at home)",
                text: "Tuy nhiên, bất cứ khi nào có thời gian rảnh thì vẫn cố gắng tự nấu ăn ở nhà."
              }
            ],
            modelAnswer:
              "Yes, but not very often. <strong>Most of the time</strong>, I eat out with my friends or <strong>buy some takeaway food</strong> because I'm usually <strong>quite busy with my studies</strong> and don't have <strong>much time to prepare</strong> <strong>home-cooked meals</strong>. However, <strong>whenever I have free time</strong>, I <strong>try to cook at home</strong>.",
            vocab: [
              {
                word: "most of the time",
                ipa: "/moʊst əv ðə taɪm/",
                pos: "adv. phr.",
                meaning: "phần lớn thời gian, hầu hết các ngày",
                example: "<strong>Most of the time</strong>, I grab a quick meal between classes."
              },
              {
                word: "buy some takeaway food",
                ipa: "/baɪ sʌm ˈteɪkəweɪ fuːd/",
                pos: "v. phr.",
                meaning: "mua ít đồ ăn mang về",
                example: "It's convenient to <strong>buy some takeaway food</strong> after a late class."
              },
              {
                word: "quite busy with my studies",
                ipa: "/kwaɪt ˈbɪzi wɪð maɪ ˈstʌdiz/",
                pos: "adj. phr.",
                meaning: "khá bận rộn với việc học",
                example: "I'm usually <strong>quite busy with my studies</strong> during exam season."
              },
              {
                word: "much time to prepare",
                ipa: "/mʌtʃ taɪm tuː prɪˈper/",
                pos: "n. phr.",
                meaning: "nhiều thời gian để chuẩn bị",
                example: "On weekdays, I don't have <strong>much time to prepare</strong> dinner."
              },
              {
                word: "prepare home-cooked meals",
                ipa: "/prɪˈper ˌhoʊm kʊkt miːlz/",
                pos: "v. phr.",
                meaning: "chuẩn bị những bữa cơm nhà",
                example: "On Sundays, I enjoy going to the market to <strong>prepare home-cooked meals</strong>."
              },
              {
                word: "home-cooked meals",
                ipa: "/ˌhoʊm kʊkt miːlz/",
                pos: "n. phr.",
                meaning: "những bữa cơm nhà tự nấu",
                example: "I miss my mom's warm <strong>home-cooked meals</strong> when I study far away."
              },
              {
                word: "whenever I have free time",
                ipa: "/wenˈevər aɪ hæv friː taɪm/",
                pos: "phr.",
                meaning: "bất cứ khi nào tôi có thời gian rảnh",
                example: "<strong>Whenever I have free time</strong>, I practice cooking simple Vietnamese dishes."
              },
              {
                word: "try to cook at home",
                ipa: "/traɪ tuː kʊk æt hoʊm/",
                pos: "v. phr.",
                meaning: "cố gắng nấu ăn ở nhà",
                example: "To save money and eat better, I always <strong>try to cook at home</strong>."
              }
            ]
          }
        }
      },
      {
        id: "cooking_q2",
        num: 2,
        prompt: "What dish can you cook best?",
        analysis: {
          questionType: "Câu hỏi mô tả món ăn sở trường ('What dish can you cook best?'). Chọn ngay món đơn giản, ai cũng mô tả được (trứng chiên - fried eggs), nêu lý do dễ làm, mô tả 3 bước chế biến ngắn gọn rồi chốt hương vị thơm ngon.",
          tense: "Hiện tại đơn diễn tả quy trình nấu ăn và cảm nhận chung ('are', 'put / heat', 'crack', 'fry', 'tastes').",
          length: "3–4 câu mạch lạc (B1 ~48 từ | B2 ~55 từ), cấu trúc 'All I have to do is + V' và cụm bếp núc tự nhiên ('heat a little cooking oil', 'over medium heat') ở B2."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'fried' (/fraɪd/ — đuôi /d/), 'ingredients' (/ɪnˈɡriːdiənts/ — nhấn âm 2), 'heat' (/hiːt/ — nguyên âm dài /iː/, tránh nhầm 'hit') và 'delicious' (/dɪˈlɪʃəs/).",
          "Ngữ pháp: Sau 'Although' KHÔNG dùng thêm 'but' trong cùng câu ('Although it's a very simple dish, it tastes really good', tránh 'Although..., but...').",
          "Ngữ pháp: Chú ý hòa hợp số ít/số nhiều ('fried eggs ... they're easy to make', 'an egg ... fry it until it's cooked', 'it tastes really good') và dùng 'a little' trước danh từ không đếm được 'cooking oil'."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R (I'd say fried eggs + very easy to make)",
                text: "I'd say fried eggs because they're very easy to make."
              },
              {
                label: "Cách làm 3 bước (put oil → crack an egg → fry until cooked)",
                text: "Chỉ cần cho ít dầu ăn vào chảo, đập trứng vào rồi chiên cho đến khi chín."
              },
              {
                label: "Hương vị & cách ăn (Although simple → delicious, have with rice)",
                text: "Dù đơn giản nhưng ăn rất ngon, thường ăn kèm với cơm."
              }
            ],
            modelAnswer:
              "I'd say <strong>fried eggs</strong> because they're <strong>very easy to make</strong>. I just put some <strong>cooking oil</strong> in a <strong>frying pan</strong>, <strong>crack an egg</strong> into it and fry it <strong>until it's cooked</strong>. Although they're <strong>simple to make</strong>, they <strong>taste really delicious</strong>. I often have them with rice.",
            vocab: [
              {
                word: "fried eggs",
                ipa: "/fraɪd eɡz/",
                pos: "n. phr.",
                meaning: "trứng chiên / trứng ốp la",
                example: "<strong>Fried eggs</strong> are one of the quickest dishes for students."
              },
              {
                word: "very easy to make",
                ipa: "/ˈveri ˈiːzi tuː meɪk/",
                pos: "adj. phr.",
                meaning: "rất dễ làm",
                example: "Omelettes and boiled vegetables are <strong>very easy to make</strong>."
              },
              {
                word: "cooking oil",
                ipa: "/ˈkʊkɪŋ ɔɪl/",
                pos: "n. phr.",
                meaning: "dầu ăn",
                example: "Don't pour too much <strong>cooking oil</strong> into the pan."
              },
              {
                word: "frying pan",
                ipa: "/ˈfraɪɪŋ pæn/",
                pos: "n. phr.",
                meaning: "chảo chiên / chảo rán",
                example: "Every student dorm room needs a small <strong>frying pan</strong>."
              },
              {
                word: "crack an egg",
                ipa: "/kræk ən eɡ/",
                pos: "v. phr.",
                meaning: "đập một quả trứng",
                example: "Carefully <strong>crack an egg</strong> into the pan once the oil is warm."
              },
              {
                word: "until it's cooked",
                ipa: "/ənˈtɪl ɪts kʊkt/",
                pos: "phr.",
                meaning: "cho đến khi nó chín",
                example: "Stir the meat for a few minutes <strong>until it's cooked</strong>."
              },
              {
                word: "simple to make",
                ipa: "/ˈsɪmpl tuː meɪk/",
                pos: "adj. phr.",
                meaning: "đơn giản để làm",
                example: "Noodle soup is <strong>simple to make</strong> when you're hungry at night."
              },
              {
                word: "taste really delicious",
                ipa: "/teɪst ˈriːəli dɪˈlɪʃəs/",
                pos: "v. phr.",
                meaning: "có vị rất ngon",
                example: "Freshly fried eggs with soy sauce <strong>taste really delicious</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R (fried eggs + really easy to make + don't need many ingredients)",
                text: "Chọn trứng chiên vì rất dễ làm và không cần nhiều nguyên liệu."
              },
              {
                label: "Quy trình (All I have to do is heat oil → crack an egg → fry over medium heat)",
                text: "Chỉ cần đun nóng ít dầu ăn trong chảo, đập trứng vào rồi chiên lửa vừa đến khi chín."
              },
              {
                label: "Cảm nhận (Although it's a very simple dish, it tastes really good)",
                text: "Dù là món rất đơn giản nhưng hương vị thật sự rất ngon."
              }
            ],
            modelAnswer:
              "I'd say fried eggs because they're <strong>really easy to make</strong>, and you <strong>don't need many ingredients</strong>. <strong>All I have to do is</strong> <strong>heat a little cooking oil</strong> in a frying pan, crack an egg into it and fry it <strong>over medium heat</strong> until it's cooked. Although it's a very <strong>simple dish</strong>, it <strong>tastes really good</strong>.",
            vocab: [
              {
                word: "really easy to make",
                ipa: "/ˈriːəli ˈiːzi tuː meɪk/",
                pos: "adj. phr.",
                meaning: "thật sự rất dễ làm",
                example: "Stir-fried noodles are <strong>really easy to make</strong> in ten minutes."
              },
              {
                word: "don't need many ingredients",
                ipa: "/doʊnt niːd ˈmeni ɪnˈɡriːdiənts/",
                pos: "v. phr.",
                meaning: "không cần nhiều nguyên liệu",
                example: "I love quick recipes when you <strong>don't need many ingredients</strong>."
              },
              {
                word: "ingredients",
                ipa: "/ɪnˈɡriːdiənts/",
                pos: "n.",
                meaning: "nguyên liệu nấu ăn",
                example: "You only need a few basic <strong>ingredients</strong> to cook this meal."
              },
              {
                word: "all I have to do is",
                ipa: "/ɔːl aɪ hæv tuː duː ɪz/",
                pos: "phr.",
                meaning: "tất cả những gì tôi phải làm là",
                example: "<strong>All I have to do is</strong> wash the vegetables and boil some water."
              },
              {
                word: "heat a little cooking oil",
                ipa: "/hiːt ə ˈlɪtl ˈkʊkɪŋ ɔɪl/",
                pos: "v. phr.",
                meaning: "làm nóng một chút dầu ăn",
                example: "First, <strong>heat a little cooking oil</strong> before adding the garlic."
              },
              {
                word: "over medium heat",
                ipa: "/ˈoʊvər ˈmiːdiəm hiːt/",
                pos: "adv. phr.",
                meaning: "trên lửa vừa",
                example: "Fry the fish <strong>over medium heat</strong> so it doesn't burn."
              },
              {
                word: "simple dish",
                ipa: "/ˈsɪmpl dɪʃ/",
                pos: "n. phr.",
                meaning: "món ăn đơn giản",
                example: "Tomato egg soup is a <strong>simple dish</strong> that everyone loves."
              },
              {
                word: "tastes really good",
                ipa: "/teɪsts ˈriːəli ɡʊd/",
                pos: "v. phr.",
                meaning: "ăn rất ngon / vị rất tuyệt",
                example: "Even with just a little salt, it <strong>tastes really good</strong>."
              }
            ]
          }
        }
      },
      {
        id: "cooking_q3",
        num: 3,
        prompt: "Do you think young people should learn how to cook? Why?",
        analysis: {
          questionType: "Câu hỏi nêu quan điểm Yes/No kèm lý do ('Do you think young people should learn how to cook? Why?'). Đồng tình dứt khoát ('Yes, definitely'), nhấn mạnh đây là kỹ năng sống thiết yếu khi sống tự lập, rồi lấy ví dụ bản thân là sinh viên đại học.",
          tense: "Hiện tại đơn kết hợp câu điều kiện loại 1 ('If you know how to cook, you can...') để trình bày lợi ích thực tế.",
          length: "4–5 câu mạch lạc (B1 ~48 từ | B2 ~85 từ), tái sử dụng mượt cụm từ 'live independently', 'university student', 'takeaway food' từ chủ đề Chế độ ăn cân bằng."
        },
        pitfalls: [
          "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'essential' (/ɪˈsenʃl/ — nhấn âm 2), 'independently' (/ˌɪndɪˈpendəntli/), 'healthily' (/ˈhelθɪli/) và 'lifestyle' (/ˈlaɪfstaɪl/).",
          "Ngữ pháp: Phân biệt 'allow + O + to V' ('allows me to prepare my own meals', có 'to') với 'help + O + V nguyên mẫu' ('helps young people take care of themselves'); dùng trạng từ 'healthily' sau động từ 'eat' ('eat more healthily').",
          "Ngữ pháp: Nhớ giới từ 'on' sau 'rely' ('rely on takeaway food all the time') và giới từ 'after' trong 'look after my health'; dùng đại từ phản thân khớp chủ ngữ ('young people → themselves', 'you → yourself')."
        ],
        levels: {
          b1: {
            strategy: [
              {
                label: "A + R1 (Yes, definitely + important life skill)",
                text: "Yes, definitely. Nấu ăn là một kỹ năng sống quan trọng."
              },
              {
                label: "R2 (take care of themselves + live independently)",
                text: "Giúp người trẻ tự chăm sóc bản thân, đặc biệt là khi sống tự lập."
              },
              {
                label: "E + Kết quả (university student + simple dishes → eat more healthily)",
                text: "Ví dụ bản thân là sinh viên biết nấu vài món đơn giản nên tự chuẩn bị bữa ăn và ăn uống lành mạnh hơn."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think cooking is an <strong>important life skill</strong>. It helps young people <strong>take care of themselves</strong>, especially when they <strong>live independently</strong>. For example, I'm a <strong>university student</strong>, and I can cook some <strong>simple dishes</strong>. This <strong>allows me to</strong> <strong>prepare my own meals</strong> and <strong>eat more healthily</strong>.",
            vocab: [
              {
                word: "important life skill",
                ipa: "/ɪmˈpɔːrtnt laɪf skɪl/",
                pos: "n. phr.",
                meaning: "kỹ năng sống quan trọng",
                example: "Learning to cook is an <strong>important life skill</strong> for every teenager."
              },
              {
                word: "take care of themselves",
                ipa: "/teɪk ker əv ðəmˈselvz/",
                pos: "v. phr.",
                meaning: "tự chăm sóc bản thân họ",
                example: "Basic cooking helps students <strong>take care of themselves</strong> away from home."
              },
              {
                word: "live independently",
                ipa: "/lɪv ˌɪndɪˈpendəntli/",
                pos: "v. phr.",
                meaning: "sống tự lập",
                example: "Many students start to <strong>live independently</strong> at the age of eighteen."
              },
              {
                word: "university student",
                ipa: "/ˌjuːnɪˈvɜːrsəti ˈstuːdnt/",
                pos: "n. phr.",
                meaning: "sinh viên đại học",
                example: "As a <strong>university student</strong>, cooking saves me a lot of money."
              },
              {
                word: "simple dishes",
                ipa: "/ˈsɪmpl ˈdɪʃɪz/",
                pos: "n. phr.",
                meaning: "những món ăn đơn giản",
                example: "I learned to make a few <strong>simple dishes</strong> from my mother."
              },
              {
                word: "allows me to",
                ipa: "/əˈlaʊz miː tuː/",
                pos: "v. phr.",
                meaning: "cho phép tôi làm gì",
                example: "Knowing how to cook <strong>allows me to</strong> choose fresh ingredients."
              },
              {
                word: "prepare my own meals",
                ipa: "/prɪˈper maɪ oʊn miːlz/",
                pos: "v. phr.",
                meaning: "tự chuẩn bị các bữa ăn của mình",
                example: "I prefer to <strong>prepare my own meals</strong> rather than eat fast food."
              },
              {
                word: "eat more healthily",
                ipa: "/iːt mɔːr ˈhelθɪli/",
                pos: "v. phr.",
                meaning: "ăn uống lành mạnh hơn",
                example: "Cooking at home helps young people <strong>eat more healthily</strong>."
              }
            ]
          },
          b2: {
            strategy: [
              {
                label: "A + R1 (Yes, definitely + essential life skill + take care of yourself & loved ones)",
                text: "Người trẻ nên học nấu ăn vì đây là kỹ năng sống thiết yếu giúp tự chăm sóc bản thân và người thân yêu."
              },
              {
                label: "R2 (especially useful when live independently → don't rely on takeaway food)",
                text: "Đặc biệt hữu ích khi sống tự lập vì không phải phụ thuộc vào đồ ăn mang về suốt."
              },
              {
                label: "E + Kết quả (as a university student + simple dishes → As a result, look after health & healthy lifestyle)",
                text: "Ví dụ bản thân là sinh viên biết nấu vài món đơn giản nên có thể chăm sóc sức khỏe và duy trì lối sống lành mạnh."
              }
            ],
            modelAnswer:
              "Yes, definitely. I think young people should learn how to cook because it's an <strong>essential life skill</strong>. If you know how to cook, you can <strong>take care of yourself</strong> and the people you love. It's <strong>especially useful</strong> when you live independently because you don't have to <strong>rely on takeaway food</strong> <strong>all the time</strong>. For example, as a university student, I know how to <strong>prepare some simple dishes</strong>. As a result, I can <strong>look after my health</strong> and <strong>maintain a healthy lifestyle</strong>.",
            vocab: [
              {
                word: "essential life skill",
                ipa: "/ɪˈsenʃl laɪf skɪl/",
                pos: "n. phr.",
                meaning: "kỹ năng sống thiết yếu",
                example: "Cooking is an <strong>essential life skill</strong> that everyone needs as an adult."
              },
              {
                word: "take care of yourself",
                ipa: "/teɪk ker əv jʊrˈself/",
                pos: "v. phr.",
                meaning: "tự chăm sóc bản thân bạn",
                example: "Once you move to a new city, you have to <strong>take care of yourself</strong>."
              },
              {
                word: "especially useful",
                ipa: "/ɪˈspeʃəli ˈjuːsfl/",
                pos: "adj. phr.",
                meaning: "đặc biệt hữu ích",
                example: "Cooking skills are <strong>especially useful</strong> when you study abroad."
              },
              {
                word: "rely on takeaway food",
                ipa: "/rɪˈlaɪ ɒn ˈteɪkəweɪ fuːd/",
                pos: "v. phr.",
                meaning: "phụ thuộc vào đồ ăn mang về",
                example: "If you can cook, you won't have to <strong>rely on takeaway food</strong> every day."
              },
              {
                word: "all the time",
                ipa: "/ɔːl ðə taɪm/",
                pos: "adv. phr.",
                meaning: "suốt, lúc nào cũng vậy",
                example: "Eating out <strong>all the time</strong> can be quite expensive for students."
              },
              {
                word: "prepare some simple dishes",
                ipa: "/prɪˈper sʌm ˈsɪmpl ˈdɪʃɪz/",
                pos: "v. phr.",
                meaning: "chế biến vài món ăn đơn giản",
                example: "Even beginners can quickly learn to <strong>prepare some simple dishes</strong>."
              },
              {
                word: "look after my health",
                ipa: "/lʊk ˈæftər maɪ helθ/",
                pos: "v. phr.",
                meaning: "chăm sóc sức khỏe của mình",
                example: "Cooking fresh meals helps me <strong>look after my health</strong> much better."
              },
              {
                word: "maintain a healthy lifestyle",
                ipa: "/meɪnˈteɪn ə ˈhelθi ˈlaɪfstaɪl/",
                pos: "v. phr.",
                meaning: "duy trì một lối sống lành mạnh",
                example: "Regular exercise and home cooking help me <strong>maintain a healthy lifestyle</strong>."
              }
            ]
          }
        }
      }
    ]
  }
];

// ============================================================================
// NHÓM CHỦ ĐỀ SPEAKING PART 1 (8 CỤM — TÁI SỬ DỤNG CHUNG Ý TƯỞNG & TỪ VỰNG)
// ============================================================================
window.PART1_TOPIC_GROUPS = [
  {
    id: "travel-nature",
    code: "Nhóm 01",
    title: "Du lịch, Thiên nhiên & Thời tiết",
    shortTitle: "Du lịch & Thiên nhiên",
    description: "Tái sử dụng chung nhóm từ về chuyến đi, cảnh đẹp, thời tiết, thư giãn và hoạt động ngoài trời.",
    topicIds: [
      "topic-travelling",
      "topic-trips",
      "topic-seasons",
      "topic-weather",
      "topic-outdoor-activities",
      "topic-zoos"
    ]
  },
  {
    id: "tech-comm",
    code: "Nhóm 02",
    title: "Công nghệ & Giao tiếp số",
    shortTitle: "Công nghệ & Giao tiếp",
    description: "Tái sử dụng chung nhóm từ về điện thoại, ứng dụng, AI, giao tiếp trực tuyến và phát minh hiện đại.",
    topicIds: [
      "topic-ai-tools",
      "topic-mobile-phones",
      "topic-email",
      "topic-inventions"
    ]
  },
  {
    id: "shopping-fashion",
    code: "Nhóm 03",
    title: "Mua sắm, Thời trang & Tài chính",
    shortTitle: "Mua sắm & Thời trang",
    description: "Tái sử dụng chung nhóm từ về mua sắm online/cửa hàng, trang phục, quảng cáo, túi xách và tiết kiệm tiền.",
    topicIds: [
      "topic-advertising",
      "topic-shopping",
      "topic-fashion",
      "topic-clothes",
      "topic-bags",
      "topic-saving-money"
    ]
  },
  {
    id: "food-health",
    code: "Nhóm 04",
    title: "Ẩm thực & Sức khỏe",
    shortTitle: "Ẩm thực & Sức khỏe",
    description: "Tái sử dụng chung nhóm từ về bữa ăn, nấu nướng, dinh dưỡng lành mạnh và vận động hằng ngày.",
    topicIds: [
      "topic-breakfast",
      "topic-balanced-diet",
      "topic-cooking",
      "topic-walking"
    ]
  },
  {
    id: "self-growth",
    code: "Nhóm 05",
    title: "Bản thân, Thành tựu & Cảm xúc",
    shortTitle: "Thành tựu & Cảm xúc",
    description: "Tái sử dụng chung nhóm từ về mục tiêu, thành công, vượt khó, kỷ niệm, kế hoạch và tinh thần tích cực.",
    topicIds: [
      "topic-biggest-achievement",
      "topic-success",
      "topic-competitions",
      "topic-difficulties-in-life",
      "topic-happiness",
      "topic-your-memories",
      "topic-making-plans"
    ]
  },
  {
    id: "people-community",
    code: "Nhóm 06",
    title: "Quan hệ xã hội & Cộng đồng",
    shortTitle: "Bạn bè & Cộng đồng",
    description: "Tái sử dụng chung nhóm từ về bạn thân, hàng xóm, khu phố, tiệc tùng và làm việc nhóm.",
    topicIds: [
      "topic-your-friends",
      "topic-your-neighbors",
      "topic-your-neighborhood",
      "topic-parties",
      "topic-teamwork"
    ]
  },
  {
    id: "home-leisure",
    code: "Nhóm 07",
    title: "Không gian sống, Màu sắc & Giải trí",
    shortTitle: "Không gian & Giải trí",
    description: "Tái sử dụng chung nhóm từ về màu sắc, trang trí phòng, thư giãn và không gian sinh hoạt chung.",
    topicIds: [
      "topic-colors",
      "topic-home-decoration",
      "topic-cartoons",
      "topic-public-places"
    ]
  },
  {
    id: "society-learning",
    code: "Nhóm 08",
    title: "Xã hội, Môi trường & Học tập",
    shortTitle: "Xã hội & Học tập",
    description: "Tái sử dụng chung nhóm từ về bảo vệ môi trường, tái chế, nông nghiệp, ngoại ngữ và đời sống hằng ngày.",
    topicIds: [
      "topic-recycling",
      "topic-farming-in-vietnam",
      "topic-foreign-languages",
      "topic-numbers"
    ]
  }
];

(function attachPart1GroupIds() {
  const map = {};
  (window.PART1_TOPIC_GROUPS || []).forEach(g => {
    (g.topicIds || []).forEach(tid => {
      map[tid] = g.id;
    });
  });
  (window.SPEAKING_TOPICS || []).forEach(t => {
    if (!t.part || t.part === "part1") {
      t.groupId = map[t.id] || "other";
    }
  });
})();

// ============================================================================
// CÂU CHUYỆN TIẾNG VIỆT ("II. CÁCH TRẢ LỜI") — TRỌN BỘ NHÓM 01, NHÓM 02 & NHÓM 03 (16 CHỦ ĐỀ · 96 BÀI)
// ============================================================================
window.PART1_VIETNAMESE_STORIES = {
  // 01. TRAVELLING
  travelling_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thích đi du lịch cùng bạn bè hơn" },
      { tag: "lý do", text: "vì nó vui và thú vị hơn." },
      { tag: "hoạt động", text: "Chúng tôi có thể tham quan những địa điểm mới, thử các món ăn địa phương và chụp ảnh cùng nhau." },
      { tag: "thêm ý", text: "Ngoài ra, nếu gặp bất kỳ vấn đề nào trong chuyến đi, chúng tôi có thể giúp đỡ lẫn nhau." },
      { tag: "kết luận", text: "Vì vậy, tôi nghĩ đi du lịch với bạn bè là lựa chọn tốt hơn đối với tôi." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi chắc chắn thích đi du lịch cùng bạn bè hơn" },
      { tag: "lý do 1", text: "vì tôi thích chia sẻ những trải nghiệm mới với những người mình quen biết." },
      { tag: "ví dụ", text: "Chẳng hạn, chúng tôi có thể khám phá nhiều địa điểm mới, thử đủ loại món ăn địa phương và chụp thật nhiều ảnh cùng nhau." },
      { tag: "lý do 2 · chi phí", text: "Một lý do nữa là chúng tôi có thể chia sẻ chi phí du lịch, chẳng hạn như tiền phòng khách sạn và phương tiện đi lại." },
      { tag: "kết luận", text: "Đó là lý do tôi nghĩ đi du lịch cùng bạn bè là lựa chọn tốt hơn cho mình." }
    ]
  },
  travelling_q2: {
    b1: [
      { tag: "trả lời", text: "Trước khi đi du lịch, tôi thường chuẩn bị quần áo, đồ dùng cá nhân và một ít thuốc cơ bản." },
      { tag: "thêm ý", text: "Bên cạnh đó, tôi luôn đảm bảo điện thoại của mình được sạc đầy pin" },
      { tag: "lý do", text: "vì tôi cần dùng nó để chụp ảnh và tìm đường." }
    ],
    b2: [
      { tag: "mở đầu", text: "Chà, tôi thường lập một danh sách kiểm tra để đảm bảo mình không quên bất kỳ thứ gì quan trọng." },
      { tag: "bước 1 · hành lý", text: "Đầu tiên, tôi xếp quần áo, đồ dùng vệ sinh cá nhân và giấy tờ tùy thân." },
      { tag: "bước 2 · đặt trước", text: "Tôi cũng đặt trước khách sạn và lên kế hoạch vài địa điểm sẽ ghé thăm." },
      { tag: "thêm ý", text: "Bên cạnh đó, tôi luôn đảm bảo điện thoại được sạc đầy pin" },
      { tag: "lý do", text: "vì tôi cần dùng nó để chụp ảnh và tìm đường." }
    ]
  },
  travelling_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi nghĩ mùa khô là thời điểm tuyệt nhất để du lịch ở quê tôi." },
      { tag: "khía cạnh thời tiết", text: "Thời tiết thường có nắng," },
      { tag: "hệ quả", text: "nên việc tham quan nhiều địa điểm khác nhau và tận hưởng các hoạt động ngoài trời trở nên dễ dàng hơn." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì mùa khô là thời điểm đẹp nhất để đến thăm quê tôi." },
      { tag: "khía cạnh thời tiết", text: "Vào khoảng thời gian này, trời thường nắng và không mưa nhiều," },
      { tag: "hệ quả", text: "nên việc đi tham quan nhiều nơi và tận hưởng các hoạt động ngoài trời dễ dàng hơn." },
      { tag: "ví dụ", text: "Chẳng hạn, du khách có thể ghé thăm chợ nổi và thưởng thức món ăn địa phương mà không cần quá lo lắng về mưa lớn." }
    ]
  },

  // 02. TRIPS
  trips_q1: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi rất thích đi du lịch" },
      { tag: "lý do", text: "vì tôi có thể tạm nghỉ ngơi khỏi nhịp sống hằng ngày và thư giãn." },
      { tag: "hoạt động", text: "Tôi cũng có cơ hội khám phá những địa điểm mới, đi ngắm cảnh và dành thời gian bên bạn bè." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi thật sự rất mê đi du lịch" },
      { tag: "lý do", text: "vì nó giúp tôi tạm rời khỏi nhịp sống hằng ngày và nạp lại năng lượng." },
      { tag: "hoạt động", text: "Tôi thích khám phá những nơi mới mẻ, thử nhiều món ăn địa phương khác nhau và ghé thăm các điểm tham quan nổi tiếng." },
      { tag: "thêm ý", text: "Bên cạnh đó, đi du lịch cùng bạn bè còn cho chúng tôi cơ hội tạo nên những kỷ niệm tuyệt đẹp bên nhau." }
    ]
  },
  trips_q2: {
    b1: [
      { tag: "trả lời", text: "Có chứ. Tôi đang dự định sẽ đi Đà Lạt với vài người bạn trong tương lai gần." },
      { tag: "hoạt động dự kiến", text: "Chúng tôi muốn tận hưởng thời tiết mát mẻ, tham quan vài địa điểm đẹp và thử các món ăn địa phương." },
      { tag: "cảm xúc", text: "Tôi thật sự rất mong chờ chuyến đi này." }
    ],
    b2: [
      { tag: "trả lời", text: "Thật ra là có đấy. Tôi đang hy vọng sẽ có một chuyến đi Đà Lạt cùng vài người bạn thân vào khoảng năm tới." },
      { tag: "kế hoạch dự kiến", text: "Chúng tôi vẫn chưa lên lịch trình chi tiết, nhưng chúng tôi rất muốn ghé thăm vài điểm du lịch nổi tiếng, tận hưởng không khí mát mẻ và thử đồ ăn địa phương." },
      { tag: "cảm nhận", text: "Tôi nghĩ đó sẽ là một cơ hội tuyệt vời để chúng tôi thư giãn và có khoảng thời gian thật chất lượng bên nhau." }
    ]
  },
  trips_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi thích những chuyến đi đến những nơi có phong cảnh thiên nhiên đẹp, đặc biệt là biển và núi." },
      { tag: "hoạt động", text: "Tôi thích dành thời gian ở ngoài trời, chụp ảnh và hít thở bầu không khí trong lành." },
      { tag: "lợi ích", text: "Những chuyến đi này giúp tôi thư giãn và tạm nghỉ ngơi sau việc học." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thích những chuyến đi đến các vùng có phong cảnh thiên nhiên tươi đẹp, đặc biệt là biển và núi." },
      { tag: "lý do", text: "Tôi thích được hòa mình giữa khung cảnh tuyệt đẹp vì điều đó giúp tôi cảm thấy thư giãn và quên đi những căng thẳng hằng ngày." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi rất thích đi bơi, chụp ảnh và khám phá các điểm tham quan địa phương." },
      { tag: "kết luận", text: "Tôi nghĩ những chuyến đi như vậy là cách tuyệt vời để nạp lại năng lượng." }
    ]
  },

  // 03. SEASONS
  seasons_q1: {
    b1: [
      { tag: "trả lời", text: "Miền Bắc Việt Nam có bốn mùa, nhưng miền Nam chỉ có hai mùa thôi." },
      { tag: "liệt kê", text: "Đó là mùa khô và mùa mưa." },
      { tag: "liên hệ bản thân", text: "Vì tôi sống ở miền Nam nên tôi quen thuộc với hai mùa này hơn." }
    ],
    b2: [
      { tag: "mở đầu", text: "Chà, còn tùy vào nơi bạn sống nữa." },
      { tag: "miền Bắc", text: "Ở miền Bắc Việt Nam thì có bốn mùa, gồm xuân, hạ, thu và đông." },
      { tag: "tương phản · miền Nam", text: "Tuy nhiên, ở miền Nam chúng tôi chủ yếu chỉ có hai mùa là mùa khô và mùa mưa." },
      { tag: "đặc điểm thời tiết", text: "Thời tiết khá nóng quanh năm, nhưng vào mùa mưa thì trời mưa nhiều hơn." }
    ]
  },
  seasons_q2: {
    b1: [
      { tag: "trả lời", text: "Mùa yêu thích của tôi là mùa khô" },
      { tag: "lý do", text: "vì thời tiết đẹp và không mưa nhiều." },
      { tag: "hoạt động", text: "Tôi có thể đi chơi với bạn bè hoặc đi du lịch đến nhiều nơi khác nhau." },
      { tag: "thêm ý", text: "Tôi cũng không phải lo bị ướt mỗi khi ra ngoài." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì mùa khô là mùa yêu thích nhất của tôi" },
      { tag: "lý do", text: "vì tôi rất thích thời tiết có nắng." },
      { tag: "hoạt động", text: "Trong khoảng thời gian này, tôi có thể ra ngoài thường xuyên hơn và tham gia các hoạt động ngoài trời." },
      { tag: "thêm ý", text: "Ngoài ra, tôi cũng thấy dễ lên kế hoạch với bạn bè hơn vì không phải quá lo lắng về những cơn mưa bất chợt." }
    ]
  },
  seasons_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi nghĩ mùa khô là thời điểm tuyệt nhất để ghé thăm Việt Nam, đặc biệt là miền Nam." },
      { tag: "khía cạnh thời tiết", text: "Thời tiết thường có nắng," },
      { tag: "hệ quả", text: "nên du khách có thể tham quan nhiều nơi khác nhau và tận hưởng các hoạt động ngoài trời." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi nghĩ mùa khô là thời điểm lý tưởng nhất để đến thăm Việt Nam, đặc biệt là khu vực phía Nam." },
      { tag: "khía cạnh thời tiết", text: "Thời tiết thường ấm áp và nhiều nắng, rất thích hợp cho việc ngắm cảnh." },
      { tag: "ví dụ", text: "Chẳng hạn, du khách có thể ghé thăm Đồng bằng sông Cửu Long và tham gia nhiều hoạt động mà không cần quá lo lắng về mưa bất chợt." }
    ]
  },

  // 04. WEATHER
  weather_q1: {
    b1: [
      { tag: "trả lời", text: "Thời tiết khá thất thường và khó đoán." },
      { tag: "ví dụ", text: "Trời có thể bất ngờ đổ mưa ngay cả khi đang nắng." },
      { tag: "cảm nhận", text: "Tôi thật sự không thích kiểu thời tiết này" },
      { tag: "lý do & hệ quả", text: "vì thỉnh thoảng tôi bị mắc mưa, bị ướt và cảm giác như mình có thể bị ốm sau đó." }
    ],
    b2: [
      { tag: "trả lời", text: "Quê tôi nằm ở miền Nam Việt Nam, nên thời tiết khá thất thường." },
      { tag: "ví dụ", text: "Chỗ tôi thường có những cơn mưa rào bất chợt, ngay cả khi chỉ vài phút trước đó trời vẫn còn nắng." },
      { tag: "cảm nhận", text: "Thú thật, tôi rất ghét kiểu thời tiết này" },
      { tag: "lý do", text: "vì những cơn mưa bất chợt hay khiến tôi trở tay không kịp." },
      { tag: "hệ quả", text: "Đôi khi tôi bị ướt sũng hoàn toàn và cảm thấy như mình có thể bị ốm sau đó." }
    ]
  },
  weather_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thích thời tiết mát mẻ" },
      { tag: "lý do", text: "vì nó thoải mái và không quá nóng." },
      { tag: "thêm ý", text: "Kiểu thời tiết này cũng rất tuyệt cho các hoạt động ngoài trời." },
      { tag: "ví dụ", text: "Tôi có thể đi chơi với bạn bè hoặc đi du lịch mà không phải lo trời mưa." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thích thời tiết mát mẻ và khô ráo nhất, đặc biệt là khi trời không mưa và cũng không quá nắng gắt." },
      { tag: "lý do", text: "Tôi nghĩ kiểu thời tiết này thật sự hoàn hảo cho các hoạt động ngoài trời." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi có thể đi chơi với bạn bè hoặc đi du lịch mà không lo mưa lớn." },
      { tag: "cảm nhận", text: "Điều đó khiến các hoạt động ngoài trời trở nên thú vị hơn nhiều." }
    ]
  },
  weather_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi." },
      { tag: "trời đẹp", text: "Tôi rất thích thời tiết mát mẻ và khô ráo vì tôi có thể ra ngoài và làm nhiều hoạt động." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi có thể đi chơi với bạn bè hoặc đi du lịch." },
      { tag: "tương phản · trời mưa", text: "Tuy nhiên, tôi không thích mưa lớn vì rất khó để đi ra ngoài." }
    ],
    b2: [
      { tag: "trả lời", text: "Chắc chắn rồi. Thời tiết có tác động lớn đến cả tâm trạng lẫn các hoạt động hằng ngày của tôi." },
      { tag: "trời đẹp", text: "Khi trời mát mẻ và khô ráo, tôi cảm thấy tràn đầy năng lượng hơn và có thể tận hưởng các hoạt động ngoài trời." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi có thể đi chơi với bạn bè hoặc đi du lịch mà không lo mưa lớn." },
      { tag: "tương phản · trời mưa", text: "Tuy nhiên, khi trời mưa to, tôi thấy khá phiền phức và bất tiện vì tôi không thể ra ngoài và phải thay đổi kế hoạch." }
    ]
  },

  // 21. ZOOS
  zoos_q1: {
    b1: [
      { tag: "trả lời", text: "Thật ra, tháng trước tôi đã đến Thảo Cầm Viên ở TP. Hồ Chí Minh cùng vợ." },
      { tag: "trải nghiệm", text: "Tôi đã nhìn thấy nhiều loài động vật thú vị," },
      { tag: "ví dụ", text: "chẳng hạn như khỉ, hươu cao cổ và voi." },
      { tag: "khía cạnh thời tiết", text: "Hôm đó trời có nắng, nên chúng tôi đã rất vui khi đi dạo quanh sở thú." }
    ],
    b2: [
      { tag: "trả lời", text: "Thật ra, tháng trước tôi đã đến Thảo Cầm Viên ở TP. Hồ Chí Minh cùng vợ." },
      { tag: "cảm nhận", text: "Đó là một trải nghiệm rất thú vị" },
      { tag: "lý do", text: "vì tôi có cơ hội được tận mắt nhìn thấy nhiều loài động vật khác nhau mà hiếm khi có dịp thấy ngoài đời thực," },
      { tag: "ví dụ", text: "chẳng hạn như khỉ, hươu cao cổ và voi." },
      { tag: "khía cạnh thời tiết", text: "May mắn là hôm đó thời tiết khô ráo và có nắng, nên chúng tôi đã có một khoảng thời gian thật sự tuyệt vời ở đó." }
    ]
  },
  zoos_q2: {
    b1: [
      { tag: "trả lời", text: "Loài vật yêu thích của tôi là hươu cao cổ" },
      { tag: "lý do", text: "vì nó rất to lớn và thân thiện. Tôi cũng hiếm khi thấy hươu cao cổ ngoài đời thực." },
      { tag: "kỷ niệm", text: "Khi đi sở thú cùng vợ, chúng tôi đã có cơ hội cho một con ăn." },
      { tag: "cảm nhận", text: "Đó thật sự là một trải nghiệm tuyệt vời." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì hươu cao cổ là loài động vật tôi thích nhất." },
      { tag: "cảm nhận & lý do", text: "Tôi thật sự rất ấn tượng với chúng khi đi sở thú vì tôi hiếm khi có dịp nhìn thấy hươu cao cổ ngoài đời thực, và chúng to lớn, cuốn hút đến bất ngờ." },
      { tag: "thêm ý · kỷ niệm", text: "Hơn nữa, vợ chồng tôi còn có cơ hội cho một con ăn trong chuyến tham quan đó." },
      { tag: "kết luận", text: "Đó thật sự là một trải nghiệm quá tuyệt vời, và tôi chắc chắn sẽ nhớ mãi trong thời gian dài." }
    ]
  },
  zoos_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ sở thú rất tốt cho trẻ em." },
      { tag: "lợi ích 1", text: "Sở thú cho trẻ cơ hội nhìn thấy nhiều loài động vật khác nhau mà chúng hiếm khi thấy ngoài đời thực." },
      { tag: "lợi ích 2", text: "Các em cũng có thể học thêm về động vật," },
      { tag: "ví dụ", text: "chẳng hạn như chúng ăn gì và sống ở đâu." },
      { tag: "kết luận", text: "Tôi nghĩ đi tham quan sở thú vừa vui vừa mang tính giáo dục cho trẻ nhỏ." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ sở thú có thể mang lại tác động tích cực cho trẻ em" },
      { tag: "lý do", text: "vì nơi đây cho trẻ cơ hội nhìn thấy nhiều loài động vật khác nhau mà các em hiếm khi có dịp gặp ngoài đời thực." },
      { tag: "lợi ích giáo dục", text: "Bằng cách quan sát những loài vật này, các em có thể hiểu thêm về thiên nhiên và động vật hoang dã," },
      { tag: "ví dụ", text: "chẳng hạn như cách các loài sống ra sao, chúng ăn gì và vì sao một số loài đang có nguy cơ tuyệt chủng." },
      { tag: "kết luận", text: "Tôi nghĩ đó là một trải nghiệm vừa thú vị vừa giàu tính giáo dục cho trẻ em." }
    ]
  },

  // 29. OUTDOOR ACTIVITIES
  outdoor_activities_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thích đi du lịch cùng bạn bè." },
      { tag: "lý do", text: "Điều đó giúp tôi thư giãn và tạm nghỉ ngơi khỏi nhịp sống hằng ngày." },
      { tag: "ví dụ", text: "Năm ngoái tôi đã đi Đà Lạt với bạn bè." },
      { tag: "hoạt động", text: "Chúng tôi đã ghé thăm vài địa điểm nổi tiếng, thử các món ăn địa phương và tạo nên rất nhiều kỷ niệm đẹp cùng nhau." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thật sự rất thích đi du lịch cùng bạn bè" },
      { tag: "lý do", text: "vì nó giúp tôi tạm gác lại nhịp sống hằng ngày." },
      { tag: "ví dụ", text: "Chẳng hạn, năm ngoái tôi đã đi Đà Lạt với nhóm bạn của mình." },
      { tag: "hoạt động", text: "Chúng tôi đã tham quan vài điểm du lịch nổi tiếng, thưởng thức món ăn địa phương và cùng nhau khám phá thành phố." },
      { tag: "cảm nhận", text: "Đó thật sự là một trải nghiệm tuyệt vời, và chúng tôi đã có rất nhiều kỷ niệm đẹp bên nhau." }
    ]
  },
  outdoor_activities_q2: {
    b1: [
      { tag: "trả lời", text: "Còn tùy vào từng hoạt động nữa." },
      { tag: "đi cùng bạn", text: "Tôi thích đi du lịch cùng bạn bè hơn vì vui hơn, và chúng tôi có thể tham quan nhiều nơi khác nhau rồi chụp ảnh cùng nhau." },
      { tag: "tương phản · một mình", text: "Tuy nhiên, tôi lại thích đi bộ một mình vì tôi có thể tận hưởng chút thời gian yên tĩnh và thư giãn." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì còn tùy vào hoạt động đó là gì." },
      { tag: "ví dụ 1 · cùng bạn", text: "Chẳng hạn, khi nói đến du lịch, tôi thích đi cùng bạn bè hơn là đi một mình vì vui và thú vị hơn. Chúng tôi có thể ghé các điểm tham quan nổi tiếng, chụp ảnh cùng nhau và tạo nên những kỷ niệm tuyệt đẹp." },
      { tag: "tương phản · một mình", text: "Mặt khác, tôi lại thích đi bộ một mình vì tôi thích có chút thời gian riêng tư và được đi theo nhịp độ của riêng mình." }
    ]
  },
  outdoor_activities_q3: {
    b1: [
      { tag: "trả lời", text: "Còn tùy vào từng hoạt động." },
      { tag: "tần suất 1 · hằng ngày", text: "Ví dụ, tôi đi bộ mỗi sáng nên tôi làm việc đó hằng ngày." },
      { tag: "tần suất 2 · cuối tuần", text: "Tôi cũng hay đi uống cà phê với vài người bạn thân, nhưng chúng tôi chỉ đi được vào cuối tuần" },
      { tag: "lý do", text: "vì trong tuần ai cũng bận." }
    ],
    b2: [
      { tag: "trả lời", text: "Còn tùy vào từng hoạt động." },
      { tag: "tần suất 1 · hằng ngày", text: "Chẳng hạn, tôi có thói quen đi bộ vào mỗi buổi sáng và tôi duy trì việc đó đều đặn hằng ngày." },
      { tag: "tần suất 2 · cuối tuần", text: "Tôi cũng thích ra ngoài uống cà phê với vài người bạn thân, nhưng chúng tôi chỉ làm được điều đó vào cuối tuần" },
      { tag: "lý do", text: "vì trong tuần khá bận rộn." }
    ]
  },

  // 05. AI TOOLS
  ai_q1: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi dùng các ứng dụng AI như ChatGPT hầu như mỗi ngày." },
      { tag: "cảm nhận", text: "Tôi thấy nó rất hữu ích và dễ sử dụng." },
      { tag: "cách dùng", text: "Tôi dùng nó để hỏi bất kỳ điều gì mình muốn và hỗ trợ cho việc học." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi chủ yếu dùng ChatGPT" },
      { tag: "lý do", text: "vì nó giúp tôi trong cả việc học lẫn các công việc hằng ngày." },
      { tag: "ví dụ", text: "Chẳng hạn, khi tôi gặp khó khăn trong việc hiểu một cách diễn đạt tiếng Anh, tôi có thể nhờ ChatGPT giải thích và cho vài ví dụ." },
      { tag: "kết luận", text: "Nó giúp tôi tiết kiệm rất nhiều thời gian và khiến việc học tiện lợi hơn." }
    ]
  },
  ai_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi dùng chúng vì chúng hữu ích và dễ sử dụng." },
      { tag: "cách dùng", text: "Tôi chỉ cần cài ứng dụng ChatGPT trên điện thoại rồi gõ bất cứ điều gì tôi muốn hỏi." }
    ],
    b2: [
      { tag: "lý do 1", text: "Chà, lý do chính là chúng giúp tôi tiết kiệm rất nhiều thời gian." },
      { tag: "so sánh", text: "Thay vì tốn hàng giờ tìm kiếm thông tin, tôi chỉ cần hỏi một chatbot AI và nhận câu trả lời gần như ngay lập tức." },
      { tag: "lý do 2", text: "Một lý do khác là chúng khá hữu ích cho việc học những điều mới." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi có thể luyện tập tiếng Anh khi giáo viên không có mặt." }
    ]
  },
  ai_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. AI rất phổ biến ở nước tôi" },
      { tag: "lý do", text: "vì nó quá tiện lợi." },
      { tag: "cách dùng", text: "Mọi người dùng AI cho công việc, học tập và cả những vấn đề thường ngày." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi thường dùng ChatGPT hoặc Gemini để giải thích bài học khó hoặc giúp làm bài tập về nhà." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, tôi cho là vậy. AI đã trở nên khá phổ biến ở Việt Nam, đặc biệt là trong giới trẻ." },
      { tag: "nhóm 1 · học sinh", text: "Nhiều học sinh, sinh viên dùng các công cụ như ChatGPT để hỗ trợ việc học." },
      { tag: "nhóm 2 · người đi làm", text: "Giáo viên và nhân viên văn phòng cũng dùng AI để tiết kiệm thời gian và nâng cao hiệu quả công việc." },
      { tag: "kết luận", text: "Tôi nghĩ ngày càng nhiều người bắt đầu nhận ra công nghệ này hữu ích đến mức nào." }
    ]
  },

  // 06. MOBILE PHONES
  phone_q1: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi dùng điện thoại di động mỗi ngày" },
      { tag: "lý do", text: "vì nó giúp tôi giữ liên lạc với gia đình và bạn bè." },
      { tag: "thêm ý", text: "Tôi cũng có thể dùng nó để tra cứu thông tin, học tiếng Anh và thư giãn sau một ngày dài." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi dùng điện thoại di động hằng ngày vì nó đóng vai trò quan trọng trong cuộc sống của tôi." },
      { tag: "lợi ích 1", text: "Nó giúp tôi giữ liên lạc với gia đình và bạn bè, ngay cả khi chúng tôi ở xa nhau." },
      { tag: "thêm ý", text: "Không chỉ vậy, tôi còn có thể dùng nó cho việc học, công việc và giải trí," },
      { tag: "cảm nhận", text: "nên tôi thấy nó thật sự rất tiện lợi." }
    ]
  },
  phone_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi chủ yếu dùng điện thoại để giải trí, đặc biệt là xem video trên YouTube và TikTok." },
      { tag: "thời điểm", text: "Tôi thường làm vậy khi có chút thời gian rảnh hoặc thấy mệt sau giờ học." },
      { tag: "cảm nhận", text: "Đó là một cách hay để tôi thư giãn." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì tôi dùng nó chủ yếu cho việc học và giải trí." },
      { tag: "ví dụ 1 · học tập", text: "Chẳng hạn, tôi thường xem các video học tiếng Anh trên YouTube để cải thiện kỹ năng nghe và học từ vựng mới." },
      { tag: "ví dụ 2 · giải trí", text: "Còn khi thấy mệt, thỉnh thoảng tôi xem vài video hài hước trên TikTok để thư giãn." },
      { tag: "kết luận", text: "Vì vậy, điện thoại vừa là công cụ học tập vừa là nguồn giải trí của tôi." }
    ]
  },
  phone_q3: {
    b1: [
      { tag: "trả lời", text: "Có, tôi nghĩ vậy. Nhiều người dành hàng giờ liền dùng điện thoại, đặc biệt là trên mạng xã hội." },
      { tag: "hệ quả", text: "Kết quả là họ có ít thời gian hơn cho các hoạt động ngoài trời hoặc trò chuyện với gia đình." },
      { tag: "lời khuyên", text: "Tôi nghĩ mọi người nên dùng điện thoại ít lại và dành nhiều thời gian hơn cho những việc khác." }
    ],
    b2: [
      { tag: "trả lời", text: "Có, ở một mức độ nào đó. Ngày nay, nhiều người dành vài tiếng mỗi ngày để lướt mạng xã hội hoặc xem video ngắn." },
      { tag: "hệ quả", text: "Tôi nghĩ đây có thể là một vấn đề vì họ dễ lãng phí nhiều thời gian và ít chú ý đến những người xung quanh hơn." },
      { tag: "góc nhìn cân bằng", text: "Tuy nhiên, tôi không cho rằng bản thân chiếc điện thoại là xấu." },
      { tag: "kết luận", text: "Quan trọng hơn là cách mọi người sử dụng nó, nên tôi nghĩ chúng ta cần học cách kiểm soát thời gian dùng màn hình." }
    ]
  },

  // 07. EMAIL
  email_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thường kiểm tra email một hoặc hai lần mỗi ngày, đặc biệt là vào buổi sáng." },
      { tag: "lý do", text: "Tôi muốn đảm bảo mình không bỏ lỡ bất kỳ tin nhắn quan trọng nào từ thầy cô hoặc người khác." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì tôi kiểm tra email vài lần mỗi ngày, chủ yếu vào buổi sáng và buổi tối." },
      { tag: "mục đích", text: "Tôi thường kiểm tra xem có tin nhắn mới nào về việc học hay công việc không. Tôi không muốn bỏ lỡ thông tin quan trọng, đặc biệt là hạn nộp bài hoặc thông báo từ thầy cô." },
      { tag: "tương phản", text: "Tuy nhiên, tôi không kiểm tra quá thường xuyên vì tôi thích dùng ứng dụng nhắn tin để trò chuyện với bạn bè hơn." }
    ]
  },
  email_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thích các ứng dụng nhắn tin hơn" },
      { tag: "lý do", text: "vì chúng nhanh hơn và dễ sử dụng hơn." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi có thể gửi tin nhắn cho bạn bè và nhận được phản hồi ngay lập tức." },
      { tag: "thêm ý", text: "Tôi cũng dùng các ứng dụng như Messenger và Zalo để giữ liên lạc với bạn bè." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi chắc chắn thích dùng ứng dụng nhắn tin hơn cho giao tiếp hằng ngày vì chúng nhanh và dễ dùng hơn." },
      { tag: "ví dụ", text: "Tôi có thể nhắn tin, chia sẻ ảnh hoặc gọi video mà không tốn nhiều công sức." },
      { tag: "tương phản · email", text: "Tuy nhiên, tôi nghĩ email phù hợp hơn cho giao tiếp trang trọng, chẳng hạn như liên hệ với thầy cô hoặc nộp đơn xin việc." },
      { tag: "kết luận", text: "Vì vậy, tôi dùng cả hai, tùy vào từng tình huống." }
    ]
  },
  email_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi chủ yếu nhận được email về việc học và các dịch vụ trực tuyến." },
      { tag: "ví dụ", text: "Chẳng hạn, thỉnh thoảng tôi nhận được email từ trường đại học về các thông báo quan trọng hoặc hoạt động của trường." }
    ],
    b2: [
      { tag: "trả lời", text: "Hầu hết các email tôi nhận được đều liên quan đến việc học và các dịch vụ trực tuyến." },
      { tag: "ví dụ 1 · học tập", text: "Chẳng hạn, tôi thường nhận thông báo về các hoạt động của trường, những ngày quan trọng hoặc thay đổi trong lịch học." },
      { tag: "ví dụ 2 · dịch vụ", text: "Tôi cũng nhận được email xác nhận mỗi khi đăng ký tài khoản trực tuyến hoặc mua sắm online." }
    ]
  },

  // 14. INVENTIONS
  inventions_q1: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ điện thoại di động là một phát minh tuyệt vời" },
      { tag: "lý do 1", text: "vì nó cho phép chúng ta giữ liên lạc với gia đình và bạn bè." },
      { tag: "thêm ý", text: "Chúng ta cũng có thể dùng nó để học tập, làm việc và giải trí." },
      { tag: "kết luận", text: "Nó giúp cuộc sống của chúng ta dễ dàng hơn rất nhiều." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ điện thoại di động là một trong những phát minh vĩ đại nhất" },
      { tag: "lý do 1", text: "vì nó cho phép mọi người giữ liên lạc với gia đình và bạn bè, ngay cả khi họ sống ở rất xa." },
      { tag: "thêm ý", text: "Không chỉ vậy, chúng ta còn có thể dùng nó cho công việc, học tập và giải trí." },
      { tag: "kết luận", text: "Nó đã giúp cuộc sống hằng ngày của chúng ta trở nên dễ dàng và tiện lợi hơn rất nhiều." }
    ]
  },
  inventions_q2: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Chiếc điện thoại giúp cuộc sống hằng ngày của tôi dễ dàng hơn nhiều." },
      { tag: "ví dụ", text: "Tôi thường dùng nó để xem các video tiếng Anh trên YouTube và học từ vựng mới." },
      { tag: "lợi ích thêm", text: "Nó cũng giúp tôi cải thiện kỹ năng nghe của mình." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Chiếc điện thoại đã giúp cuộc sống hằng ngày của tôi trở nên dễ dàng và tiện lợi hơn nhiều." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi thường dùng nó để xem các video học tiếng Anh trên YouTube," },
      { tag: "lợi ích", text: "điều này giúp tôi cải thiện kỹ năng nghe và học thêm từ vựng mới." },
      { tag: "kết luận", text: "Tôi nghĩ đó thật sự là một công cụ rất hữu ích để nâng cao tiếng Anh của mình." }
    ]
  },
  inventions_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi muốn phát minh ra một chatbot AI thông minh có thể giúp tôi xử lý các công việc hằng ngày." },
      { tag: "ví dụ", text: "Chẳng hạn, nếu tôi không hiểu một cách diễn đạt tiếng Anh nào đó, tôi có thể nhờ nó giải thích nghĩa và cho tôi vài ví dụ." },
      { tag: "cảm nhận", text: "Tôi nghĩ nó sẽ rất hữu ích." }
    ],
    b2: [
      { tag: "trả lời · giả định", text: "Nếu tôi là một nhà phát minh, tôi rất muốn tạo ra một chatbot AI thông minh có thể giúp tôi giải quyết các vấn đề thường ngày và xử lý những công việc khó." },
      { tag: "ví dụ", text: "Chẳng hạn, khi tôi gặp khó khăn trong việc hiểu một cách diễn đạt tiếng Anh, tôi chỉ cần nhờ nó giải thích nghĩa và cho tôi vài ví dụ." },
      { tag: "kết luận & lý do", text: "Tôi nghĩ đó sẽ là một công cụ thật sự hữu ích vì nó có thể giúp tôi tiết kiệm rất nhiều thời gian và làm cuộc sống hằng ngày của tôi dễ dàng hơn nhiều." }
    ]
  },

  // 08. ADVERTISING
  ads_q1: {
    b1: [
      { tag: "trả lời", text: "Có, khá thường xuyên. Tôi thấy quảng cáo hầu như mỗi ngày, đặc biệt là khi dùng mạng xã hội hoặc xem video trực tuyến." },
      { tag: "cảm nhận", text: "Một vài quảng cáo khá thú vị, nhưng nhiều cái khác lại gây khó chịu vì chúng xuất hiện quá thường xuyên." },
      { tag: "cách xử lý", text: "Đôi khi tôi chỉ bấm bỏ qua chúng." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi bắt gặp quảng cáo ở hầu khắp mọi nơi, đặc biệt là trên các nền tảng mạng xã hội như Facebook, TikTok và YouTube." },
      { tag: "mặt tích cực", text: "Một vài quảng cáo thu hút sự chú ý của tôi vì chúng giới thiệu những sản phẩm thú vị hoặc ưu đãi giảm giá đặc biệt." },
      { tag: "tương phản", text: "Tuy nhiên, đôi khi tôi thấy chúng khá phiền phức vì chúng làm gián đoạn các video tôi đang xem." }
    ]
  },
  ads_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thường thấy quảng cáo trên mạng xã hội, đặc biệt là Facebook và TikTok." },
      { tag: "thêm ý", text: "Tôi cũng thấy chúng khi xem video trên YouTube hoặc khi đi dạo quanh các trung tâm thương mại." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi chủ yếu thấy quảng cáo trên các nền tảng mạng xã hội và trang web." },
      { tag: "ví dụ · online", text: "Chẳng hạn, khi xem video YouTube hoặc lướt TikTok, tôi thường thấy quảng cáo quần áo, đồ ăn và các sản phẩm điện tử." },
      { tag: "thêm ý · ngoài trời", text: "Ngoài ra, thỉnh thoảng tôi cũng thấy những biển quảng cáo lớn dọc theo các con phố hoặc quảng cáo trong trung tâm thương mại." }
    ]
  },
  ads_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ. Tôi nhớ mình từng mua một đôi giày sau khi thấy một quảng cáo trên Facebook." },
      { tag: "lý do mua", text: "Đôi giày trông rất đẹp và lúc đó lại đang được giảm giá." },
      { tag: "kết quả", text: "May mắn là chất lượng khá tốt, nên tôi rất hài lòng với món đồ đã mua." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ. Đã có lần tôi mua một chiếc tai nghe sau khi thấy một quảng cáo trên Facebook." },
      { tag: "lý do hứng thú", text: "Quảng cáo giới thiệu vài tính năng của chúng và đưa ra ưu đãi giảm giá đặc biệt, nên tôi trở nên hứng thú với sản phẩm." },
      { tag: "kiểm chứng", text: "Sau khi xem qua vài đánh giá của khách hàng, tôi quyết định mua chúng." },
      { tag: "kết quả", text: "May mắn là chúng hoạt động khá tốt, nên tôi không hề hối hận về quyết định của mình." }
    ]
  },

  // 12. SHOPPING
  shopping_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thường đi mua sắm một hoặc hai lần mỗi tuần." },
      { tag: "địa điểm & mục đích", text: "Tôi hay ghé siêu thị gần nhà để mua thức ăn và những thứ khác cần dùng cho cả tuần." },
      { tag: "lợi ích", text: "Việc đó giúp tôi tiết kiệm rất nhiều thời gian và tiêu ít tiền hơn." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thường đi mua sắm một hoặc hai lần một tuần." },
      { tag: "địa điểm & mục đích", text: "Tôi hay đi siêu thị gần nhà để mua đồ tạp hóa và thực phẩm cho trọn cả tuần." },
      { tag: "lý do", text: "Tôi thích mua sắm gói gọn trong một hoặc hai lần đi vì điều đó giúp tôi tiết kiệm nhiều thời gian và quản lý ngân sách tốt hơn." },
      { tag: "hệ quả", text: "Nhờ vậy, tôi có thể tránh mua những món đồ không cần thiết." }
    ]
  },
  shopping_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thích mua sắm trực tuyến hơn" },
      { tag: "lý do", text: "vì nó tiện lợi hơn." },
      { tag: "lợi ích 1", text: "Tôi có thể so sánh giá và dùng mã giảm giá để tiết kiệm tiền." },
      { tag: "lợi ích 2", text: "Tôi cũng có thể mua sắm bất cứ lúc nào mà không cần ra khỏi nhà. Điều này giúp tôi tiết kiệm rất nhiều thời gian." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi chắc chắn thích mua sắm online hơn" },
      { tag: "lý do", text: "vì nó tiện lợi hơn và giúp tôi tiết kiệm tiền." },
      { tag: "lợi ích 1 · giá cả", text: "Tôi có thể dễ dàng so sánh giá giữa nhiều cửa hàng khác nhau và tận dụng giảm giá để có mức giá hời hơn." },
      { tag: "lợi ích 2 · tiện lợi", text: "Một điểm nữa tôi thích là tôi có thể mua sắm mọi lúc mọi nơi mà không phải đi ra cửa hàng trực tiếp." },
      { tag: "kết luận", text: "Điều này giúp tôi tiết kiệm rất nhiều thời gian và công sức." }
    ]
  },
  shopping_q3: {
    b1: [
      { tag: "trả lời", text: "Món đồ gần nhất tôi mua là một chiếc tai nghe." },
      { tag: "nguồn gốc", text: "Tôi đã mua nó sau khi thấy một quảng cáo trên TikTok." },
      { tag: "lý do mua", text: "Chiếc tai nghe trông rất đẹp và lúc đó lại đang được giảm giá." },
      { tag: "kết quả", text: "May mắn là chất lượng khá tốt, nên tôi rất hài lòng với món đồ đã mua." }
    ],
    b2: [
      { tag: "trả lời", text: "Món đồ gần nhất tôi mua là một chiếc tai nghe. Tôi quyết định mua chúng sau khi thấy một quảng cáo trên TikTok." },
      { tag: "lý do hứng thú", text: "Quảng cáo giới thiệu vài tính năng và có ưu đãi giảm giá đặc biệt, nên tôi trở nên hứng thú với sản phẩm đó." },
      { tag: "kiểm chứng", text: "Sau khi xem qua vài đánh giá của khách hàng, tôi quyết định mua." },
      { tag: "kết quả", text: "May mắn là chúng hoạt động khá tốt, nên tôi không hề hối hận về quyết định của mình." }
    ]
  },

  // 15. FASHION
  fashion_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thường mặc quần áo Uniqlo" },
      { tag: "lý do", text: "vì chúng đẹp và thoải mái." },
      { tag: "trải nghiệm lần đầu", text: "Tôi biết đến thương hiệu này lần đầu trên TikTok. Sau khi đọc vài đánh giá của khách hàng, tôi quyết định mua vài món." },
      { tag: "kết quả", text: "May mắn là chất lượng khá tốt, nên tôi rất hài lòng với món đồ đã mua." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thường mặc quần áo của Uniqlo, một thương hiệu thời trang khá nổi tiếng." },
      { tag: "nguồn biết đến", text: "Nó thu hút sự chú ý của tôi vì tôi thấy vài quảng cáo trên TikTok." },
      { tag: "kiểm chứng", text: "Sau khi xem qua vài đánh giá khách hàng mà phần lớn đều tích cực, tôi quyết định mua thử." },
      { tag: "kết quả", text: "May mắn là quần áo hóa ra vừa thời trang vừa bền, nên tôi không hề hối hận với quyết định của mình." }
    ]
  },
  fashion_q2: {
    b1: [
      { tag: "trả lời", text: "Không hẳn vậy. Tôi thích quần áo đơn giản và thoải mái hơn." },
      { tag: "thói quen", text: "Tôi thường mua đồ của Uniqlo vì chất lượng tốt và giá khá phải chăng." },
      { tag: "về xu hướng", text: "Thỉnh thoảng tôi cũng thấy các xu hướng thời trang mới trên TikTok, nhưng tôi không chạy theo chúng thường xuyên lắm." }
    ],
    b2: [
      { tag: "trả lời", text: "Không hẳn vậy. Tôi thích mặc đồ đơn giản và thoải mái hơn là chạy theo từng xu hướng thời trang." },
      { tag: "thói quen", text: "Tôi thường chọn các thương hiệu nổi tiếng như Uniqlo vì quần áo của họ vừa thời trang, thoải mái lại bền." },
      { tag: "điều kiện thử trend", text: "Thỉnh thoảng tôi có thấy các xu hướng thời trang trên TikTok, nhưng tôi chỉ thử nếu chúng phù hợp với phong cách cá nhân của mình." }
    ]
  },
  fashion_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Thời trang giúp người trẻ trông ưa nhìn và tự tin hơn." },
      { tag: "ví dụ", text: "Chẳng hạn, họ có thể mặc những bộ đồ đơn giản và thời trang từ các hãng như Uniqlo." },
      { tag: "quan điểm cân bằng", text: "Tôi nghĩ trông gọn gàng, chỉnh tề quan trọng hơn là mặc quần áo đắt tiền." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ thời trang đóng vai trò quan trọng trong cuộc sống của giới trẻ" },
      { tag: "lý do", text: "vì nó giúp họ trông gọn gàng, chỉnh tề, tự tin hơn và tạo ấn tượng tốt với người khác." },
      { tag: "ví dụ", text: "Chẳng hạn, nhiều bạn trẻ chọn mặc quần áo từ các hãng nổi tiếng như Uniqlo vì chúng thời trang, thoải mái và bền." },
      { tag: "quan điểm cân bằng", text: "Tuy nhiên, tôi không nghĩ họ phải mặc đồ đắt tiền mới trông đẹp." }
    ]
  },

  // 25. CLOTHES
  clothes_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thích mặc quần áo tối màu, đặc biệt là màu đen và xám." },
      { tag: "lý do 1", text: "Chúng dễ phối với quần áo khác nên tôi không phải tốn nhiều thời gian chọn trang phục." },
      { tag: "lý do 2", text: "Tôi cũng thấy chúng trông đơn giản và gọn gàng." },
      { tag: "kết luận", text: "Đó là lý do tôi mặc chúng khá thường xuyên." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thích mặc quần áo tối màu, đặc biệt là màu đen và xám." },
      { tag: "lý do 1", text: "Một lý do là chúng dễ phối với các món đồ khác, nên tôi không phải tốn quá nhiều thời gian nghĩ xem nên mặc gì." },
      { tag: "lý do 2 & cảm nhận", text: "Bên cạnh đó, tôi nghĩ quần áo tối màu mang lại cho tôi vẻ ngoài gọn gàng và tối giản, điều này khiến tôi cảm thấy thoải mái và tự tin." }
    ]
  },
  clothes_q2: {
    b1: [
      { tag: "trả lời", text: "Còn tùy vào từng tình huống nữa." },
      { tag: "bối cảnh 1 · thoải mái", text: "Khi ở nhà hoặc đi chơi với bạn bè, tôi thường mặc đồ thường ngày như áo thun, áo polo và quần short vì chúng thoải mái." },
      { tag: "bối cảnh 2 · lịch sự", text: "Tuy nhiên, khi đi học hoặc gặp ai đó, tôi thích mặc áo sơ mi và quần tây để trông gọn gàng và chỉnh tề." }
    ],
    b2: [
      { tag: "trả lời", text: "Theo tôi thì còn tùy vào tình huống." },
      { tag: "bối cảnh 1 · thoải mái", text: "Khi ở nhà hoặc tụ tập với bạn bè, tôi thường chọn đồ thường ngày như áo polo, quần short hoặc quần jeans vì chúng thoải mái và dễ mặc." },
      { tag: "bối cảnh 2 · lịch sự", text: "Tuy nhiên, khi đi học hoặc có cuộc hẹn với ai đó, tôi có xu hướng mặc đồ trang trọng hơn một chút như áo sơ mi và quần tây." },
      { tag: "kết luận", text: "Tôi nghĩ cách mặc này giúp tôi trông gọn gàng và lịch sự hơn." }
    ]
  },
  clothes_q3: {
    b1: [
      { tag: "trả lời", text: "Có, tôi nghĩ vậy. Tôi nghĩ quần áo phần nào có thể thể hiện tính cách của một người." },
      { tag: "ví dụ 1", text: "Chẳng hạn, những người hay mặc áo sơ mi và quần tây trông có vẻ khá nghiêm túc." },
      { tag: "tương phản · ví dụ 2", text: "Mặt khác, những người mặc đồ thường ngày lại có vẻ thân thiện và dễ gần hơn." },
      { tag: "góc nhìn cân bằng", text: "Tuy nhiên, tôi không nghĩ quần áo có thể nói lên tất cả về một con người." }
    ],
    b2: [
      { tag: "trả lời", text: "Có, tôi nghĩ vậy. Tôi tin rằng trang phục mọi người mặc phần nào có thể phản ánh tính cách của họ." },
      { tag: "ví dụ 1", text: "Chẳng hạn, ai đó thường mặc áo sơ mi và quần tây có thể trông khá nghiêm túc hoặc chuyên nghiệp." },
      { tag: "tương phản · ví dụ 2", text: "Mặt khác, những người hay mặc trang phục thường ngày lại có vẻ thân thiện và dễ gần hơn." },
      { tag: "góc nhìn cân bằng", text: "Tuy nhiên, tôi không nghĩ chúng ta có thể đánh giá tính cách của ai đó chỉ qua cách họ ăn mặc." }
    ]
  },

  // 23. BAGS
  bags_q1: {
    b1: [
      { tag: "trả lời", text: "Tôi thường mang một chiếc ba lô vì tôi có thể bỏ mọi thứ mình cần vào bên trong," },
      { tag: "ví dụ", text: "chẳng hạn như laptop, sạc, văn phòng phẩm và tài liệu." },
      { tag: "thương hiệu & ưu điểm", text: "Nó là của Uniqlo, một thương hiệu thời trang nổi tiếng. Tôi rất thích nó vì nó nhẹ, đơn giản và bền." },
      { tag: "kết luận", text: "Nó rất hữu ích cho các hoạt động hằng ngày của tôi." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thường mang một chiếc ba lô vì nó đủ rộng để chứa mọi thứ tôi cần cho các hoạt động hằng ngày," },
      { tag: "ví dụ", text: "chẳng hạn như laptop, bộ sạc, văn phòng phẩm và các tài liệu quan trọng." },
      { tag: "thương hiệu", text: "Chiếc ba lô của tôi là của Uniqlo, một hãng thời trang nổi tiếng." },
      { tag: "điểm thích nhất", text: "Điều tôi thật sự thích ở nó là nó nhẹ, có thiết kế đơn giản, gọn gàng và khá bền." },
      { tag: "cảm nhận", text: "Tôi đã dùng nó được một thời gian rồi và thật sự rất hài lòng với nó." }
    ]
  },
  bags_q2: {
    b1: [
      { tag: "trả lời", text: "Có chứ." },
      { tag: "tình huống 1 · đi chợ", text: "Khi tôi đi chợ địa phương, người bán thường bỏ đồ tôi mua vào túi ni-lông." },
      { tag: "tình huống 2 · siêu thị", text: "Ở siêu thị, thu ngân hay hỏi tôi muốn lấy túi ni-lông hay thùng giấy các-tông." },
      { tag: "lý do chọn", text: "Tôi thường chọn túi ni-lông vì chúng tiện lợi và dễ xách." }
    ],
    b2: [
      { tag: "trả lời", text: "Có, khá thường xuyên." },
      { tag: "tình huống 1 · đi chợ", text: "Khi tôi đi chợ địa phương, các tiểu thương thường bỏ những thứ tôi mua vào túi ni-lông." },
      { tag: "tình huống 2 · siêu thị", text: "Khi tôi đi siêu thị hoặc trung tâm thương mại, thu ngân hay hỏi liệu tôi có muốn đóng gói đồ đã mua vào túi ni-lông hay thùng các-tông không." },
      { tag: "lý do chọn", text: "Phần lớn thời gian tôi chọn túi ni-lông vì chúng tiện lợi hơn và dễ mang đi xung quanh hơn." }
    ]
  },
  bags_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Mọi người nên dùng túi tái sử dụng" },
      { tag: "lý do 1 · môi trường", text: "vì chúng tốt hơn cho môi trường và giúp giảm rác thải nhựa." },
      { tag: "lý do 2 · tái sử dụng", text: "Chúng ta có thể dùng chúng nhiều lần thay vì vứt đi sau khi mua sắm." },
      { tag: "thêm ý", text: "Chúng cũng rất bền và có thể đựng được nhiều đồ tạp hóa." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ mọi người nên dùng túi tái sử dụng thay vì túi nhựa" },
      { tag: "lý do 1 · môi trường", text: "vì chúng thân thiện với môi trường hơn và giúp giảm rác thải nhựa." },
      { tag: "so sánh", text: "Khác với túi ni-lông, túi tái sử dụng có thể được dùng nhiều lần, nên chúng ta không phải vứt chúng đi sau mỗi lần đi mua sắm." },
      { tag: "thêm ý", text: "Không chỉ vậy, chúng còn khá bền và có thể chứa được rất nhiều đồ tạp hóa." }
    ]
  },

  // 26. SAVING MONEY
  saving_money_q1: {
    b1: [
      { tag: "trả lời", text: "Không, không hẳn vậy." },
      { tag: "bối cảnh hồi nhỏ", text: "Khi còn nhỏ, bố mẹ chỉ cho tôi một ít tiền tiêu vặt để mua đồ ăn sáng trước khi đi học. Lúc đó tôi chưa thật sự biết cách quản lý hay tiết kiệm tiền." },
      { tag: "cột mốc thay đổi", text: "Tôi chỉ bắt đầu tiết kiệm tiền khi vào đại học." }
    ],
    b2: [
      { tag: "trả lời", text: "Không, không hẳn vậy. Khi còn nhỏ, bố mẹ không thật sự để tôi tự quản lý tiền của mình." },
      { tag: "chi tiết hồi nhỏ", text: "Họ chỉ cho tôi một khoản tiền tiêu vặt nhỏ để mua đồ ăn sáng trước giờ học. Ở độ tuổi đó, tôi chưa thật sự nhận thức được tầm quan trọng của việc quản lý tiền hay tiết kiệm cho tương lai." },
      { tag: "cột mốc thay đổi", text: "Mãi cho đến khi bắt đầu học đại học, tôi mới bắt đầu tiết kiệm tiền và tự quản lý chi tiêu của mình." }
    ]
  },
  saving_money_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thường tiết kiệm tiền để mua những thứ mình muốn." },
      { tag: "ví dụ năm ngoái", text: "Chẳng hạn, năm ngoái tôi muốn mua một chiếc smartphone mới, nên tôi đã tiết kiệm tiền và nhận một công việc làm thêm để kiếm thêm thu nhập. Cuối cùng tôi đã có đủ tiền mua chiếc điện thoại mình thích." },
      { tag: "thêm ý hiện tại", text: "Tôi cũng tiết kiệm một ít tiền cho tương lai phòng khi cần đến." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thường tiết kiệm tiền cho các chi phí cá nhân hoặc những món đồ mình muốn mua." },
      { tag: "ví dụ năm ngoái", text: "Chẳng hạn, năm ngoái tôi rất muốn mua một chiếc smartphone mới, nên tôi đã cố tiết kiệm nhiều tiền nhất có thể và thậm chí đi làm thêm để kiếm thêm tiền." },
      { tag: "kết quả", text: "Cuối cùng thì tôi cũng có đủ khả năng mua chiếc điện thoại mình thật sự thích." },
      { tag: "thêm ý hiện tại", text: "Bên cạnh đó, tôi cũng cố gắng để dành riêng một khoản tiền phòng khi cần trong tương lai." }
    ]
  },
  saving_money_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Trẻ em nên học cách tiết kiệm tiền từ khi còn nhỏ." },
      { tag: "lợi ích 1", text: "Điều đó giúp các em biết quản lý tiền và tránh mua những thứ không cần thiết." },
      { tag: "lợi ích 2", text: "Các em cũng có thể để dành tiền cho những món mình thật sự muốn." },
      { tag: "kết luận", text: "Tôi nghĩ đây là một thói quen tốt sẽ mang lại lợi ích cho các em trong tương lai." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ trẻ em nên học cách tiết kiệm tiền từ nhỏ" },
      { tag: "lý do chính", text: "vì điều đó giúp các em hình thành những thói quen tài chính tốt." },
      { tag: "kỹ năng cụ thể", text: "Các em có thể học cách quản lý tiền bạc, tránh chi tiêu không cần thiết và tích góp cho những thứ mình thật sự muốn." },
      { tag: "kết luận", text: "Quan trọng hơn, điều này dạy các em có trách nhiệm hơn với tiền bạc và hiểu được tầm quan trọng của việc tiết kiệm cho tương lai." }
    ]
  },

  // 19. BREAKFAST
  breakfast_q1: {
    b1: [
      { tag: "trả lời & lý do", text: "Tôi thường ăn món gì đó nhanh gọn vào bữa sáng vì các tiết học của tôi bắt đầu lúc 7:30 sáng." },
      { tag: "món cụ thể", text: "Tôi thường ăn một ổ bánh mì và uống một ly cà phê." },
      { tag: "lý do thích", text: "Bánh mì vừa rẻ vừa ngon, còn cà phê giúp tôi giữ được sự tập trung trong suốt buổi sáng." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Tôi thường mua vội món gì đó ăn nhanh vì lớp học của tôi bắt đầu lúc 7:30 sáng." },
      { tag: "món quen thuộc", text: "Hầu hết các ngày, tôi ăn một ổ bánh mì và uống một ly cà phê cho bữa sáng." },
      { tag: "lý do · bánh mì", text: "Tôi thật sự rất thích bánh mì vì nó giá cả phải chăng, thơm ngon và tiện mua trên đường đến trường." },
      { tag: "lý do · cà phê", text: "Còn về cà phê thì nó giúp tôi tỉnh táo và tập trung xuyên suốt cả buổi sáng." }
    ]
  },
  breakfast_q2: {
    b1: [
      { tag: "trả lời & lý do", text: "Tôi thích ăn sáng bên ngoài hơn vì nó tiện lợi hơn." },
      { tag: "ví dụ", text: "Chẳng hạn, mỗi sáng tôi thường mua một ổ bánh mì và một ly cà phê." },
      { tag: "tiết kiệm thời gian", text: "Chỉ mất khoảng bốn phút thôi, nên tôi tiết kiệm được rất nhiều thời gian." },
      { tag: "kết luận", text: "Điều này hoàn toàn phù hợp với tôi vì tôi khá bận rộn với việc học." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Tôi thích ăn sáng bên ngoài hơn vì nó tiện lợi hơn nhiều và giúp tôi tiết kiệm rất nhiều thời gian." },
      { tag: "ví dụ", text: "Chẳng hạn, mỗi sáng tôi thường ghé một quầy đồ ăn gần đó mua một ổ bánh mì và một ly cà phê." },
      { tag: "tốc độ & phù hợp", text: "Tôi chỉ mất không quá bốn phút để mua bữa sáng, điều này quá hợp với một người có lịch trình bận rộn như tôi." },
      { tag: "hệ quả", text: "Tôi không phải tốn thời gian chuẩn bị đồ ăn ở nhà, nên có thể đến trường đúng giờ." }
    ]
  },
  breakfast_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ bữa sáng rất quan trọng" },
      { tag: "lý do", text: "vì nó cung cấp năng lượng để bắt đầu ngày mới và giúp chúng ta tập trung tốt hơn vào công việc hay việc học." },
      { tag: "ví dụ cá nhân", text: "Chẳng hạn, mỗi khi tôi bỏ bữa sáng, tôi thường cảm thấy mệt mỏi và thấy khó tập trung." },
      { tag: "kết luận", text: "Vì vậy, tôi luôn cố gắng không bỏ bữa ăn này." }
    ],
    b2: [
      { tag: "trả lời & lý do 1", text: "Có chứ, chắc chắn rồi. Tôi nghĩ bữa sáng là một bữa ăn rất quan trọng vì nó cung cấp nguồn năng lượng chúng ta cần để bắt đầu ngày mới." },
      { tag: "lý do 2", text: "Nó cũng giúp chúng ta duy trì sự tập trung và tập trung tốt hơn vào công việc hay việc học." },
      { tag: "ví dụ cá nhân", text: "Chẳng hạn, bất cứ khi nào tôi bỏ bữa sáng, tôi thường có xu hướng cảm thấy mệt mỏi và gặp khó khăn trong việc tập trung." },
      { tag: "kết luận", text: "Đó là lý do tôi luôn cố gắng không bỏ lỡ bữa ăn này." }
    ]
  },

  // 34. A BALANCED DIET
  balanced_diet_q1: {
    b1: [
      { tag: "trả lời", text: "Không, không hẳn vậy." },
      { tag: "lý do 1", text: "Tôi khá bận rộn với việc học, nên thường xuyên bỏ bữa sáng hoặc đi ăn ngoài vì tiện lợi hơn." },
      { tag: "lý do 2", text: "Tôi cũng không ăn đủ trái cây và rau củ." },
      { tag: "hướng cải thiện", text: "Tôi biết điều này không tốt cho sức khỏe, nên đang cố gắng cải thiện thói quen ăn uống của mình." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Không hẳn vậy. Hiện tại tôi không nghĩ mình đang có một chế độ ăn thật sự cân bằng vì tôi khá bận rộn với việc học." },
      { tag: "thói quen 1", text: "Phần lớn thời gian tôi hay bỏ bữa sáng và ăn ngoài vì tiện lợi hơn." },
      { tag: "thói quen 2", text: "Bên cạnh đó, tôi cũng không ăn đủ trái cây và rau củ." },
      { tag: "hướng cải thiện", text: "Tôi biết đây không phải một thói quen ăn uống lành mạnh, nên tôi đang cố gắng thay đổi chế độ ăn của mình theo hướng tốt hơn." }
    ]
  },
  balanced_diet_q2: {
    b1: [
      { tag: "bữa sáng", text: "Vào bữa sáng, tôi thường ăn một ổ bánh mì và uống một ly cà phê. Thỉnh thoảng tôi bỏ bữa sáng nếu quá bận." },
      { tag: "bữa trưa", text: "Vào bữa trưa, tôi thường đi ăn ngoài cùng bạn bè hoặc mua đồ ăn mang về." },
      { tag: "bữa tối", text: "Vào bữa tối, tôi thường ăn cơm nhà tự nấu." },
      { tag: "cảm nhận", text: "Tôi thích ăn ở nhà hơn vì cảm giác thoải mái hơn." }
    ],
    b2: [
      { tag: "bữa sáng", text: "Vào bữa sáng, tôi thường ghé một quầy đồ ăn gần đó mua một ổ bánh mì và một ly cà phê. Đôi khi tôi còn bỏ hẳn bữa sáng nếu quá bận." },
      { tag: "bữa trưa", text: "Vào bữa trưa, tôi thường ăn ngoài với bạn bè hoặc mua ít đồ ăn mang về vì tiện lợi hơn." },
      { tag: "bữa tối", text: "Còn về bữa tối, tôi thường ăn cơm nhà tự nấu." },
      { tag: "lý do thích ăn ở nhà", text: "Tôi thích ăn ở nhà vào buổi tối vì có nhiều thời gian rảnh hơn và có thể thưởng thức một bữa ăn đàng hoàng." }
    ]
  },
  balanced_diet_q3: {
    b1: [
      { tag: "trả lời", text: "Tôi nghĩ điều đó còn tùy vào hoàn cảnh." },
      { tag: "nhóm 1 · sống với bố mẹ", text: "Các bạn thiếu niên sống cùng bố mẹ thường có chế độ ăn cân bằng hơn vì bố mẹ nấu ăn cho." },
      { tag: "nhóm 2 · ở riêng", text: "Tuy nhiên, sinh viên đại học và người trẻ đi làm có thể thấy khó vì họ thường quá bận để nấu những bữa ăn lành mạnh ở nhà." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi nghĩ điều này phụ thuộc vào hoàn cảnh sống của họ." },
      { tag: "nhóm 1 · sống với bố mẹ", text: "Chẳng hạn, nếu thiếu niên sống cùng bố mẹ thì thường dễ duy trì chế độ ăn cân bằng hơn vì bố mẹ chuẩn bị bữa ăn và quan tâm đến dinh dưỡng của các bạn." },
      { tag: "nhóm 2 · sống tự lập", text: "Tuy nhiên, với những người trẻ sống tự lập như sinh viên đại học hay người trẻ mới đi làm thì điều đó khá khó khăn." },
      { tag: "kết luận", text: "Họ thường quá bận để chuẩn bị bữa ăn lành mạnh, nên việc duy trì một chế độ ăn cân bằng thật sự là một thử thách." }
    ]
  },

  // 40. COOKING
  cooking_q1: {
    b1: [
      { tag: "trả lời", text: "Có, nhưng không thường xuyên lắm." },
      { tag: "lý do & thói quen", text: "Tôi thường bận rộn với việc học, nên hay đi ăn ngoài cùng bạn bè hoặc mua đồ ăn mang về." },
      { tag: "hạn chế thời gian", text: "Tôi không có nhiều thời gian để nấu ăn ở nhà." },
      { tag: "ngoại lệ", text: "Tuy nhiên, khi có nhiều thời gian rảnh hơn, tôi vẫn cố gắng tự chuẩn bị các bữa ăn cho mình." }
    ],
    b2: [
      { tag: "trả lời", text: "Có, nhưng không thường xuyên lắm." },
      { tag: "lý do & thói quen", text: "Phần lớn thời gian tôi ăn ngoài với bạn bè hoặc mua ít đồ ăn mang về vì tôi thường khá bận học và không có nhiều thời gian chuẩn bị cơm nhà." },
      { tag: "ngoại lệ", text: "Tuy nhiên, bất cứ khi nào có thời gian rảnh, tôi đều cố gắng nấu ăn ở nhà." }
    ]
  },
  cooking_q2: {
    b1: [
      { tag: "trả lời & lý do", text: "Tôi sẽ chọn món trứng chiên vì nó rất dễ làm." },
      { tag: "cách làm", text: "Tôi chỉ cần cho ít dầu ăn vào chảo, đập một quả trứng vào và chiên cho đến khi chín." },
      { tag: "hương vị", text: "Mặc dù đơn giản nhưng món này ăn rất ngon." },
      { tag: "cách ăn", text: "Tôi thường ăn trứng chiên cùng với cơm." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Tôi sẽ chọn trứng chiên vì món này thật sự rất dễ làm và bạn không cần nhiều nguyên liệu." },
      { tag: "cách làm", text: "Tất cả những gì tôi cần làm là làm nóng một chút dầu ăn trong chảo, đập một quả trứng vào rồi chiên trên lửa vừa cho đến khi chín." },
      { tag: "cảm nhận", text: "Mặc dù là một món ăn rất đơn giản, nó lại có hương vị thật sự rất ngon." }
    ]
  },
  cooking_q3: {
    b1: [
      { tag: "trả lời & lý do 1", text: "Có chứ, chắc chắn rồi. Tôi nghĩ nấu ăn là một kỹ năng sống quan trọng." },
      { tag: "lý do 2", text: "Nó giúp người trẻ tự chăm sóc bản thân, đặc biệt là khi họ sống tự lập." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi là một sinh viên đại học và tôi có thể nấu vài món đơn giản." },
      { tag: "kết quả", text: "Điều này giúp tôi tự chuẩn bị bữa ăn của mình và ăn uống lành mạnh hơn." }
    ],
    b2: [
      { tag: "trả lời & lý do 1", text: "Có chứ, chắc chắn rồi. Tôi nghĩ người trẻ nên học nấu ăn vì đó là một kỹ năng sống thiết yếu." },
      { tag: "lợi ích 1", text: "Nếu bạn biết nấu ăn, bạn có thể chăm sóc bản thân và những người mình yêu thương." },
      { tag: "lợi ích 2", text: "Kỹ năng này đặc biệt hữu ích khi bạn sống tự lập vì bạn không phải phụ thuộc vào đồ ăn mang về suốt." },
      { tag: "ví dụ & kết quả", text: "Chẳng hạn, là một sinh viên đại học, tôi biết chế biến vài món đơn giản. Nhờ vậy, tôi có thể chăm sóc sức khỏe và duy trì lối sống lành mạnh." }
    ]
  },

  // 20. WALKING
  walking_q1: {
    b1: [
      { tag: "trả lời & lý do", text: "Có, nhưng không thường xuyên lắm vì tôi khá bận rộn với việc học." },
      { tag: "ngoại lệ buổi sáng", text: "Tuy nhiên, khi không có tiết học vào buổi sáng, tôi thường đi bộ ở công viên gần nhà." },
      { tag: "lợi ích", text: "Đó là một cách tập thể dục tốt, và nó giúp tôi cảm thấy thư giãn cũng như tràn đầy năng lượng." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Có, nhưng không thường xuyên lắm vì tôi thường khá bận rộn với việc học và không có nhiều thời gian rảnh." },
      { tag: "ngoại lệ buổi sáng", text: "Tuy nhiên, bất cứ khi nào không có tiết học vào buổi sáng, tôi thường đi bộ ở công viên gần nhà như một hình thức tập thể dục." },
      { tag: "cảm nhận & lợi ích", text: "Tôi thấy đi bộ khá thư giãn, và nó giúp tôi cảm thấy tỉnh táo, tràn đầy năng lượng suốt cả ngày." }
    ]
  },
  walking_q2: {
    b1: [
      { tag: "địa điểm", text: "Tôi thường đi bộ ở công viên gần nhà." },
      { tag: "mô tả", text: "Đó là một công viên rộng với nhiều không gian xanh, nên là nơi rất tuyệt để đi bộ và tập thể dục." },
      { tag: "thời gian & lý do", text: "Tôi hay đến đó vào sáng sớm, khoảng 6 hoặc 7 giờ sáng vì tôi thích ánh nắng buổi sáng và không khí trong lành." }
    ],
    b2: [
      { tag: "địa điểm", text: "Tôi thường đi bộ ở công viên trong khu phố của mình." },
      { tag: "mô tả", text: "Đó là một công viên rất lớn với nhiều không gian xanh, điều này khiến nó trở thành một nơi hoàn hảo để đi bộ và tập thể dục." },
      { tag: "thời gian & lý do", text: "Tôi thường có xu hướng đến đó vào sáng sớm, tầm 6 hoặc 7 giờ sáng vì tôi rất thích ánh nắng ban mai dịu nhẹ và hít thở không khí trong lành trong lúc đi bộ." },
      { tag: "cảm nhận", text: "Tôi thấy đó là một cách tuyệt vời để bắt đầu ngày mới." }
    ]
  },
  walking_q3: {
    b1: [
      { tag: "trả lời & lý do 1", text: "Có, tôi nghĩ vậy. Người ngày nay có vẻ đi bộ ít hơn trước đây vì hầu hết mọi người đều có xe máy hoặc ô tô." },
      { tag: "thói quen di chuyển", text: "Họ thường dùng những phương tiện này thay vì đi bộ, ngay cả cho những quãng đường ngắn." },
      { tag: "lý do 2 · online", text: "Bên cạnh đó, mọi người có thể dễ dàng mua sắm trực tuyến và đặt đồ ăn mà không cần rời khỏi nhà." },
      { tag: "kết quả", text: "Kết quả là họ không cần phải đi bộ nhiều như trước nữa." }
    ],
    b2: [
      { tag: "trả lời & lý do 1", text: "Có, tôi nghĩ vậy. Mọi người ngày nay có vẻ đi bộ ít hơn so với trước kia, có lẽ vì đa số đều sở hữu ít nhất một chiếc xe máy hoặc ô tô." },
      { tag: "thói quen di chuyển", text: "Họ có xu hướng dùng những phương tiện này để đi lại thay vì đi bộ, ngay cả khi di chuyển quãng đường ngắn." },
      { tag: "lý do 2 · công nghệ", text: "Một lý do khác là cùng với sự phát triển của công nghệ, mọi người có thể dễ dàng mua sắm online hay đặt đồ ăn ngay tại chính ngôi nhà thoải mái của mình." },
      { tag: "kết quả", text: "Kết quả là họ có ít cơ hội đi bộ hơn trong cuộc sống hằng ngày." }
    ]
  },

  // 22. SUCCESS
  success_q1: {
    b1: [
      { tag: "trả lời & thành tựu", text: "Có chứ, chắc chắn rồi. Một trong những thành tựu lớn nhất của tôi là tốt nghiệp đại học với điểm số xuất sắc." },
      { tag: "nỗ lực học tập", text: "Tôi đã học rất chăm chỉ và luôn cố gắng hết sức để đạt điểm cao." },
      { tag: "kết quả", text: "Mặc dù đôi lúc cũng khó khăn, tất cả công sức của tôi cuối cùng đã được đền đáp." },
      { tag: "cảm xúc", text: "Tôi cảm thấy thật sự vui và tự hào về bản thân mình." }
    ],
    b2: [
      { tag: "trả lời & thành tựu", text: "Có chứ, chắc chắn rồi. Một trong những thành tựu lớn nhất của tôi tính đến hiện tại là tốt nghiệp đại học với điểm số xuất sắc." },
      { tag: "nỗ lực học tập", text: "Suốt quãng thời gian học đại học, tôi đã dồn rất nhiều công sức vào việc học và cố gắng hết mình để duy trì thành tích học tập tốt." },
      { tag: "vượt khó & kết quả", text: "Mặc dù đôi lúc khá đầy thử thách, tất cả sự chăm chỉ của tôi cuối cùng cũng đã được đền đáp." },
      { tag: "cảm nhận", text: "Tôi cho rằng tốt nghiệp loại xuất sắc là một trong những cột mốc cuộc đời khiến tôi tự hào nhất, và nó mang lại cho tôi một cảm giác thành tựu to lớn." }
    ]
  },
  success_q2: {
    b1: [
      { tag: "định nghĩa", text: "Tôi nghĩ thành công có ý nghĩa khác nhau với mỗi người, nhưng đối với tôi, thành công nghĩa là đạt được những mục tiêu cá nhân của mình." },
      { tag: "ví dụ · mục tiêu cấp 3", text: "Chẳng hạn, hồi còn học cấp 3, mục tiêu lớn nhất của tôi là thi đậu kỳ thi tuyển sinh đại học và vào ngôi trường mơ ước." },
      { tag: "nỗ lực & kết quả", text: "Tôi đã học rất chăm chỉ và cố gắng hết sức để đạt điểm tốt. Dù đôi lúc khó khăn, cuối cùng mọi nỗ lực của tôi cũng được đền đáp." },
      { tag: "chốt lại", text: "Và với tôi, đó là một trong những thành tựu lớn nhất tính đến nay." }
    ],
    b2: [
      { tag: "định nghĩa", text: "Tôi nghĩ ý nghĩa của sự thành công thay đổi rất nhiều từ người này sang người khác, nhưng với tôi, thành công nghĩa là hoàn thành những mục tiêu mình tự đặt ra." },
      { tag: "ví dụ · mục tiêu cấp 3", text: "Chẳng hạn, khi còn học trung học phổ thông, mục tiêu lớn nhất của tôi là vượt qua kỳ thi tuyển sinh đại học quốc gia và bước vào trường đại học mơ ước." },
      { tag: "nỗ lực học tập", text: "Tôi đã dồn nhiều tâm sức cho việc học và cố gắng hết mình để duy trì thành tích học tập tốt." },
      { tag: "kết quả & chốt", text: "Dù đôi lúc khá thử thách, công sức của tôi cuối cùng đã được đền đáp và tôi đã trúng tuyển vào ngôi trường mơ ước. Tôi xem đó là một trong những thành tựu lớn nhất của mình cho tới nay." }
    ]
  },
  success_q3: {
    b1: [
      { tag: "trả lời & lý do", text: "Tôi sẽ chọn ông của tôi là người thành công nhất mà tôi biết, vì ông đã đạt được hầu hết các mục tiêu cá nhân của mình." },
      { tag: "sức khỏe & gia đình", text: "Ông năm nay đã 70 tuổi nhưng vẫn còn khỏe mạnh, và nhiều người con của ông đều có công việc tốt cùng cuộc sống ổn định." },
      { tag: "cuộc sống hiện tại", text: "Ông không phải lo lắng về tiền bạc và có thể dành thời gian rảnh để làm vườn." },
      { tag: "kết luận", text: "Tôi nghĩ việc có thể tận hưởng cuộc sống mà không quá nhiều hối tiếc chính là một dạng thành công. Đó là lý do tôi nghĩ ông là một người thành công." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Tôi nghĩ người thành công nhất mà tôi biết có lẽ là ông tôi, vì ông đã hoàn thành hầu hết các mục tiêu mà ông tự đặt ra cho bản thân." },
      { tag: "sức khỏe & gia đình", text: "Hiện ông đã 70 tuổi nhưng vẫn giữ được sức khỏe tốt, và nhiều người con của ông đều thành đạt và có cuộc sống ổn định của riêng mình." },
      { tag: "cuộc sống hiện tại", text: "Ông không còn phải lo lắng về chuyện tiền bạc nữa và có thể dành thời gian làm điều mình yêu thích, đó là làm vườn." },
      { tag: "kết luận", text: "Với tôi, có thể tận hưởng cuộc sống mà không mang quá nhiều hối tiếc chính là định nghĩa của thành công. Đó là lý do tôi coi ông là người thành công nhất mà tôi biết." }
    ]
  },

  // 23. COMPETITIONS
  competitions_q1: {
    b1: [
      { tag: "trả lời", text: "Lần gần nhất tôi tham gia một cuộc thi là khi tôi dự kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "mức độ cạnh tranh", text: "Kỳ thi đó rất cạnh tranh vì tôi phải thi đấu với hàng triệu học sinh trên khắp cả nước." },
      { tag: "điểm chuẩn & ngành", text: "Bên cạnh đó, tôi cần khoảng 26 trên 30 điểm để vào được chuyên ngành đã chọn là Sư phạm tiếng Anh." },
      { tag: "áp lực & nỗ lực", text: "Lúc đó tôi chịu rất nhiều áp lực, nên tôi đã học rất chăm chỉ để chuẩn bị cho kỳ thi." },
      { tag: "kết quả", text: "May mắn là mọi công sức của tôi cuối cùng đã được đền đáp, và tôi đã vào được trường đại học mơ ước." }
    ],
    b2: [
      { tag: "trả lời", text: "Lần gần nhất tôi tham gia một cuộc thi là khi tôi dự kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "mức độ cạnh tranh", text: "Tôi cho rằng đó là một trong những cuộc thi cạnh tranh khốc liệt nhất tôi từng trải qua vì tôi phải cạnh tranh với hàng triệu thí sinh trên khắp cả nước." },
      { tag: "điểm chuẩn & ngành", text: "Bên cạnh đó, mức chuẩn để vào chuyên ngành đã chọn của tôi — ngành Sư phạm tiếng Anh — khá cao, rơi vào khoảng 26/30 điểm." },
      { tag: "áp lực & nỗ lực", text: "Lúc đó tôi chịu rất nhiều áp lực, nên tôi đã dồn rất nhiều tâm sức vào việc học và cố gắng hết mình để ôn thi." },
      { tag: "kết quả", text: "May mắn thay, tất cả sự chăm chỉ của tôi cuối cùng cũng được đền đáp, và tôi đã trúng tuyển vào trường đại học nguyện vọng 1." }
    ]
  },
  competitions_q2: {
    b1: [
      { tag: "nội dung", text: "Như tôi đã đề cập trước đó, đó là kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "cảm xúc & lý do 1", text: "Tôi cảm thấy thật sự căng thẳng vì phải cạnh tranh với rất nhiều học sinh trên khắp cả nước." },
      { tag: "lý do 2", text: "Bên cạnh đó, tôi cần mức điểm khá cao để vào được ngành học mình đã chọn." },
      { tag: "nỗ lực & kết quả", text: "Tôi đã phải học rất chăm chỉ để đậu đại học mơ ước. May mắn là cuối cùng mọi công sức đều được đền đáp." }
    ],
    b2: [
      { tag: "nội dung", text: "Như tôi đã đề cập trước đó, đó là kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "cảm xúc & lý do 1", text: "Lúc ấy tôi cảm thấy rất căng thẳng và chịu nhiều áp lực vì phải cạnh tranh với quá nhiều học sinh trên cả nước." },
      { tag: "lý do 2", text: "Một lý do khác là mức điểm chuẩn để vào chuyên ngành tôi chọn khá cao." },
      { tag: "nỗ lực & kết quả", text: "Vì vậy, tôi đã phải học cực kỳ chăm chỉ và dồn rất nhiều công sức vào việc học để đậu đại học nguyện vọng 1. May mắn thay, mọi nỗ lực cuối cùng cũng được đền đáp." }
    ]
  },
  competitions_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Các cuộc thi khá phổ biến ở thành phố của tôi, đặc biệt là trong giới học sinh và người trẻ." },
      { tag: "ví dụ", text: "Chẳng hạn, nhiều trường học trong khu phố tôi tổ chức nhiều loại cuộc thi khác nhau mỗi năm, như các cuộc thi học thuật và thể thao." },
      { tag: "lý do thu hút", text: "Nhiều người tham gia các cuộc thi này vì họ có thể giành giải thưởng giá trị, thể hiện tài năng và nhận được sự công nhận từ mọi người." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Các cuộc thi khá phổ biến ở thành phố của tôi, đặc biệt là giữa học sinh và giới trẻ." },
      { tag: "ví dụ", text: "Chẳng hạn, hằng năm nhiều trường trong khu phố của tôi tổ chức đa dạng các cuộc thi, trải dài từ những cuộc thi học thuật đến các sự kiện thể thao." },
      { tag: "lý do thu hút", text: "Những cuộc thi này thường thu hút rất đông thí sinh, có lẽ vì chúng mang lại giải thưởng hấp dẫn và cho mọi người cơ hội thể hiện tài năng cũng như nhận được sự ghi nhận từ người khác." }
    ]
  },

  // 24. DIFFICULTIES IN LIFE
  difficulties_q1: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Một trong những thử thách lớn nhất cuộc đời tôi là tham dự kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "khó khăn & áp lực", text: "Tôi phải cạnh tranh với nhiều học sinh cả nước và cần khoảng 26/30 điểm để vào ngành đã chọn. Lúc đó tôi thấy rất căng thẳng và chịu nhiều áp lực." },
      { tag: "nỗ lực & kết quả", text: "Tuy nhiên, tôi đã học rất chăm chỉ và cố gắng hết sức để ôn thi. May mắn là cuối cùng công sức được đền đáp và tôi đã vào được đại học mơ ước." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Một trong những thử thách lớn nhất tôi từng đối mặt trong đời là tham dự kỳ thi tuyển sinh đại học quốc gia." },
      { tag: "mức độ cạnh tranh", text: "Đó là một trong những trải nghiệm cạnh tranh nhất tôi từng có vì phải thi đấu với rất nhiều học sinh cả nước, hơn nữa mức điểm chuẩn ngành tôi chọn khá cao, tầm 26/30." },
      { tag: "cảm xúc & nỗ lực", text: "Lúc đó tôi cảm thấy vô cùng căng thẳng và áp lực. Tuy nhiên, tôi đã dồn rất nhiều nỗ lực cho việc học và cố gắng hết mình để ôn thi." },
      { tag: "kết quả", text: "May mắn thay, tất cả sự chăm chỉ của tôi cuối cùng đã được đền đáp, và tôi đã trúng tuyển trường đại học nguyện vọng 1." }
    ]
  },
  difficulties_q2: {
    b1: [
      { tag: "bước 1 & 2", text: "Để vượt qua những khó khăn đó, tôi đặt ra mục tiêu rõ ràng cho bản thân và cố gắng hết sức để đạt được. Tôi dành phần lớn thời gian rảnh để ôn bài và làm đề luyện tập." },
      { tag: "bước 3 · chia nhỏ", text: "Tôi cũng chia mục tiêu lớn thành các mục tiêu nhỏ hơn và cố gắng chinh phục từng bước một." },
      { tag: "tác dụng & kết quả", text: "Điều này giúp tôi bớt căng thẳng và giữ vững động lực. May mắn là công sức cuối cùng được đền đáp và tôi đậu đại học mơ ước." }
    ],
    b2: [
      { tag: "bước 1 & 2", text: "Để vượt qua những khó khăn đó, tôi đặt ra những mục tiêu cụ thể cho bản thân và dồn nhiều công sức để hoàn thành. Tôi dành phần lớn thời gian rảnh ôn bài và làm đề luyện thi." },
      { tag: "bước 3 · chia nhỏ", text: "Bên cạnh đó, tôi cũng chia nhỏ mục tiêu cuối cùng thành các bước nhỏ vừa sức hơn và cố gắng hoàn thành từng bước một." },
      { tag: "tác dụng & kết quả", text: "Điều này giúp tôi tránh cảm giác quá tải hay kiệt sức. May mắn thay, mọi nỗ lực cuối cùng được đền đáp và tôi đã trúng tuyển nguyện vọng 1." }
    ]
  },
  difficulties_q3: {
    b1: [
      { tag: "trả lời & lý do 1", text: "Tôi thường nhờ một người bạn thân giúp đỡ khi gặp vấn đề. Anh ấy lớn tuổi hơn tôi và có nhiều kinh nghiệm sống hơn, nên có thể cho tôi lời khuyên hữu ích." },
      { tag: "lý do 2", text: "Anh ấy cũng là một người biết lắng nghe, nên tôi thấy thoải mái khi chia sẻ vấn đề của mình với anh." },
      { tag: "ví dụ thực tế", text: "Chẳng hạn, từng có lần tôi suýt chia tay bạn gái nên đã hỏi lời khuyên của anh ấy. Anh khuyên tôi bình tĩnh lại và giúp tôi giải quyết vấn đề." },
      { tag: "kết quả", text: "Nhờ có sự hỗ trợ của anh ấy, chúng tôi đã không chia tay." }
    ],
    b2: [
      { tag: "trả lời & lý do 1", text: "Tôi thường tìm đến một người bạn thân bất cứ khi nào gặp vấn đề. Anh ấy lớn hơn tôi vài tuổi và giàu kinh nghiệm sống hơn, nên có thể cho tôi những lời khuyên hữu ích." },
      { tag: "lý do 2", text: "Anh ấy cũng là người cực kỳ biết lắng nghe, điều đó cho phép tôi thoải mái chia sẻ suy nghĩ mà không sợ bị phán xét." },
      { tag: "ví dụ thực tế", text: "Chẳng hạn, từng có lúc tôi suýt chia tay bạn gái và không biết phải làm gì, nên tôi đã tìm đến anh nhờ tư vấn như giải pháp cuối cùng. Anh bảo tôi bình tĩnh, lắng nghe câu chuyện và cho tôi vài lời khuyên rất giá trị." },
      { tag: "kết quả", text: "Nhờ sự hỗ trợ của anh ấy, tôi đã xoay xở tránh được kịch bản tệ nhất." }
    ]
  },

  // 25. HAPPINESS
  happiness_q1: {
    b1: [
      { tag: "trả lời & lý do", text: "Không hẳn vậy. Tôi thường đặt mục tiêu cao cho bản thân, nên không phải lúc nào cũng dễ để tôi cảm thấy vui." },
      { tag: "ví dụ", text: "Chẳng hạn, hồi còn học cấp 3, tôi chọn một ngành đại học đòi hỏi mức điểm cao mới vào được, nên lúc đó tôi chịu rất nhiều áp lực." },
      { tag: "hướng thay đổi", text: "Đó là lý do tôi đang cố gắng trân trọng những gì mình có thay vì lúc nào cũng nghĩ về những điều mình chưa đạt được." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Không hẳn vậy. Tôi khá khắt khe với bản thân và có xu hướng đặt tiêu chuẩn cao cho hầu hết mọi việc mình làm." },
      { tag: "ví dụ", text: "Chẳng hạn, khi còn học cấp 3, tôi chọn một ngành đại học đòi hỏi điểm đầu vào khá cao, nên thời điểm đó tôi chịu rất nhiều áp lực." },
      { tag: "phân tích & thay đổi", text: "Tôi nghĩ việc kỳ vọng cao ở bản thân đôi khi khiến tôi khó thấy hài lòng với những gì mình đã đạt được. Vì thế tôi đang học cách trân trọng những gì mình đang có thay vì liên tục tập trung vào điều chưa đạt." }
    ]
  },
  happiness_q2: {
    b1: [
      { tag: "trả lời", text: "Tôi thường cảm thấy hạnh phúc khi đạt được những mục tiêu mình tự đặt ra." },
      { tag: "ví dụ · áp lực", text: "Chẳng hạn, hồi cấp 3 tôi tham gia kỳ thi tuyển sinh đại học quốc gia. Tôi thấy rất căng thẳng vì phải cạnh tranh với nhiều học sinh trên cả nước." },
      { tag: "nỗ lực & kết quả", text: "Tuy nhiên, tôi đã học rất chăm chỉ và cố gắng hết mình để ôn thi. May mắn là công sức cuối cùng được đền đáp và tôi đã đậu đại học mơ ước." },
      { tag: "cảm xúc", text: "Lúc đó tôi cảm thấy thật sự hạnh phúc và tự hào về bản thân." }
    ],
    b2: [
      { tag: "trả lời", text: "Tôi thường cảm thấy hạnh phúc khi xoay xở đạt được những mục tiêu mình tự đặt ra." },
      { tag: "ví dụ · áp lực", text: "Chẳng hạn, hồi còn học cấp 3, tôi tham dự kỳ thi tuyển sinh đại học quốc gia. Lúc đó tôi cảm thấy rất căng thẳng và chịu nhiều áp lực vì phải cạnh tranh với quá nhiều học sinh cả nước." },
      { tag: "nỗ lực & kết quả", text: "Tuy nhiên, tôi đã dồn rất nhiều công sức cho việc học và cố gắng hết mình ôn thi. May mắn thay, nỗ lực cuối cùng cũng được đền đáp và tôi trúng tuyển vào trường đại học nguyện vọng 1." },
      { tag: "cảm xúc", text: "Điều đó mang lại cho tôi một cảm giác thành tựu to lớn và khiến tôi thật sự vui sướng, tự hào về bản thân." }
    ]
  },
  happiness_q3: {
    b1: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi nghĩ giữ tinh thần tích cực rất quan trọng vì những suy nghĩ tiêu cực có thể khiến chúng ta căng thẳng và mệt mỏi." },
      { tag: "ví dụ · quá khứ", text: "Chẳng hạn, trước đây tôi thường đặt mục tiêu cao cho bản thân, nên chịu rất nhiều áp lực và thấy khó vui với những gì mình đã đạt được." },
      { tag: "thay đổi & lợi ích", text: "Tuy nhiên, giờ tôi đã học cách suy nghĩ tích cực và trân trọng những gì mình đang có. Điều này giúp tôi thấy thư giãn hơn và tận hưởng cuộc sống hơn." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi nghĩ việc giữ thái độ tích cực trong cuộc sống thật sự quan trọng vì liên tục tập trung vào điều tiêu cực có thể khiến ta kiệt sức và ảnh hưởng xấu đến sức khỏe tinh thần." },
      { tag: "ví dụ · quá khứ", text: "Chẳng hạn, trước đây tôi từng khá khắt khe với bản thân và hay đặt tiêu chuẩn cao cho hầu hết mọi thứ mình làm. Kết quả là tôi luôn ở trong trạng thái áp lực và khó thấy hài lòng với những gì mình đạt được." },
      { tag: "thay đổi & lợi ích", text: "Tuy nhiên, hiện nay tôi đã học cách nghĩ tích cực hơn và trân trọng những gì mình đang có sẵn. Điều này giúp tôi cảm thấy nhẹ nhõm hơn và tận hưởng cuộc sống nhiều hơn." }
    ]
  },

  // 26. YOUR MEMORIES
  memories_q1: {
    b1: [
      { tag: "trả lời", text: "Kỷ niệm tuổi thơ vui nhất của tôi là chuyến đi sở thú cùng gia đình năm tôi bảy tuổi." },
      { tag: "trải nghiệm", text: "Đó là một trải nghiệm thật sự thú vị vì tôi có cơ hội nhìn thấy nhiều loài động vật khác nhau như khỉ, hươu cao cổ và voi." },
      { tag: "điểm đặc biệt", text: "Tôi hiếm khi được thấy những loài vật này ngoài đời thực." },
      { tag: "thời tiết & cảm nhận", text: "Thời tiết hôm đó khô ráo và có nắng, nên chúng tôi đã có một khoảng thời gian thật sự tuyệt vời ở đó." }
    ],
    b2: [
      { tag: "trả lời", text: "Một trong những kỷ niệm tuổi thơ hạnh phúc nhất của tôi là lần tôi đi Thảo Cầm Viên cùng gia đình lúc lên bảy tuổi." },
      { tag: "trải nghiệm", text: "Đó là một trải nghiệm rất thú vị vì tôi có cơ hội ngắm nhìn nhiều loài động vật khác nhau mà hiếm khi có dịp thấy ngoài đời thực, chẳng hạn như khỉ, hươu cao cổ và voi." },
      { tag: "thời tiết & cảm nhận", text: "May mắn thay, thời tiết ngày hôm đó khô ráo và nắng đẹp, nên chúng tôi đã có khoảng thời gian thật tuyệt vời khi dạo quanh và ngắm các loài thú. Chúng tôi đã thật sự rất vui ở đó." }
    ]
  },
  memories_q2: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi thường giữ lại những món đồ gợi nhớ về các kỷ niệm đặc biệt." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi vẫn giữ một tấm ảnh chụp cùng gia đình khi chúng tôi đi sở thú ở TP. Hồ Chí Minh. Trong ảnh, gia đình tôi đang đứng cạnh một chú hươu cao cổ." },
      { tag: "cảm xúc", text: "Mỗi khi nhìn lại tấm ảnh đó, tôi cảm thấy thật sự hạnh phúc vì nó gợi nhắc về khoảng thời gian tuyệt vời tôi đã có bên gia đình." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi thường lưu giữ những món đồ gợi nhớ kỷ niệm đặc biệt vì chúng mang rất nhiều giá trị tinh thần đối với tôi." },
      { tag: "ví dụ", text: "Chẳng hạn, tôi vẫn giữ một bức ảnh chụp cùng gia đình khi chúng tôi ghé thăm Thảo Cầm Viên ở TP. Hồ Chí Minh. Đó là bức ảnh gia đình tôi đang đứng cạnh một trong những chú hươu cao cổ ở sở thú." },
      { tag: "cảm xúc", text: "Bất cứ khi nào ngắm lại bức ảnh ấy, tôi đều thấy rất vui vì nó gợi lại những ký ức về trải nghiệm tuyệt vời đó." }
    ]
  },
  memories_q3: {
    b1: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ việc nhớ cả những trải nghiệm tốt lẫn xấu từ quá khứ là rất quan trọng." },
      { tag: "kỷ niệm đẹp", text: "Những kỷ niệm vui có thể giúp chúng ta cảm thấy tích cực hơn và biết trân trọng những gì mình đang có." },
      { tag: "sai lầm quá khứ", text: "Bên cạnh đó, chúng ta có thể học hỏi từ sai lầm trong quá khứ và tránh lặp lại những sai lầm tương tự trong tương lai." },
      { tag: "kết luận", text: "Tôi nghĩ cả trải nghiệm tốt lẫn xấu đều giúp chúng ta trở thành những người tốt đẹp hơn." }
    ],
    b2: [
      { tag: "trả lời", text: "Có chứ, chắc chắn rồi. Tôi nghĩ việc ghi nhớ những trải nghiệm quá khứ — dù tốt hay xấu — thật sự rất quan trọng." },
      { tag: "kỷ niệm đẹp", text: "Khi nhìn lại những kỷ niệm vui vẻ, chúng ta có xu hướng cảm thấy tích cực hơn, và những ký ức này giúp ta trân trọng những gì mình đang có sẵn." },
      { tag: "sai lầm quá khứ", text: "Mặt khác, ghi nhớ những sai lầm đã qua cho phép chúng ta rút ra bài học và tránh mắc lại chúng trong tương lai." },
      { tag: "kết luận", text: "Tôi tin rằng cả trải nghiệm tốt lẫn xấu đều đóng vai trò quan trọng trong việc định hình con người chúng ta ngày hôm nay." }
    ]
  },

  // 27. MAKING PLANS
  making_plans_q1: {
    b1: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi thường đặt mục tiêu cao cho bản thân nên có nhiều điều tôi muốn đạt được. Đó là lý do tôi hay lập kế hoạch chi tiết để đạt mục tiêu." },
      { tag: "cách làm", text: "Tôi thường chia một mục tiêu lớn thành các mục tiêu nhỏ hơn và cố gắng hoàn thành từng bước một." },
      { tag: "lợi ích", text: "Điều này giúp tôi cảm thấy bớt căng thẳng và giữ được sự tập trung." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi khá khắt khe với bản thân nên có rất nhiều mục tiêu muốn chinh phục. Vì thế tôi có xu hướng lập kế hoạch chi tiết để giúp mình hoàn thành các mục tiêu tự đặt ra." },
      { tag: "cách làm", text: "Tôi thường chia nhỏ mỗi mục tiêu lớn thành các bước nhỏ vừa sức hơn và cố gắng hoàn thành từng bước một." },
      { tag: "lợi ích", text: "Điều này giúp tôi duy trì sự tập trung và động lực mà không cảm thấy quá tải hay kiệt sức." }
    ]
  },
  making_plans_q2: {
    b1: [
      { tag: "trả lời & bối cảnh", text: "Có, tôi từng làm vậy rồi. Tuần trước, tôi đang dự định đi uống cà phê với bạn bè." },
      { tag: "sự cố thời tiết", text: "Lúc đó trời đang nắng, nhưng vài phút sau bất ngờ đổ mưa rất to. Tôi không muốn bị ướt nên đã phải hủy kế hoạch với bạn vào phút chót." },
      { tag: "cảm xúc", text: "Tôi cảm thấy khá thất vọng." }
    ],
    b2: [
      { tag: "trả lời & bối cảnh", text: "Có, tôi từng gặp rồi. Thực tế là ngay tuần trước thôi, tôi đang dự định ra ngoài uống cà phê với bạn bè." },
      { tag: "sự cố thời tiết", text: "Lúc ấy trời còn nắng, nhưng chỉ vài phút sau lại đổ cơn mưa rào bất chợt. Tôi không muốn bị mắc mưa và ướt sũng hoàn toàn, nên đành phải hủy kế hoạch với bạn vào phút chót." },
      { tag: "cảm xúc", text: "Tôi thấy điều đó khá đáng thất vọng vì tôi đã thật sự rất mong chờ được dành thời gian bên họ." }
    ]
  },
  making_plans_q3: {
    b1: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi nghĩ lập kế hoạch trước rất quan trọng vì nó giúp chúng ta đạt mục tiêu dễ dàng hơn." },
      { tag: "lợi ích 1", text: "Khi có một kế hoạch rõ ràng, ta biết chính xác mình cần làm gì." },
      { tag: "lợi ích 2", text: "Chúng ta cũng có thể chia mục tiêu lớn thành các mục tiêu nhỏ hơn và hoàn thành từng bước một." },
      { tag: "kết quả", text: "Điều này giúp chúng ta giữ tập trung và có động lực mà không cảm thấy quá căng thẳng." }
    ],
    b2: [
      { tag: "trả lời & lý do", text: "Có chứ, chắc chắn rồi. Tôi nghĩ việc lên kế hoạch trước thật sự rất quan trọng vì nó giúp chúng ta đạt được những mục tiêu tự đặt ra dễ dàng hơn nhiều." },
      { tag: "lợi ích 1", text: "Khi có kế hoạch chi tiết, ta biết chính xác mình cần phải làm những gì." },
      { tag: "lợi ích 2", text: "Bên cạnh đó, chúng ta có thể chia nhỏ mục tiêu thành các bước nhỏ vừa sức hơn và cố gắng hoàn thành từng bước một." },
      { tag: "kết quả", text: "Điều này giúp ta duy trì sự tập trung và động lực mà không cảm thấy quá tải hay kiệt sức." }
    ]
  }
};

(function attachPart1VietnameseStories() {
  const map = window.PART1_VIETNAMESE_STORIES || {};
  (window.SPEAKING_TOPICS || []).forEach(t => {
    (t.questions || []).forEach(q => {
      const entry = map[q.id];
      if (!entry || !q.levels) return;
      if (q.levels.b1 && Array.isArray(entry.b1)) q.levels.b1.vietnameseStory = entry.b1;
      if (q.levels.b2 && Array.isArray(entry.b2)) q.levels.b2.vietnameseStory = entry.b2;
    });
  });
})();

// ============================================================================
// LỖI CẦN TRÁNH TÁCH RIÊNG THEO LEVEL B1 & B2 (60 CÂU · 20 CHỦ ĐỀ HOÀN THIỆN)
// ============================================================================
window.PART1_LEVEL_PITFALLS = {
  // 01. TRAVELLING
  travelling_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'enjoyable' (/ɪnˈdʒɔɪəbl/ — nhấn âm 2), 'choice' (/tʃɔɪs/ — âm cuối /s/) và hay nuốt đuôi /s/, /z/ ở 'friends', 'places', 'photos', 'problems'.",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('prefer travelling with friends', tránh 'prefer travel') và giữ động từ to be số ít khi cụm V-ing làm chủ ngữ ('travelling with friends is a better choice').",
      "Ngữ pháp: Dùng câu điều kiện loại 1 với Hiện tại đơn ở mệnh đề 'if' ('if we have any problems during the trip, we can help each other')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'transportation' (/ˌtrænspərˈteɪʃn/ — nhấn âm 3) và hay bỏ âm cuối ở 'experiences' (/ɪkˈspɪriənsɪz/), 'costs' (/kɒsts/).",
      "Ngữ pháp: Dùng V-ing sau cả 'prefer' và 'enjoy' ('prefer travelling', 'enjoy sharing new experiences') và giữ to be số ít sau cụm V-ing làm chủ ngữ ('travelling with friends is a better choice').",
      "Ngữ pháp: Giữ đúng dạng số nhiều ở các danh từ đếm được ('new places', 'different kinds of local food', 'travel costs', 'hotel rooms')."
    ]
  },
  travelling_q2: {
    b1: [
      "Phát âm: Hay đọc sai 'clothes' (/kloʊðz/ — 1 âm tiết, không đọc 2 âm), 'medicines' (/ˈmedɪsnz/), 'charged' (/tʃɑːrdʒd/ — đuôi /d/) và 'directions' (/dəˈrekʃnz/).",
      "Ngữ pháp: Dùng V-ing sau giới từ 'Before' ('Before going on a trip', tránh 'Before go'); dùng cấu trúc bị động 'is fully charged' (tránh 'is full charge').",
      "Ngữ pháp: Giữ 'to V' chỉ mục đích sau 'need it' ('need it to take photos and find directions') và không bỏ '-s' ở 'personal items', 'basic medicines'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'toiletries' (/ˈtɔɪlətriz/), 'documents' (/ˈdɑːkjumənts/ — nhấn âm 1), 'advance' (/ədˈvæns/ — nhấn âm 2) và 'charged' (/tʃɑːrdʒd/).",
      "Ngữ pháp: Nhớ giới từ 'in' trong cụm 'in advance' (đặt trước) và dùng 'make sure + mệnh đề' ('make sure I don't forget anything important', 'make sure my phone is fully charged').",
      "Ngữ pháp: Sau tính từ bất định 'anything', tính từ đứng sau ('anything important', không nói 'important anything') và dùng 'plan some places to visit'."
    ]
  },
  travelling_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'season' (/ˈsiːzn/ — âm /z/), 'hometown' (/ˈhoʊmtaʊn/), 'easier' (/ˈiːziər/) và 'activities' (/ækˈtɪvətiz/ — nhấn âm 2).",
      "Ngữ pháp: Luôn có mạo từ 'the' trước mùa cụ thể và so sánh nhất ('the dry season is the best time to travel in my hometown').",
      "Ngữ pháp: Dùng cấu trúc 'it's easier to + V' ('it's easier to visit different places and enjoy outdoor activities', không thêm 'to' trước động từ thứ hai nếu đã nối bằng 'and')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'tourists' (/ˈtʊrɪsts/ — cụm cuối /sts/), 'floating' (/ˈfloʊtɪŋ/), 'worrying' (/ˈwɜːriɪŋ/) và 'outdoor' (/ˈaʊtdɔːr/).",
      "Ngữ pháp: Với danh từ không đếm được 'rain' phải dùng 'there isn't much rain' (không dùng 'aren't many rain'); giữ V-ing sau giới từ 'without' ('without worrying too much about heavy rain').",
      "Ngữ pháp: Giữ đủ giới từ 'about' sau 'worrying' và chia động từ nguyên mẫu sau 'can' ('can visit floating markets and try local food')."
    ]
  },

  // 02. TRIPS
  trips_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'sightseeing' (/ˈsaɪtsiːɪŋ/) và 'explore' (/ɪkˈsplɔːr/).",
      "Ngữ pháp: Dùng V-ing sau 'enjoy' ('enjoy going on trips', tránh 'enjoy to go') và giữ 'to V' sau 'have a chance' ('have a chance to explore new places, go sightseeing, and spend time').",
      "Ngữ pháp: Giữ đúng cụm 'go on trips' (không nói 'go trips') và 'take a break from my daily routine' (có giới từ 'from')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'recharge' (/ˌriːˈtʃɑːrdʒ/), 'attractions' (/əˈtrækʃnz/ — nhấn âm 2) và 'memories' (/ˈmeməriz/).",
      "Ngữ pháp: Dùng V-ing sau 'be really into' và 'enjoy' ('I'm really into travelling', 'I enjoy exploring..., trying..., and visiting...'); sau 'help + O' dùng V nguyên mẫu ('helps me take a break ... and recharge').",
      "Ngữ pháp: Cụm V-ing làm chủ ngữ chia động từ số ít ('travelling with friends gives us a chance to create wonderful memories')."
    ]
  },
  trips_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'planning' (/ˈplænɪŋ/), 'future' (/ˈfjuːtʃər/ — âm /tʃ/), 'weather' (/ˈweðər/ — âm /ð/) và 'forward' (/ˈfɔːrwərd/).",
      "Ngữ pháp: Dùng 'be planning to + V' cho dự định tương lai ('I'm planning to visit Da Lat') và 'want to + V' nối 3 động từ ('want to enjoy..., visit..., and try...').",
      "Ngữ pháp: Nhớ giới từ 'to' trong cụm 'look forward to it' (mong chờ điều đó, không bỏ 'to')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'actually' (/ˈæktʃuəli/), 'detailed' (/ˈdiːteɪld/), 'attractions' (/əˈtrækʃnz/), 'opportunity' (/ˌɑːpərˈtuːnəti/ — nhấn âm 3) và 'quality' (/ˈkwɒləti/).",
      "Ngữ pháp: Dùng Hiện tại hoàn thành với 'yet' trong câu phủ định ('We haven't made any detailed plans yet') và 'would love to + V' ('we'd love to visit...').",
      "Ngữ pháp: Dùng cấu trúc 'a great opportunity for + O + to V' ('a great opportunity for us to relax and spend quality time together')."
    ]
  },
  trips_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'natural' (/ˈnætʃrəl/ — 2–3 âm tiết, âm /tʃ/), 'scenery' (/ˈsiːnəri/ — nhấn âm 1), 'especially' (/ɪˈspeʃəli/) và 'mountains' (/ˈmaʊntnz/).",
      "Ngữ pháp: 'scenery' và 'fresh air' là danh từ không đếm được nên không thêm '-s' hay 'a' ('beautiful natural scenery', 'the fresh air').",
      "Ngữ pháp: Giữ dạng song song V-ing sau 'like' ('spending time outdoors, taking photos, and enjoying the fresh air') và dùng 'These trips help me relax' (chủ ngữ số nhiều → 'help')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'scenery' (/ˈsiːnəri/), 'surrounded' (/səˈraʊndɪd/ — đuôi /ɪd/), 'relaxed' (/rɪˈlækst/ — đuôi /t/) và 'recharge' (/ˌriːˈtʃɑːrdʒ/).",
      "Ngữ pháp: Dùng bị động V-ing sau 'love' ('love being surrounded by beautiful scenery', tránh 'love surrounding by') và dùng 'feel relaxed' (tính từ '-ed' cho cảm xúc người).",
      "Ngữ pháp: Sau 'enjoy' giữ chuỗi V-ing song song ('swimming, taking photos, and exploring local attractions') và dùng 'a great way to + V' ('a great way to recharge my energy')."
    ]
  },

  // 03. SEASONS
  seasons_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'seasons' (/ˈsiːznz/ — âm /z/), 'north' (/nɔːrθ/ — âm /θ/), 'south' (/saʊθ/ — âm /θ/) và 'familiar' (/fəˈmɪliər/ — nhấn âm 2).",
      "Ngữ pháp: Chia đúng 'There are' trước danh từ số nhiều ('There are four seasons in the north of Vietnam') và giữ mạo từ 'the' trước vùng miền ('the north', 'the south').",
      "Ngữ pháp: Nhớ giới từ 'with' sau 'familiar' ('I'm more familiar with these two seasons', tránh 'familiar to' khi nói quen thuộc với sự vật)."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'depends' (/dɪˈpendz/), 'autumn' (/ˈɔːtəm/ — âm 'n' cuối câm), 'mainly' (/ˈmeɪnli/) và 'during' (/ˈdʊrɪŋ/).",
      "Ngữ pháp: Luôn chia động từ số ít 'It depends on where you live' (không quên '-s' và giới từ 'on'); giữ trật tự trần thuật sau 'where' ('where you live', không đảo ngữ).",
      "Ngữ pháp: Dùng chủ ngữ giả 'it' kèm động từ chia '-s' khi nói về mưa ('it rains more during the rainy season', tránh 'it rain more')."
    ]
  },
  seasons_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'favorite' (/ˈfeɪvərɪt/), 'season' (/ˈsiːzn/), 'different' (/ˈdɪfrənt/) và 'worry' (/ˈwɜːri/).",
      "Ngữ pháp: Với danh từ không đếm được 'rain' dùng 'there isn't much rain' (tránh 'there aren't many rain'); dùng V-ing sau 'worry about' ('worry about getting wet').",
      "Ngữ pháp: Dùng 'don't have to + V nguyên mẫu' ('don't have to worry about...') và giữ 'can + V' song song ('can go out ... or travel to different places')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'favorite' (/ˈfeɪvərɪt/), 'often' (/ˈɔːfn/ — âm 't' thường câm), 'outdoor' (/ˈaʊtdɔːr/) và 'sudden' (/ˈsʌdn/).",
      "Ngữ pháp: Dùng cấu trúc 'find it + adj + to V' ('I find it easier to make plans with my friends', không quên tân ngữ giả 'it').",
      "Ngữ pháp: Giữ đúng cụm 'take part in outdoor activities' (đủ 3 từ 'take part in') và 'worry too much about sudden rain'."
    ]
  },
  seasons_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'especially' (/ɪˈspeʃəli/ — nhấn âm 2), 'south' (/saʊθ/ — âm /θ/), 'tourists' (/ˈtʊrɪsts/) và 'activities' (/ækˈtɪvətiz/).",
      "Ngữ pháp: Dùng mạo từ 'the' trước tên mùa, so sánh nhất và vùng miền ('the dry season', 'the best time to visit Vietnam', 'the south').",
      "Ngữ pháp: Sau 'can' giữ động từ nguyên mẫu song song ('tourists can visit different places and enjoy outdoor activities')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'southern' (/ˈsʌðərn/ — vần /ʌ/, KHÔNG đọc 'sao-thần'), 'sightseeing' (/ˈsaɪtsiːɪŋ/), 'tourists' (/ˈtʊrɪsts/) và 'worrying' (/ˈwɜːriɪŋ/).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which is + adj' để chỉ cả mệnh đề trước (', which is great for sightseeing', tránh dùng ', that is').",
      "Ngữ pháp: Nhớ mạo từ 'the' trước 'Mekong Delta' và dùng V-ing sau 'without' ('without worrying too much about sudden rain')."
    ]
  },

  // 04. WEATHER
  weather_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'unpredictable' (/ˌʌnprɪˈdɪktəbl/ — nhấn âm 3), 'suddenly' (/ˈsʌdnli/), 'caught' (/kɔːt/) và 'afterwards' (/ˈæftərwərdz/).",
      "Ngữ pháp: Không giữ từ 'like' khi trả lời 'What is the weather like?' (đúng: 'It's quite unpredictable', sai: 'It is like unpredictable'); dùng 'get caught in the rain' và 'get wet'.",
      "Ngữ pháp: Dùng tính từ 'sick' sau 'get' ('might get sick afterwards', không dùng danh từ 'sickness') và giữ nguyên mẫu sau 'can / might'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'unpredictable' (/ˌʌnprɪˈdɪktəbl/ — nhấn âm 3), 'showers' (/ˈʃaʊərz/), 'earlier' (/ˈɜːrliər/), 'soaked' (/soʊkt/ — 1 âm tiết, đuôi /t/) và 'afterwards' (/ˈæftərwərdz/).",
      "Ngữ pháp: Chia động từ số ít sau chủ ngữ không đếm được 'the sudden rain' ('catches me off guard'); dùng 'get + V3' cho bị động ('get completely soaked').",
      "Ngữ pháp: Kết hợp Hiện tại hoàn thành 'when it's been sunny just a few minutes earlier' để nhấn mạnh trời mới vừa nắng ngay trước đó."
    ]
  },
  weather_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'comfortable' (/ˈkʌmftəbl/ — chỉ đọc 3 âm tiết), 'outdoor' (/ˈaʊtdɔːr/), 'activities' (/ækˈtɪvətiz/) và 'worrying' (/ˈwɜːriɪŋ/).",
      "Ngữ pháp: Sau giới từ 'without' phải dùng V-ing ('without worrying about rain', tránh 'without worry'); dùng đúng 'go on a trip' (không bỏ 'on').",
      "Ngữ pháp: Giữ giới từ 'for' trong 'great for outdoor activities' và dùng 'can + V nguyên mẫu' ('can hang out with my friends or go on a trip')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'especially' (/ɪˈspeʃəli/ — nhấn âm 2), 'worrying' (/ˈwɜːriɪŋ/), 'enjoyable' (/ɪnˈdʒɔɪəbl/ — nhấn âm 2) và 'outdoor' (/ˈaʊtdɔːr/).",
      "Ngữ pháp: Đặt 'the most' ở cuối mệnh đề ('I enjoy cool and dry weather the most') và dùng V-ing sau 'without' ('without worrying about heavy rain').",
      "Ngữ pháp: Dùng 'make + O + tính từ so sánh hơn' ('makes outdoor activities much more enjoyable', tránh thêm 'to be')."
    ]
  },
  weather_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'activities' (/ækˈtɪvətiz/), 'however' (/haʊˈevər/) và 'difficult' (/ˈdɪfɪkəlt/).",
      "Ngữ pháp: Dùng 'can + V nguyên mẫu' song song ('can go outside and do many activities', 'can hang out ... or go on a trip').",
      "Ngữ pháp: Dùng cấu trúc 'it's + adj + to V' ('it's difficult to go outside', tránh bỏ chủ ngữ giả 'it')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'energetic' (/ˌenərˈdʒetɪk/ — nhấn âm 3), 'heavily' (/ˈhevɪli/), 'annoying' (/əˈnɔɪɪŋ/) và 'inconvenient' (/ˌɪnkənˈviːniənt/ — nhấn âm 3).",
      "Ngữ pháp: Dùng 'has a big impact on + N' ('has a big impact on both my mood and daily activities') và trạng từ 'heavily' sau động từ 'rains' ('when it rains heavily', tránh 'rains heavy').",
      "Ngữ pháp: Dùng 'find it + adj' ('I find it quite annoying and inconvenient') và giữ V nguyên mẫu sau 'can't / have to' ('can't go outside and have to change my plans')."
    ]
  },

  // 05. AI TOOLS
  ai_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'applications' (/ˌæplɪˈkeɪʃnz/ — nhấn âm 3), 'almost' (/ˈɔːlmoʊst/) và 'useful' (/ˈjuːsfl/ — âm /s/, không đọc /z/).",
      "Ngữ pháp: Dùng 'use it to + V nguyên mẫu' ('use it to ask anything I want and help me with my study'); giữ giới từ 'with' trong 'help me with my study'.",
      "Ngữ pháp: Sau 'like' khi nêu ví dụ không chia động từ ('AI applications like ChatGPT') và không thêm '-s' vào 'every day'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'difficulty' (/ˈdɪfɪkəlti/ — nhấn âm 1), 'expression' (/ɪkˈspreʃn/ — nhấn âm 2) và 'convenient' (/kənˈviːniənt/ — nhấn âm 2).",
      "Ngữ pháp: Dùng V-ing sau 'have difficulty' ('have difficulty understanding an English expression', tránh 'difficulty to understand') và 'ask + O + to V' ('ask ChatGPT to explain it and give me some examples').",
      "Ngữ pháp: Chia động từ số ít sau 'it' ('helps me', 'saves me a lot of time and makes learning more convenient')."
    ]
  },
  ai_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'helpful' (/ˈhelpfl/), 'install' (/ɪnˈstɔːl/ — nhấn âm 2, âm cuối /l/) và 'application' (/ˌæplɪˈkeɪʃn/ — nhấn âm 3).",
      "Ngữ pháp: Câu hỏi dùng 'them' nên trả lời thống nhất bằng số nhiều ('I use them because they are helpful and easy to use').",
      "Ngữ pháp: Giữ giới từ 'in' trong 'type in' và 'on' trong 'on my phone' ('install the ChatGPT application on my phone, and type in anything that I'd like to ask')."
    ],
    b2: [
      "Phát âm: Chú ý âm 'h' câm ở 'hours' (/ˈaʊərz/), nhấn đúng trọng âm 'immediately' (/ɪˈmiːdiətli/ — âm 2), 'information' (/ˌɪnfərˈmeɪʃn/) và 'unavailable' (/ˌʌnəˈveɪləbl/ — âm 3).",
      "Ngữ pháp: Sau 'Instead of' dùng V-ing ('Instead of spending hours searching for information'); không quên giới từ 'for' trong 'searching for information'.",
      "Ngữ pháp: Dùng cấu trúc danh ngữ dẫn lý do ('the main reason is that...', 'Another reason is that...') và chia đúng 'they save me a lot of time'."
    ]
  },
  ai_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'popular' (/ˈpɑːpjələr/ — nhấn âm 1), 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'explain' (/ɪkˈspleɪn/) và âm /k/ cuối 'homework' (/ˈhoʊmwɜːrk/).",
      "Ngữ pháp: 'AI' là chủ ngữ số ít ('AI is very popular') và 'homework' là danh từ không đếm được (không nói 'homeworks').",
      "Ngữ pháp: Dùng V nguyên mẫu sau 'help + O' ('help me do homework', tránh 'help me doing homework') và 'use ... to + V' ('use ChatGPT or Gemini to explain...')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'technology' (/tekˈnɑːlədʒi/ — nhấn âm 2), 'especially' (/ɪˈspeʃəli/), 'realise' (/ˈriːəlaɪz/) và 'office' (/ˈɔːfɪs/).",
      "Ngữ pháp: Dùng Hiện tại hoàn thành cho xu hướng đang phát triển ('AI has become quite popular in Vietnam') và Hiện tại tiếp diễn cho sự thay đổi dần ('more and more people are starting to realise').",
      "Ngữ pháp: Giữ trật tự trần thuật sau 'how useful' ('how useful this technology can be', không đảo ngữ) và dùng số nhiều ở 'many students', 'teachers', 'office workers'."
    ]
  },

  // 06. MOBILE PHONES
  phone_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'mobile' (/ˈmoʊbl/), 'touch' (/tʌtʃ/ — vần /ʌ/), 'information' (/ˌɪnfərˈmeɪʃn/ — nhấn âm 3) và 'relax' (/rɪˈlæks/).",
      "Ngữ pháp: 'information' là danh từ không đếm được (không thêm '-s', không dùng 'an') và phải đi với giới từ 'for' ('search for information').",
      "Ngữ pháp: Giữ động từ nguyên mẫu sau 'helps me' và 'use it to' ('helps me stay in touch', 'use it to search..., study..., and relax')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'basis' (/ˈbeɪsɪs/ — âm cuối /s/), 'entertainment' (/ˌentərˈteɪnmənt/ — nhấn âm 3) và 'convenient' (/kənˈviːniənt/).",
      "Ngữ pháp: Chia động từ số ít sau 'it' ('plays an important role', 'helps me stay in touch'); dùng V-ing/danh từ sau giới từ 'for' ('for studying, working, and entertainment').",
      "Ngữ pháp: Giữ đúng cấu trúc 'find it + adj' ('so I find it really convenient') và mạo từ 'a' trong 'on a daily basis'."
    ]
  },
  phone_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'entertainment' (/ˌentərˈteɪnmənt/ — nhấn âm 3), 'especially' (/ɪˈspeʃəli/), 'tired' (/ˈtaɪərd/) và 'relax' (/rɪˈlæks/).",
      "Ngữ pháp: Dùng giới từ 'for' chỉ mục đích ('use my phone for entertainment') và giới từ 'on' trước tên nền tảng ('on YouTube and TikTok', tránh 'in YouTube').",
      "Ngữ pháp: Dùng V-ing sau 'after' ('after studying') và cấu trúc 'a good way for + O + to V' ('a good way for me to relax')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'vocabulary' (/voʊˈkæbjəleri/ — nhấn âm 2), 'listening' (/ˈlɪsnɪŋ/ — âm 't' câm), 'source' (/sɔːrs/ — âm cuối /s/) và 'entertainment' (/ˌentərˈteɪnmənt/).",
      "Ngữ pháp: Giữ số nhiều ở 'listening skills', 'funny videos', nhưng không thêm '-s' vào danh từ không đếm được 'vocabulary'; dùng giới từ 'on' ('on YouTube', 'on TikTok').",
      "Ngữ pháp: Dùng cấu trúc song song 'both ... and ...' ('both a learning tool and a source of entertainment') và 'to V' chỉ mục đích ('to improve... and learn...')."
    ]
  },
  phone_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'hours' (/ˈaʊərz/ — âm 'h' câm), 'social' (/ˈsoʊʃl/), 'media' (/ˈmiːdiə/), 'result' (/rɪˈzʌlt/ — nhấn âm 2) và 'outdoor' (/ˈaʊtdɔːr/).",
      "Ngữ pháp: Dùng V-ing sau 'spend + thời gian' ('spend hours using their phones', 'spend more time doing other things', tránh 'spend time to do').",
      "Ngữ pháp: Dùng 'less' trước danh từ không đếm được 'time' ('have less time for outdoor activities or talking with their family') và giữ nguyên mẫu sau 'should'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'extent' (/ɪkˈstent/ — nhấn âm 2), 'several' (/ˈsevrəl/), 'scrolling' (/ˈskroʊlɪŋ/), 'attention' (/əˈtenʃn/) và 'manage' (/ˈmænɪdʒ/).",
      "Ngữ pháp: Dùng V-ing sau 'spend + thời gian' ('spend several hours a day scrolling through social media or watching short videos') và giới từ 'to' trong 'pay less attention to'.",
      "Ngữ pháp: Dùng đại từ phản thân số nhiều 'themselves' khớp với 'mobile phones' ('mobile phones are bad themselves') và 'learn to + V' ('learn to manage our screen time')."
    ]
  },

  // 07. EMAIL
  email_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'usually' (/ˈjuːʒuəli/), 'twice' (/twaɪs/ — âm cuối /s/), 'especially' (/ɪˈspeʃəli/) và 'messages' (/ˈmesɪdʒɪz/ — 3 âm tiết).",
      "Ngữ pháp: Dùng 'once or twice a day' (có mạo từ 'a', không nói 'one or two times day') và giữ 'want to make sure + mệnh đề' ('I want to make sure I don't miss any important messages').",
      "Ngữ pháp: Dùng 'any' trong câu phủ định ('don't miss any important messages') và không quên '-s' ở 'messages', 'teachers'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'mainly' (/ˈmeɪnli/), 'deadlines' (/ˈdedlaɪnz/), 'announcements' (/əˈnaʊnsmənts/ — nhấn âm 2) và 'communicate' (/kəˈmjuːnɪkeɪt/ — nhấn âm 2).",
      "Ngữ pháp: Dùng 'there are' với danh từ số nhiều ('see if there are any new messages'), nhưng giữ 'information' không đếm được ('any important information', không thêm '-s').",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('prefer using messaging apps to communicate with my friends') và không bỏ giới từ 'with' sau 'communicate'."
    ]
  },
  email_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'prefer' (/prɪˈfɜːr/ — nhấn âm 2), 'messaging' (/ˈmesɪdʒɪŋ/), 'easier' (/ˈiːziər/) và 'reply' (/rɪˈplaɪ/ — nhấn âm 2).",
      "Ngữ pháp: Dùng dạng so sánh hơn đúng của tính từ ngắn ('faster and easier to use', tránh nói 'more fast / more easy').",
      "Ngữ pháp: Dùng 'can + V nguyên mẫu' song song ('can send a message ... and get a reply right away') và 'to + V' chỉ mục đích ('to stay in touch with my friends')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'communication' (/kəˌmjuːnɪˈkeɪʃn/ — nhấn âm 4), 'effort' (/ˈefərt/), 'suitable' (/ˈsuːtəbl/ — vần /uː/) và 'situation' (/ˌsɪtʃuˈeɪʃn/).",
      "Ngữ pháp: Giữ đúng giới từ 'for' trong 'suitable for formal communication' và 'applying for a job', giới từ 'on' trong 'depending on the situation'.",
      "Ngữ pháp: Dùng V-ing sau 'such as' khi liệt kê hành động ('such as contacting teachers or applying for a job') và giữ danh từ không đếm được 'effort' đi với 'much' ('without much effort')."
    ]
  },
  email_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'receive' (/rɪˈsiːv/ — nhấn âm 2), 'services' (/ˈsɜːrvɪsɪz/), 'university' (/ˌjuːnɪˈvɜːrsəti/) và 'announcements' (/əˈnaʊnsmənts/).",
      "Ngữ pháp: Nhớ dùng số nhiều cho các danh từ chung ('receive emails', 'online services', 'important announcements', 'school activities').",
      "Ngữ pháp: Dùng giới từ 'about' để nói về nội dung email ('emails about my studies', 'emails from my university about important announcements')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'related' (/rɪˈleɪtɪd/ — đuôi /ɪd/), 'schedule' (/ˈskedʒuːl/), 'confirmation' (/ˌkɑːnfərˈmeɪʃn/ — nhấn âm 3) và 'register' (/ˈredʒɪstər/ — âm /dʒ/).",
      "Ngữ pháp: Giữ đúng giới từ 'to' trong 'are related to my studies' và giới từ 'for' trong 'register for an online account' (tránh bỏ thiếu giới từ).",
      "Ngữ pháp: Chia động từ số nhiều 'are' khớp với chủ ngữ số nhiều 'Most of the emails I receive' và giữ '-s' ở 'announcements', 'important dates', 'changes', 'confirmation emails'."
    ]
  },

  // 08. ADVERTISING
  ads_q1: {
    b1: [
      "Phát âm: Dễ nhấn sai trọng âm ở 'advertisements' (/ˌædvərˈtaɪzmənts/ hoặc /ədˈvɜːrtɪsmənts/), 'annoying' (/əˈnɔɪɪŋ/) và 'frequently' (/ˈfriːkwəntli/).",
      "Ngữ pháp: Dùng tính từ đuôi '-ing' cho vật gây cảm giác ('interesting', 'can be annoying', tránh nói 'ads are annoyed').",
      "Ngữ pháp: Dùng 'Some ... others ...' để đối chiếu hai nhóm quảng cáo và giữ đại từ số nhiều 'them' ('skip them')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'advertisements' (/ˌædvərˈtaɪzmənts/), 'platforms' (/ˈplætfɔːrmz/), 'discounts' (/ˈdɪskaʊnts/) và 'interrupt' (/ˌɪntəˈrʌpt/ — nhấn âm 3).",
      "Ngữ pháp: Dùng cấu trúc 'find + O + adj đuôi -ing' ('find them annoying', tránh 'find them annoyed') và cụm động từ 'come across' không thêm giới từ khác.",
      "Ngữ pháp: Giữ đúng dạng số nhiều ở 'advertisements', 'social media platforms', 'interesting products', 'special discounts' và dùng Hiện tại tiếp diễn trong 'the videos I'm watching'."
    ]
  },
  ads_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'advertisements' (/ˌædvərˈtaɪzmənts/), 'especially' (/ɪˈspeʃəli/), 'walking' (/ˈwɔːkɪŋ/ — âm 'l' câm) và 'malls' (/mɔːlz/).",
      "Ngữ pháp: Dùng đúng giới từ 'on social media' (tránh 'in social media') và rút gọn mệnh đề thời gian bằng V-ing ('when watching YouTube videos or walking around shopping malls').",
      "Ngữ pháp: Giữ dạng số nhiều ở 'advertisements', 'YouTube videos', 'shopping malls'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'platforms' (/ˈplætfɔːrmz/), 'clothes' (/kloʊðz/ — 1 âm tiết), 'electronic' (/ɪˌlekˈtrɑːnɪk/ — nhấn âm 3) và 'billboards' (/ˈbɪlbɔːrdz/ — đuôi /dz/).",
      "Ngữ pháp: Dùng đúng giới từ theo ngữ cảnh: 'on social media platforms and websites', 'advertisements for clothes...', 'along the streets', 'in shopping malls'.",
      "Ngữ pháp: Giữ nguyên mẫu song song sau 'when I' ('when I watch YouTube videos or scroll through TikTok') và không bỏ '-s' ở 'websites', 'electronic products', 'large billboards'."
    ]
  },
  ads_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'advertisement' (/ˌædvərˈtaɪzmənt/), 'looked' (/lʊkt/ — đuôi /t/), 'quality' (/ˈkwɒləti/) và 'purchase' (/ˈpɜːrtʃəs/).",
      "Ngữ pháp: Dùng V-ing sau 'remember' (nhớ chuyện đã xảy ra) và sau 'after' ('remember buying a pair of shoes after seeing an advertisement').",
      "Ngữ pháp: Giữ toàn bộ động từ kể chuyện ở Quá khứ đơn ('looked', 'were on sale', 'was quite good', 'was happy with my purchase') và dùng 'they / were' khớp với 'shoes'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'headphones' (/ˈhedfoʊnz/), 'features' (/ˈfiːtʃərz/), 'fortunately' (/ˈfɔːrtʃənətli/) và 'decision' (/dɪˈsɪʒn/).",
      "Ngữ pháp: Dùng 'There was a time when + Quá khứ đơn' để mở đầu câu chuyện quá khứ và giữ Quá khứ đơn nhất quán ('bought', 'showed', 'offered', 'became', 'decided', 'worked', 'didn't regret').",
      "Ngữ pháp: Dùng V-ing sau 'After' ('After checking a few customer reviews'), giới từ 'in' trong 'became interested in' và đại từ số nhiều 'them / they' khớp với 'headphones'."
    ]
  },

  // 09. YOUR BIGGEST ACHIEVEMENT
  achievement_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'achievement' (/əˈtʃiːvmənt/ — nhấn âm 2), 'graduating' (/ˈɡrædʒueɪtɪŋ/ — âm /dʒ/), 'university' (/ˌjuːnɪˈvɜːrsəti/) và 'degree' (/dɪˈɡriː/ — nhấn âm 2).",
      "Ngữ pháp: Sau 'My biggest achievement is...' khi nói một hành động phải dùng V-ing ('is graduating from university', tránh 'is graduate').",
      "Ngữ pháp: Dùng Quá khứ đơn cho nỗ lực đã qua ('because I worked very hard for it') và 'help + O + V nguyên mẫu' ('will help me find a good job')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'achievement' (/əˈtʃiːvmənt/), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3), 'bachelor's' (/ˈbætʃələrz/ — 3 âm tiết) và 'career' (/kəˈrɪr/ — nhấn âm 2).",
      "Ngữ pháp: Dùng V-ing sau 'is' ('is graduating from university'); chia động từ số nhiều 'have' cho chủ ngữ ghép nối bằng 'and' ('all my hard work and effort have finally paid off').",
      "Ngữ pháp: Giữ sở hữu cách ở 'my bachelor's degree' và nối hai động từ nguyên mẫu sau 'help me' ('help me find a well-paid job and build a successful career')."
    ]
  },
  achievement_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'relieved' (/rɪˈliːvd/ — âm cuối /d/), 'bachelor's' (/ˈbætʃələrz/), 'degree' (/dɪˈɡriː/) và 'grades' (/ɡreɪdz/).",
      "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('How did you feel...?') nên toàn bộ động từ phải chia quá khứ ('felt', 'was', 'got', 'knew', 'was', tránh trộn Hiện tại đơn).",
      "Ngữ pháp: Dùng Quá khứ hoàn thành 'had paid off' cho hành động hoàn tất trước lúc đó và dùng tính từ 'happy / proud / relieved' sau 'felt / was'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'relieved' (/rɪˈliːvd/ — đuôi /d/), 'completed' và 'graduated' (đuôi /ɪd/), 'academic' (/ˌækəˈdemɪk/) và 'confident' (/ˈkɒnfɪdənt/ — nhấn âm 1).",
      "Ngữ pháp: Kết hợp Quá khứ đơn ('felt', 'was', 'knew', 'gave', 'made') với Quá khứ hoàn thành ('had finally completed', 'had finally paid off') để rõ trình tự thời gian.",
      "Ngữ pháp: Dùng tính từ sau 'make + O' ('made me more confident about my future', tránh dùng danh từ 'confidence') và nhớ giới từ 'about' sau 'confident'."
    ]
  },
  achievement_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'tuition' (/tuˈɪʃn/ — nhấn âm 2), 'difficulties' (/ˈdɪfɪkəltiz/ — nhấn âm 1), 'subjects' (/ˈsʌbdʒekts/) và 'thankful' (/ˈθæŋkfl/ — âm /θ/).",
      "Ngữ pháp: Chia đúng Quá khứ đơn bất quy tắc ('paid', 'had') và quy tắc ('helped'); giữ giới từ 'with' trong 'had difficulties with some subjects'.",
      "Ngữ pháp: Dùng đúng cặp giới từ 'thankful to someone for something' ('thankful to them for their support')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'tuition' (/tuˈɪʃn/ — nhấn âm 2), 'throughout' (/θruːˈaʊt/ — âm /θ/), 'struggling' (/ˈstrʌɡlɪŋ/), 'grateful' (/ˈɡreɪtfl/) và 'journey' (/ˈdʒɜːrni/).",
      "Ngữ pháp: Dùng Quá khứ tiếp diễn sau 'when' để tả bối cảnh đang gặp khó khăn ('especially when I was struggling with some subjects') và Hiện tại hoàn thành ('have always supported me').",
      "Ngữ pháp: Dùng giới từ 'to' sau 'grateful' ('grateful to all of them') và 'make + O + tính từ so sánh hơn' ('made my university journey much easier')."
    ]
  },

  // 12. SHOPPING
  shopping_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'usually' (/ˈjuːʒuəli/), 'twice' (/twaɪs/ — âm cuối /s/) và 'supermarket' (/ˈsuːpərmɑːrkɪt/ — nhấn âm 1).",
      "Ngữ pháp: Dùng 'once or twice a week' (có mạo từ 'a') và 'spend less money' (dùng 'less' trước danh từ không đếm được 'money', không dùng 'fewer').",
      "Ngữ pháp: Chia động từ số ít sau 'It' ('It saves me a lot of time and helps me spend less money')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'supermarket' (/ˈsuːpərmɑːrkɪt/), 'groceries' (/ˈɡroʊsəriz/), 'budget' (/ˈbʌdʒɪt/ — âm /dʒ/), 'unnecessary' (/ʌnˈnesəseri/) và 'purchases' (/ˈpɜːrtʃəsɪz/).",
      "Ngữ pháp: Dùng V-ing sau 'prefer' và 'avoid' ('prefer doing my shopping', 'avoid making unnecessary purchases', tránh 'avoid to make').",
      "Ngữ pháp: Chia động từ số ít sau 'it' ('saves me a lot of time and helps me manage my budget better') và dùng 'for the whole week' (có 'the')."
    ]
  },
  shopping_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'compare' (/kəmˈper/ — nhấn âm 2), 'prices' (/ˈpraɪsɪz/) và 'discount' (/ˈdɪskaʊnt/).",
      "Ngữ pháp: Dùng V-ing sau 'prefer' và giới từ 'without' ('prefer shopping online', 'without leaving my house', tránh 'without leave').",
      "Ngữ pháp: Chia động từ số ít sau 'This' ('This saves me a lot of time') và giữ 'can + V nguyên mẫu' ('can compare prices and use discount codes')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'convenient' (/kənˈviːniənt/), 'advantage' (/ədˈvæntɪdʒ/ — nhấn âm 2), 'physical' (/ˈfɪzɪkl/) và 'effort' (/ˈefərt/).",
      "Ngữ pháp: Nhớ giới từ 'of' trong cụm 'take advantage of discounts' và dùng V-ing sau 'without' ('without having to travel to physical stores').",
      "Ngữ pháp: Dùng 'Another thing I like is that + mệnh đề' và chia động từ số ít 'This saves me a lot of time and effort'."
    ]
  },
  shopping_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'headphones' (/ˈhedfoʊnz/), 'advertisement' (/ˌædvərˈtaɪzmənt/), 'looked' (/lʊkt/ — đuôi /t/), 'quality' (/ˈkwɒləti/) và 'purchase' (/ˈpɜːrtʃəs/).",
      "Ngữ pháp: 'headphones' luôn là số nhiều nên dùng 'them / they / were' ('I bought them', 'they were on sale'); dùng V-ing sau 'after' ('after seeing an advertisement').",
      "Ngữ pháp: Giữ đúng giới từ 'on sale' và 'happy with my purchase', đồng thời chia Quá khứ đơn đồng nhất suốt câu trả lời."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'headphones' (/ˈhedfoʊnz/), 'advertisement' (/ˌædvərˈtaɪzmənt/), 'features' (/ˈfiːtʃərz/), 'fortunately' (/ˈfɔːrtʃənətli/) và 'decision' (/dɪˈsɪʒn/).",
      "Ngữ pháp: Dùng V-ing sau 'after' ('after seeing', 'After checking a few customer reviews') và đại từ số nhiều 'them / they' khớp với 'headphones'.",
      "Ngữ pháp: Nhớ giới từ 'in' trong 'became interested in the product' và giữ Quá khứ đơn đồng nhất ('decided', 'showed', 'offered', 'worked', 'didn't regret')."
    ]
  },

  // 14. INVENTIONS
  inventions_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'invention' (/ɪnˈvenʃn/ — nhấn âm 2), 'entertain' (/ˌentərˈteɪn/ — nhấn âm 3) và 'lives' (/laɪvz/ — vần /aɪvz/, KHÔNG đọc 'líp').",
      "Ngữ pháp: Giữ hòa hợp chủ - vị số ít ('the mobile phone is ... it allows ... It makes our lives much easier') và dùng 'allow + O + to V' ('allows us to stay in touch').",
      "Ngữ pháp: Động từ 'entertain' cần có tân ngữ đi kèm ('entertain ourselves') và giữ 3 động từ nguyên mẫu song song sau 'use it to'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'inventions' (/ɪnˈvenʃnz/), 'entertainment' (/ˌentərˈteɪnmənt/ — nhấn âm 3), 'convenient' (/kənˈviːniənt/) và 'lives' (/laɪvz/).",
      "Ngữ pháp: Sau 'one of the + so sánh nhất' luôn dùng danh từ số nhiều ('one of the greatest inventions'); dùng 'allow + O + to V' ('allows people to stay in touch').",
      "Ngữ pháp: Dùng giới từ 'for + danh từ' ('use it for work, study and entertainment') và Hiện tại hoàn thành ('It has made our daily lives much easier and more convenient')."
    ]
  },
  inventions_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'vocabulary' (/voʊˈkæbjəleri/ — nhấn âm 2) và không đọc âm 't' câm ở 'listening' (/ˈlɪsnɪŋ/).",
      "Ngữ pháp: Chia động từ số ít sau 'My phone / It' ('makes my daily life much easier', 'helps me improve my listening skills').",
      "Ngữ pháp: Dùng giới từ 'on' trước 'YouTube', không thêm '-s' vào 'vocabulary' và giữ V nguyên mẫu sau 'helps me'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'convenient' (/kənˈviːniənt/), 'listening' (/ˈlɪsnɪŋ/ — âm 't' câm), 'vocabulary' (/voʊˈkæbjəleri/), 'useful' (/ˈjuːsfl/ — âm /s/) và 'improving' (/ɪmˈpruːvɪŋ/).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which + V số ít' để chỉ cả mệnh đề trước (', which helps me improve my listening skills', tránh dùng ', that helps').",
      "Ngữ pháp: Sau giới từ 'for' phải dùng V-ing ('a really useful tool for improving my English', tránh 'for improve') và Hiện tại hoàn thành ('has made my daily life...')."
    ]
  },
  inventions_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'invent' (/ɪnˈvent/ — nhấn âm 2), 'chatbot' (/ˈtʃætbɒt/), 'expression' (/ɪkˈspreʃn/ — nhấn âm 2), 'explain' (/ɪkˈspleɪn/) và 'useful' (/ˈjuːsfl/).",
      "Ngữ pháp: Dùng 'would like to + V' ('I'd like to invent...') và 'would be' cho giả định ('I think it would be very useful').",
      "Ngữ pháp: Dùng cấu trúc 'ask + O + to V' ('ask it to explain the meaning and give me some examples') và giữ giới từ 'with' trong 'help me with my daily tasks'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'inventor' (/ɪnˈventər/ — nhấn âm 2), 'difficulty' (/ˈdɪfɪkəlti/ — nhấn âm 1), 'expression' (/ɪkˈspreʃn/), 'explain' (/ɪkˈspleɪn/) và 'useful' (/ˈjuːsfl/).",
      "Ngữ pháp: Giữ đúng Câu điều kiện loại 2 cho tình huống giả định ở hiện tại ('If I were an inventor, I'd love to create...', 'it would be a really useful tool', tránh dùng 'will').",
      "Ngữ pháp: Dùng V-ing sau 'have difficulty' ('have difficulty understanding an English expression') và 'ask + O + to V' ('simply ask it to explain the meaning and give me some examples')."
    ]
  },

  // 15. FASHION
  fashion_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'clothes' (/kloʊðz/ — 1 âm tiết), 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết), 'heard' (/hɜːrd/), 'quality' (/ˈkwɒləti/) và 'purchase' (/ˈpɜːrtʃəs/).",
      "Ngữ pháp: Dùng V-ing sau 'After' ('After reading some customer reviews') và dùng danh từ số nhiều sau 'a few' ('buy a few items').",
      "Ngữ pháp: Giữ Quá khứ đơn đồng nhất khi kể lần đầu mua ('heard', 'decided', 'was', 'was happy with my purchase')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'several' (/ˈsevrəl/), 'advertisements' (/ˌædvərˈtaɪzmənts/), 'positive' (/ˈpɑːzətɪv/), 'stylish' (/ˈstaɪlɪʃ/ — vần /aɪ/) và 'durable' (/ˈdʊrəbl/ — nhấn âm 1).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định có dấu phẩy (', which is a pretty well-known clothing brand', ', which were mostly positive') — chú ý 'is' với danh từ số ít và 'were' với 'reviews' số nhiều.",
      "Ngữ pháp: Dùng cấu trúc 'turned out to be + adj' ('turned out to be stylish and durable') và 'caught my attention' (quá khứ của 'catch')."
    ]
  },
  fashion_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết), 'quality' (/ˈkwɒləti/), 'affordable' (/əˈfɔːrdəbl/ — nhấn âm 2) và 'trends' (/trendz/).",
      "Ngữ pháp: Dùng 'because they're good quality and quite affordable' (khớp đại từ số nhiều 'they' với 'clothes') và giữ 'don't + V nguyên mẫu' ('don't follow them very often').",
      "Ngữ pháp: Không dùng 'prefer to' trước danh từ ('I prefer simple and comfortable clothes')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'rather' (/ˈræðər/), 'stylish' (/ˈstaɪlɪʃ/), 'durable' (/ˈdʊrəbl/), 'trends' (/trendz/) và 'suit' (/suːt/ — KHÔNG đọc 'suýt').",
      "Ngữ pháp: Dùng V-ing ở cả hai vế của 'prefer ... rather than ...' ('prefer wearing ... rather than following every fashion trend'); sau 'every' là danh từ số ít ('every fashion trend').",
      "Ngữ pháp: Động từ 'suit' không đi với giới từ ('if they suit my personal style', tránh 'suit with my style')."
    ]
  },
  fashion_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'confident' (/ˈkɒnfɪdənt/), 'stylish' (/ˈstaɪlɪʃ/), 'tidy' (/ˈtaɪdi/) và 'expensive' (/ɪkˈspensɪv/ — nhấn âm 2).",
      "Ngữ pháp: Dùng V nguyên mẫu sau 'help + O' ('helps young people look good and feel more confident').",
      "Ngữ pháp: Cụm V-ing làm chủ ngữ chia động từ số ít ('looking neat and tidy is more important than wearing expensive clothes')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'tidy' (/ˈtaɪdi/), 'confident' (/ˈkɒnfɪdənt/), 'impression' (/ɪmˈpreʃn/ — nhấn âm 2) và 'durable' (/ˈdʊrəbl/).",
      "Ngữ pháp: Nối chuỗi 3 động từ nguyên mẫu sau 'helps them' ('look neat and tidy, feel more confident and make a good impression on others'); nhớ giới từ 'on' trong 'make a good impression on others'.",
      "Ngữ pháp: Dùng 'choose to + V' ('choose to wear') và 'don't think they have to + V' ('don't think they have to wear expensive clothes to look good')."
    ]
  },

  // 21. ZOOS
  zoos_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'actually' (/ˈæktʃuəli/), 'botanical' (/bəˈtænɪkl/ — nhấn âm 2), 'giraffes' (/dʒəˈræfs/ — nhấn âm 2) và 'elephants' (/ˈelɪfənts/).",
      "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('When was the last time...?') nên giữ toàn bộ động từ ở quá khứ ('went', 'saw', 'was', 'had a lot of fun', tránh 'go / see').",
      "Ngữ pháp: Dùng V-ing sau 'have fun' ('had a lot of fun walking around the zoo') và nhớ thêm '-s' ở danh từ số nhiều ('monkeys, giraffes and elephants')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'botanical' (/bəˈtænɪkl/ — nhấn âm 2), 'rarely' (/ˈrerli/), 'giraffes' (/dʒəˈræfs/), 'elephants' (/ˈelɪfənts/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
      "Ngữ pháp: Giữ Quá khứ đơn khi kể chuyến đi ('went', 'was', 'had a chance to see', 'had a really great time') nhưng dùng Hiện tại đơn trong mệnh đề quan hệ nói sự thật thường lệ ('that I rarely get to see in real life').",
      "Ngữ pháp: Nhớ dùng số nhiều sau 'many different kinds of' ('many different kinds of animals') và 'such as' ('monkeys, giraffes and elephants')."
    ]
  },
  zoos_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'favourite' (/ˈfeɪvərɪt/), 'giraffe' (/dʒəˈræf/ — nhấn âm 2, âm /dʒ/), 'rarely' (/ˈrerli/) và 'experience' (/ɪkˈspɪriəns/).",
      "Ngữ pháp: Dùng đại từ 'one' thay thế danh từ đã nhắc trước đó ('had a chance to feed one' = cho một con hươu ăn) để tránh lặp từ.",
      "Ngữ pháp: Chuyển thì linh hoạt: Hiện tại đơn nêu sở thích ('is', 'rarely see') + Quá khứ đơn kể kỷ niệm ('visited', 'had a chance', 'was')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'giraffe' (/dʒəˈræf/), 'impressed' (/ɪmˈprest/ — đuôi /t/), 'surprisingly' (/sərˈpraɪzɪŋli/), 'huge' (/hjuːdʒ/ — có âm /j/) và 'fascinating' (/ˈfæsɪneɪtɪŋ/).",
      "Ngữ pháp: Phân biệt tính từ đuôi '-ed' cho cảm xúc người ('I was really impressed by it') với đuôi '-ing' cho đặc điểm sự vật ('they're surprisingly huge and fascinating').",
      "Ngữ pháp: Dùng 'such a + adj + N đếm được số ít' ('such a wonderful experience') và 'What's more,' để bổ sung ý cùng chiều."
    ]
  },
  zoos_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'children' (/ˈtʃɪldrən/), 'rarely' (/ˈrerli/) và 'educational' (/ˌedʒuˈkeɪʃənl/ — nhấn âm 3).",
      "Ngữ pháp: 'children' đã là số nhiều (không thêm '-s'); giữ trật tự câu trần thuật trong mệnh đề danh ngữ ('what they eat and where they live', không đảo ngữ).",
      "Ngữ pháp: Dùng cụm V-ing làm chủ ngữ chia số ít ('visiting a zoo is both fun and educational') và 'give + O + a chance to V'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'observing' (/əbˈzɜːrvɪŋ/ — nhấn âm 2), 'wildlife' (/ˈwaɪldlaɪf/), 'species' (/ˈspiːʃiːz/), 'endangered' (/ɪnˈdeɪndʒərd/) và 'educational' (/ˌedʒuˈkeɪʃənl/).",
      "Ngữ pháp: Dùng V-ing sau giới từ 'By' ('By observing these animals', tránh 'By observe') và giữ trật tự trần thuật ở mệnh đề danh ngữ ('how different animals live, what they eat and why some species are endangered').",
      "Ngữ pháp: Dùng đúng cụm 'have a positive impact on + N' ('have a positive impact on children') và lưu ý 'species' giữ nguyên dạng ở cả số ít lẫn số nhiều."
    ]
  },

  // 23. BAGS
  bags_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'backpack' (/ˈbækpæk/), 'stationery' (/ˈsteɪʃəneri/), 'documents' (/ˈdɑːkjumənts/), 'lightweight' (/ˈlaɪtweɪt/) và 'durable' (/ˈdʊrəbl/).",
      "Ngữ pháp: 'stationery' là danh từ không đếm được (không thêm '-s'), còn 'chargers', 'documents' là số nhiều; giữ 'such as' khi liệt kê ví dụ.",
      "Ngữ pháp: Chia động từ số ít sau 'It' ('It's from Uniqlo', 'It's very useful for my daily activities')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'spacious' (/ˈspeɪʃəs/ — nhấn âm 1, âm /ʃ/), 'stationery' (/ˈsteɪʃəneri/), 'lightweight' (/ˈlaɪtweɪt/), 'design' (/dɪˈzaɪn/ — âm /z/) và 'durable' (/ˈdʊrəbl/).",
      "Ngữ pháp: Đặt 'enough' đứng SAU tính từ ('spacious enough to hold everything I need', tránh 'enough spacious'); dùng 'What I really like about it is that...' kèm động từ số ít 'is'.",
      "Ngữ pháp: Dùng Hiện tại hoàn thành tiếp diễn 'I've been using it for a while' cho hành động bắt đầu trong quá khứ và vẫn tiếp diễn đến hiện tại."
    ]
  },
  bags_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'local' (/ˈloʊkl/), 'cashiers' (/kæˈʃɪrz/ — nhấn âm 2, âm /ʃ/), 'whether' (/ˈweðər/), 'cardboard' (/ˈkɑːrdbɔːrd/) và 'convenient' (/kənˈviːniənt/).",
      "Ngữ pháp: Dùng giới từ 'into' cho hành động bỏ đồ vào túi ('put the things I buy into plastic bags') và giữ trật tự trần thuật sau 'whether' ('ask me whether I want...').",
      "Ngữ pháp: Dùng 'easy to + V nguyên mẫu' ('convenient and easy to carry') và chia động từ theo chủ ngữ số nhiều ('sellers usually put', 'cashiers often ask')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'vendors' (/ˈvendərz/), 'cashiers' (/kæˈʃɪrz/), 'whether' (/ˈweðər/), 'purchases' (/ˈpɜːrtʃəsɪz/) và 'cardboard' (/ˈkɑːrdbɔːrd/).",
      "Ngữ pháp: Dùng cấu trúc bị động dịch vụ 'have + O + V3' ('have my purchases packed in plastic bags'); giữ trật tự trần thuật sau 'whether' ('ask whether I'd like to...').",
      "Ngữ pháp: Phân biệt giới từ 'into' khi bỏ vào ('put ... into plastic bags') và 'in' khi đóng gói ('packed in plastic bags'), cùng so sánh hơn 'easier to carry around'."
    ]
  },
  bags_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'reusable' (/ˌriːˈjuːzəbl/ — âm /z/), 'environment' (/ɪnˈvaɪrənmənt/), 'waste' (/weɪst/ — âm cuối /st/), 'durable' (/ˈdʊrəbl/) và 'groceries' (/ˈɡroʊsəriz/).",
      "Ngữ pháp: Sau 'instead of' phải dùng V-ing ('instead of throwing them away', tránh 'instead of throw'); đặt đại từ 'them' ở giữa cụm động từ ('throwing them away').",
      "Ngữ pháp: 'plastic waste' là danh từ không đếm được (không thêm '-s'); dùng nguyên mẫu sau 'should / can' ('should use', 'can use', 'can carry')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'reusable' (/ˌriːˈjuːzəbl/), 'environmentally' (/ɪnˌvaɪrənˈmentəli/), 'waste' (/weɪst/), 'durable' (/ˈdʊrəbl/) và 'groceries' (/ˈɡroʊsəriz/).",
      "Ngữ pháp: Dùng đại từ 'ones' thay cho 'bags' để tránh lặp từ ('instead of plastic ones', 'reusable ones can be used many times') và chia bị động với động từ khuyết thiếu ('can be used').",
      "Ngữ pháp: Sau 'every' là danh từ số ít ('after every shopping trip') và đặt đại từ 'them' giữa 'throw ... away' ('throw them away')."
    ]
  },

  // 25. CLOTHES
  clothes_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'colored' (/ˈkʌlərd/ — vần /ʌ/), 'clothes' (/kloʊðz/ — 1 âm tiết), 'especially' (/ɪˈspeʃəli/) và 'outfit' (/ˈaʊtfɪt/).",
      "Ngữ pháp: Dùng V-ing sau 'prefer' và 'spend time' ('prefer wearing dark-colored clothes', 'spend much time choosing an outfit', tránh 'spend time to choose').",
      "Ngữ pháp: Dùng 'easy to + V' ('easy to match with other clothes') và đại từ số nhiều 'they / them' khớp với 'clothes'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'colored' (/ˈkʌlərd/), 'clothes' (/kloʊðz/ — 1 âm tiết), 'especially' (/ɪˈspeʃəli/), 'items' (/ˈaɪtəmz/) và 'confident' (/ˈkɒnfɪdənt/).",
      "Ngữ pháp: Dùng V-ing sau 'prefer' và 'spend time' ('prefer wearing', 'spend too much time choosing what to wear') và dùng cụm 'mix and match with other items'.",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which + V số ít' cho cả ý trước (', which makes me feel comfortable and confident')."
    ]
  },
  clothes_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'situation' (/ˌsɪtʃuˈeɪʃn/), 'casual' (/ˈkæʒuəl/ — âm /ʒ/), 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết), 'trousers' (/ˈtraʊzərz/) và 'tidy' (/ˈtaɪdi/).",
      "Ngữ pháp: Chia động từ số ít 'It depends on the situation' (không quên '-s' và giới từ 'on'); dùng số nhiều với 'shorts', 'trousers' (không nói 'a trouser').",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('prefer wearing shirts and trousers') và 'to V' chỉ mục đích ('to look neat and tidy')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'casual' (/ˈkæʒuəl/ — âm /ʒ/), 'trousers' (/ˈtraʊzərz/), 'appointment' (/əˈpɔɪntmənt/ — nhấn âm 2), 'formal' (/ˈfɔːrml/) và 'presentable' (/prɪˈzentəbl/ — nhấn âm 2).",
      "Ngữ pháp: Dùng 'usually go for + N' ('usually go for casual clothes'), 'tend to + V' ('tend to wear something a bit more formal') và giữ số nhiều cho 'shorts', 'jeans', 'trousers'.",
      "Ngữ pháp: So sánh hơn của tính từ ngắn 'neat' là 'neater' ('look neater and more presentable') và giữ song song 'at home or hanging out with my friends'."
    ]
  },
  clothes_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'somehow' (/ˈsʌmhaʊ/), 'personality' (/ˌpɜːrsəˈnæləti/ — nhấn âm 3), 'trousers' (/ˈtraʊzərz/), 'serious' (/ˈsɪriəs/) và 'casual' (/ˈkæʒuəl/).",
      "Ngữ pháp: Dùng đúng mệnh đề quan hệ chỉ người 'people who often wear...' và 'those who wear...' (chủ ngữ số nhiều → động từ 'wear' không thêm '-s').",
      "Ngữ pháp: Dùng động từ khuyết thiếu 'may' để nhận xét mềm mại ('may look quite serious', 'may seem more friendly and easy-going')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'reflect' (/rɪˈflekt/ — nhấn âm 2), 'personality' (/ˌpɜːrsəˈnæləti/), 'professional' (/prəˈfeʃənl/), 'frequently' (/ˈfriːkwəntli/) và 'judge' (/dʒʌdʒ/).",
      "Ngữ pháp: Chú ý hòa hợp chủ - vị số ít ở 'someone who often wears... might appear' so với số nhiều ở 'people who frequently wear... may seem'.",
      "Ngữ pháp: Dùng cấu trúc 'appear to be + adj' ('appear to be quite serious or professional') và 'judge someone's personality by + N' ('just by the way they dress')."
    ]
  },

  // 26. SAVING MONEY
  saving_money_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'pocket' (/ˈpɒkɪt/), 'breakfast' (/ˈbrekfəst/ — vần /e/, KHÔNG đọc 'brếch-phát'), 'manage' (/ˈmænɪdʒ/) và 'university' (/ˌjuːnɪˈvɜːrsəti/).",
      "Ngữ pháp: Câu hỏi ở Quá khứ đơn ('Did you save...?') nên chia quá khứ toàn bộ ('was', 'gave', 'didn't know', 'started', 'entered').",
      "Ngữ pháp: Dùng 'a little' trước danh từ không đếm được 'pocket money' (không dùng 'a few') và dùng V-ing sau 'started' ('started saving money')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'amount' (/əˈmaʊnt/ — nhấn âm 2), 'pocket' (/ˈpɒkɪt/), 'aware' (/əˈwer/ — nhấn âm 2), 'importance' (/ɪmˈpɔːrtns/) và 'university' (/ˌjuːnɪˈvɜːrsəti/).",
      "Ngữ pháp: Dùng 'let + O + V nguyên mẫu' ('didn't really let me manage my own money', tránh 'let me to manage') và 'aware of + N/V-ing' ('aware of the importance of managing money or saving').",
      "Ngữ pháp: Dùng cấu trúc nhấn mạnh 'It wasn't until + mệnh đề quá khứ + that + mệnh đề quá khứ' ('It wasn't until I started university that I began to save money')."
    ]
  },
  saving_money_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'saved' (/seɪvd/ — đuôi /d/), 'smartphone' (/ˈsmɑːrtfoʊn/), 'earn' (/ɜːrn/), 'enough' (/ɪˈnʌf/ — vần /ʌf/) và 'future' (/ˈfjuːtʃər/).",
      "Ngữ pháp: Giữ Quá khứ đơn cho câu chuyện năm ngoái ('saved', 'wanted', 'took', 'had', 'liked'), chuyển Hiện tại đơn cho thói quen hiện nay ('I also save some money').",
      "Ngữ pháp: Đặt 'enough' đứng TRƯỚC danh từ ('enough money') và sau 'in case' dùng Hiện tại đơn ('in case I need it', tránh 'in case I will need it')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'expenses' (/ɪkˈspensɪz/ — nhấn âm 2), 'eventually' (/ɪˈventʃuəli/ — nhấn âm 2), 'afford' (/əˈfɔːrd/ — nhấn âm 2) và 'aside' (/əˈsaɪd/).",
      "Ngữ pháp: Dùng 'as much + danh từ không đếm được + as possible' ('save as much money as possible', tránh 'as many money') và 'be able to afford + N' ('was able to afford the phone').",
      "Ngữ pháp: Sau 'in case' dùng Hiện tại đơn để chỉ khả năng tương lai ('in case I need it in the future') và dùng cụm 'put some money aside'."
    ]
  },
  saving_money_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'manage' (/ˈmænɪdʒ/), 'unnecessary' (/ʌnˈnesəseri/), 'habit' (/ˈhæbɪt/) và 'benefit' (/ˈbenɪfɪt/ — nhấn âm 1).",
      "Ngữ pháp: Dùng V-ing sau 'avoid' ('avoid buying unnecessary things', tránh 'avoid to buy') và giới từ 'for' trong 'save up for things they really want'.",
      "Ngữ pháp: Dùng V nguyên mẫu sau 'helps them' ('helps them manage ... and avoid ...') và mệnh đề quan hệ 'a good habit that will benefit them in the future'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'financial' (/faɪˈnænʃl/ — nhấn âm 2), 'unnecessary' (/ʌnˈnesəseri/), 'importantly' (/ɪmˈpɔːrtntli/) và 'responsible' (/rɪˈspɒnsəbl/ — nhấn âm 2).",
      "Ngữ pháp: Dùng V nguyên mẫu sau 'help + O' ('helps them develop good financial habits') nhưng dùng 'to V' sau 'teach + O' ('teaches them to be more responsible').",
      "Ngữ pháp: Giữ đúng giới từ 'with' trong 'responsible with money', 'for' trong 'save up for' và 'of' trong 'understand the importance of saving for the future'."
    ]
  },

  // 29. OUTDOOR ACTIVITIES
  outdoor_activities_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'travelling' (/ˈtrævəlɪŋ/), 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'famous' (/ˈfeɪməs/) và 'memories' (/ˈmeməriz/).",
      "Ngữ pháp: Dùng V-ing sau 'enjoy' ('enjoy travelling with my friends', tránh 'enjoy to travel') và giữ V nguyên mẫu sau 'helps me' ('helps me relax and take a break').",
      "Ngữ pháp: Giữ Quá khứ đơn đồng nhất trong câu kể chuyến đi năm ngoái ('went', 'visited', 'tried', 'made')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'routine' (/ruːˈtiːn/ — nhấn âm 2), 'attractions' (/əˈtrækʃnz/ — nhấn âm 2), 'explored' (/ɪkˈsplɔːrd/ — đuôi /d/) và 'memories' (/ˈmeməriz/).",
      "Ngữ pháp: Dùng V-ing sau 'enjoy' ('enjoy going on trips') và giữ Quá khứ đơn đồng nhất cho cả chuỗi hành động năm ngoái ('went', 'visited', 'tried', 'explored', 'was', 'made').",
      "Ngữ pháp: Phân biệt 'such a(n) + adj + danh từ đếm được số ít' ('such a wonderful experience') với 'so + adj' ('so wonderful')."
    ]
  },
  outdoor_activities_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'depends' (/dɪˈpendz/), 'activity' (/ækˈtɪvəti/ — nhấn âm 2), 'however' (/haʊˈevər/) và 'quiet' (/ˈkwaɪət/ — 2 âm tiết, tránh nhầm 'quite').",
      "Ngữ pháp: Chia động từ số ít 'It depends on the activity' (không quên '-s' và giới từ 'on') và dùng V-ing sau 'prefer / like' ('prefer travelling', 'like going for walks alone').",
      "Ngữ pháp: Dùng 'can + V nguyên mẫu' song song ('can visit different places and take photos together', 'can enjoy some quiet time and relax')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'activity' (/ækˈtɪvəti/), 'rather' (/ˈræðər/ — âm /ð/), 'enjoyable' (/ɪnˈdʒɔɪəbl/), 'personal' (/ˈpɜːrsənl/) và 'pace' (/peɪs/ — âm cuối /s/).",
      "Ngữ pháp: Dùng V-ing sau 'when it comes to', 'prefer', 'rather than' và 'enjoy' ('when it comes to travelling', 'prefer going on trips ... rather than travelling alone').",
      "Ngữ pháp: Giữ cấu trúc V-ing song song sau 'like' ('like having some personal time and being able to go at my own pace')."
    ]
  },
  outdoor_activities_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'activity' (/ækˈtɪvəti/), 'coffee' (/ˈkɔːfi/), 'weekends' (/ˈwiːkendz/) và 'busy' (/ˈbɪzi/ — vần /ɪ/, KHÔNG đọc 'bu-zi').",
      "Ngữ pháp: Chia động từ số ít 'It depends on the activity'; giữ mạo từ 'a' trong 'go for a walk' và không dùng 'in/on' trước 'every morning / every day'.",
      "Ngữ pháp: Phân biệt giới từ thời gian: 'at weekends' (vào cuối tuần) và 'during the week' (trong tuần)."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'habit' (/ˈhæbɪt/ — nhấn âm 1), 'basis' (/ˈbeɪsɪs/ — âm cuối /s/), 'coffee' (/ˈkɔːfi/), 'busy' (/ˈbɪzi/) và 'weekends' (/ˈwiːkendz/).",
      "Ngữ pháp: Dùng V-ing sau 'have a habit of' và 'enjoy' ('have a habit of going for a walk', 'enjoy going out for coffee'); không bỏ mạo từ 'a' trong 'on a daily basis'.",
      "Ngữ pháp: Dùng đúng cụm 'some of my close friends' (danh từ số nhiều sau 'some of') và phân biệt 'at weekends' với 'during the week'."
    ]
  },

  // 19. BREAKFAST
  breakfast_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'breakfast' (/ˈbrekfəst/ — vần /e/, KHÔNG đọc 'brếch-phát'), 'affordable' (/əˈfɔːrdəbl/ — nhấn âm 2), 'delicious' (/dɪˈlɪʃəs/ — nhấn âm 2) và 'focused' (/ˈfoʊkəst/ — đuôi /t/).",
      "Ngữ pháp: Tính từ đứng SAU đại từ bất định 'something' ('something quick', tránh 'quick something'); dùng giới từ 'at' trước giờ ('start at 7:30 a.m.').",
      "Ngữ pháp: Dùng động từ nguyên mẫu sau 'helps me' ('coffee helps me stay focused during the morning', tránh 'helps me staying')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'breakfast' (/ˈbrekfəst/), 'affordable' (/əˈfɔːrdəbl/), 'delicious' (/dɪˈlɪʃəs/), 'awake' (/əˈweɪk/ — nhấn âm 2) và 'throughout' (/θruːˈaʊt/ — âm /θ/).",
      "Ngữ pháp: Dùng 'something + adj + to V' ('grab something quick to eat') và cụm 'on my way to school' (không có 'the' trước 'school').",
      "Ngữ pháp: Dùng 'As for + N' để chuyển mạch sang đối tượng thứ hai ('As for coffee, it helps me stay awake and focused throughout the morning') và giữ V nguyên mẫu sau 'helps me'."
    ]
  },
  breakfast_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'prefer' (/prɪˈfɜːr/ — nhấn âm 2), 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'minutes' (/ˈmɪnɪts/ — KHÔNG đọc 'mai-nút') và 'busy' (/ˈbɪzi/ — vần /ɪ/).",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('prefer having breakfast outside', tránh 'prefer have') và chia động từ số ít 'takes' sau 'It' ('It only takes about four minutes').",
      "Ngữ pháp: Nhớ giới từ 'for' trong 'perfect for me' và giới từ 'with' trong 'busy with my studies'; không dùng 'in/on' trước 'every morning'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'convenient' (/kənˈviːniənt/), 'stall' (/stɔːl/ — âm cuối /l/), 'minutes' (/ˈmɪnɪts/), 'hectic' (/ˈhektɪk/) và 'schedule' (/ˈskedʒuːl/).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which is + adj' để bình luận cả ý trước (', which is perfect for someone with a hectic schedule like me', tránh dùng ', that is').",
      "Ngữ pháp: Dùng V-ing sau 'spend time' ('don't have to spend time preparing food at home', tránh 'spend time to prepare') và giữ đúng cụm 'no more than four minutes' cùng 'on time'."
    ]
  },
  breakfast_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/ — nhấn âm 1), 'energy' (/ˈenərdʒi/ — nhấn âm 1), 'tired' (/ˈtaɪərd/) và 'concentrate' (/ˈkɑːnsntreɪt/ — nhấn âm 1).",
      "Ngữ pháp: Dùng cấu trúc 'find it + adj + to V' ('find it difficult to concentrate', không bỏ tân ngữ giả 'it') và giữ giới từ 'on' sau 'focus' ('focus better on our work or studies').",
      "Ngữ pháp: Dùng 'try not to + V nguyên mẫu' cho lời phủ định ('try not to skip this meal') và chia động từ số ít sau 'it' ('gives us energy ... and helps us focus better')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'energy' (/ˈenərdʒi/), 'focused' (/ˈfoʊkəst/ — đuôi /t/), 'difficulty' (/ˈdɪfɪkəlti/) và 'concentrating' (/ˈkɑːnsntreɪtɪŋ/).",
      "Ngữ pháp: Dùng V-ing sau 'have difficulty' ('have difficulty concentrating', tránh 'difficulty to concentrate') và 'tend to + V nguyên mẫu' ('tend to feel tired').",
      "Ngữ pháp: Dùng mệnh đề quan hệ rút gọn tự nhiên ('the energy we need to start the day') và 'try not to + V' ('try not to miss this meal')."
    ]
  },

  // 34. A BALANCED DIET
  balanced_diet_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'convenient' (/kənˈviːniənt/ — nhấn âm 2), 'fruit' (/fruːt/ — KHÔNG đọc 'phờ-ruýt'), 'vegetables' (/ˈvedʒtəblz/ — chỉ 3 âm tiết) và 'healthy' (/ˈhelθi/ — âm /θ/).",
      "Ngữ pháp: Đặt 'enough' đứng TRƯỚC danh từ ('don't eat enough fruit and vegetables') và giữ 'fruit' không đếm được đi với 'vegetables' số nhiều.",
      "Ngữ pháp: Dùng Hiện tại tiếp diễn 'I'm trying to + V nguyên mẫu' để nói về nỗ lực đang thực hiện ('I'm trying to improve my eating habits')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'balanced' (/ˈbælənst/ — đuôi /t/), 'diet' (/ˈdaɪət/ — 2 âm tiết), 'besides' (/bɪˈsaɪdz/ — có âm /z/ cuối) và 'vegetables' (/ˈvedʒtəblz/ — 3 âm tiết).",
      "Ngữ pháp: Chú ý cụm cố định 'at the moment' (có 'the') và 'change my diet for the better' (thay đổi theo hướng tốt hơn); đặt 'enough' trước 'fruit and vegetables'.",
      "Ngữ pháp: Dùng mạo từ 'a' trước danh từ đếm được số ít ('a very balanced diet', 'not a healthy eating habit') và 'I'm trying to + V nguyên mẫu'."
    ]
  },
  balanced_diet_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'breakfast' (/ˈbrekfəst/ — vần /e/), 'takeaway' (/ˈteɪkəweɪ/), 'home-cooked' (/ˌhoʊm kʊkt/ — đuôi /t/) và 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết).",
      "Ngữ pháp: Không dùng mạo từ trước tên bữa ăn ('For breakfast', 'For lunch', 'For dinner', tránh 'For the lunch') và giữ 'takeaway food' không đếm được.",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('I prefer eating at home', tránh 'prefer eat') và dùng dạng số nhiều cho thói quen hằng ngày ('home-cooked meals')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'stall' (/stɔːl/), 'altogether' (/ˌɔːltəˈɡeðər/ — nhấn âm 3), 'takeaway' (/ˈteɪkəweɪ/), 'evening' (/ˈiːvnɪŋ/ — 2 âm tiết) và 'proper' (/ˈprɑːpər/).",
      "Ngữ pháp: Dùng 'some' trước danh từ không đếm được 'takeaway food' ('buy some takeaway food', không dùng 'a takeaway food') và 'As for + N' để chuyển sang bữa tối.",
      "Ngữ pháp: Dùng V-ing sau 'prefer' ('prefer eating at home in the evening') và giữ mạo từ 'a' trước danh từ đếm được số ít ('a nearby food stall', 'a proper meal')."
    ]
  },
  balanced_diet_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'depends' (/dɪˈpendz/), 'situation' (/ˌsɪtʃuˈeɪʃn/ — nhấn âm 3), 'balanced' (/ˈbælənst/), 'adults' (/əˈdʌlts/) và 'healthy' (/ˈhelθi/).",
      "Ngữ pháp: Chia động từ số ít 'it depends on the situation' (không quên '-s' và giới từ 'on'); dùng mệnh đề quan hệ 'who' cho người ('Teenagers who live with their parents').",
      "Ngữ pháp: Dùng cấu trúc 'find it + adj' ('may find it difficult', không quên 'it') và 'too + adj + to V' ('too busy to cook healthy meals at home')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'maintain' (/meɪnˈteɪn/ — nhấn âm 2), 'nutrition' (/nuˈtrɪʃn/ — nhấn âm 2), 'independently' (/ˌɪndɪˈpendəntli/) và 'challenge' (/ˈtʃælɪndʒ/).",
      "Ngữ pháp: Dùng cấu trúc 'it's + adj + for + O + to V' ('it's usually easier for them to maintain a balanced diet') và giới từ 'about' sau 'care' ('care about their nutrition').",
      "Ngữ pháp: Dùng 'too + adj + to V' ('too busy to prepare healthy meals') và cụm V-ing làm chủ ngữ ('maintaining a balanced diet can be a real challenge')."
    ]
  },

  // 40. COOKING
  cooking_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'often' (/ˈɔːfn/ — âm 't' thường câm), 'studies' (/ˈstʌdiz/), 'takeaway' (/ˈteɪkəweɪ/) và 'prepare' (/prɪˈper/ — nhấn âm 2).",
      "Ngữ pháp: Dùng 'much' trước danh từ không đếm được 'time' ('don't have much time to cook at home', tránh 'many time') và giữ 'takeaway food' không đếm được.",
      "Ngữ pháp: Dùng 'try to + V nguyên mẫu' ('try to prepare my own meals') và giữ giới từ 'with' trong 'busy with my studies'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'often' (/ˈɔːfn/), 'takeaway' (/ˈteɪkəweɪ/), 'prepare' (/prɪˈper/), 'home-cooked' (/ˌhoʊm kʊkt/ — đuôi /t/) và 'whenever' (/wenˈevər/).",
      "Ngữ pháp: Dùng 'some' trước danh từ không đếm được 'takeaway food' ('buy some takeaway food') và 'much' trước 'time' ('don't have much time to prepare home-cooked meals').",
      "Ngữ pháp: Giữ Hiện tại đơn sau 'whenever' ('whenever I have free time, I try to cook at home') và dùng 'Most of the time,' làm trạng ngữ mở đầu tự nhiên."
    ]
  },
  cooking_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'fried' (/fraɪd/ — đuôi /d/), 'cooking oil' (/ˈkʊkɪŋ ɔɪl/), 'crack' (/kræk/), 'cooked' (/kʊkt/ — đuôi /t/) và 'delicious' (/dɪˈlɪʃəs/).",
      "Ngữ pháp: Sau 'Although' KHÔNG thêm 'but' trong cùng câu ('Although they're simple to make, they taste really delicious', tránh 'Although..., but...').",
      "Ngữ pháp: Giữ hòa hợp số nhiều cho 'fried eggs' ('they're very easy to make', 'have them with rice') và số ít cho 'an egg' ('crack an egg into it and fry it until it's cooked')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'ingredients' (/ɪnˈɡriːdiənts/ — nhấn âm 2), 'heat' (/hiːt/ — nguyên âm dài /iː/, tránh nhầm 'hit'), 'medium' (/ˈmiːdiəm/) và 'cooked' (/kʊkt/).",
      "Ngữ pháp: Dùng cấu trúc nhấn mạnh 'All I have to do is + V nguyên mẫu' ('All I have to do is heat a little cooking oil...') và dùng 'a little' trước danh từ không đếm được 'cooking oil'.",
      "Ngữ pháp: Dùng giới từ 'over' trong 'over medium heat', không thêm 'but' sau 'Although' và chia động từ số ít 'it tastes really good'."
    ]
  },
  cooking_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'definitely' (/ˈdefɪnətli/), 'themselves' (/ðəmˈselvz/), 'especially' (/ɪˈspeʃəli/), 'independently' (/ˌɪndɪˈpendəntli/) và 'healthily' (/ˈhelθɪli/).",
      "Ngữ pháp: Dùng 'allow + O + to V' ('allows me to prepare my own meals', có 'to') khác với 'help + O + V nguyên mẫu' ('helps young people take care of themselves').",
      "Ngữ pháp: Dùng trạng từ 'healthily' sau động từ 'eat' ('eat more healthily', tránh dùng tính từ 'eat more healthy') và đại từ phản thân số nhiều 'themselves'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'essential' (/ɪˈsenʃl/ — nhấn âm 2), 'independently' (/ˌɪndɪˈpendəntli/), 'rely' (/rɪˈlaɪ/ — nhấn âm 2), 'maintain' (/meɪnˈteɪn/) và 'lifestyle' (/ˈlaɪfstaɪl/).",
      "Ngữ pháp: Nhớ giới từ 'on' sau 'rely' ('rely on takeaway food all the time') và 'after' trong 'look after my health'; dùng câu điều kiện loại 1 ('If you know how to cook, you can...').",
      "Ngữ pháp: Dùng 'know how to + V nguyên mẫu' ('know how to prepare some simple dishes') và giữ đại từ phản thân 'yourself' khớp với chủ ngữ 'you'."
    ]
  },

  // 20. WALKING
  walking_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'often' (/ˈɔːfn/ — âm 't' thường câm), 'walk' (/wɔːk/ — âm 'l' câm), 'exercise' (/ˈeksərsaɪz/ — nhấn âm 1) và 'relaxed' (/rɪˈlækst/ — đuôi /t/).",
      "Ngữ pháp: Giữ mạo từ 'a' trong 'go for a walk' và dùng động từ nguyên mẫu sau 'helps me' ('helps me feel relaxed', tránh 'helps me feeling').",
      "Ngữ pháp: Dùng 'any' với danh từ số nhiều trong câu phủ định ('don't have any classes') và giữ giới từ 'of' trong 'full of energy'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'whenever' (/wenˈevər/), 'exercise' (/ˈeksərsaɪz/), 'refreshed' (/rɪˈfreʃt/ — đuôi /t/), 'energetic' (/ˌenərˈdʒetɪk/ — nhấn âm 3) và 'throughout' (/θruːˈaʊt/ — âm /θ/).",
      "Ngữ pháp: Phân biệt tính từ đuôi '-ing' cho hoạt động ('find walking quite relaxing') với đuôi '-ed' cho cảm xúc người ('helps me feel refreshed', tránh nhầm ngược).",
      "Ngữ pháp: Dùng 'much' trước danh từ không đếm được 'free time' ('don't have much free time') và giữ Hiện tại đơn sau 'whenever' ('whenever I don't have any classes')."
    ]
  },
  walking_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'large' (/lɑːrdʒ/ — âm cuối /dʒ/), 'spaces' (/ˈspeɪsɪz/ — 2 âm tiết), 'exercise' (/ˈeksərsaɪz/) và 'sunlight' (/ˈsʌnlaɪt/).",
      "Ngữ pháp: Không dùng giới từ 'to' trước trạng từ 'there' ('go there early in the morning', tránh 'go to there') và giữ 'a great place to + V nguyên mẫu'.",
      "Ngữ pháp: 'sunlight' và 'fresh air' là danh từ không đếm được nên không thêm '-s' hay 'a' ('the morning sunlight and the fresh air')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'neighbourhood' (/ˈneɪbərhʊd/ — âm 'gh' câm), 'huge' (/hjuːdʒ/), 'gentle' (/ˈdʒentl/ — âm /dʒ/) và 'breathing' (/ˈbriːðɪŋ/ — âm /ð/).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which makes it...' để chỉ cả ý trước (tránh ', that makes') và chia động từ số ít 'makes'.",
      "Ngữ pháp: Dùng 'tend to + V nguyên mẫu' ('tend to go there') và rút gọn mệnh đề cùng chủ ngữ với 'while + V-ing' ('breathing in the fresh air while walking')."
    ]
  },
  walking_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'vehicles' (/ˈviːəklz/ — âm 'h' câm), 'instead' (/ɪnˈsted/ — vần /e/), 'distances' (/ˈdɪstənsɪz/) và 'besides' (/bɪˈsaɪdz/ — có âm /z/ cuối).",
      "Ngữ pháp: Sau giới từ 'instead of' và 'without' phải dùng V-ing ('instead of walking', 'without leaving their homes', tránh 'without leave').",
      "Ngữ pháp: Giữ cấu trúc 'seem to + V nguyên mẫu' ('seem to walk less') và so sánh bằng với 'as much as before' (không bỏ chữ 'as' thứ hai)."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'vehicles' (/ˈviːəklz/ — âm 'h' câm), 'development' (/dɪˈveləpmənt/ — nhấn âm 2), 'technology' (/tekˈnɑːlədʒi/ — nhấn âm 2), 'opportunities' (/ˌɑːpərˈtuːnətiz/) và 'lives' (/laɪvz/ — vần /aɪvz/).",
      "Ngữ pháp: Dùng 'fewer' trước danh từ đếm được số nhiều ('fewer opportunities', tránh 'less opportunities') và dùng trợ động từ quá khứ 'did' để tránh lặp động từ ('less than they did in the past').",
      "Ngữ pháp: Giữ đúng 'tend to + V nguyên mẫu' ('tend to use these vehicles to get around') và rút gọn 'even when + V-ing' ('even when travelling short distances')."
    ]
  },

  // 22. SUCCESS
  success_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'achievements' (/əˈtʃiːvmənts/ — nhấn âm 2), 'graduating' (/ˈɡrædʒueɪtɪŋ/), 'excellent' (/ˈeksələnt/) và 'proud' (/praʊd/ — âm cuối /d/).",
      "Ngữ pháp: Sau 'One of my biggest + danh từ số nhiều' chia động từ số ít 'is' và dùng V-ing cho hành động ('One of my biggest achievements is graduating from university').",
      "Ngữ pháp: Không dùng thêm 'but' sau 'Although' ('Although it was sometimes difficult, all my hard work paid off in the end') và nhớ giới từ 'of' trong 'proud of myself'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'throughout' (/θruːˈaʊt/ — âm /θ/), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3), 'performance' (/pərˈfɔːrməns/), 'eventually' (/ɪˈventʃuəli/) và 'milestones' (/ˈmaɪlstoʊnz/).",
      "Ngữ pháp: Dùng giới từ 'into' trong 'put a lot of effort into my studies' và chia số nhiều sau 'one of the' ('one of the milestones in my life that I'm most proud of').",
      "Ngữ pháp: Giữ Quá khứ đơn đồng nhất khi kể lại quá trình ('put', 'tried', 'was', 'paid off', 'was', 'gave') và không thêm 'but' sau 'Although'."
    ]
  },
  success_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'achieving' (/əˈtʃiːvɪŋ/ — nhấn âm 2), 'personal' (/ˈpɜːrsənl/), 'entrance' (/ˈentrəns/) và 'achievements' (/əˈtʃiːvmənts/).",
      "Ngữ pháp: Dùng V-ing sau 'means' khi định nghĩa hành động ('success means achieving my personal goals') và chia 'means' số ít theo chủ ngữ không đếm được 'success'.",
      "Ngữ pháp: Dùng 'to V' sau 'my biggest goal was' ('was to pass ... and get into my dream university') và giữ Quá khứ đơn nhất quán cho câu chuyện hồi cấp 3."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'varies' (/ˈveriz/), 'accomplishing' (/əˈkɑːmplɪʃɪŋ/ — nhấn âm 2), 'national' (/ˈnæʃnəl/ — vần /æ/), 'academic' (/ˌækəˈdemɪk/) và 'admitted' (/ədˈmɪtɪd/ — đuôi /ɪd/).",
      "Ngữ pháp: Chia động từ số ít 'varies' theo 'the meaning of success' và dùng V-ing sau 'means' ('means accomplishing the goals I've set for myself').",
      "Ngữ pháp: Dùng bị động 'got admitted to + trường' ('got admitted to my dream university') và cấu trúc 'consider + O + N' ('consider that one of my greatest achievements so far')."
    ]
  },
  success_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'achieved' (/əˈtʃiːvd/ — đuôi /d/), 'healthy' (/ˈhelθi/ — âm /θ/), 'stable' (/ˈsteɪbl/), 'lives' (/laɪvz/ — vần /aɪvz/) và 'regrets' (/rɪˈɡrets/).",
      "Ngữ pháp: Dùng V-ing sau 'spend + thời gian' ('spend his free time gardening', tránh 'spend time to garden') và chia động từ số ít cho chủ ngữ V-ing ('being able to enjoy life ... is a kind of success').",
      "Ngữ pháp: Dùng 'too many' trước danh từ đếm được số nhiều ('without too many regrets', tránh 'too much regrets') và Hiện tại hoàn thành cho kết quả tích lũy ('he's achieved')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'accomplished' (/əˈkɑːmplɪʃt/ — đuôi /t/), 'lives' (/laɪvz/), 'gardening' (/ˈɡɑːrdnɪŋ/), 'regrets' (/rɪˈɡrets/) và 'definition' (/ˌdefɪˈnɪʃn/ — nhấn âm 3).",
      "Ngữ pháp: Khi dùng 'no longer' không thêm 'not' ('He no longer has to worry about money') và dùng mệnh đề quan hệ không xác định ', which is gardening' sau dấu phẩy.",
      "Ngữ pháp: Dùng V-ing sau giới từ 'without' ('without having too many regrets') và sau 'spend his time' ('spend his time doing what he loves')."
    ]
  },

  // 23. COMPETITIONS
  competitions_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'competitive' (/kəmˈpetətɪv/ — nhấn âm 2), 'compete' (/kəmˈpiːt/), 'millions' (/ˈmɪljənz/), 'major' (/ˈmeɪdʒər/) và 'pressure' (/ˈpreʃər/).",
      "Ngữ pháp: Dùng Quá khứ đơn đồng nhất suốt câu chuyện ('was', 'took', 'had to compete', 'needed', 'studied', 'paid off', 'got into') và nhớ giới từ 'with' sau 'compete'.",
      "Ngữ pháp: Giữ đúng cụm '26 out of 30 points' và giới từ 'under' trong 'under a lot of pressure'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'attended' (/əˈtendɪd/ — đuôi /ɪd/), 'competitive' (/kəmˈpetətɪv/), 'fortunately' (/ˈfɔːrtʃənətli/), 'eventually' (/ɪˈventʃuəli/) và 'admitted' (/ədˈmɪtɪd/).",
      "Ngữ pháp: Dùng 'one of the most + adj + danh từ số nhiều + I've ever had' ('one of the most competitive competitions I've ever had') và V-ing sau 'for' ('the bar for getting into...').",
      "Ngữ pháp: Giữ mệnh đề quan hệ không xác định ', which is English Language Teacher Education,' giữa 2 dấu phẩy và dùng bị động 'got admitted to my first-choice university'."
    ]
  },
  competitions_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'mentioned' (/ˈmenʃnd/ — đuôi /d/), 'earlier' (/ˈɜːrliər/), 'stressed' (/strest/ — đuôi /t/) và 'national' (/ˈnæʃnəl/ — vần /æ/).",
      "Ngữ pháp: Dùng tính từ đuôi '-ed' cho cảm xúc người ('felt really stressed', tránh 'felt stressful') và đặt 'quite' TRƯỚC mạo từ 'a' ('quite a high score').",
      "Ngữ pháp: Giữ Quá khứ đơn nhất quán ('was', 'felt', 'had to compete', 'needed', 'had to study', 'paid off') và giới từ 'with' sau 'compete'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'mentioned' (/ˈmenʃnd/), 'pressure' (/ˈpreʃər/), 'therefore' (/ˈðerfɔːr/ — âm /ð/), 'extremely' (/ɪkˈstriːmli/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
      "Ngữ pháp: Dùng 'Another reason was that + mệnh đề quá khứ' khớp thì với câu chuyện và dùng V-ing sau 'for' ('the bar for getting into my chosen major').",
      "Ngữ pháp: Dùng giới từ 'into' trong 'put a lot of effort into my studies' và nối 2 động từ nguyên mẫu sau 'had to' ('had to work ... and put...')."
    ]
  },
  competitions_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'neighbourhood' (/ˈneɪbərhʊd/), 'organise' (/ˈɔːrɡənaɪz/), 'academic' (/ˌækəˈdemɪk/ — nhấn âm 3), 'valuable' (/ˈvæljuəbl/) và 'recognition' (/ˌrekəɡˈnɪʃn/).",
      "Ngữ pháp: 'recognition' là danh từ không đếm được (không nói 'a recognition'); giữ 3 động từ nguyên mẫu song song sau 'can' ('win..., show... and receive...').",
      "Ngữ pháp: Giữ đủ giới từ trong 'take part in these competitions' và dạng số nhiều ở 'different kinds of competitions', 'academic contests', 'valuable prizes'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'ranging' (/ˈreɪndʒɪŋ/), 'participants' (/pɑːrˈtɪsɪpənts/ — nhấn âm 2), 'attractive' (/əˈtræktɪv/ — nhấn âm 2) và 'recognition' (/ˌrekəɡˈnɪʃn/).",
      "Ngữ pháp: Dùng đúng cấu trúc rút gọn ', ranging from A to B' (có 'ranging' và 'to') và 'tend to + V nguyên mẫu' ('tend to attract a lot of participants').",
      "Ngữ pháp: Dùng 'give people a chance to + V' với 2 động từ song song ('to show their talents and gain recognition from others')."
    ]
  },

  // 24. DIFFICULTIES IN LIFE
  difficulties_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'challenges' (/ˈtʃælɪndʒɪz/), 'national' (/ˈnæʃnəl/), 'compete' (/kəmˈpiːt/), 'stressed' (/strest/) và 'pressure' (/ˈpreʃər/).",
      "Ngữ pháp: Sau 'One of the biggest + danh từ số nhiều' chia động từ số ít 'was' và dùng V-ing ('was taking the national university entrance exam').",
      "Ngữ pháp: Giữ Quá khứ đơn đồng nhất suốt câu chuyện ('was', 'had to', 'needed', 'felt', 'studied', 'tried', 'paid off', 'got') và nhớ giới từ 'under' trong 'under a lot of pressure'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'challenges' (/ˈtʃælɪndʒɪz/), 'faced' (/feɪst/ — đuôi /t/), 'competitive' (/kəmˈpetətɪv/), 'experiences' (/ɪkˈspɪriənsɪz/) và 'admitted' (/ədˈmɪtɪd/).",
      "Ngữ pháp: Kết hợp Hiện tại hoàn thành cho trải nghiệm đời người ('challenges I've faced', 'experiences I've ever had') với Quá khứ đơn khi kể chi tiết sự việc.",
      "Ngữ pháp: Dùng 'put a lot of effort into my studies' và bị động 'got admitted to my first-choice university' (đủ giới từ 'into' và 'to')."
    ]
  },
  difficulties_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'overcome' (/ˌoʊvərˈkʌm/ — nhấn âm 3), 'difficulties' (/ˈdɪfɪkəltiz/), 'reviewing' (/rɪˈvjuːɪŋ/), 'divided' (/dɪˈvaɪdɪd/) và 'motivated' (/ˈmoʊtɪveɪtɪd/).",
      "Ngữ pháp: Dùng V-ing sau 'spent + thời gian' ('spent most of my free time reviewing ... and doing practice tests', tránh 'spent time to review').",
      "Ngữ pháp: Giữ quá khứ của 'set' là 'set' (không có 'setted') và dùng V nguyên mẫu song song sau 'helped me' ('helped me feel less stressed and stay motivated')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'specific' (/spəˈsɪfɪk/ — nhấn âm 2), 'manageable' (/ˈmænɪdʒəbl/), 'overwhelmed' (/ˌoʊvərˈwelmd/ — đuôi /d/) và 'burned' (/bɜːrnd/).",
      "Ngữ pháp: Dùng V-ing sau 'avoid' ('avoid feeling overwhelmed or burned out', tránh 'avoid to feel') và sau 'put a lot of effort into' ('into achieving them').",
      "Ngữ pháp: Chú ý cụm động từ tách tân ngữ 'broke my final goal down into smaller, more manageable steps' (quá khứ của 'break' là 'broke')."
    ]
  },
  difficulties_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'experience' (/ɪkˈspɪriəns/), 'advice' (/ədˈvaɪs/ — âm cuối /s/), 'listener' (/ˈlɪsnər/ — âm 't' câm), 'comfortable' (/ˈkʌmftəbl/ — 3 âm tiết) và 'calm' (/kɑːm/ — âm 'l' câm).",
      "Ngữ pháp: 'advice' là danh từ không đếm được nên KHÔNG dùng 'an advice' hay 'advices' ('give me useful advice', 'asked him for advice').",
      "Ngữ pháp: Dùng V-ing sau 'feel comfortable' ('feel comfortable sharing') và dùng 'tell + O + to V' ('told me to calm down') khác với 'help + O + V nguyên mẫu' ('helped me deal with')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'whenever' (/wenˈevər/), 'listener' (/ˈlɪsnər/), 'judged' (/dʒʌdʒd/), 'resort' (/rɪˈzɔːrt/) và 'scenario' (/səˈnerioʊ/).",
      "Ngữ pháp: Dùng mệnh đề quan hệ không xác định ', which allows me to + V' ('which allows me to share my thoughts without feeling judged') và V-ing sau 'without'.",
      "Ngữ pháp: Dùng 'turn to + người + for advice', 'manage to + V nguyên mẫu' ('managed to avoid the worst-case scenario') và không đếm được cho 'some valuable advice'."
    ]
  },

  // 25. HAPPINESS
  happiness_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'major' (/ˈmeɪdʒər/), 'required' (/rɪˈkwaɪərd/), 'pressure' (/ˈpreʃər/), 'appreciate' (/əˈpriːʃieɪt/ — nhấn âm 2) và 'achieved' (/əˈtʃiːvd/).",
      "Ngữ pháp: Dùng V-ing sau 'instead of' ('instead of always thinking about...') và giữ trật tự câu trần thuật trong mệnh đề danh ngữ ('what I have', 'what I haven't achieved yet').",
      "Ngữ pháp: Phân biệt thì: Quá khứ đơn cho ví dụ cấp 3 ('chose', 'required', 'was') và Hiện tại tiếp diễn cho nỗ lực hiện tại ('I'm trying to appreciate')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'demanding' (/dɪˈmændɪŋ/ — nhấn âm 2), 'expectations' (/ˌekspekˈteɪʃnz/ — nhấn âm 3), 'satisfied' (/ˈsætɪsfaɪd/), 'appreciate' (/əˈpriːʃieɪt/) và 'constantly' (/ˈkɑːnstəntli/).",
      "Ngữ pháp: Giữ đúng giới từ 'of' trong 'demanding of myself' và 'high expectations of myself', giới từ 'with' trong 'feel satisfied with' và giới từ 'on' trong 'focusing on'.",
      "Ngữ pháp: Chủ ngữ V-ing chia động từ số ít ('having high expectations of myself sometimes makes it difficult for me to feel satisfied') và dùng V-ing sau 'rather than' ('rather than constantly focusing on')."
    ]
  },
  happiness_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'achieve' (/əˈtʃiːv/ — nhấn âm 2), 'national' (/ˈnæʃnəl/), 'stressed' (/strest/ — đuôi /t/), 'compete' (/kəmˈpiːt/) và 'proud' (/praʊd/).",
      "Ngữ pháp: Dùng Hiện tại hoàn thành trong mệnh đề rút gọn 'the goals I've set for myself' và giữ Quá khứ đơn xuyên suốt phần ví dụ cấp 3 ('took', 'felt', 'had to', 'studied', 'paid off', 'got').",
      "Ngữ pháp: Nhớ giới từ 'of' trong 'proud of myself' và giới từ 'for' trong 'prepare for the exam'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'manage' (/ˈmænɪdʒ/), 'pressure' (/ˈpreʃər/), 'fortunately' (/ˈfɔːrtʃənətli/), 'eventually' (/ɪˈventʃuəli/) và 'achievement' (/əˈtʃiːvmənt/).",
      "Ngữ pháp: Dùng 'manage to + V nguyên mẫu' ('manage to achieve') và 'make + O + V nguyên mẫu' ('made me feel really happy', tránh 'made me to feel').",
      "Ngữ pháp: Giữ đúng cụm 'under a lot of pressure at the time', 'put a lot of effort into my studies' và bị động 'got admitted to my first-choice university'."
    ]
  },
  happiness_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'positive' (/ˈpɑːzətɪv/), 'negative' (/ˈneɡətɪv/), 'thoughts' (/θɔːts/ — âm /θ/), 'positively' (/ˈpɑːzətɪvli/) và 'appreciate' (/əˈpriːʃieɪt/).",
      "Ngữ pháp: Dùng cụm V-ing làm chủ ngữ số ít ('staying positive is important'), giữ 'it' trong 'found it difficult to feel happy' và dùng trạng từ 'positively' sau 'think'.",
      "Ngữ pháp: Kết hợp 3 mốc thì hợp lý: Quá khứ hoàn thành ('what I had achieved'), Hiện tại hoàn thành ('I've now learned to...') và Hiện tại đơn ('This helps me feel more relaxed')."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'constantly' (/ˈkɑːnstəntli/), 'exhausted' (/ɪɡˈzɔːstɪd/ — âm 'h' câm), 'negatively' (/ˈneɡətɪvli/), 'demanding' (/dɪˈmændɪŋ/) và 'ease' (/iːz/ — âm /z/).",
      "Ngữ pháp: Phân biệt động từ 'affect' ('negatively affect our mental health', không dùng 'effect') và dùng 'used to + V nguyên mẫu' cho thói quen quá khứ ('used to be quite demanding').",
      "Ngữ pháp: Dùng cấu trúc 'find it + adj + to V' ('found it difficult to feel satisfied with what I'd achieved') và 'feel more at ease' (có giới từ 'at')."
    ]
  },

  // 26. YOUR MEMORIES
  memories_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'childhood' (/ˈtʃaɪldhʊd/), 'experience' (/ɪkˈspɪriəns/), 'giraffes' (/dʒəˈræfs/) và 'rarely' (/ˈrerli/).",
      "Ngữ pháp: Dùng V-ing sau 'is' khi nói về một kỷ niệm dạng hành động ('My happiest childhood memory is visiting the zoo', tránh 'is visit').",
      "Ngữ pháp: Giữ Quá khứ đơn đồng nhất suốt câu chuyện ('was', 'had', 'saw', 'was', 'had') và giữ dạng số nhiều ở 'different kinds of animals', 'monkeys, giraffes and elephants'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'memories' (/ˈmeməriz/), 'botanical' (/bəˈtænɪkl/ — nhấn âm 2), 'giraffes' (/dʒəˈræfs/), 'rarely' (/ˈrerli/) và 'fortunately' (/ˈfɔːrtʃənətli/).",
      "Ngữ pháp: Sau 'One of my happiest + danh từ số nhiều' chia động từ số ít 'is' ('One of my happiest childhood memories is the time I visited...').",
      "Ngữ pháp: Dùng V-ing sau 'had a really great time' ('had a really great time walking around and watching the animals') và giữ quá khứ 'got to see'."
    ]
  },
  memories_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'remind' (/rɪˈmaɪnd/ — nhấn âm 2), 'special' (/ˈspeʃl/), 'giraffe' (/dʒəˈræf/) và 'whenever' (/wenˈevər/).",
      "Ngữ pháp: Nhớ giới từ 'of' sau 'remind' ('remind me of special memories', 'reminds me of the great time') và chia 'reminds' số ít sau 'it'.",
      "Ngữ pháp: Dùng Hiện tại tiếp diễn khi miêu tả ảnh ('In the photo, my family is standing next to a giraffe') và Hiện tại đơn sau 'Whenever'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'sentimental' (/ˌsentɪˈmentl/ — nhấn âm 3), 'value' (/ˈvæljuː/), 'botanical' (/bəˈtænɪkl/) và 'giraffes' (/dʒəˈræfs/).",
      "Ngữ pháp: Sau 'one of the' luôn dùng danh từ số nhiều ('one of the giraffes at the zoo', không dùng 'one of the giraffe') và nhớ giới từ 'of' trong 'brings back memories of...'.",
      "Ngữ pháp: Dùng cụm 'hold a lot of sentimental value for me' ('value' không đếm được) và chia động từ số ít 'brings' khớp với chủ ngữ 'it'."
    ]
  },
  memories_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'experiences' (/ɪkˈspɪriənsɪz/), 'positive' (/ˈpɑːzətɪv/), 'appreciate' (/əˈpriːʃieɪt/ — nhấn âm 2) và 'mistakes' (/mɪˈsteɪks/).",
      "Ngữ pháp: Dùng V-ing sau 'avoid' ('avoid making the same mistakes', tránh 'avoid to make') và động từ nguyên mẫu sau 'make/help + O' ('make us feel', 'help us appreciate / become').",
      "Ngữ pháp: Dùng cấu trúc song song 'both good and bad experiences' và giữ mạo từ 'the' trong 'from the past', 'the same mistakes', 'in the future'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'whether' (/ˈweðər/), 'appreciate' (/əˈpriːʃieɪt/), 'allows' (/əˈlaʊz/) và 'shaping' (/ˈʃeɪpɪŋ/).",
      "Ngữ pháp: Phân biệt 'allow + O + to V' ('allows us to learn from them', có 'to') với 'help + O + V nguyên mẫu' ('help us appreciate') và dùng V-ing sau 'avoid' ('avoid making').",
      "Ngữ pháp: Dùng V-ing sau giới từ 'in' ('play an important role in shaping who we are today') và giữ trật tự trần thuật trong 'who we are today'."
    ]
  },

  // 27. MAKING PLANS
  making_plans_q1: {
    b1: [
      "Phát âm: Dễ đọc sai 'achieve' (/əˈtʃiːv/ — nhấn âm 2), 'detailed' (/ˈdiːteɪld/), 'divide' (/dɪˈvaɪd/) và 'focused' (/ˈfoʊkəst/ — đuôi /t/).",
      "Ngữ pháp: Chia 'there are' trước danh từ số nhiều ('there are many things I want to achieve') và giữ động từ nguyên mẫu sau 'helps me' ('helps me feel less stressed and stay focused').",
      "Ngữ pháp: Dùng giới từ 'into' trong 'divide a big goal into smaller goals' và cụm cố định 'one at a time'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'demanding' (/dɪˈmændɪŋ/ — nhấn âm 2), 'accomplish' (/əˈkɑːmplɪʃ/ — nhấn âm 2), 'manageable' (/ˈmænɪdʒəbl/) và 'overwhelmed' (/ˌoʊvərˈwelmd/).",
      "Ngữ pháp: Dùng giới từ 'of' trong 'demanding of myself', tách tân ngữ trong 'break each major goal down into smaller, more manageable steps' và dùng V-ing sau 'without' ('without feeling overwhelmed or burned out').",
      "Ngữ pháp: Dùng 'tend to + V nguyên mẫu' ('tend to make detailed plans') và Hiện tại hoàn thành trong 'the goals I've set for myself'."
    ]
  },
  making_plans_q2: {
    b1: [
      "Phát âm: Dễ đọc sai 'minutes' (/ˈmɪnɪts/), 'suddenly' (/ˈsʌdnli/), 'heavily' (/ˈhevɪli/), 'cancel' (/ˈkænsl/) và 'disappointed' (/ˌdɪsəˈpɔɪntɪd/).",
      "Ngữ pháp: Dùng tính từ đuôi '-ed' cho cảm xúc người ('I felt quite disappointed', tránh 'felt disappointing') và trạng từ 'heavily' sau 'raining' ('raining heavily').",
      "Ngữ pháp: Dùng Quá khứ tiếp diễn 'was planning to + V' cho dự định bị gián đoạn và cụm cố định 'at the last minute'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'shower' (/ˈʃaʊər/), 'caught' (/kɔːt/), 'soaked' (/soʊkt/ — 1 âm tiết, đuôi /t/), 'cancel' (/ˈkænsl/) và 'disappointing' (/ˌdɪsəˈpɔɪntɪŋ/).",
      "Ngữ pháp: Dùng tính từ đuôi '-ing' cho sự việc ('I found it quite disappointing', khác với 'I felt disappointed') và dùng V-ing sau 'look forward to' ('looking forward to spending time with them').",
      "Ngữ pháp: Dùng 'get + V3' cho bị động ('get caught in the rain and get completely soaked') và giữ cụm 'at the last minute'."
    ]
  },
  making_plans_q3: {
    b1: [
      "Phát âm: Dễ đọc sai 'ahead' (/əˈhed/ — nhấn âm 2), 'easily' (/ˈiːzəli/), 'exactly' (/ɪɡˈzæktli/), 'focused' (/ˈfoʊkəst/) và 'motivated' (/ˈmoʊtɪveɪtɪd/).",
      "Ngữ pháp: Dùng trạng từ 'more easily' để bổ nghĩa cho động từ 'achieve' ('achieve our goals more easily') và dùng V-ing sau 'without' ('without feeling too stressed').",
      "Ngữ pháp: Dùng động từ nguyên mẫu sau 'helps us' ('helps us achieve...', 'helps us stay focused and motivated') và giữ giới từ 'into' trong 'divide a big goal into smaller goals'."
    ],
    b2: [
      "Phát âm: Dễ đọc sai 'ahead' (/əˈhed/), 'ourselves' (/ˌaʊərˈselvz/), 'exactly' (/ɪɡˈzæktli/), 'manageable' (/ˈmænɪdʒəbl/) và 'overwhelmed' (/ˌoʊvərˈwelmd/).",
      "Ngữ pháp: Dùng đại từ phản thân số nhiều 'ourselves' khớp chủ ngữ 'we' ('the goals we've set for ourselves') và giữ trật tự trần thuật trong 'know exactly what we need to do'.",
      "Ngữ pháp: Dùng cụm động từ 'break our goal down into smaller, more manageable steps' và V-ing sau 'without' ('without feeling overwhelmed or burned out')."
    ]
  }
};

(function attachPart1LevelPitfalls() {
  const map = window.PART1_LEVEL_PITFALLS || {};
  (window.SPEAKING_TOPICS || []).forEach(t => {
    (t.questions || []).forEach(q => {
      const entry = map[q.id];
      if (!entry || !q.levels) return;
      if (q.levels.b1 && Array.isArray(entry.b1)) q.levels.b1.pitfalls = entry.b1;
      if (q.levels.b2 && Array.isArray(entry.b2)) q.levels.b2.pitfalls = entry.b2;
    });
  });
})();

(function sortPart1TopicsByNumber() {
  if (!Array.isArray(window.SPEAKING_TOPICS)) return;
  window.SPEAKING_TOPICS.sort((a, b) => Number(a.number) - Number(b.number));
})();
