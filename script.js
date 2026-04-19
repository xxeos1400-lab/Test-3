let step = 0;

let user = {
  gender: "",
  age: "",
  scent: "",
  price: ""
};

function render() {
  let q = document.getElementById("question");
  let c = document.getElementById("choices");
  let r = document.getElementById("result");

  r.innerText = "";

  if (step === 0) {
    q.innerText = "성별을 선택하시오";

    c.innerHTML = `
      <button onclick="chooseGender('male')">남자</button>
      <button onclick="chooseGender('female')">여자</button>
    `;
  }

  else if (step === 1) {
    q.innerText = "나이를 선택하시오";

    c.innerHTML = `
      <button onclick="chooseAge('young')">10대</button>
      <button onclick="chooseAge('mid')">20-30대</button>
      <button onclick="chooseAge('senior')">40대 이상</button>
    `;
  }

  else if (step === 2) {
    q.innerText = "좋아하는 향을 선택하시오";

    c.innerHTML = `
      <button onclick="chooseScent('musky')">머스크/알데하이드</button>
      <button onclick="chooseScent('floral')">플로럴</button>
      <button onclick="chooseScent('fruity')">프루티/시트러스</button>
      <button onclick="chooseScent('woody')">우디/그리너리</button>
      <button onclick="chooseScent('spicy')">스파이시</button>
    `;
  }

  else if (step === 3) {
    q.innerText = "원하는 가격대를 선택하시오";

    c.innerHTML = `
      <button onclick="choosePrice('low')">10만원 내외</button>
      <button onclick="choosePrice('mid')">20~30만원</button>
      <button onclick="choosePrice('high')">30만원 이상</button>
    `;
  }

  else {
    showResult();
  }
}

function chooseGender(g) {
  user.gender = g;
  step = 1;
  render();
}

function chooseAge(a) {
  user.age = a;
  step = 2;
  render();
}

function chooseScent(s) {
  user.scent = s;
  step = 3;
  render();
}

function choosePrice(p) {
  user.price = p;
  step = 4;
  render();
}

function showResult() {
  let result = "";

  // male - young
  if (user.gender === "male" && user.age === "young" && user.scent === "musky" && user.price === "low") {
    result = "☁️ 로에 화이트 셔츠 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "musky" && user.price === "mid") {
    result = "🌫️ 메종마르지엘라 레이지 선데이 모닝 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "musky" && user.price === "high") {
    result = "✨ 메종프란시스커정 724 추천!";
  }

  else if (user.gender === "male" && user.age === "young" && user.scent === "floral" && user.price === "low") {
    result = "🌸 에르메스 운자르뎅 수르뜨와 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "floral" && user.price === "mid") {
    result = "🌷 산타마리아노벨라 친칸타 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "floral" && user.price === "high") {
    result = "🌺 프레드릭말 엉빠썽 추천!";
  }

  else if (user.gender === "male" && user.age === "young" && user.scent === "fruity" && user.price === "low") {
    result = "🥭 돌체앤가바나 라이트 블루 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "fruity" && user.price === "mid") {
    result = "🍊 딥디크 오에도 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "fruity" && user.price === "high") {
    result = "🍍바이레도 발다프리크 추천!";
  }

  else if (user.gender === "male" && user.age === "young" && user.scent === "woody" && user.price === "low") {
    result = "🌲 SW19 6am 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "woody" && user.price === "mid") {
    result = "🪵 딥디크 베티베리오 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "woody" && user.price === "high") {
    result = "🌳 킬리안 뱀부하모니 추천!";
  }

  else if (user.gender === "male" && user.age === "young" && user.scent === "spicy" && user.price === "low") {
    result = "🔥 펜할리곤스 앤디미온 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "spicy" && user.price === "mid") {
    result = "🥃 메종 마르지엘라 바이 더 파이어플레이스 추천!";
  } else if (user.gender === "male" && user.age === "young" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 킬리안 애플 브랜디 추천!";
  }

  // male - mid
  else if (user.gender === "male" && user.age === "mid" && user.scent === "musky" && user.price === "low") {
    result = "🖤 SW 19 미드나잇 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "musky" && user.price === "mid") {
    result = "🌫️ 논픽션 더베이지 오드퍼퓸 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "musky" && user.price === "high") {
    result = "✨ 르라보 어나더 13 추천!";
  }

  else if (user.gender === "male" && user.age === "mid" && user.scent === "floral" && user.price === "low") {
    result = "🌸 딥디크 롬브르단로 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "floral" && user.price === "mid") {
    result = "🌷 바이레도 블랑쉬 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "floral" && user.price === "high") {
    result = "💐 프레데릭 말 카날 플라워 추천!";
  }

  else if (user.gender === "male" && user.age === "mid" && user.scent === "fruity" && user.price === "low") {
    result = "🥭 버버리 위크엔드 포 맨 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "fruity" && user.price === "mid") {
    result = "🍍 르라보 암브레트 9 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "fruity" && user.price === "high") {
    result = "🍇 킬리안 플레잉 위드 더 데빌 추천!";
  }

  else if (user.gender === "male" && user.age === "mid" && user.scent === "woody" && user.price === "low") {
    result = "🌲 탬버린즈 블루 히노키 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "woody" && user.price === "mid") {
    result = "🪵 딥디크 탐다오 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "woody" && user.price === "high") {
    result = "🌳 톰포드 오드우드 추천!";
  }

  else if (user.gender === "male" && user.age === "mid" && user.scent === "spicy" && user.price === "low") {
    result = "🔥 논픽션 상탈 크림 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "spicy" && user.price === "mid") {
    result = "🥃 조말론 머르 앤 통카 추천!";
  } else if (user.gender === "male" && user.age === "mid" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 킬리안 인톡시 케이티드 추천!";
  }

  // male - senior
  else if (user.gender === "male" && user.age === "senior" && user.scent === "musky" && user.price === "low") {
    result = "🖤 나르시소 로드리게즈 포 힘 블루 누와르 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "musky" && user.price === "mid") {
    result = "🌫️ 논픽션 더그레이 오드퍼퓸 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "musky" && user.price === "high") {
    result = "✨ 프레드릭말 뮤스크 라바줴 추천!";
  }

  else if (user.gender === "male" && user.age === "senior" && user.scent === "floral" && user.price === "low") {
    result = "🌸 조말론 와일드 블루벨 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "floral" && user.price === "mid") {
    result = "🌷 딥디크 도손 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "floral" && user.price === "high") {
    result = "💐 바이레도 모하비 고스트 추천!";
  }

  else if (user.gender === "male" && user.age === "senior" && user.scent === "fruity" && user.price === "low") {
    result = "🥭 아쿠아 디 파르마 피코 디 아말피 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "fruity" && user.price === "mid") {
    result = "🍍 르라보 베르가못 22 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "fruity" && user.price === "high") {
    result = "🍇 크리드 어벤투스 추천!";
  }

  else if (user.gender === "male" && user.age === "senior" && user.scent === "woody" && user.price === "low") {
    result = "🌲 존바바토스 아티산 향수 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "woody" && user.price === "mid") {
    result = "🪵 이솝 테싯 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "woody" && user.price === "high") {
    result = "🌳 크리드 오리지널 베티버 추천!";
  }

  else if (user.gender === "male" && user.age === "senior" && user.scent === "spicy" && user.price === "low") {
    result = "🔥 디올 소바쥬 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "spicy" && user.price === "mid") {
    result = "🥃 메종 마르지엘라 재즈 클럽 추천!";
  } else if (user.gender === "male" && user.age === "senior" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 바이레도 블랙 샤프란 추천!";
  }

  // female - young
  else if (user.gender === "female" && user.age === "young" && user.scent === "musky" && user.price === "low") {
    result = "🌙 더바디샵 화이트 머스크 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "musky" && user.price === "mid") {
    result = "✨ 산타마리아노벨라 무스치오 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "musky" && user.price === "high") {
    result = "🕊️ 딥디크 로파피에 오드 뚜왈렛 추천!";
  }

  else if (user.gender === "female" && user.age === "young" && user.scent === "floral" && user.price === "low") {
    result = "🌼 랑방 메리미 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "floral" && user.price === "mid") {
    result = "💐 조말론 피오니 앤 블러쉬 스웨이드 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "floral" && user.price === "high") {
    result = "🌹 킬리안 굳걸곤배드 추천!";
  }

  else if (user.gender === "female" && user.age === "young" && user.scent === "fruity" && user.price === "low") {
    result = "🍑 지미추 블라썸 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "fruity" && user.price === "mid") {
    result = "🍓 산타마리아노벨라 엔젤 디 피렌체 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "fruity" && user.price === "high") {
    result = "🍒 킬리안 플라워 이모탈리틱 추천!";
  }

  else if (user.gender === "female" && user.age === "young" && user.scent === "woody" && user.price === "low") {
    result = "🌿 엘리자베스 아덴 그린티 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "woody" && user.price === "mid") {
    result = "🌳 논픽션 젠틀나잇 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "woody" && user.price === "high") {
    result = "🪵 불리 레 자뎅 프랑세 베르벤느 추천!";
  }

  else if (user.gender === "female" && user.age === "young" && user.scent === "spicy" && user.price === "low") {
    result = "🌶️ 자라 레드템테이션 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "spicy" && user.price === "mid") {
    result = "🔥 에르메스 트윌리 데르메스 추천!";
  } else if (user.gender === "female" && user.age === "young" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 크리드 러브 인 블랙 추천!";
  }

  // female - mid
  else if (user.gender === "female" && user.age === "mid" && user.scent === "musky" && user.price === "low") {
    result = "🌙 탬버린즈 화이트 다즐링 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "musky" && user.price === "mid") {
    result = "✨ 딥디크 플레르드뽀 오드 뚜왈렛 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "musky" && user.price === "high") {
    result = "🕊️ 퍼퓸드 말리 발라야 추천!";
  }

  else if (user.gender === "female" && user.age === "mid" && user.scent === "floral" && user.price === "low") {
    result = "🌼 탬버린즈 이브닝 글로우 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "floral" && user.price === "mid") {
    result = "💐 조르지오 아르마니 피브완 수저우 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "floral" && user.price === "high") {
    result = "🌹 퍼퓸드 말리 델리나 추천!";
  }

  else if (user.gender === "female" && user.age === "mid" && user.scent === "fruity" && user.price === "low") {
    result = "🍑 랑방 모던 프린세스 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "fruity" && user.price === "mid") {
    result = "🍓 킬리안 플라워 오브 이모탈리티 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "fruity" && user.price === "high") {
    result = "🍒 톰포드 비터 피치 추천!";
  }

  else if (user.gender === "female" && user.age === "mid" && user.scent === "woody" && user.price === "low") {
    result = "🌿 비비앙 오드퍼퓸 월넛크릭그린 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "woody" && user.price === "mid") {
    result = "🌳 불리 레 자뎅 프랑세 크레송 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "woody" && user.price === "high") {
    result = "🪵 바이레도 모하비 고스트 추천!";
  }
  else if (user.gender === "female" && user.age === "mid" && user.scent === "spicy" && user.price === "low") {
    result = "🌶️ 입생로랑 리브르 르 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "spicy" && user.price === "mid") {
    result = "🔥 조말론 스칼렛 포피 추천!";
  } else if (user.gender === "female" && user.age === "mid" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 산타마리아노벨라 인첸소 추천!";
  }

  // female - senior
  else if (user.gender === "female" && user.age === "senior" && user.scent === "musky" && user.price === "low") {
    result = "🌙 키엘오리지널 머스크 블랜드 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "musky" && user.price === "mid") {
    result = "✨ 딥디크 로파피에 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "musky" && user.price === "high") {
    result = "🕊️ 샤넬 넘버 5 추천!";
  }

  else if (user.gender === "female" && user.age === "senior" && user.scent === "floral" && user.price === "low") {
    result = "🌼 바이레도 인플로레센스 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "floral" && user.price === "mid") {
    result = "💐 킬리안 블레이부쿠셔아베크모아 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "floral" && user.price === "high") {
    result = "🌹 프레드릭 말 포트레이트 오브 어 레이디 추천!";
  }

  else if (user.gender === "female" && user.age === "senior" && user.scent === "fruity" && user.price === "low") {
    result = "🍑 딥디크 필로시코스 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "fruity" && user.price === "mid") {
    result = "🍓 디올 루즈트라팔가 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "fruity" && user.price === "high") {
    result = "🍒 톰포드 로스트 체리 추천!";
  }

  else if (user.gender === "female" && user.age === "senior" && user.scent === "woody" && user.price === "low") {
    result = "🌿 논픽션 포레스트 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "woody" && user.price === "mid") {
    result = "🌳 르라보 상탈 33 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "woody" && user.price === "high") {
    result = "🪵 메종프란시스커정 오우드 추천!";
  }

  else if (user.gender === "female" && user.age === "senior" && user.scent === "spicy" && user.price === "low") {
    result = "🌶️ 겔랑 샬리마 추천!";
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "spicy" && user.price === "mid") {
    result = "🔥 디올 스파이시 블렌드 추천! "
  } else if (user.gender === "female" && user.age === "senior" && user.scent === "spicy" && user.price === "high") {
    result = "🍾 메종프란시스커정 바카라루쥬 540 추천!"; 
  }

  else {
    result = "✨ 너만의 향을 더 찾아보자!";
  }

  document.getElementById("question").innerText = "결과";
  document.getElementById("choices").innerHTML = `
    <button onclick="restartTest()">다시하기</button>
  `;
  document.getElementById("result").innerText = result;
} 

function restartTest() {
  step = 0;
  user.gender = "";
  user.age = "";
  user.scent = "";
  user.price = "";
  document.getElementById("result").innerText = "";
  render();
}

render();