// <강림: 저승으로 가는 길> 공식 피칭 포트폴리오 데이터셋
// 기준 문서: 강림 제안서 1차 초안 + 기말 발표 20장(v24) + 출처.md

window.GANGRIM_DATA = {
  meta: {
    titleKo: "강림: 저승으로 가는 길",
    titleEn: "GANGRIM: Beyond This World",
    catchphraseKo: "가족을 찾아, 세상 너머로",
    catchphraseEn: "In Search of Family, Beyond This World",
    logline: "저승사자에게 끌려간 소년들에게서 실종된 세 오빠의 얼굴을 발견한 소녀 강림이, 산 몸으로 저승의 문을 두드린다.",
    genre: ["장편 애니메이션", "가족", "뮤지컬", "판타지", "코미디", "어드벤처", "액션"],
    origin: "제주 무속신화 〈차사본풀이〉",
    runtime: "105분",
    theme: "잃어버린 가족에 대한 그리움",
    team: "한양대학교 문화콘텐츠학과 「신화와 콘텐츠 IP 개발」 8조",
    rfp: "WDAS-RFP-2026-K01"
  },

  // 1. 캐릭터 바이블 (9명, 강림은 3단계 성장)
  characters: [
    {
      id: "gangrim",
      order: 1,
      name: "강림",
      enName: "Gangrim",
      role: "주인공 · 포교 장교 → 저승 차사·공주",
      group: "center",
      groupLabel: "주인공",
      age: "19세",
      gender: "여성",
      motif: "원전의 강림 · 큰부인",
      symbol: "옥 윷 한 가락 · 본국검 · 붉은 명주실",
      tagline: "사라진 세 오빠를 찾아 스스로 저승의 문을 두드린 이승의 관리",
      summary: "유능하지만 고압적인 이승의 포교 장교. 어린 시절 세 오빠를 잃은 결핍을 단련으로 메우며 홀로 모든 일을 감당해 왔으나, 저승 여정에서 세 삽살개와 선배 차사, 저승왕 라온을 만나 돌봄과 연대의 의미를 깨닫고 타인의 가족까지 지키는 차사이자 저승의 공주로 거듭난다.",
      stages: [
        {
          id: "stage1",
          label: "01 포교 장교",
          subtitle: "질서와 규칙, 곤두선 신경",
          img2d: "assets/characters/gangrim-1-2d.webp",
          img3d: "assets/characters/gangrim-1-3d.webp",
          desc: "단정히 묶어 올린 머리와 전립, 장식 없는 검은 무복. 오빠들을 찾겠다는 집념 하나로 관아의 일을 도맡지만 독선적인 일처리로 동료들과 거리를 두고 곁의 가택신마저 소홀히 대한다."
        },
        {
          id: "stage2",
          label: "02 저승 여행",
          subtitle: "풀린 머리, 삽살개에게 털어놓는 그리움",
          img2d: "assets/characters/gangrim-2-2d.webp",
          img3d: "assets/characters/gangrim-2-3d.webp",
          desc: "갈래길 초가집의 사투 끝에 전립이 벗겨지고 묶었던 머리가 풀린다. 억압했던 감정이 표정으로 드러나며, 세 삽살개와 선배 차사 나루에게 기대어 협력의 가치를 배운다."
        },
        {
          id: "stage3",
          label: "03 차사 좌정",
          subtitle: "자신에 찬 표정, 남의 가족까지 지키는 공주",
          img2d: "assets/characters/gangrim-3-2d.webp",
          img3d: "assets/characters/gangrim-3-3d.webp",
          desc: "검은 갓과 청록색 저승 불꽃무늬 무복, 붉은 명주실로 땋아 내린 머리. 가미 부인의 유혹을 거절하고 스스로 차사의 길을 청해 저승의 공주로 좌정한다."
        }
      ],
      defaultImg2d: "assets/characters/gangrim-3-2d.webp",
      defaultImg3d: "assets/characters/gangrim-3-3d.webp",
      imgCutout: "assets/v24/image-10-6.webp",
      avatar: "assets/v24/image-12-9.webp",
      cardStageLabel: "3단계 성장 · 2D/3D",
      bible: {
        identity: "저승으로 향하는 공주 · 가족을 찾는 공주 · 싸우는 공주",
        desire: "세 오빠를 찾아 다시 함께 사는 삶, 자신의 성장과 가치를 증명하고 싶은 마음",
        flaw: "홀로 일을 처리하는 독선, 도움을 청하고 사람을 대하는 데 서툼, 곁의 가택신에게 소홀한 태도",
        conflict: "잃어버린 가족(세 오빠)을 찾기 위해 지금 곁에 남은 가족(가택신)을 떠나야 하는 모순",
        turningPoint: "가택신의 빈자리, 삽살개들과 함께 넘긴 위기, 같은 욕망의 극한에 선 가미 부인과의 대면",
        ability: "본국검 기반의 숙련된 검술, 단서를 면밀히 살피는 관찰력, 빠른 실무 처리 능력",
        voice: "고압적이고 격식 차린 말투에서 여정을 거치며 동료들에게 마음을 여는 비격식체로 변화"
      },
      relations: [
        { target: "gangsuk", label: "당연하게 여기던 집의 돌봄 → 여정 끝에 되찾는 가족의 가치" },
        { target: "gangsik", label: "말없이 곁을 지켜 온 수호자 → 저승 새집에서 다시 함께할 식구" },
        { target: "seolgi", label: "흰 떡으로 맺은 길동무 → 혼자서는 못 할 일을 함께 넘는 연대" },
        { target: "naru", label: "어리숙해 보이던 관리 → 사람의 마음을 돌보는 법을 가르쳐 준 동료" },
        { target: "raon", label: "규칙을 지키는 권위자 → 결핍을 알아보고 후계자로 품어 준 어른" },
        { target: "gami", label: "같은 그리움, 남을 희생시키는 거울상 → 단호히 거절한 왜곡된 가족애" }
      ]
    },
    {
      id: "gangsuk",
      order: 2,
      name: "부엌 할멈 강숙",
      enName: "Gangsuk",
      role: "가택신 · 부엌의 신(조왕신)",
      group: "living",
      groupLabel: "이승 · 가택신",
      age: "불명 (혼령)",
      gender: "여성",
      motif: "조왕신 · 큰부인",
      symbol: "무쇠솥 · 흰 떡 · 가위",
      tagline: "퉁명스러운 꾸지람 뒤에 누구보다 뜨거운 가족애를 숨긴 부엌의 수호자",
      summary: "무쇠솥의 김을 타고 피어오르는 조왕신. 끼니를 거르는 강림에게 성을 내지만, 저승행을 결심한 강림을 위해 밤새 세 오빠의 옷감으로 주머니를 짓고 흰 떡과 가위를 챙겨 보내는 헌신적인 보호자다.",
      defaultImg2d: "assets/characters/gangsuk-2d.webp",
      defaultImg3d: "assets/characters/gangsuk-3d.webp",
      imgCutout: "assets/v24/image-11-2.webp",
      avatar: "assets/v24/image-12-2.webp",
      bible: {
        identity: "사남매를 먹이고 입히며 길러 온 집안의 보호자",
        desire: "여섯 식구가 다시 단란하게 모여 화목하게 사는 것, 강림이 지금의 삶을 돌보는 것",
        flaw: "세 오빠에 이어 강림마저 잃을까 봐 걱정하는 마음이 억센 잔소리로 표현됨",
        conflict: "세 오빠를 찾고 싶은 마음은 같지만, 눈앞의 강림을 지키는 것이 우선",
        turningPoint: "강림의 결단을 존중해 이승과의 연결 매개체(떡·가위·주머니)를 준비하고, 결말에 함께 저승 새집으로 이주",
        ability: "이승의 온기와 정성을 담은 음식·바느질로 강림의 저승길을 지탱함",
        voice: "억세고 퉁명스럽지만 속정 깊은 할머니 말투"
      },
      relations: [
        { target: "gangrim", label: "밤새 옷을 수선하고 흰 떡·가위를 챙겨 배웅하는 남은 가족" },
        { target: "gangsik", label: "함께 빈집을 지키며 사남매의 귀환을 기다리는 동반 가택신" },
        { target: "gami", label: "돌봄의 바느질(강숙) vs 집착의 바느질(가미 부인)이라는 선명한 시각적 대비" }
      ]
    },
    {
      id: "gangsik",
      order: 3,
      name: "문짝 할아범 강식",
      enName: "Gangsik",
      role: "가택신 · 대문의 신(문전신)",
      group: "living",
      groupLabel: "이승 · 가택신",
      age: "불명 (혼령)",
      gender: "남성",
      motif: "문전신 · 큰부인",
      symbol: "호랑이와 닭이 그려진 대문(세화)",
      tagline: "말없이 대문을 지키며 저승의 규율과 시간의 비밀을 일러 주는 문지기",
      summary: "세화(호랑이와 닭)가 그려진 대문 앞에서 피어오르는 문전신. 지쳐 잠든 강림에게 말없이 이불을 덮어 주며, 저승으로 떠나는 강림에게 적패지의 규율과 이승·저승의 시간 차를 일러 준다.",
      defaultImg2d: "assets/characters/gangsik-2d.webp",
      defaultImg3d: "assets/characters/gangsik-3d.webp",
      imgCutout: "assets/v24/image-11-3.webp",
      avatar: "assets/v24/image-12-3.webp",
      bible: {
        identity: "집의 드나듦을 수호하고 안과 밖의 경계를 지키는 문지기",
        desire: "남은 가족을 안전히 지키고 강림이 무사히 돌아오는 것",
        flaw: "그리움을 겉으로 드러내지 않고 묵묵히 삼키며 강인한 어른을 연기함",
        conflict: "세 오빠의 부재를 견디면서도 강림의 위험한 여정을 지켜봐야 하는 심경",
        turningPoint: "적패지와 시간 차의 규칙을 일러 주어 여정의 나침반이 되고, 결말에 저승 새집에서 가족과 재회",
        ability: "잡귀의 침입을 막아 문이 열려 있어도 안전한 집을 수호, 저승 경계의 규칙 통달",
        voice: "잔잔하고 진중한 어른 말투"
      },
      relations: [
        { target: "gangrim", label: "적패지와 시간 차를 일러 주며 저승길의 이정표가 되어 준 보호자" },
        { target: "gangsuk", label: "안팎을 함께 지키며 사남매를 키워 온 가택신 짝꿍" }
      ]
    },
    {
      id: "seolgi",
      order: 4,
      name: "설기 (병길)",
      enName: "Seolgi",
      role: "코믹 사이드킥 · 첫째 삽살개",
      group: "journey",
      groupLabel: "여정 · 세 삽살개",
      age: "15세",
      gender: "남성",
      motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 첫째 아들",
      symbol: "붉은 브릿지 · 동그란 눈과 환한 미소",
      tagline: "흰 떡 한 조각에 마음을 열고 강림 곁을 가장 적극적으로 지키는 첫째 길동무",
      summary: "세 삽살개의 맏형. 하얀 복슬털 사이로 동그란 눈을 드러내고 혀를 내민 채 웃는 밝은 성격으로, 갈래길에서 강림을 가장 먼저 따르며 위험 앞에서도 주저 없이 강림 편에 선다. 실은 세 오빠의 수명을 대신 살아 짐승이 된 가미 부인의 장남이다.",
      defaultImg2d: "assets/characters/seolgi-2d.webp",
      defaultImg3d: "assets/characters/seolgi-3d.webp",
      imgCutout: "assets/v24/image-11-4.webp",
      avatar: "assets/v24/image-12-6.webp",
      bible: {
        identity: "강림의 첫 번째 길동무이자 저승의 수호동물(정체는 가미 부인의 장남 병길)",
        desire: "대신 누린 삶의 빚을 갚고 떳떳하게 사는 것, 그리고 흰 떡!",
        flaw: "사람 말을 할 수 없어 진실을 몸짓과 짖음으로만 전해야 하는 답답함",
        conflict: "어머니 가미 부인의 회유와, 강림과 쌓은 동료애·부채감 사이의 갈등",
        turningPoint: "그림 속에서 자신들의 정체를 알아챈 뒤, 절정부에서 어머니를 뿌리치고 강림을 구함",
        ability: "우렁찬 짖음으로 원혼을 물리치고 코믹 송의 후렴을 책임지는 행동파",
        voice: "명랑한 짖음과 활기찬 꼬리 흔들기"
      },
      relations: [
        { target: "gangrim", label: "권위를 내려놓게 만들고 혼자서는 넘지 못할 위기를 함께 건너는 동료" },
        { target: "siru", label: "후각 탐정 둘째 동생과 찰떡 호흡" },
        { target: "jeolmi", label: "엉뚱한 막내를 챙기는 맏형" },
        { target: "gami", label: "어머니의 왜곡된 사랑을 거부하고 스스로 바른 길을 택함" }
      ]
    },
    {
      id: "siru",
      order: 5,
      name: "시루 (병구)",
      enName: "Siru",
      role: "코믹 사이드킥 · 둘째 삽살개",
      group: "journey",
      groupLabel: "여정 · 세 삽살개",
      age: "15세",
      gender: "남성",
      motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 둘째 아들",
      symbol: "눈을 덮은 하얀 앞머리 · 붉은 끝털",
      tagline: "앞은 잘 안 보여도 냄새 하나로 저승 표지와 사건의 실마리를 짚어 내는 후각 탐정",
      summary: "세 삽살개의 둘째. 복슬복슬한 하얀 앞머리가 눈을 완전히 덮어 엉뚱한 방향으로 행진하곤 하지만, 누구보다 예민한 코로 안개 낀 갈래길의 표지와 가짜 적패지의 냄새를 정확히 추적한다.",
      defaultImg2d: "assets/characters/siru-2d.webp",
      defaultImg3d: "assets/characters/siru-3d.webp",
      imgCutout: "assets/v24/image-11-5.webp",
      avatar: "assets/v24/image-12-7.webp",
      bible: {
        identity: "안개 속 갈래길의 길잡이이자 단서 추적 담당(정체는 가미 부인의 차남 병구)",
        desire: "남의 수명을 훔치지 않고 떳떳하게 곁을 지키는 것",
        flaw: "긴 앞머리 때문에 시야가 가려져 종종 엉뚱한 곳으로 돌진함",
        conflict: "자신도 모르는 사이 죄를 떠안았다는 부채감",
        turningPoint: "후각으로 까마귀와 저승 표지를 추적해 사건 해결의 결정적 통로를 염",
        ability: "저승 표지와 적패지의 냄새 추적, 좁은 개구멍 잠입",
        voice: "킁킁거리는 숨소리와 엉뚱한 방향 전환"
      },
      relations: [
        { target: "gangrim", label: "안개 낀 갈래길과 까마귀 사당 잠입에서 강림의 눈과 코가 되어 줌" },
        { target: "seolgi", label: "행동파 형과 함께 움직이는 삼형제 중 둘째" },
        { target: "gami", label: "자신들의 대신살이 진실을 깨닫고 어머니의 회유를 거부" }
      ]
    },
    {
      id: "jeolmi",
      order: 6,
      name: "절미 (병결)",
      enName: "Jeolmi",
      role: "코믹 사이드킥 · 셋째 삽살개",
      group: "journey",
      groupLabel: "여정 · 세 삽살개",
      age: "15세",
      gender: "남성",
      motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 셋째 아들",
      symbol: "머리 위 나뭇잎 · 결정적 재채기",
      tagline: "재채기 한 번으로 긴장을 풀고, 결정적 순간 바느질 바구니를 아궁이에 던지는 한 방의 막내",
      summary: "흙에 많이 굴러 머리 위에 나뭇잎을 달고 다니는 느긋한 막내. 매사에 반쯤 감긴 눈으로 재채기를 터뜨려 엄숙한 분위기를 깨지만, 절정부에서 가미 부인의 바느질 바구니를 은근슬쩍 아궁이에 던져 넣어 모든 희생자의 혼을 해방한다.",
      defaultImg2d: "assets/characters/jeolmi-2d.webp",
      defaultImg3d: "assets/characters/jeolmi-3d.webp",
      imgCutout: "assets/v24/image-11-6.webp",
      avatar: "assets/v24/image-12-8.webp",
      bible: {
        identity: "분위기 환기 담당이자 결정적 승부수를 날리는 막내(정체는 가미 부인의 삼남 병결)",
        desire: "흰 떡을 배불리 먹고 가족들과 오래 행복하게 사는 것",
        flaw: "타이밍 못 맞추는 재채기로 노래 끝음을 날리거나 소동을 일으킴",
        conflict: "가장 어리고 느긋해 보이지만 누구보다 단호하게 그릇된 굴레를 끊어 냄",
        turningPoint: "가미 부인의 바느질 바구니와 가짜 적패지 더미를 아궁이에 던져 넣어 사건을 종결",
        ability: "예측 불가한 타이밍의 재채기와 작은 체구를 살린 민첩한 기지",
        voice: "에취! 재채기와 느긋한 낑낑거림"
      },
      relations: [
        { target: "gangrim", label: "첫 만남의 긴장을 재채기로 풀고, 절정부에서 강림과 희생자들을 구원" },
        { target: "seolgi", label: "삼형제 막내로 형들과 늘 붙어 다님" },
        { target: "gami", label: "가미 부인의 저주 매개체(바느질 바구니)를 직접 불태워 굴레를 끊음" }
      ]
    },
    {
      id: "naru",
      order: 7,
      name: "선배 차사 나루",
      enName: "Naru",
      role: "저승 본청 관리 · 선배 차사",
      group: "journey",
      groupLabel: "저승 · 조력자",
      age: "불명",
      gender: "남성",
      motif: "이원사자 · 질토래비",
      symbol: "두루마리가 가득한 등짐 · 구슬 갓끈 · 엽전 꿰미",
      tagline: "산더미 같은 업무 속에서도 망자 한 사람 한 사람의 마음을 끝까지 살피는 저승의 관리",
      summary: "밀려드는 망자와 까마귀의 습격으로 일손 부족에 시달리는 저승 본청의 관리. 처음에는 유능한 강림에게 어리숙해 보이지만, 우는 아이의 사정을 헤아려 달래는 모습으로 '실무 능력'과 '마음을 돌보는 일'의 차이를 깨닫게 해 준다.",
      defaultImg2d: "assets/characters/naru-2d.webp",
      defaultImg3d: "assets/characters/naru-3d.webp",
      imgCutout: "assets/v24/image-11-7.webp",
      avatar: "assets/v24/image-12-5.webp",
      bible: {
        identity: "현몽 심사와 노잣돈 호위를 맡아 망자와 이승 가족의 인연을 잇는 저승 공무원",
        desire: "모든 망자가 부족함이나 외로움 없이 저승에서 화목하게 정착하는 것",
        flaw: "늘 일손이 부족해 피로에 찌들어 있으며 물리적 위협에 취약함",
        conflict: "저승의 엄격한 규칙과 망자를 돕고 싶은 마음, 부족한 일손 사이의 충돌",
        turningPoint: "강림과 함께 일하며 신뢰하는 동료가 되고, 귀환길 원혼들의 보호를 맡음",
        ability: "혼을 인도하는 직능 덕에 갈래길에서도 결코 길을 잃지 않음",
        voice: "정중하고 사무적이지만 진심이 묻어나는 한숨 섞인 말투"
      },
      relations: [
        { target: "gangrim", label: "독선적으로 일하던 강림에게 '사람의 마음을 돌보는 동료의 일'을 보여 줌" },
        { target: "raon", label: "저승의 질서와 행정을 현장에서 떠받치는 충직한 실무자" }
      ]
    },
    {
      id: "raon",
      order: 8,
      name: "저승왕 라온",
      enName: "King Raon",
      role: "저승의 통치자 · 증여자",
      group: "journey",
      groupLabel: "저승 · 통치자",
      age: "불명",
      gender: "남성",
      motif: "염라대왕",
      symbol: "사인검 · 명부 · 청록 불꽃무늬 왕복",
      tagline: "저승의 엄격한 법도를 지키면서도 강림의 결핍을 꿰뚫어 보고 새 길을 열어 주는 어른",
      summary: "육중한 풍채와 검붉은 왕복으로 저승의 권위를 구현하는 통치자. 강림과의 목검 대련으로 실력을 인정해 조사 임무를 맡기며, 잔치 밤 강림의 불안을 위로한다. 결말에는 강림의 자청을 받아들여 차기 지도자이자 '저승의 공주'로 맞아들인다.",
      defaultImg2d: "assets/characters/raon-2d.webp",
      defaultImg3d: "assets/characters/raon-3d.webp",
      imgCutout: "assets/v24/image-11-8.webp",
      avatar: "assets/v24/image-12-4.webp",
      bible: {
        identity: "명부를 관장하며 저승의 질서를 수호하는 왕이자, 부족한 이를 이끄는 어른",
        desire: "흔들린 저승의 질서를 바로잡고 모든 주민이 평온히 사는 것",
        flaw: "왕으로서 저승의 규칙에 묶여 직접 개입하거나 모든 진실을 발설할 수 없음",
        conflict: "억울한 혼을 구제하고 싶은 인애와, 어길 수 없는 저승 법도 사이의 경계",
        turningPoint: "강림의 성장과 선택을 목도하고 차사 임명 및 저승의 공주 승좌 의식을 거행",
        ability: "명부 관장, 저승에서 일어나는 모든 일을 꿰뚫어 보는 통찰력, 뛰어난 검술",
        voice: "낮고 굵게 울리는 위엄과 따뜻함을 겸비한 목소리"
      },
      relations: [
        { target: "gangrim", label: "실력을 시험하고 불안을 위로하며, 끝내 저승의 공주이자 새 가족으로 품어 줌" },
        { target: "naru", label: "저승 행정 체계를 함께 운영하는 통치자" }
      ]
    },
    {
      id: "gami",
      order: 9,
      name: "가미 부인",
      enName: "Lady Gami",
      role: "메인 빌런 · 강림의 거울상",
      group: "villain",
      groupLabel: "대적자 · 빌런",
      age: "40세",
      gender: "여성",
      motif: "과양생처 · 동방삭",
      symbol: "붉은 실과 바늘이 담긴 바느질 바구니 · 까마귀",
      tagline: "가족과 영원히 함께하고 싶다는 같은 소망을 위해 타인의 수명을 빼앗는 어머니",
      summary: "앓는 삼형제를 살리려 강림의 세 오빠에게 화장을 입히고 가짜 적패지로 대신 바친 장본인. 붉은 실 바느질로 산 사람의 혼을 저승에 바쳐 아들들을 되찾으려 한다. 가족을 위한다는 명분이 타인을 해칠 때 도달하는 파국을 보여 주는 강림의 그림자다.",
      defaultImg2d: "assets/characters/gami-2d.webp",
      defaultImg3d: "assets/characters/gami-3d.webp",
      imgCutout: "assets/v24/image-11-9.webp",
      avatar: "assets/v24/image-12-10.webp",
      bible: {
        identity: "삼형제를 곁에 붙잡아 두기 위해 금지된 주술을 멈추지 않는 어머니",
        desire: "아들 삼형제가 살아 숨 쉬며 자신 곁에 영원히 머무는 것",
        flaw: "가족을 위해서라면 타인의 희생도 불사하는 극단적 집착과 통제욕",
        conflict: "아들들을 위해 저지른 일이 오히려 아들들(세 삽살개)의 외면으로 돌아오는 비극",
        turningPoint: "끝까지 반성하지 않고 강림에게 세 오빠를 되살려 주겠다는 거래를 제안하다 거절당함",
        ability: "얼굴을 바꾸는 화장술, 가짜 적패지 바느질 주술, 까마귀와 원혼 사역",
        voice: "다정하고 나긋하지만 날이 서린 서늘한 말투"
      },
      relations: [
        { target: "gangrim", label: "같은 그리움에서 출발했으나 정반대의 선택을 보여 주는 거울상" },
        { target: "seolgi", label: "수명을 훔쳐 살린 친아들들에게 끝내 거부당하는 비극적 어머니" },
        { target: "gangsuk", label: "헌신의 바느질(강숙)과 대비되는 집착의 바느질(가미 부인)" }
      ]
    }
  ],

  // 2. 5막 서사 + 스토리보드
  storyActs: [
    {
      num: "01",
      act: "발단",
      title: "세 오빠의 실종",
      img: "assets/storyboard/act1.webp",
      caption: "가미 부인이 내민 삼형제 그림 속에서 세 오빠의 얼굴을 알아보는 강림",
      beats: [
        "옥 윷 네 가락을 한 가락씩 나눠 가진 사남매 — 관리가 되겠다며 떠난 세 오빠가 돌아오지 않는다.",
        "앓는 세 아들을 살리려던 가미 부인이 가짜 적패지로 세 오빠를 대신 바쳤던 과거.",
        "관리가 된 강림은 가미 부인이 내민 그림에서 오빠들의 얼굴을 발견하고, 가택신의 떡·가위와 함께 저승행을 자청한다."
      ]
    },
    {
      num: "02",
      act: "전개",
      title: "갈래길과 저승 본청",
      img: "assets/storyboard/act2.webp",
      caption: "안개 낀 갈래길에서 흰 떡을 나눠 주며 세 삽살개와 길동무가 되는 강림",
      beats: [
        "빛바랜 안개 속 갈래길에서 흰 떡을 나눠 주며 세 삽살개(설기·시루·절미)와 길동무가 된다.",
        "적패지를 노리는 원혼의 초가집에서 사투 끝에 전립이 벗겨지고 묶었던 머리가 풀린다.",
        "일손 부족한 저승 본청에서 현몽 심사·노잣돈 호위를 도우며, 혼자 일할 때 놓치고 있던 마음을 배운다."
      ]
    },
    {
      num: "03",
      act: "위기",
      title: "명부의 모순",
      img: "assets/storyboard/act3.webp",
      caption: "저승 궁궐 연무장에서 저승왕 라온과 목검 대련으로 실력을 증명하는 강림",
      beats: [
        "몸째 끌려간 세 사람과 맞지 않는 명부 기록 — 강림은 저승왕 라온에게 목검 대련으로 실력을 증명하고 조사 임무를 맡는다.",
        "잔치 밤 라온의 위로를 받으며 곁을 지켜 온 가택신의 소중함을 뒤늦게 깨닫는다.",
        "노잣돈 미끼로 까마귀 우두머리를 붙잡아 심문한 끝에, 이승의 여인 가미 부인이 가짜 적패지를 짓고 있음을 밝혀낸다."
      ]
    },
    {
      num: "04",
      act: "절정",
      title: "옥 윷 세 가락",
      img: "assets/storyboard/act4.webp",
      caption: "궤에서 쏟아진 세 오빠의 옥 윷 세 가락을 보고 진실 앞에 무너지는 강림",
      beats: [
        "가미 부인의 집에서 쏟아진 세 오빠의 옥 윷 세 가락 — 오빠들이 오래전에 죽었음을 깨닫고 무너지는 강림.",
        "대신 누린 삶에 부채감을 느낀 세 삽살개가 어머니의 회유를 뿌리치고 강림을 구하며 바느질 바구니를 아궁이에 던진다.",
        "가미 부인을 제압한 강림은 오빠들을 되살려 주겠다는 유혹을 단호히 거절한다."
      ]
    },
    {
      num: "05",
      act: "결말",
      title: "저승의 새 식구",
      img: "assets/storyboard/act5.webp",
      caption: "가택신, 세 오빠, 세 삽살개와 저승의 새집에서 다시 한 식구가 된 강림",
      beats: [
        "가짜 적패지가 불타며 고을의 희생자들이 깨어나고, 강림은 갈래길 원혼들을 위해 제사와 새 적패지·노잣돈을 마련한다.",
        "같은 비극을 막기 위해 스스로 차사가 되기를 청하고, 저승왕 라온은 강림을 '저승의 공주'로 맞아들인다.",
        "가택신과 함께 저승의 새집으로 옮겨 세 오빠·삽살개와 다시 한 식구가 된 강림은 가족을 잃은 아이의 길을 찾아 준다."
      ]
    }
  ],

  // 3. 뮤지컬 넘버 (슬라이드 9 최신 6곡)
  songs: {
    gangrim: [
      {
        type: "I Want Song",
        en: "Somewhere Beyond",
        ko: "저 너머 어딘가에",
        desc: "지워져 가는 단서를 붙들고 세 오빠가 있는 곳으로 가고 싶은 강림의 간절한 마음. 갈래길에서는 삽살개들에게 혼잣말하듯 낮고 쓸쓸한 흥얼거림으로 변주된다.",
        moments: ["발단 (노래)", "갈래길 (흥얼거림)"]
      },
      {
        type: "Main Theme",
        en: "We Will Meet Again",
        ko: "다시 만날 거야",
        desc: "여정을 끝까지 해내려는 의지를 담은 작품 전체의 주선율. 저승 도착 순간 오케스트라 연주로 울리고, 위기 끝 이승 귀환길에 온전한 노래로, 결말 재회 장면에 다시 돌아온다.",
        moments: ["저승 도착 (연주)", "위기 끝 (노래)", "결말 (재회 리프레이즈)"]
      }
    ],
    characters: [
      {
        type: "Villain Song",
        en: "Anything for You",
        ko: "너흴 위해서라면 무엇이든 할 수 있어",
        singer: "가미 부인",
        charId: "gami",
        avatar: "assets/characters/gami-2d.webp",
        desc: "프롤로그에서는 다정한 어머니의 목소리로 가짜 적패지를 꿰매고, 절정 직전에는 사납게 변주되어 귀신과 괴물을 불러낸다."
      },
      {
        type: "Character Song",
        en: "The Work Never Ends",
        ko: "일이 끝나질 않아",
        singer: "선배 차사 나루",
        charId: "naru",
        avatar: "assets/characters/naru-2d.webp",
        desc: "지게를 멘 채 한숨으로 끝없는 일감을 읊고, 숨을 돌릴 때마다 새 두루마리가 날아와 다음 소절로 떠밀리는 유쾌한 저승 행정 넘버."
      },
      {
        type: "Comic Song",
        en: "Safe and Sound Today",
        ko: "오늘도 무사히",
        singer: "강림 & 세 삽살개",
        charId: "seolgi",
        avatar: "assets/characters/seolgi-2d.webp",
        desc: "노잣돈 호위 행진 중 강림만 엄격히 가사를 부르고, 후렴은 설기의 짖음·시루의 엉뚱한 행진·절미의 재채기가 채우는 코믹 송."
      },
      {
        type: "Entrance Song",
        en: "Make Way for Raon",
        ko: "라온 납시오",
        singer: "저승왕 라온",
        charId: "raon",
        avatar: "assets/characters/raon-2d.webp",
        desc: "저승 궁궐의 웅장한 궁중 의례 속에 모습을 드러내는 저승왕 라온의 압도적 권위와 스펙터클을 담은 등장 송."
      }
    ],
    timeline: [
      { act: "발단", iwant: "노래", main: null },
      { act: "갈래길", iwant: "흥얼거림", main: null },
      { act: "저승 도착", iwant: null, main: "연주" },
      { act: "위기 끝", iwant: null, main: "노래" },
      { act: "결말", iwant: null, main: "다시" }
    ]
  },

  // 4. 세계관 3층 공간 + 5장 컨셉아트 + 규칙
  world: {
    realms: [
      {
        id: "living",
        name: "이승",
        en: "The Living Realm",
        palette: "황토빛 길 · 맑은 하늘 · 닫힌 가미 부인의 집",
        tagline: "가택신이 지키는 따뜻한 일상과, 그 평온에 스며든 어두운 균열",
        desc: "조선 시대를 모티프로 한 밝고 온화한 공간. 문짝 할아범과 부엌 할멈의 보살핌 아래 문이 열려 있어도 안전한 강림의 집과 달리, 까마귀가 울고 굳게 닫힌 가미 부인의 집은 안식처가 왜곡된 균열을 드러낸다.",
        ruleTitle: "적패지 (赤牌旨)",
        ruleSummary: "이승에서 장례를 치를 때 발행되는 저승문 통행증",
        ruleBullets: [
          "적패지를 받은 혼만 저승문을 통과할 수 있다.",
          "예외적으로 이승의 고을 수령이 저승 파견 공무를 위해 제한 발행한다.",
          "가미 부인이 붉은 실로 꿰맨 가짜 적패지가 산 사람의 혼까지 저승으로 끌어들이며 사건이 시작된다."
        ],
        images: [
          { src: "assets/world/gangrim-house.webp", title: "이승 · 강림의 집", caption: "가택신의 보살핌 아래 대문이 열려 있어도 정갈하고 따뜻한 사남매의 집" },
          { src: "assets/world/gami-house.webp", title: "이승 · 가미 부인의 집", caption: "까마귀 그림자가 드리우고 문이 굳게 닫힌 채 바느질 바구니가 놓인 폐쇄적 공간" }
        ]
      },
      {
        id: "crossroads",
        name: "갈래길",
        en: "The Misty Crossroads",
        palette: "빛바랜 흰 안개 · 헹기못 · 원혼과 괴물",
        tagline: "장례를 치르지 못한 혼이 떠도는 이승과 저승 사이의 경계",
        desc: "원전 〈차사본풀이〉의 78갈래길과 헹기못에서 모티프를 가져온 미로. 정해진 길에서 벗어나면 절벽 아래 안개 바다와 괴물이 도사린다. 강림이 세 삽살개를 만나고, 결말에 원혼 구제를 약속하며 영웅으로 성장하는 통과 의례의 무대다.",
        ruleTitle: "원혼 (冤魂)",
        ruleSummary: "장례를 치르지 못해 적패지 없이 갈래길에 갇힌 혼령",
        ruleBullets: [
          "적패지가 없어 저승문에 들지 못한 혼들은 초가집에서 길손을 홀려 적패지를 노린다.",
          "강림은 갈래길 원혼의 사정을 이해한 뒤, 이승의 제사·새 적패지·노잣돈으로 다시 저승문을 열어 준다."
        ],
        images: [
          { src: "assets/world/crossroads.webp", title: "경계 · 갈래길과 헹기못", caption: "빛바랜 안개 속 절벽 길과 도깨비불이 감도는 헹기못, 안개 너머의 거대한 그림자" }
        ]
      },
      {
        id: "underworld",
        name: "저승",
        en: "The Underworld",
        palette: "남청·먹색 하늘 · 선명한 원색 건물 · 궁궐",
        tagline: "명부와 행정, 현몽 배달과 노잣돈 호위가 살아 숨 쉬는 거대한 사후 세계",
        desc: "짙은 남청빛 밤하늘 아래 조선 건축 양식의 붉은 등불이 빛나는 저승 고을과 차사 본청, 그리고 궁중 의례의 위엄을 품은 저승왕 라온의 궁궐. 이승보다 시간이 느리게 흐르며, 차사들은 현몽 심사와 노잣돈 호위로 망자와 산 가족의 인연을 잇는다.",
        ruleTitle: "명부 (名簿) & 저승의 규칙",
        ruleSummary: "저승이 관리하는 사람의 수명 기록과 경계의 법도",
        ruleBullets: [
          "산 사람은 명부에 이름이 없어 저승문에서 기약 없이 대기한다.",
          "명부 밖의 혼이라도 저승에 오래 머물면 묶여 다시 이승으로 돌아가지 못한다.",
          "저승의 하루는 이승의 여러 날 — 이 시간 차가 사건의 진실을 꿰뚫는 열쇠가 된다."
        ],
        images: [
          { src: "assets/world/underworld-town.webp", title: "저승 · 저승 고을과 차사 본청", caption: "이승과 같은 한옥 양식으로 두 세계를 잇는 남청빛 하늘 아래 저승 고을" },
          { src: "assets/world/underworld-palace.webp", title: "저승 · 저승왕 라온의 궁궐", caption: "조선 궁중 의례와 연회 기록을 고증해 위엄을 세운 저승왕의 정전" }
        ]
      }
    ],
    customs: [
      {
        title: "노잣돈 호위",
        tag: "한국 상장례 풍속",
        from: "망자의 먼 길에 챙겨 보내는 돈",
        to: "저승의 살림 밑천을 차사가 호위해 배달하는 행정 업무 — 엽전을 노리는 까마귀와의 추격전으로 구현"
      },
      {
        title: "현몽 배달",
        tag: "민속적 상상력",
        from: "꿈에 찾아와 안부를 전하는 망자",
        to: "저승 본청의 심사를 거쳐 이승 가족에게 안부와 진심을 전하는 '꿈 배달' 시스템"
      },
      {
        title: "다르게 흐르는 시간",
        tag: "경계의 규칙",
        from: "이승과 저승의 시간 격차",
        to: "이승의 시간이 저승보다 빠르게 흐르며, 명부 밖 혼이 오래 머물면 저승에 묶이는 긴박한 타임 리밋"
      }
    ],
    historicalRecords: [
      {
        num: "01",
        title: "이승의 관아 · 민가 · 복식",
        subtitle: "한복의 구성, 실용적인 개량",
        desc: "김홍도의 풍속화 속 복식과 생활상을 고증해, 한복의 구조를 살리면서도 강림이 역동적으로 움직일 수 있는 실용적 무복으로 개량.",
        img: "assets/references/hist-danwon.webp",
        source: "김홍도, 『단원풍속도첩』 「빨래터」 (국립중앙박물관 소장, 퍼블릭 도메인)"
      },
      {
        num: "02",
        title: "저승 고을",
        subtitle: "이승과 같은 건축 양식",
        desc: "조선 후기 고을과 누각의 배치 기록을 바탕으로, 이승과 같은 건축 양식을 저승 고을에 적용해 두 세계를 하나의 문화권으로 연결.",
        img: "assets/references/hist-pyongyang.webp",
        source: "전 김홍도, 「평양감사향연도」 부분 (퍼블릭 도메인)"
      },
      {
        num: "03",
        title: "저승왕의 궁궐",
        subtitle: "궁중 의례와 연회 기록",
        desc: "조선 궁중 진연과 의례 도병의 색채·배치·의물을 반영해 저승 궁궐의 승좌 의식, 환영 잔치, 연무장 목검 대련을 시각화.",
        img: "assets/references/hist-imin.webp",
        source: "「임인진연도병」 (고종 39년 궁중기록화)"
      },
      {
        num: "04",
        title: "강림의 액션",
        subtitle: "고유 검법 본국검",
        desc: "조선 정조 대 편찬된 『무예도보통지』 본국검의 보법·자세·검 궤적을 기준으로 삼아, 전통 무예 실연자 자문·모션 캡처로 액션을 설계.",
        img: "assets/references/hist-muye.webp",
        source: "『무예도보통지』 권3 본국검총도 (1790)"
      }
    ]
  },

  // 5. 원전 · 판본 데이터 & 디즈니 구조 비교 (접이식/탭 시각화)
  research: {
    variants: ["박봉춘", "고대중", "이영주", "김해춘", "안사인", "김덕삼", "문창헌", "강순선", "이정자"],
    featuredVariants: [4, 5], // 안사인, 김덕삼 (0-indexed)
    variantRows: [
      { group: "버무왕 삼형제", label: "1~2. 단명 선고·수행 및 과양생처 피살", vals: [1,1,1,1,1,1,1,1,1] },
      { group: "과양생처", label: "3~4. 구슬 환생 출생 및 과거급제 날 급사", vals: [1,1,1,1,1,1,1,1,1] },
      { group: "강림 서사", label: "5~10. 염라왕 포박·재판 해결·차사 좌정", vals: [1,1,1,1,1,1,1,1,1] },
      { group: "후일담 1", label: "11. 까마귀의 적패지 배달 실수", vals: [0,0,1,1,1,1,0,1,1] },
      { group: "후일담 2", label: "12. 강림의 동방삭 포획", vals: [0,0,0,0,1,1,0,0,1] }
    ],
    variantSource: "김형근·김헌선, 「제주도 무속신화 〈차사본풀이〉 연구」, 『정신문화연구』 31권 3호(2008), 249쪽 재구성",
    mythComparison: [
      {
        name: "바리공주",
        original: "자신을 버린 부모를 살리려 저승까지 다녀온 딸",
        barrier: "버림받고도 바치는 수직적 효",
        isOurs: false
      },
      {
        name: "세경본풀이",
        original: "분명한 사정에도 부모에게 배척당하고 쫓겨난 자청비",
        barrier: "다뤄지지 않는 처분의 부당함",
        isOurs: false
      },
      {
        name: "제석본풀이",
        original: "벌은 당금애기에게만, 아들들은 스님에게 인정받음",
        barrier: "남성 중심의 권위 체계",
        isOurs: false
      },
      {
        name: "차사본풀이 (선정)",
        original: "떠난 가족을 아끼고 장례·제사로 끝까지 배웅하는 마음",
        barrier: "위계 없이 전 세계 관객이 공감하는 그리움과 애도",
        isOurs: true
      }
    ],
    disneyCases: [
      {
        title: "니모를 찾아서",
        year: "2003 · Disney·Pixar",
        img: "assets/references/nemo.webp",
        steps: ["사라진 하나 남은 아들 니모", "바다를 두려워하던 말린의 출발", "길동무 도리", "아들을 믿고 놓아주는 아버지"]
      },
      {
        title: "겨울왕국",
        year: "2013 · WDAS",
        img: "assets/references/frozen.webp",
        steps: ["닫힌 문 너머, 왕국을 떠난 언니", "그리움과 사랑으로 나선 안나", "올라프 · 크리스토프", "다시 열린 성문, 자매의 사랑"]
      },
      {
        title: "강림: 저승으로 가는 길",
        year: "2026 Proposal · 8조",
        img: "assets/characters/gangrim-3-3d.webp",
        steps: ["실종된 세 오빠", "저승행을 자청한 강림", "세 삽살개 · 선배 차사", "저승에서 얻는 새 가족"],
        highlight: true
      }
    ]
  },

  // 6. IP 확보 및 확장 전략
  ipStrategy: {
    rights: [
      {
        num: "01",
        type: "저작권",
        title: "가짜 적패지 중심의 플롯",
        desc: "원전에 없는 '붉은 실 바느질 가짜 적패지'와 삼형제 대신살이 인과관계를 시나리오·스토리보드로 개봉 전 고정 및 등록.",
        img: "assets/storyboard/act4.webp",
        imgNote: "본편 핵심 스토리보드 5막 전개"
      },
      {
        num: "02",
        type: "미술저작물",
        title: "강림의 3단계 성장 디자인",
        desc: "포교 장교 → 저승 여행 → 차사 좌정의 3단계 변화와 세 삽살개 붉은 브릿지 등 캐릭터 원화·다각도 설정화를 미술저작물로 등록.",
        img: "assets/references/ip-turnaround.webp",
        imgNote: "강림 차사 좌정 턴어라운드 & 표정 시트"
      },
      {
        num: "03",
        type: "상표권 · 디자인권",
        title: "영문 로고 · 옥 윷 · 삽살개 심볼",
        desc: "Disney GANGRIM 영문 로고타입, 옥 윷 입체 조형, 세 삽살개 단청 그래픽 심볼을 주요국 상표·디자인권으로 출원.",
        img: "assets/references/ip-brand.webp",
        imgNote: "영문 타이틀 로고 & 삽살개 원형 심볼"
      }
    ],
    precedents: [
      {
        title: "모아나 뉴질랜드 프리미어",
        img: "assets/references/case-moana.webp",
        desc: "오세아니아 현지 문화 자문·현지 프리미어와 브랜드 협업으로 문화적 신뢰 구축"
      },
      {
        title: "코코 멕시코시티 프리미어",
        img: "assets/references/case-coco.webp",
        desc: "미국보다 앞선 멕시코 선행 개봉과 현지 문화 축제 연계로 폭발적 화제성 확보"
      }
    ],
    localLaunch: [
      { title: "생활한복 · 아동 코스튬", desc: "강림의 청록 불꽃무늬 무복을 재해석한 캐릭터 의류 및 방한 관광객 한복 체험 라인업" },
      { title: "개봉 시즌 한정 다과 세트", desc: "흰 떡으로 맺은 설기·시루·절미와의 인연을 전통 떡·디저트 브랜드 협업 패키지로 연결" },
      { title: "국립중앙박물관 특별 시사회", desc: "실제 유물을 보존하는 국가 기관에서 본국검·조선 의례 고증 공개 및 옥 윷 놀이 굿즈 출시" }
    ],
    mascot: [
      { title: "세 삽살개 대형 조형물 · 포토존", desc: "개봉 전 도심과 극장가에 설기·시루·절미 조형물을 선설치해 관객 친근감 형성" },
      { title: "반려견 용품 (펫 리테일)", desc: "한국 토종견 정체성을 살려 일회성 굿즈를 넘어 보호자가 일상 구매하는 반려견 용품 라인업 확장" }
    ],
    roadmap: [
      { num: "01", phase: "스핀오프", title: "에피소드 시리즈", desc: "현몽 배달·노잣돈 호위를 중심으로 망자와 가족의 사연을 푸는 저승 행정 에피소드 시리즈" },
      { num: "02", phase: "스핀오프", title: "키즈 숏폼", desc: "저승 수호동물이 된 세 삽살개가 길 잃은 혼을 안내하며 벌이는 저연령층 타깃 유쾌한 소동극" },
      { num: "03", phase: "재관람", title: "싱어롱 특별 상영", desc: "Somewhere Beyond · We Will Meet Again 등 주요 뮤지컬 넘버를 전 세계 극장에서 함께 즐기는 재관람" },
      { num: "04", phase: "체험 확장", title: "테마파크 · 디지털 게임", desc: "저승 갈래길 어트랙션과 인터랙티브 디지털 게임으로 극장 밖 세대를 아우르는 장기 프랜차이즈" }
    ]
  },

  // 7. 기말 발표 슬라이드 20장 + 요약 대본
  slides: [
    { num: 1, title: "표지 · 강림: 저승으로 가는 길", note: "한국 신화 〈차사본풀이〉를 바탕으로, 실종된 오빠들을 찾아 나선 소녀 강림이 차사이자 저승의 공주로 거듭나는 디즈니 장편 뮤지컬 애니메이션 제안." },
    { num: 2, title: "한 장으로 보는 기획 제안", note: "돌봄과 연대의 서사, 한국 상장례 문화 기반 저승 세계관, 세 삽살개 펫 리테일과 저승 행정 스핀오프 IP 전략, 요구사항 R1~R5 매핑." },
    { num: 3, title: "01 소재 선정 · 귀양풀이와 차사본풀이", note: "9개 판본 서사 단락 비교 결과, 두 후일담과 장례의 유래를 모두 담은 안사인·김덕삼 구연본을 기초 판본으로 선정." },
    { num: 4, title: "01 소재 선정 · 가족으로 읽는 차사본풀이", note: "집 안과 밖의 공간 대비, 가족을 향한 그리움에서 출발하는 세 이야기, 떠난 가족을 잘 보내려는 마음에서 비롯된 장례의 유래." },
    { num: 5, title: "02 보편성과 특수성 · 위계 없이 통하는 가족의 마음", note: "수직적 효·남성 권위에 묶인 다른 한국 신화와 달리, 〈차사본풀이〉는 떠난 가족을 아끼고 배웅하는 보편 정서로 글로벌 관객에게 닿는다." },
    { num: 6, title: "02 보편성과 특수성 · 디즈니 선행 사례", note: "〈니모를 찾아서〉·〈겨울왕국〉의 4단계 구조(가족 이별 → 출발 → 길 위의 유대 → 새 가족)에 한국의 애도 문화를 더해 핵심 주제를 확정." },
    { num: 7, title: "02 보편성과 특수성 · 오프닝 5분 압축 전략", note: "원전의 앞 두 서사를 강림과 세 오빠의 생이별 오프닝 5분으로 압축해, 관객이 강림의 그리움과 I Want Song에 곧바로 몰입하게 설계." },
    { num: 8, title: "03 서사 · 5막 시놉시스와 스토리보드", note: "발단(세 오빠 실종) → 전개(갈래길·저승 본청) → 위기(명부의 모순·대련) → 절정(옥 윷 세 가락·유혹 거절) → 결말(저승의 공주·새 식구)." },
    { num: 9, title: "03 음악 · 강림의 두 선율과 6곡 넘버", note: "강림의 I Want Song(Somewhere Beyond)과 Main Theme(We Will Meet Again) 두 선율이 극 전체를 잇고, 조연 4곡이 개성을 더한다." },
    { num: 10, title: "03 인물 · 강림의 3단계 외형·내면 성장", note: "포교 장교(묶은 머리·고압적) → 저승 여행(풀린 머리·감정 해방) → 차사 좌정(검은 갓·붉은 실 땋은 머리·자신감)." },
    { num: 11, title: "03 인물 · 원전과 민속에서 태어난 조연 8인", note: "부엌 할멈 강숙·문짝 할아범 강식, 세 삽살개 설기·시루·절미, 선배 차사 나루, 저승왕 라온, 메인 빌런 가미 부인." },
    { num: 12, title: "03 관계도 · 이승에서 잃은 것과 여정에서 얻는 것", note: "이승의 결핍(치원 원님·가택신·세 오빠)이 여정의 만남(라온·나루·세 삽살개)을 통해 이해·돌봄·가족의 가치로 회복되며, 가미 부인이 거울상으로 대비된다." },
    { num: 13, title: "03 세계관 · 명부와 적패지로 이어진 3층 공간", note: "이승(적패지 발행) ↔ 갈래길(원혼의 경계) ↔ 저승(명부 관리)이 규칙으로 맞물리며, 가짜 적패지가 이 질서를 비틀어 사건을 연다." },
    { num: 14, title: "04 진정성 전략 1 · 원전의 소재", note: "과양생처+동방삭, 저승 본메(가위·옥 윷), 78갈래길·헹기못, 흰 강아지, 상례의 유래, 까마귀 후일담을 극의 핵심 장치로 재편." },
    { num: 15, title: "04 진정성 전략 2 · 한국의 풍속과 민속적 상상력", note: "노잣돈 호위와 현몽 배달, 다르게 흐르는 시간 등 상장례 풍속을 차사의 업무로 구체화해 산 자와 망자의 인연을 잇는다." },
    { num: 16, title: "04 진정성 전략 3 · 조선의 기록 고증", note: "단원풍속도첩 빨래터, 평양감사향연도, 임인진연도병, 무예도보통지 본국검총도 등 실물 사료 기반 미술·액션 고증." },
    { num: 17, title: "05 IP 확보 · 원전 위 새 표현 3영역 권리화", note: "퍼블릭 도메인 원전과 분리되는 독창 표현을 저작권(플롯·스토리보드), 미술저작물(3단계 캐릭터·설정화), 상표·디자인권(로고·옥 윷·심볼)으로 선점." },
    { num: 18, title: "05 IP 확장 · 한국 로컬 런칭과 마스코트 상품화", note: "모아나·코코 선행 사례를 계승해 생활한복·한정 다과·국립중앙박물관 시사회와 세 삽살개 조형물·펫 리테일(반려견 용품)을 전개." },
    { num: 19, title: "05 IP 확장 · 개봉 이후 이야기에서 체험으로", note: "저승 행정 에피소드 시리즈, 삽살개 키즈 숏폼, 전 세계 싱어롱 상영, 테마파크 어트랙션·디지털 게임으로 장기 프랜차이즈 구축." },
    { num: 20, title: "클로징 · 가족을 찾아, 세상 너머로", note: "세 오빠를 찾아 저승으로 떠난 강림이 남의 가족까지 지키는 차사가 되는 이야기, 〈강림: 저승으로 가는 길〉." }
  ]
};
