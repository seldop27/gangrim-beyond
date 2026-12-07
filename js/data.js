// <강림: 저승으로 가는 길> 캐릭터 바이블 데이터셋 (가택신 부부 · 삽살개 삼형제 통합 6박스 구성)
window.GANGRIM_DATA = {
  characters: [
    {
      id: "gangrim",
      name: "강림",
      enName: "Gangrim",
      role: "포교 장교 → 저승 차사",
      age: "19세",
      gender: "여성",
      motif: "원전의 강림 · 큰부인",
      symbol: "옥 윷 한 가락 · 본국검 · 붉은 명주실",
      quote: '"오빠들을 위해서라면, 나는 뭐든지 할 수 있어."',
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
      imgCutout: "assets/cast/gangrim.webp",
      avatar: "assets/cast/gangrim-avatar.webp",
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
        { target: "gataek", label: "당연하게 여기던 집의 돌봄과 문지기 → 여정 끝에 되찾아 저승 새집에서 함께할 가족" },
        { target: "sapsal", label: "흰 떡으로 맺은 세 길동무 → 혼자서는 못 할 일을 함께 넘는 연대" },
        { target: "naru", label: "어리숙해 보이던 관리 → 사람의 마음을 돌보는 법을 가르쳐 준 동료" },
        { target: "raon", label: "규칙을 지키는 권위자 → 결핍을 알아보고 후계자로 품어 준 어른" },
        { target: "gami", label: "같은 그리움, 남을 희생시키는 거울상 → 단호히 거절한 왜곡된 가족애" }
      ]
    },
    {
      id: "gataek",
      isDuo: true,
      name: "부엌 할멈 · 문짝 할아범",
      enName: "Gangsuk · Gangsik",
      imgCutout: "assets/cast/gataek-duo.webp",
      avatar: "assets/cast/gataek-avatar.webp",
      members: [
        {
          id: "gangsuk",
          label: "01 부엌 할멈 강숙",
          name: "부엌 할멈 강숙",
          enName: "Gangsuk",
          role: "조왕신 (부엌의 가택신)",
          age: "불명 (혼령)",
          gender: "여성",
          motif: "조왕신 · 큰부인",
          symbol: "무쇠솥 · 흰 떡 · 가위",
          quote: '"항상 저만 바쁘다고 밖으로 싸돌아다녀서는. 끼니라도 꼬박꼬박 챙기라고!"',
          tagline: "퉁명스러운 꾸지람 뒤에 누구보다 뜨거운 가족애를 숨긴 부엌의 수호자",
          summary: "무쇠솥의 김을 타고 피어오르는 조왕신. 끼니를 거르는 강림에게 성을 내지만, 저승행을 결심한 강림을 위해 밤새 세 오빠의 옷감으로 주머니를 짓고 흰 떡과 가위를 챙겨 보내는 헌신적인 보호자다.",
          img2d: "assets/characters/gangsuk-2d.webp",
          img3d: "assets/characters/gangsuk-3d.webp",
          subtitle: "조왕신 · 부엌의 수호자",
          desc: "무쇠솥의 김을 타고 피어오르는 부엌의 가택신. 잔소리가 억세지만 밤새 흰 떡과 가위, 주머니를 챙겨 강림의 저승길을 지탱해 준다.",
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
            { target: "gami", label: "돌봄의 바느질(강숙) vs 집착의 바느질(가미 부인)이라는 선명한 시각적 대비" }
          ]
        },
        {
          id: "gangsik",
          label: "02 문짝 할아범 강식",
          name: "문짝 할아범 강식",
          enName: "Gangsik",
          role: "문전신 (대문의 가택신)",
          age: "불명 (혼령)",
          gender: "남성",
          motif: "문전신 · 큰부인",
          symbol: "호랑이와 닭이 그려진 대문(세화)",
          quote: '"문은 항상 열어 두고 있을 테니, 언제든 돌아오거라."',
          tagline: "말없이 대문을 지키며 저승의 규율과 시간의 비밀을 일러 주는 문지기",
          summary: "세화(호랑이와 닭)가 그려진 대문 앞에서 피어오르는 문전신. 지쳐 잠든 강림에게 말없이 이불을 덮어 주며, 저승으로 떠나는 강림에게 적패지의 규율과 이승·저승의 시간 차를 일러 준다.",
          img2d: "assets/characters/gangsik-2d.webp",
          img3d: "assets/characters/gangsik-3d.webp",
          subtitle: "문전신 · 대문의 문지기",
          desc: "호랑이와 닭이 그려진 대문을 지키는 가택신. 지친 강림에게 말없이 이불을 덮어 주고, 적패지와 시간 차의 규칙을 일러 주며 귀환길을 지킨다.",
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
            { target: "gangrim", label: "적패지와 시간 차를 일러 주며 저승길의 이정표가 되어 준 보호자" }
          ]
        }
      ],
      relations: [
        { target: "gangrim", label: "집 안팎을 지키며 흰 떡·가위와 저승의 규율로 강림을 배웅한 남은 가족" },
        { target: "gami", label: "돌봄의 바느질(강숙) vs 집착의 바느질(가미 부인)이라는 선명한 시각적 대비" }
      ]
    },
    {
      id: "sapsal",
      isTrio: true,
      name: "설기 · 시루 · 절미",
      enName: "Seolgi · Siru · Jeolmi",
      imgCutout: "assets/cast/sapsal-trio.webp",
      avatar: "assets/cast/sapsal-trio-avatar.webp",
      members: [
        {
          id: "seolgi",
          label: "01 설기",
          name: "설기",
          enName: "Seolgi (Byeonggil)",
          role: "첫째 삽살개",
          age: "15세",
          gender: "남성",
          motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 첫째 아들",
          symbol: "붉은 브릿지 · 동그란 눈과 환한 미소",
          quote: '"멍!"',
          tagline: "흰 떡 한 조각에 마음을 열고 강림 곁을 가장 적극적으로 지키는 첫째 길동무",
          summary: "세 삽살개의 맏형. 하얀 복슬털 사이로 동그란 눈을 드러내고 혀를 내민 채 웃는 밝은 성격으로, 갈래길에서 강림을 가장 먼저 따르며 위험 앞에서도 주저 없이 강림 편에 선다. 실은 세 오빠의 수명을 대신 살아 짐승이 된 가미 부인의 장남(병길)이다.",
          img2d: "assets/characters/seolgi-2d.webp",
          img3d: "assets/characters/seolgi-3d.webp",
          subtitle: "행동파 맏형 · 붉은 브릿지",
          desc: "동그란 눈과 밝은 표정으로 강림을 가장 먼저 따르며, 위기 앞에서 우렁찬 짖음으로 원혼을 물리치는 행동파 맏형.",
          bible: {
            identity: "강림의 첫 번째 길동무이자 저승의 수호동물(정체는 가미 부인의 장남 병길)",
            desire: "대신 누린 삶의 빚을 갚고 떳떳하게 사는 것, 그리고 흰 떡",
            flaw: "사람 말을 할 수 없어 진실을 몸짓과 짖음으로만 전해야 하는 답답함",
            conflict: "어머니 가미 부인의 회유와, 강림과 쌓은 동료애·부채감 사이의 갈등",
            turningPoint: "그림 속에서 자신들의 정체를 알아챈 뒤, 절정부에서 어머니를 뿌리치고 강림을 구함",
            ability: "우렁찬 짖음으로 원혼을 물리치고 코믹 송의 후렴을 책임지는 행동파",
            voice: "명랑한 짖음과 활기찬 꼬리 흔들기"
          }
        },
        {
          id: "siru",
          label: "02 시루",
          name: "시루",
          enName: "Siru (Byeonggu)",
          role: "둘째 삽살개",
          age: "15세",
          gender: "남성",
          motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 둘째 아들",
          symbol: "눈을 덮은 하얀 앞머리 · 붉은 끝털",
          quote: '"킁!"',
          tagline: "앞은 잘 안 보여도 냄새 하나로 저승 표지와 사건의 실마리를 짚어 내는 후각 탐정",
          summary: "세 삽살개의 둘째. 복슬복슬한 하얀 앞머리가 눈을 완전히 덮어 엉뚱한 방향으로 행진하곤 하지만, 누구보다 예민한 코로 안개 낀 갈래길의 표지와 가짜 적패지의 냄새를 정확히 추적한다.",
          img2d: "assets/characters/siru-2d.webp",
          img3d: "assets/characters/siru-3d.webp",
          subtitle: "후각 탐정 둘째 · 눈 덮은 앞머리",
          desc: "긴 앞머리 때문에 시야가 가려져 엉뚱한 곳으로 돌진하기도 하지만, 뛰어난 후각으로 갈래길 표지와 가짜 적패지를 정확히 추적하는 둘째.",
          bible: {
            identity: "안개 속 갈래길의 길잡이이자 단서 추적 담당(정체는 가미 부인의 차남 병구)",
            desire: "남의 수명을 훔치지 않고 떳떳하게 곁을 지키는 것",
            flaw: "긴 앞머리 때문에 시야가 가려져 종종 엉뚱한 곳으로 돌진함",
            conflict: "자신도 모르는 사이 죄를 떠안았다는 부채감",
            turningPoint: "후각으로 까마귀와 저승 표지를 추적해 사건 해결의 결정적 통로를 염",
            ability: "저승 표지와 적패지의 냄새 추적, 좁은 개구멍 잠입",
            voice: "킁킁거리는 숨소리와 엉뚱한 방향 전환"
          }
        },
        {
          id: "jeolmi",
          label: "03 절미",
          name: "절미",
          enName: "Jeolmi (Byeonggyeol)",
          role: "셋째 삽살개",
          age: "15세",
          gender: "남성",
          motif: "귀환길을 이끄는 흰 강아지 · 과양생처의 셋째 아들",
          symbol: "머리 위 나뭇잎 · 결정적 재채기",
          quote: '"에취-!"',
          tagline: "재채기 한 번으로 긴장을 풀고, 결정적 순간 바느질 바구니를 아궁이에 던지는 막내",
          summary: "흙에 많이 굴러 머리 위에 나뭇잎을 달고 다니는 느긋한 막내. 매사에 반쯤 감긴 눈으로 재채기를 터뜨려 엄숙한 분위기를 깨지만, 절정부에서 가미 부인의 바느질 바구니를 아궁이에 던져 넣어 모든 희생자의 혼을 해방한다.",
          img2d: "assets/characters/jeolmi-2d.webp",
          img3d: "assets/characters/jeolmi-3d.webp",
          subtitle: "느긋한 승부사 막내 · 머리 위 나뭇잎",
          desc: "매사에 반쯤 감긴 눈으로 재채기를 터뜨리지만, 결정적 순간 가미 부인의 바느질 바구니를 아궁이에 던져 모든 혼을 해방하는 막내.",
          bible: {
            identity: "분위기 환기 담당이자 결정적 승부수를 날리는 막내(정체는 가미 부인의 삼남 병결)",
            desire: "흰 떡을 배불리 먹고 가족들과 오래 행복하게 사는 것",
            flaw: "타이밍 못 맞추는 재채기로 노래 끝음을 날리거나 소동을 일으킴",
            conflict: "가장 어리고 느긋해 보이지만 누구보다 단호하게 그릇된 굴레를 끊어 냄",
            turningPoint: "가미 부인의 바느질 바구니와 가짜 적패지 더미를 아궁이에 던져 넣어 사건을 종결",
            ability: "예측 불가한 타이밍의 재채기와 작은 체구를 살린 민첩한 기지",
            voice: "에취 재채기와 느긋한 낑낑거림"
          }
        }
      ],
      relations: [
        { target: "gangrim", label: "권위를 내려놓게 만들고 혼자서는 넘지 못할 위기를 함께 건너는 세 길동무" },
        { target: "gami", label: "수명을 훔쳐 살린 친어머니의 왜곡된 사랑을 거부하고 스스로 바른 길을 택함" },
        { target: "naru", label: "갈래길과 저승 본청에서 함께 위험을 헤쳐 나가는 든든한 수호 동료" }
      ]
    },
    {
      id: "naru",
      name: "선배 차사 나루",
      enName: "Naru",
      role: "저승 본청 선배 차사",
      age: "불명",
      gender: "남성",
      motif: "이원사자 · 질토래비",
      symbol: "두루마리가 가득한 등짐 · 구슬 갓끈 · 엽전 꿰미",
      quote: '"할 일은 산더미에… 현몽 심사 행렬은 구만리… 그런데 이승 관리까지 왔다고요?! 아, 그냥 날 죽여 줘요…"',
      tagline: "산더미 같은 업무 속에서도 망자 한 사람 한 사람의 마음을 끝까지 살피는 저승의 관리",
      summary: "밀려드는 망자와 까마귀의 습격으로 일손 부족에 시달리는 저승 본청의 관리. 처음에는 유능한 강림에게 어리숙해 보이지만, 우는 아이의 사정을 헤아려 달래는 모습으로 '실무 능력'과 '마음을 돌보는 일'의 차이를 깨닫게 해 준다.",
      defaultImg2d: "assets/characters/naru-2d.webp",
      defaultImg3d: "assets/characters/naru-3d.webp",
      imgCutout: "assets/cast/naru.webp",
      avatar: "assets/cast/naru-avatar.webp",
      bible: {
        identity: "현몽 심사와 노잣돈 호위를 맡아 망자와 이승 가족의 인연을 잇는 저승 관리",
        desire: "모든 망자가 부족함이나 외로움 없이 저승에서 화목하게 정착하는 것",
        flaw: "늘 일손이 부족해 피로에 찌들어 있으며 물리적 위협에 취약함",
        conflict: "저승의 엄격한 규칙과 망자를 돕고 싶은 마음, 부족한 일손 사이의 충돌",
        turningPoint: "강림과 함께 일하며 신뢰하는 동료가 되고, 귀환길 원혼들의 보호를 맡음",
        ability: "혼을 인도하는 직능 덕에 갈래길에서도 결코 길을 잃지 않음",
        voice: "정중하고 사무적이지만 진심이 묻어나는 한숨 섞인 말투"
      },
      relations: [
        { target: "gangrim", label: "독선적으로 일하던 강림에게 '사람의 마음을 돌보는 동료의 일'을 보여 줌" },
        { target: "raon", label: "저승의 질서와 행정을 현장에서 떠받치는 충직한 실무자" },
        { target: "sapsal", label: "갈래길에서 함께 망자를 지키고 사건 단서를 좇는 동료들" }
      ]
    },
    {
      id: "raon",
      name: "저승왕 라온",
      enName: "King Raon",
      role: "저승의 통치자",
      age: "불명",
      gender: "남성",
      motif: "염라대왕",
      symbol: "사인검 · 명부 · 청록 불꽃무늬 왕복",
      quote: '"삶은 산 자의 것이니 빼앗지 말고, 죽음은 망자의 것이니 넘보지 말거라."',
      tagline: "저승의 엄격한 법도를 지키면서도 강림의 결핍을 꿰뚫어 보고 새 길을 열어 주는 어른",
      summary: "육중한 풍채와 검붉은 왕복으로 저승의 권위를 구현하는 통치자. 강림과의 목검 대련으로 실력을 인정해 조사 임무를 맡기며, 잔치 밤 강림의 불안을 위로한다. 결말에는 강림의 자청을 받아들여 차기 지도자이자 '저승의 공주'로 맞아들인다.",
      defaultImg2d: "assets/characters/raon-2d.webp",
      defaultImg3d: "assets/characters/raon-3d.webp",
      imgCutout: "assets/cast/raon.webp",
      avatar: "assets/cast/raon-avatar.webp",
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
      name: "가미 부인",
      enName: "Lady Gami",
      role: "대적자 (강림의 거울상)",
      age: "40세",
      gender: "여성",
      motif: "과양생처 · 동방삭",
      symbol: "붉은 실과 바늘이 담긴 바느질 바구니 · 까마귀",
      quote: '"아들들을 위해서라면, 나는 뭐든지 할 수 있단다."',
      tagline: "가족과 영원히 함께하고 싶다는 같은 소망을 위해 타인의 수명을 빼앗는 어머니",
      summary: "앓는 삼형제를 살리려 강림의 세 오빠에게 화장을 입히고 가짜 적패지로 대신 바친 장본인. 붉은 실 바느질로 산 사람의 혼을 저승에 바쳐 아들들을 되찾으려 한다. 가족을 위한다는 명분이 타인을 해칠 때 도달하는 파국을 보여 주는 강림의 그림자다.",
      defaultImg2d: "assets/characters/gami-2d.webp",
      defaultImg3d: "assets/characters/gami-3d.webp",
      imgCutout: "assets/cast/gami.webp",
      avatar: "assets/cast/gami-avatar.webp",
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
        { target: "sapsal", label: "수명을 훔쳐 살린 친아들 삼형제에게 끝내 거부당하는 비극적 어머니" },
        { target: "gataek", label: "헌신의 바느질(강숙)과 대비되는 집착의 바느질(가미 부인)" }
      ]
    }
  ]
};
