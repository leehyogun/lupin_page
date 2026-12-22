(() => {
  "use strict";

  const storageKey = "lupinLang";
  const korean = {
      "home.step.1.title": "스핀",
      "home.step.1.desc": "에너지로 릴을 돌려 골드와 심볼을 모으세요.",
      "home.step.2.title": "퀘스트",
      "home.step.2.desc": "목표에 필요한 심볼을 모아 보상을 받으세요.",
      "home.step.3.title": "강화",
      "home.step.3.desc": "골드로 빌리지의 트레아스를 강화하세요.",
      "home.step.4.title": "다음 스테이지",
      "home.step.4.desc": "빌리지를 완성해 새 테마를 여세요.",
      "home.genre": "슬롯 RPG 어드벤처",
      "home.title.next": "털고",
      "clips.pause-spin": "스핀 영상 일시정지",
      "clips.label": "게임 플레이",
      "worlds.label": "슬롯 테마",
      "home.title.first": "돌리고",
      "home.title.last": "키워라!",
      "home.intro": "루핀과 함께 상대의 금고를 털어 보세요. 스핀으로 모은 골드로 빌리지를 키우면 새로운 세계가 열립니다.",
      "action.explore": "게임 콘텐츠 보기",
      "action.guide": "플레이 가이드",
      "home.loop.title": "스핀에서 다음 스테이지까지",
      "action.all": "전체 콘텐츠 보기",
      "clips.heading": "영상으로 만나는 루핀 스핀",
      "clips.cloud-nine": "클라우드 나인 스핀 미리보기",
      "clips.watch-spin": "스핀 영상 보기",
      "clips.watch-more": "게임 영상 보기",
      "clips.village.title": "빌리지 강화",
      "clips.village.desc": "구름 위에서 트레아스를 다듬는 루핀을 만나보세요.",
      "clips.village.play": "빌리지 강화 영상 재생",
      "clips.raid.title": "금고 레이드",
      "clips.raid.desc": "금고 문이 열리고 골드가 쏟아집니다.",
      "clips.raid.play": "금고 레이드 영상 재생",
      "clips.card-pack.title": "카드팩 개봉",
      "clips.card-pack.desc": "카드팩 안에 누가 숨어 있을까요?",
      "clips.card-pack.play": "카드팩 개봉 영상 재생",
      "clips.team-boss.title": "팀 보스 전투",
      "clips.team-boss.desc": "팀원들과 함께 서리 골렘을 공격하세요.",
      "clips.team-boss.play": "팀 보스 전투 영상 재생",
      "home.worlds.title": "릴 너머의 세계",
      "home.worlds.desc": "스테이지가 바뀌면 슬롯 테마와 트레아스, 수집할 캐릭터도 달라집니다.",
      "world.cloud_nine": "클라우드 나인",
      "world.lupine": "더 루핀",
      "world.arabian": "아라비안 나이트",
      "world.panda": "판다 포춘",
      "world.dragon": "드래곤 포춘",
      "title.index": "루핀 스핀 — 슬롯 RPG 모험",
      "description.index": "루핀 스핀에서 심볼을 모으고 빌리지를 키우세요. 상대의 금고를 열고 게스트북 컬렉션을 완성하는 슬롯 RPG입니다.",
      "a11y.skip": "본문으로 이동",
      "nav.primary": "주 메뉴",
      "nav.features": "게임 콘텐츠",
      "nav.how-to-play": "플레이 가이드",
      "nav.faq": "자주 묻는 질문",
      "nav.lang": "언어 선택",
      "nav.footer": "고객 지원 및 정책",
      "nav.privacy": "개인정보처리방침",
      "nav.terms": "이용약관",
      "features.spin.title": "스핀과 심볼 퀘스트",
      "features.spin.desc": "에너지를 사용해 릴을 돌리고 골드와 심볼을 얻습니다. 진행 중인 퀘스트가 요구하는 심볼을 모아 보상을 받으세요. 릴 위의 심볼 카드는 저마다 별도의 목표와 보상이 있습니다.",
      "features.village.title": "빌리지와 트레아스 강화",
      "features.village.desc": "획득한 골드로 빌리지의 트레아스를 강화하세요. 한 스테이지의 강화를 모두 마치면 새로운 빌리지와 슬롯 테마가 열립니다.",
      "features.raid.title": "어택·레이드와 방패",
      "features.raid.desc": "어택에서는 상대 빌리지의 목표물을 공격하고, 레이드에서는 금고를 골라 열어 골드를 얻습니다. 방패로 공격을 막고, 피해를 입은 트레아스는 수리할 수 있습니다.",
      "features.guestbook.title": "게스트북 컬렉션",
      "features.guestbook.desc": "카드팩을 열어 캐릭터 카드를 모으고 게스트북을 채우세요. 컬렉션을 완성하면 보상을 받을 수 있고, 스테이지를 진행할수록 새로운 컬렉션을 만납니다.",
      "features.team.title": "친구와 팀",
      "features.team.desc": "친구에게 에너지를 선물하거나 팀원에게 에너지를 요청할 수 있습니다. 협동 퀘스트나 팀 보스 이벤트가 열리면 같은 목표를 함께 달성하세요.",
      "features.events.title": "이벤트와 보스전",
      "features.events.desc": "이벤트 심볼을 모아 단계 보상을 받고, 토너먼트에서 순위를 겨루거나 보스에게 도전하세요. 요일 보스가 열리면 전투에 사용할 무기를 고른 뒤 전용 릴로 싸웁니다.",
      "action.home": "홈",
      "features.heading": "게임 콘텐츠",
      "features.intro": "루핀 스핀에서 무엇을 키우고, 모으고, 도전할 수 있는지 살펴보세요.",
      "features.list": "게임 시스템",
      "features.availability": "콘텐츠는 게임 진행에 따라 열립니다. 기간 한정 이벤트는 게임 내 일정에 맞춰 진행됩니다.",
      "title.features": "게임 콘텐츠 — 루핀 스핀",
      "description.features": "루핀 스핀의 심볼 퀘스트, 빌리지, 금고 레이드, 게스트북 컬렉션, 이벤트를 소개합니다.",
      "guide.step.1.title": "릴 돌리기",
      "guide.step.1.desc": "에너지를 써서 릴을 돌리고 골드와 심볼을 모으세요. 진행 중인 퀘스트가 요구하는 심볼을 눈여겨보세요.",
      "guide.step.2.title": "심볼 목표 채우기",
      "guide.step.2.desc": "필요한 심볼을 모아 퀘스트와 릴 위의 심볼 카드를 완성하세요. 받을 수 있는 보상은 각 목표에서 확인할 수 있습니다.",
      "guide.step.3.title": "트레아스 강화하기",
      "guide.step.3.desc": "빌리지에서 골드를 사용해 트레아스를 강화하세요. 현재 스테이지의 강화를 모두 완료하면 새 테마가 열립니다.",
      "guide.step.4.title": "레이드·어택·방어하기",
      "guide.step.4.desc": "해당 심볼로 레이드 또는 어택이 발동하면 안내에 따라 금고를 열거나 상대 목표를 공격하세요. 방패로 내 빌리지를 보호할 수 있습니다.",
      "guide.step.5.title": "카드팩 열고 수집하기",
      "guide.step.5.desc": "카드팩을 열고 게스트북에서 아직 모으지 못한 카드를 확인하세요. 세트를 완성하면 컬렉션 보상을 받을 수 있습니다.",
      "guide.heading": "플레이 가이드",
      "guide.intro": "첫 스핀부터 빌리지를 키우고 새 스테이지를 여는 방법까지 알아보세요.",
      "guide.steps": "플레이 순서",
      "guide.tip.title": "진행 중인 퀘스트부터",
      "guide.tip.desc": "다음 스핀 전에 부족한 심볼을 확인하세요. 보상을 받았다면 빌리지로 가서 강화할 수 있는 트레아스를 살펴보세요.",
      "title.how-to-play": "플레이 가이드 — 루핀 스핀",
      "description.how-to-play": "첫 스핀부터 심볼 퀘스트, 트레아스 강화, 게스트북 카드 수집까지 알아보세요.",
      "faq.1.question": "루핀 스핀은 어떤 게임인가요?",
      "faq.1.answer": "루핀 스핀은 슬롯 RPG입니다. 스핀으로 심볼과 골드를 모아 빌리지를 키우고, 새 스테이지와 캐릭터 컬렉션을 만납니다.",
      "faq.2.question": "에너지는 어떻게 얻나요?",
      "faq.2.answer": "에너지는 스핀에 사용됩니다. 에너지 표시에서 회복 상태를 확인하고, 퀘스트·이벤트와 친구 선물에서도 에너지를 얻을 수 있습니다.",
      "faq.3.question": "새 스테이지는 어떻게 열리나요?",
      "faq.3.answer": "현재 빌리지의 트레아스 강화를 모두 완료하세요. 다음 스테이지에서는 새로운 테마와 빌리지를 만납니다.",
      "faq.4.question": "레이드와 어택의 차이는 무엇인가요?",
      "faq.4.answer": "레이드에서는 금고를 골라 열어 골드를 얻습니다. 어택에서는 상대 빌리지의 목표물을 공격합니다. 방패로 어택을 막을 수 있습니다.",
      "faq.5.question": "트레아스와 게스트북 카드는 같은 건가요?",
      "faq.5.answer": "트레아스는 골드로 강화하는 빌리지 오브젝트입니다. 게스트북 카드는 카드팩에서 모아 컬렉션을 완성하는 수집품입니다.",
      "faq.6.question": "친구와 함께 할 수 있나요?",
      "faq.6.answer": "친구끼리 에너지를 선물하고, 팀에서는 에너지를 요청하거나 나눌 수 있습니다. 협동 퀘스트와 보스 이벤트가 열리면 목표를 함께 달성할 수 있습니다.",
      "faq.7.question": "이벤트가 왜 보이지 않나요?",
      "faq.7.answer": "이벤트는 진행 단계와 게임 내 일정에 따라 열립니다. 현재 참여할 수 있는 이벤트는 게임에서 확인하세요.",
      "faq.heading": "자주 묻는 질문",
      "faq.intro": "에너지부터 빌리지 강화, 컬렉션과 이벤트까지 자주 묻는 질문을 모았습니다.",
      "faq.list": "질문과 답변",
      "title.faq": "자주 묻는 질문 — 루핀 스핀",
      "description.faq": "에너지, 빌리지, 레이드, 컬렉션, 이벤트에 대한 질문과 답변입니다.",
      "faq.8.question": "계정은 어떻게 삭제하나요?",
      "faq.8.answer": "설정에서 계정 옆의 삭제를 누르고 확인하세요. 이메일로도 삭제를 요청할 수 있습니다.",
      "faq.8.note": " 삭제 예약 후 7일 동안 취소할 수 있습니다.",
      "nav.games": "게임",
      "nav.about": "회사 소개",
      "nav.contact": "문의",
      "title.company": "DreamDo Games — Grow together. Play together.",
      "description.company": "DreamDo Games는 게임을 만들고 서비스하는 회사입니다. 첫 작품은 슬롯 RPG 어드벤처 루핀 스핀입니다.",
      "company.eyebrow": "게임 개발·퍼블리싱",
      "company.intro": "DreamDo Games는 플레이어와 함께 자라는 게임을 만듭니다. 첫 작품은 슬롯 RPG 어드벤처 루핀 스핀입니다.",
      "company.action.games": "게임 보기",
      "company.action.contact": "문의하기",
      "company.games.label": "게임",
      "company.games.title": "우리의 게임",
      "company.lupin.desc": "루핀과 함께 금고를 털어 보세요. 스핀으로 골드와 심볼을 모으고, 빌리지를 키우고, 상대의 금고를 열고, 게스트북 컬렉션을 완성하세요.",
      "company.lupin.action": "루핀 스핀 둘러보기",
      "company.about.label": "회사 소개",
      "company.about.title": "DreamDo Games 소개",
      "company.about.p1": "DreamDo Games는 게임을 만들고 서비스하는 회사입니다. 꾸준한 성장, 수집, 친구와 함께하는 플레이를 중심으로 게임을 설계해, 한 판 한 판이 다음으로 이어지도록 만듭니다.",
      "company.about.p2": "루핀 스핀은 우리의 첫 작품입니다. 다음 게임도 준비하고 있으며, 준비가 되면 이곳에서 소개하겠습니다.",
      "company.contact.title": "문의하기",
      "company.contact.desc": "게임 문의, 제휴, 보도 관련 문의는 메일로 보내 주세요.",
      "title.contact": "문의 — DreamDo Games",
      "description.contact": "게임 문의, 제휴·보도, 개인정보 요청은 DreamDo Games에 메일로 보내 주세요.",
      "contact.heading": "문의",
      "contact.intro": "게임이나 회사에 관한 문의는 메일로 보내 주세요. 아래 내용을 함께 적어 주시면 더 빨리 답변드릴 수 있습니다.",
      "contact.support.title": "게임 문의",
      "contact.support.desc": "게임 이름, 게임 내 닉네임, 어떤 일이 있었는지 적어 주세요. 스크린샷이 있으면 도움이 됩니다.",
      "contact.business.title": "제휴·보도",
      "contact.business.desc": "소속과 제안하실 내용을 적어 주세요.",
      "contact.privacy.title": "개인정보·계정 삭제",
      "contact.privacy.desc": "앱을 삭제한 뒤에도 이메일로 루핀 스핀 계정 삭제를 요청할 수 있습니다.",
      "title.404": "페이지를 찾을 수 없습니다 — DreamDo Games",
      "notfound.heading": "페이지를 찾을 수 없습니다",
      "notfound.intro": "페이지가 옮겨졌을 수 있습니다. 아래에서 다시 찾아보세요.",
      "notfound.home": "DreamDo Games 홈",
      "delete.link": "루핀 스핀 계정 삭제 방법",
      "delete.title": "루핀 스핀 계정 삭제 — DreamDo Games",
      "delete.heading": "루핀 스핀 계정 삭제",
      "delete.intro": "게임이나 이메일로 삭제를 요청할 수 있습니다. 앱을 다시 설치할 필요는 없습니다.",
      "delete.email.title": "이메일로 삭제 요청하기",
      "delete.email.desc": "DreamDo Games에 게임 이름(루핀 스핀)과 플레이어 ID 또는 닉네임을 보내 주세요. 구매 이력이 있다면 본인 확인용 주문 번호도 적어 주세요. 비밀번호, 로그인 인증번호, 카드번호 전체는 보내지 마세요.",
      "delete.email.when": "계정 소유자를 확인한 뒤 삭제를 예약합니다. 7일의 유예 기간은 삭제 예약 시점부터 계산합니다. 이메일 접수 시점과 다를 수 있습니다.",
      "delete.app.title": "안드로이드 앱에서 삭제하기",
      "delete.app.desc": "루핀 스핀에서 메뉴 → 설정으로 이동합니다. 계정 옆의 삭제를 누르고 플레이어 ID를 확인한 뒤 삭제를 확정하세요. 앱을 제거해도 계정은 남습니다.",
      "delete.cancel.title": "7일 안에 삭제 취소하기",
      "delete.cancel.desc": "삭제 예정 시각 전에 같은 계정으로 다시 로그인해 삭제 취소를 선택하세요. 삭제가 끝나면 진행 상황과 아이템을 복원할 수 없습니다.",
      "delete.data.title": "삭제되는 정보와 남는 기록",
      "legal.updated": "최종 수정일: 2026년 12월 22일",
      "privacy.scope.title": "적용 범위",
      "privacy.scope.desc": "DreamDo Games는 루핀 스핀과 dreamdogames.com을 운영합니다. 이 방침은 안드로이드 게임과 이 웹사이트에 적용됩니다. 루핀 스핀은 만 18세 이상을 위한 게임입니다.",
      "privacy.site.title": "웹사이트",
      "privacy.site.desc": "이 사이트는 브라우저에 선택한 언어를 저장합니다. 사이트를 호스팅하는 GitHub Pages는 페이지 제공과 보안을 위해 IP 주소 및 요청 기록을 처리할 수 있습니다.",
      "privacy.contact.title": "요청 및 문의",
      "privacy.contact.desc": "개인정보 열람·정정·삭제·사본 요청, 처리 제한 또는 이의 제기는 다음 주소로 보내 주세요.",
      "privacy.contact.end": "",
      "terms.contact.title": "문의",
      "terms.contact.desc": "약관에 관한 문의는 다음 주소로 보내 주세요:",
      "terms.contact.end": "",
      "privacy.p1.title": "게스트 계정과 소셜 로그인",
      "privacy.p1.desc": "게스트로 플레이하면 앱이 기기에 임의의 식별자를 생성합니다. 같은 기기에서 앱을 다시 열 때 이 값으로 계정을 찾아 진행 상황을 불러옵니다.",
      "privacy.p2.title": "게임 활동과 고객지원",
      "privacy.p2.desc": "게임 운영을 위해 플레이어 ID, 닉네임, 진행 상황, 아이템, 보상, 설정과 플레이 기록을 저장합니다. 다른 이용자에게 닉네임과 순위가 표시될 수 있습니다. 친구 및 팀 활동을 처리하며 팀 채팅에 쓴 글은 팀원에게 보입니다.",
      "privacy.p3.title": "계정 삭제와 보관 기간",
      "privacy.p3.desc": "계정 이용 중에는 게임 데이터를 보관합니다. 설정에서 직접 삭제하거나 이메일로 요청할 수 있습니다. 삭제 예약 시점부터 7일간 유예되며 예정 시각 전까지 게임에서 취소할 수 있습니다.",
      "privacy.p4.title": "서비스 제공업체 및 처리 지역",
      "privacy.p4.desc": "안드로이드 게임 서버와 데이터베이스는 미국 버지니아의 Render에서 호스팅합니다. 소셜 로그인을 선택하면 Google 또는 Meta(Facebook)가 각자의 개인정보처리방침에 따라 인증을 처리합니다. 정보는 거주 국가 밖에서 처리될 수 있으며 법령상 의무가 있을 때 관계 기관에 제공될 수 있습니다.",
      "privacy.signin": "Google 또는 Facebook으로 로그인하거나 계정을 연결하면 인증 토큰을 검증하고 해당 서비스의 계정 ID를 사용합니다. 서비스에서 제공하는 경우 이름과 이메일 주소도 받을 수 있습니다. 이 정보로 연결된 계정을 구분하고 다른 기기에서 진행 상황을 복원합니다.",
      "privacy.support": "플레이 이벤트와 접속·오류 기록은 성능 분석, 장애 해결과 부정 이용 조사에 사용합니다. 문의 시 연락처, 문의 내용과 직접 보내신 첨부 자료를 처리합니다. 구매한 경우 상품 지급과 분쟁 처리를 위해 주문 및 환불 기록을 사용합니다.",
      "privacy.removed": "게스트·Google·Facebook 로그인 연결, 닉네임, 진행 상황, 아이템, 친구, 팀 소속, 순위, 팀 채팅 내용, 게임 내 문의 대화와 버그 신고를 삭제합니다. Google이나 Facebook 계정 자체는 유지됩니다.",
      "privacy.retained": "환불 처리, 부정 이용 방지, 분쟁 해결 및 법정 보존 의무에 필요한 기간 동안 거래 기록과 내부 참조 ID를 보관할 수 있습니다. 이벤트 로그는 별도 보관 주기에 따라 삭제하며 집계 통계는 계정 삭제 후에도 남을 수 있습니다.",
      "privacy.rights": "본인 확인을 위해 추가 정보를 요청할 수 있습니다. 거주 지역에 따라 관할 개인정보 보호 기관에 민원을 제기할 수도 있습니다.",
      "privacy.heading": "개인정보처리방침",
      "privacy.intro": "DreamDo Games가 게임과 이 웹사이트에서 개인정보를 어떻게 처리하는지 안내합니다.",
      "title.privacy": "개인정보처리방침 — DreamDo Games",
      "description.privacy": "루핀 스핀을 포함한 DreamDo Games 게임의 개인정보처리방침입니다.",
      "terms.p1.title": "서비스 이용",
      "terms.p1.desc": "DreamDo Games의 게임은 만 18세 이상 이용자를 위한 서비스입니다. 게임과 서비스를 이용하면 이 약관에 동의한 것으로 봅니다.",
      "terms.p2.title": "게임 내 재화",
      "terms.p2.desc": "루핀 스핀의 스핀은 게임 속 모의 플레이입니다. 골드와 에너지 등 가상 재화는 게임에서만 사용하며 현금이나 실물 경품으로 교환할 수 없습니다. 아이템 공유는 게임이 제공하는 기능을 통해서만 가능합니다. 환불은 관련 법령과 스토어 환불 정책을 따릅니다.",
      "terms.p3.title": "계정 정책",
      "terms.p3.desc": "계정 공유, 자동화 도구 사용, 부정 플레이는 계정 정지 사유가 될 수 있습니다. 한 사람은 게임마다 계정 하나를 사용할 수 있습니다.",
      "terms.p4.title": "이용 제한",
      "terms.p4.desc": "운영 정책 위반 시 사전 통지 없이 이용이 제한될 수 있으며 반복 위반 시 영구 정지될 수 있습니다.",
      "terms.p5.title": "서비스 중단과 이용자 권리",
      "terms.p5.desc": "점검, 네트워크 장애 또는 기술적 오류로 게임이 중단될 수 있습니다. 진행 기록이나 아이템이 사라지면 고객지원에 문의하세요. 이 약관은 관련 법령에 따라 보장되는 이용자의 권리와 구제 수단을 제한하지 않습니다.",
      "terms.p6.title": "약관 변경",
      "terms.p6.desc": "약관 변경 사항은 사전에 안내합니다. 변경 후 서비스를 계속 이용하면 개정된 약관에 동의한 것으로 봅니다.",
      "terms.access": "게스트 로그인은 기기에 저장된 정보에 의존합니다. 앱 데이터 삭제, 앱 제거 또는 기기 변경 시 계정 복구가 어려울 수 있습니다. 기기를 변경하기 전에 Google 또는 Facebook 계정을 연결하고 로그인 정보를 안전하게 관리하세요.",
      "terms.deletion": "설정 또는 이메일로 계정 삭제를 요청할 수 있습니다. 7일 유예 기간이 지나 삭제가 완료되면 진행 상황과 아이템을 복구할 수 없습니다.",
      "terms.heading": "이용약관",
      "terms.intro": "이 약관은 루핀 스핀을 포함해 DreamDo Games가 제공하는 게임과 서비스에 적용됩니다.",
      "title.terms": "이용약관 — DreamDo Games",
      "description.terms": "루핀 스핀을 포함한 DreamDo Games 게임과 서비스의 이용약관입니다."
  };

  const translated = [...document.querySelectorAll("[data-i18n]")].map((element) => ({
    element,
    key: element.dataset.i18n,
    original: element.textContent
  }));
  const attributes = [...document.querySelectorAll("[data-i18n-attr]")].map((element) => {
    const [name, key] = element.dataset.i18nAttr.split(":");
    return { element, name, key, original: element.getAttribute(name) };
  });
  const buttons = document.querySelectorAll("[data-lang-btn]");

  function preferredLanguage() {
    try {
      return localStorage.getItem(storageKey) === "ko" ? "ko" : "en";
    } catch {
      return "en";
    }
  }

  function setLanguage(language) {
    document.documentElement.lang = language;
    const dictionary = language === "ko" ? korean : {};

    for (const { element, key, original } of translated) {
      element.textContent = dictionary[key] ?? original;
    }
    for (const { element, name, key, original } of attributes) {
      element.setAttribute(name, dictionary[key] ?? original);
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.langBtn === language));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const language = button.dataset.langBtn;
      setLanguage(language);
      try {
        localStorage.setItem(storageKey, language);
      } catch {
        // The current page still switches when storage is unavailable.
      }
    });
  }

  setLanguage(preferredLanguage());
})();
