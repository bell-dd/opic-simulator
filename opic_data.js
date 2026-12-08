// OPIc 문제은행 + 예시 답변 데이터
// OPIc_모의고사.html 과 _tools/make_script_doc.js 가 이 파일을 공유합니다.
// 답변의 이름/장소/경험은 본인 것으로 바꿔서 쓰세요. 통째로 외우지 말고 keywords 만 보고 말하는 연습을 하세요.

window.OPIC_DATA = {
  // 문항 유형별 공략 포인트 (시뮬레이터 리뷰 화면 + 스크립트 문서에 표시)
  typeTips: {
    intro: "채점에 거의 반영되지 않는 것으로 알려진 문항. 30~40초로 짧고 편하게 워밍업만 하세요.",
    describe: "첫 문장에 핵심(MP)부터 → 눈에 보이듯 2~3가지 디테일 → 내 감정/이유로 마무리. 현재시제 위주.",
    routine: "'보통(usually)' 하는 순서를 first / then / after that 로 이어가기. 중간에 '근데 가끔은~' 같은 예외 하나를 넣으면 자연스러워요.",
    experience: "과거시제 스토리텔링. 언제·어디서 → 무슨 일이 → 어떻게 했는지 → 그때 기분/배운 점. 대화체 대사를 한 줄 넣으면 생생해져요.",
    rp_ask: "상황 설명 한 줄 → 질문 3~4개(서로 다른 질문 형태로) → 고맙다는 마무리. 혼잣말이 아니라 상대에게 말하듯이 하세요.",
    rp_problem: "사과/상황 설명 → 문제를 구체적으로 → 대안 2~3개 제시 → 상대 의견 묻고 마무리.",
    rp_experience: "12번과 비슷한 실제 경험. 없으면 비슷한 일로 바꿔 말해도 됩니다. 과거시제 + 감정 + 결과.",
    compare: "과거 vs 현재 2~3가지 차이 → 왜 바뀌었는지 → 내 생각. 'used to ~' 를 꼭 써 보세요.",
    issue: "요즘 사람들이 걱정하는/관심 갖는 것 → 구체적 예시 → 내 의견. 정답이 없으니 솔직하게, 모르면 아는 범위로 바꿔 말하기."
  },

  // Background Survey 추천 선택 (화면에서 미리 체크되는 항목)
  survey: {
    job: "일 경험 없음",
    student: "아니오",
    lecture: "수강 후 5년 이상 지남",
    living: "개인주택이나 아파트에 홀로 거주",
    leisure: ["영화보기", "공연보기", "콘서트보기", "공원가기", "해변가기"],
    hobby: ["음악 감상하기"],
    sport: ["조깅", "걷기", "운동을 전혀 하지 않음"],
    vacation: ["국내 여행", "해외 여행", "집에서 보내는 휴가"]
  },

  intro: {
    id: "intro",
    type: "intro",
    q: "Let's start the interview now. Tell me a little bit about yourself.",
    keywords: ["이름 / 사는 곳", "혼자 산 지 3년", "요즘 하는 일", "좋아하는 것: 영화, 산책", "성격 한 줄"],
    answer: "Hi Ava, nice to meet you. My name is [Name], and I live in Seoul. I've been living alone in a small apartment for about three years now. These days, um, I'm kind of preparing for my next step, so I spend a lot of time studying and, you know, figuring things out. In my free time I really like watching movies, and I also go for walks in the park near my place. I'd say I'm a pretty calm person, but once I get close to someone, I talk a lot. Yeah, that's me, I guess."
  },

  // 서베이 주제 (2~7번 콤보에 출제)
  topics: [
    {
      id: "home", name: "집 (거주)", note: "서베이 '홀로 거주' 선택 시 거의 매번 출제",
      sets: [
        {
          type: "describe",
          q: "I would like to know where you live. Describe your home to me. What does it look like? How many rooms does it have?",
          keywords: ["작은 원룸, 3년 전 이사", "들어가면 오른쪽 부엌", "침대·책상·소파 한 공간", "남향 큰 창문 + 식물", "작지만 cozy, 내 공간"],
          answer: "Oh, my place? Okay, um, I live alone in a small apartment in Seoul. I moved in about three years ago. Honestly, it's not a fancy place, but I really like it. So when you walk in, there's a little kitchen on the right, and then there's my main room. It's kind of a one-room, you know, so my bed, my desk and a small sofa are all in one space. My favorite spot is definitely by the window. It's a big window facing south, so I get a lot of sunlight in the afternoon. I put some plants there, and I like to just sit there with a cup of coffee. The bathroom is small, but it's clean, so no complaints. Yeah, it's not big, but it's cozy, and it really feels like my own space. That's why I like staying home so much."
        },
        {
          type: "routine",
          q: "What do you usually do at home? Tell me about your typical routine at home on weekdays and on weekends.",
          keywords: ["평일: 7시 기상, 커피, 공부", "저녁: 간단한 요리 + 유튜브", "주말: 늦잠, 대청소", "주말 저녁: 영화 한 편", "가끔 친구 초대"],
          answer: "Hmm, my routine at home is pretty simple. On weekdays, I usually get up around seven. The first thing I do is make coffee, because, honestly, I can't really function without it. Then I sit at my desk and study for a few hours. In the evening, I cook something simple, like pasta or kimchi fried rice, and I watch YouTube while I eat. I know it's not a great habit, but it's my little break. Weekends are a bit different. I sleep in, like, until ten or something. Then I clean the whole apartment, because during the week it gets kind of messy. And on Saturday night, I almost always watch a movie on Netflix. Oh, and sometimes I invite a friend over and we order chicken. Those are my favorite weekends, actually."
        },
        {
          type: "experience",
          q: "Tell me about a memorable thing that happened at your home. Maybe something broke or went wrong. What happened, and how did you handle it?",
          keywords: ["작년 겨울, 보일러 고장", "아침에 찬물만 나옴", "관리실 전화 → 이틀 걸린대", "전기장판 + 친구 집 샤워", "고친 후 따뜻한 샤워 = 행복"],
          answer: "Oh, I remember one thing. It was last winter, I think in January, and it was really cold. One morning I woke up and the apartment was freezing. I went to take a shower, and... only cold water came out. I was like, 'No way, not today.' The boiler was broken. So I called the building manager right away, and he said the repair guy could come, but it would take two days. Two days! So, um, for two nights I slept with an electric blanket and wore like three layers of clothes. And I actually went to my friend's place to take a shower, which was a little embarrassing. Anyway, the repair guy finally came and fixed it in about thirty minutes. That first hot shower after that, wow, I felt so happy. Since then, I check my boiler before winter every year."
        }
      ],
      advanced: [
        {
          type: "compare",
          q: "Compare the home you lived in when you were a child with the home you live in now. How are they different?",
          keywords: ["어릴 때: 가족과 큰 아파트", "형제랑 방 같이 씀", "지금: 혼자, 작은 원룸", "자유 vs 외로움", "둘 다 장점"],
          answer: "Okay, so when I was a kid, I lived with my family in a pretty big apartment. It had three bedrooms, but I still had to share a room with my brother, so I never really had my own space. It was always noisy, you know, TV on, my mom calling us for dinner. Now it's totally the opposite. I live alone in a small one-room, so it's much smaller, but everything is mine. I can decorate it however I want, and I can sleep whenever I want. The biggest difference, I'd say, is the feeling. Back then I used to want some quiet time, and now, sometimes, I actually miss the noise. Funny, right? So, I think both homes have their good points, but these days I'm happy with my small place."
        },
        {
          type: "issue",
          q: "Housing has become a big issue in many countries. What are some problems people have with housing in your country these days?",
          keywords: ["서울 집값/월세 너무 비쌈", "젊은 사람들 집 사기 어려움", "작은 원룸으로 감", "부모님과 더 오래 삶", "정부 노력하지만 아직 부족"],
          answer: "Hmm, that's a big one in Korea. The biggest problem, I think, is that housing is just way too expensive, especially in Seoul. The prices went up so much in the last ten years. So young people like me, you know, it's really hard to even dream about buying a place. Even rent is expensive. That's why a lot of people end up living in really small one-rooms, or they just stay with their parents longer than they want to. My friend, for example, is thirty and still lives with her parents because she's saving money. The government has tried some things, like special loans for young people, but honestly, I don't think it's enough yet. I hope it gets better, because having your own space is really important, I think."
        }
      ]
    },
    {
      id: "movie", name: "영화보기", note: "공연/콘서트와 이야기 재활용 가능",
      sets: [
        {
          type: "describe",
          q: "You indicated that you like to watch movies. What kinds of movies do you like, and why do you like them?",
          keywords: ["액션 + 코미디", "스트레스 풀림, 생각 안 해도 됨", "마블 영화 다 봄", "슬픈 영화는 별로 (울어서)", "주로 집에서 넷플릭스"],
          answer: "Movies, yes, I love movies. I mostly like action movies and comedies. Um, I think it's because when I watch them, I don't have to think too much. I can just turn off my brain and enjoy, and it really helps me relieve stress. For example, I've seen pretty much every Marvel movie. Some were kind of bad, to be honest, but I still watched them all. On the other hand, I don't really watch sad movies. I cry way too easily, so it's kind of embarrassing, especially in a theater. These days I mostly watch movies at home on Netflix, because tickets are so expensive now. But if it's a big action movie, I still go to the theater, because the screen and the sound make such a big difference."
        },
        {
          type: "routine",
          q: "Describe what you usually do before and after watching a movie. Tell me everything you do from the beginning to the end.",
          keywords: ["전: 리뷰/평점 조금 확인", "앱으로 예매, 가운데 자리", "팝콘 + 콜라 (필수)", "후: 친구랑 밥 먹으며 얘기", "집 와서 결말 해석 영상"],
          answer: "Okay, so before a movie, I usually check the reviews a little bit online. Not too much, because I hate spoilers. Then I book the tickets on an app, and I always try to get seats in the middle, kind of in the back. On the day, I get there maybe ten minutes early and buy popcorn and a coke. That's a must for me, honestly. Movies without popcorn just feel weird. After the movie, if I'm with a friend, we usually go eat something nearby and talk about the movie, like, 'Did you get that ending?' or 'That actor was so good.' And then, when I get home, I often look up videos that explain the ending, because I always feel like I missed something. So yeah, a movie is kind of a whole-day thing for me."
        },
        {
          type: "experience",
          q: "Tell me about a memorable movie you saw. What was it about, who did you see it with, and why was it so memorable?",
          keywords: ["몇 년 전 '기생충'", "친구랑 극장", "처음엔 코미디인 줄", "후반 충격, 극장 조용", "끝나고 2시간 토론"],
          answer: "Hmm, let me think. Oh, I know. It was 'Parasite', a few years ago. I went to see it with my close friend, and honestly, we didn't know much about it. We thought it was going to be kind of a dark comedy, and the first half was really funny. Everyone in the theater was laughing. But then, in the second half, wow, everything changed. It got really intense and shocking, and the whole theater went totally quiet. I remember I was holding my popcorn and forgot to eat it. After the movie, my friend and I went to a cafe and talked about it for like two hours, about rich and poor people and all the little details. I think that's why it's so memorable. It wasn't just fun, it really made me think. And later it won the Oscar, so I felt kind of proud, too."
        }
      ],
      advanced: [
        {
          type: "compare",
          q: "How has the way people watch movies changed compared to the past? Talk about the differences.",
          keywords: ["예전: 극장 or DVD/비디오 대여", "지금: 넷플릭스, 폰으로", "언제 어디서든", "극장은 비싸짐 → 큰 영화만", "편하지만 극장 감성 그리워"],
          answer: "Oh, it's changed so much. When I was young, if you wanted to watch a movie, you had to go to the theater, or rent a DVD at a video store. I remember going to the video store with my dad on Fridays. That was a big deal. These days, though, people mostly watch movies on streaming services like Netflix, and a lot of people even watch them on their phones on the subway. So it's much more convenient. You can watch anything, anytime. But because of that, I think theaters are struggling. Tickets are more expensive now, so people only go for really big movies. Personally, I like the convenience, but I kind of miss that excitement of going out to see a movie. It used to feel more special."
        },
        {
          type: "issue",
          q: "Tell me about a movie or an actor that people in your country are talking about these days. Why are people interested?",
          keywords: ["요즘 한국 영화/배우 해외에서 인기", "넷플릭스 시리즈 덕분", "외국 친구도 알아봄", "자랑스러움", "한편 극장 관객 줄어 걱정"],
          answer: "Hmm, these days, I think people are talking a lot about how popular Korean movies and actors have become around the world. Like, a few years ago, if I said I was Korean, people only knew K-pop. Now, people mention Korean shows and actors too, thanks to Netflix and stuff. Even my friend who lives in Canada told me that her coworkers watch Korean series. So people here are kind of proud, you know. But at the same time, there's some worry, too. Fewer people are going to theaters in Korea, so the movie industry is having a hard time making new films. So it's kind of a mixed situation. Personally, I hope theaters survive, because some movies just need a big screen."
        }
      ]
    },
    {
      id: "concert", name: "공연·콘서트 보기", note: "영화 이야기와 '예매/줄서기/친구' 파트 공유",
      sets: [
        {
          type: "describe",
          q: "You indicated that you go to concerts. What kinds of concerts do you like to go to? Where do you usually go to see them?",
          keywords: ["밴드 / 야외 페스티벌", "올림픽공원", "잔디에 돗자리", "다 같이 노래 → 에너지", "1년에 2~3번"],
          answer: "Concerts, yeah. I mostly like band concerts, and especially outdoor music festivals. There's a big park in Seoul called Olympic Park, and a lot of concerts and festivals happen there, so I usually go there. What I love about outdoor festivals is the atmosphere. People bring mats and sit on the grass, eat snacks, drink beer, and when a band they like comes out, everyone stands up and sings together. That energy is just amazing. You can't feel that from listening at home. Um, I'm not a super fan or anything, and tickets are kind of expensive, so I go maybe two or three times a year. But every time I go, I think, 'I should do this more often.'"
        },
        {
          type: "routine",
          q: "Describe what you usually do when you go to a concert, from the moment you arrive to the time you leave.",
          keywords: ["일찍 도착, 굿즈 줄", "티켓 확인, 자리 찾기", "시작 전 노래 복습", "공연 중: 따라 부르고 영상 조금", "끝나고 지하철 지옥 → 친구랑 한잔"],
          answer: "So, usually I go with a friend, and we try to arrive early, like an hour before. First, we line up to buy merch, like a T-shirt or a towel. The line is always crazy long, though. Then we show our tickets, find our seats, and while we wait, we listen to the setlist again so we can sing along. When the concert starts, honestly, I just go crazy. I sing, I jump, and I record a few videos, but not too many, because I want to actually enjoy it. When it's over, the hard part begins, haha. The subway station is packed with thousands of people. So instead of fighting the crowd, my friend and I usually go grab a drink nearby and talk about the best moments. Then we head home when it's less crowded."
        },
        {
          type: "experience",
          q: "Tell me about the most memorable concert you've been to. When was it, who did you go with, and what made it special?",
          keywords: ["2년 전 여름 페스티벌", "친구 2명", "갑자기 소나기", "다 같이 비 맞으며 노래", "옷 다 젖었지만 최고의 밤"],
          answer: "Oh, there's one I'll never forget. It was about two years ago, at a summer music festival. I went with two of my friends. It was really hot that day, so we were sitting on the grass, kind of tired. Then, right when my favorite band came out, it suddenly started raining. And I mean really pouring. At first everyone was screaming and running around, looking for umbrellas. But then the singer said something like, 'Let's just enjoy the rain!' and started the next song. So we all just gave up and danced in the rain. We were completely soaked, and our shoes were full of water, but honestly, it was the best night. Even now, when I hear that song, I remember that moment. My friends and I still talk about it."
        }
      ]
    },
    {
      id: "park", name: "공원가기 · 걷기 · 조깅", note: "공원/걷기/조깅을 한 공원 이야기로 묶어서 준비",
      sets: [
        {
          type: "describe",
          q: "You indicated that you go to parks. Describe one of the parks you often go to. What does it look like?",
          keywords: ["집에서 10분 한강공원", "강 따라 긴 산책로 + 자전거길", "잔디밭, 편의점", "저녁 노을 + 다리 불빛", "사람 많지만 평화로움"],
          answer: "Sure. There's a park along the Han River, and it's only about ten minutes from my place, so I go there a lot. It's a really long park, because it follows the river. There's a walking path and a bike path right next to each other, and lots of people are jogging or riding bikes. In the middle, there's a big grass area where people have picnics, and there are a couple of convenience stores, so you can grab ramyeon or something. My favorite time to go is in the evening. The sunset over the river is so pretty, and later the lights on the bridges come on. It can get kind of crowded, especially on weekends, but still, for some reason, it feels really peaceful there."
        },
        {
          type: "routine",
          q: "What do you usually do when you go to the park? Tell me about your routine when you go walking or jogging.",
          keywords: ["주 3번 저녁 8시쯤", "운동화 + 이어폰 (팟캐스트)", "스트레칭 → 40분 걷기/살짝 조깅", "다리까지 갔다 오기", "편의점 음료로 마무리"],
          answer: "Okay, so I usually go about three times a week, around eight in the evening. Before I go, I put on comfortable clothes and running shoes, and of course my earphones. I usually listen to a podcast or some upbeat music. When I get to the park, I stretch a little, and then I start walking along the river. I walk for about forty minutes, and sometimes, if I'm feeling good, I jog for a bit. Not too fast, though. My goal is usually to get to a bridge and come back. And at the end, I kind of reward myself with a cold drink from the convenience store and sit on a bench for a few minutes. Honestly, that part might be my favorite part."
        },
        {
          type: "experience",
          q: "Tell me about a memorable or unexpected thing that happened while you were walking or jogging in the park.",
          keywords: ["작년 가을 저녁 조깅", "강아지가 목줄 없이 뛰어옴", "주인이 '잡아주세요!'", "간식 없어서 쭈그리고 앉아 부름", "주인이 커피 사줌 → 가끔 같이 산책"],
          answer: "Oh, this is kind of a funny story. It was last fall, and I was jogging in the park in the evening. Suddenly, I heard someone shouting, 'Please catch him!' I turned around, and this small white dog was running toward me really fast, without a leash. I didn't know what to do. I didn't have any snacks or anything, so I just sat down and called him, like, 'Come here, buddy!' And surprisingly, he actually came to me and started licking my hand. A minute later, the owner ran up, totally out of breath, and thanked me like ten times. She even bought me a coffee from the convenience store. And actually, after that, we kept running into each other at the park, so now we sometimes walk together. So yeah, I made a new friend because of a dog."
        }
      ],
      advanced: [
        {
          type: "compare",
          q: "How have parks or the things people do in parks changed compared to when you were young?",
          keywords: ["예전: 놀이터, 그냥 앉아 쉼", "지금: 운동기구, 자전거길, 캠핑", "배달음식 시켜 먹음 (한강 치킨)", "공원이 더 깨끗하고 편해짐", "대신 사람 너무 많음"],
          answer: "Hmm, I think parks have changed quite a lot. When I was young, parks were pretty simple. There was a playground, some benches, and that was it. People used to just sit and rest, or kids played there. Now, parks have so much more. There are exercise machines, long bike paths, even camping areas in some parks. And the funny thing is, in Korea, you can order food delivery to the park. Like, people order fried chicken to the Han River, and the delivery guy finds you on the grass. That never used to happen. So overall, parks are cleaner and much more convenient now. The only downside is that they're way more crowded, especially on weekends."
        },
        {
          type: "issue",
          q: "These days, many people care about their health. What do people in your country do to stay healthy? Are there any trends?",
          keywords: ["러닝 크루 유행", "헬스장 + 바디프로필", "샐러드/단백질 음식", "앱으로 걸음 수 체크", "근데 너무 보여주기용인 것 같기도"],
          answer: "Yeah, health is really a big thing in Korea these days. One big trend right now is running crews. Groups of people, mostly young people, meet in the evening and run together in the city, and then they post photos on Instagram. A lot of people also go to the gym, and some people even take special 'body profile' photos after months of diet. Food-wise, salads and high-protein snacks are really popular, and you can see them in every convenience store. And many people use apps to check how many steps they walk every day. I think it's a good trend overall. But honestly, sometimes it feels like people are doing it more to show off than to be healthy. For me, I just walk, and that's enough."
        }
      ]
    },
    {
      id: "beach", name: "해변가기 · 국내 여행", note: "해변 = 국내 여행 이야기 하나로 묶기",
      sets: [
        {
          type: "describe",
          q: "You indicated that you like to go to the beach. Tell me about a beach you like to visit. Where is it, and what is it like?",
          keywords: ["강릉 경포대 (KTX 2시간)", "모래 넓고 물 맑음", "해변 따라 카페 거리", "겨울 바다도 좋음", "생각 정리하러 감"],
          answer: "My favorite beach is in Gangneung, on the east coast of Korea. It's called Gyeongpo Beach. It's about two hours from Seoul by KTX, the fast train, so it's easy to go there even for a day trip. The beach itself is really wide, and the sand is soft, and the water is super clear and kind of blue-green. Right next to the beach, there are lots of nice cafes, so you can sit by the window and look at the ocean while you drink coffee. A lot of people go there in the summer, but honestly, I like going in the winter more. It's cold, but it's quiet, and the ocean looks really dramatic. Whenever I have a lot on my mind, I go there to kind of clear my head."
        },
        {
          type: "routine",
          q: "What do you usually do when you go to the beach? Tell me what you do from the beginning to the end of the day.",
          keywords: ["아침 일찍 KTX", "해변 산책, 발 담그기", "점심: 회/물회", "오후: 바다 보이는 카페", "해 질 때 사진 → 막차"],
          answer: "So, usually I take an early train, around seven, so I can spend the whole day there. When I arrive, the first thing I do is just walk along the beach. I take off my shoes and walk in the water for a bit. It feels so refreshing. For lunch, I always eat seafood, like raw fish or 'mulhoe', which is a cold spicy fish soup. It's a must when you go to the east coast. In the afternoon, I find a cafe with an ocean view and just sit there, read a book, or sometimes do nothing at all. And then, around sunset, I go back to the beach and take lots of pictures. Finally, I take the last train home, and usually I fall asleep on the train."
        },
        {
          type: "experience",
          q: "Tell me about a memorable trip to the beach. What happened, and why do you remember it?",
          keywords: ["3년 전 친구들이랑 부산 해운대", "새벽에 일출 보려고 4시 기상", "구름 껴서 해 안 보임", "포기하려는 순간 해가 뿅", "다 같이 소리 지름"],
          answer: "Hmm, one trip that really stands out was about three years ago. I went to Haeundae Beach in Busan with my college friends. On the second day, we decided to watch the sunrise, so we woke up at four in the morning, which was really painful. We walked to the beach in the dark, half asleep. But when we got there, the sky was totally cloudy. We waited and waited, and nothing. We were so disappointed, and one of my friends said, 'Okay, let's just go back and sleep.' But right when we turned around, the clouds opened up a little, and the sun came out, bright orange. We all screamed like kids. It only lasted a few minutes, but it was so beautiful. I still have that photo as my phone background."
        }
      ]
    },
    {
      id: "travel", name: "해외 여행", note: "문제 상황 이야기는 롤플레이 13번에도 재활용",
      sets: [
        {
          type: "describe",
          q: "Tell me about a country or city you have visited. What was it like? What did you see there?",
          keywords: ["일본 오사카, 작년 봄", "도톤보리 네온사인", "길거리 음식 (타코야키)", "교토 당일치기 → 절, 전통", "깨끗하고 친절"],
          answer: "I'd like to talk about Osaka, in Japan. I went there last spring with a friend. Osaka is a really lively city. The most famous area is called Dotonbori, and at night, it's full of huge neon signs and crowds of people. It's kind of crazy, but in a fun way. The best thing about Osaka, though, is definitely the food. There's street food everywhere, like takoyaki, which are octopus balls, and they were so good. I think I ate them every day. We also took a day trip to Kyoto, which is really close. It was totally different, very calm and traditional, with old temples and wooden houses. Overall, everything was so clean, and people were really kind, so I want to go back someday."
        },
        {
          type: "routine",
          q: "How do you usually prepare for an international trip? Tell me everything you do before you leave.",
          keywords: ["항공권 싼 거 앱 비교", "숙소: 역 근처", "구글맵에 맛집 저장", "환전 + 유심/eSIM", "전날 짐 → 매번 뭐 하나 까먹음"],
          answer: "Okay, so first I look for cheap flight tickets. I usually compare prices on a couple of apps for a few days before I book. Then I find a place to stay. For me, the most important thing is being close to a train station, so I don't care much if the room is small. After that, I do some research, like, I watch YouTube videos and save restaurants and places on Google Maps. That's actually my favorite part. A few days before I leave, I exchange some money and buy an eSIM for my phone, so I can use the internet there. And then, finally, I pack the night before. The funny thing is, no matter how carefully I pack, I always forget something. Last time it was my phone charger."
        },
        {
          type: "experience",
          q: "Tell me about a problem or an unexpected situation you had while traveling abroad. What happened, and how did you solve it?",
          keywords: ["오사카, 지하철에서 지갑 분실", "숙소 와서 알아챔, 패닉", "다음 날 역무원에게 손짓 + 번역기", "분실물 센터에 그대로 있음", "일본 사람들 정직함에 감동"],
          answer: "Oh, yes, this happened in Osaka, actually. On the second night, I got back to the hotel, and I reached for my wallet, and it was gone. I totally panicked, because my cash and credit cards were all in there. I think I dropped it on the subway. The next morning, I went to the station and tried to explain to a staff member. My Japanese is zero, so I used a translation app and lots of hand gestures. He made a few phone calls, and then he said, 'Please wait.' And about an hour later, they told me someone had found it and turned it in to the lost and found. I went there, and everything was still inside, even the cash. I was so relieved, and honestly, I was really touched by how honest people were."
        }
      ],
      advanced: [
        {
          type: "compare",
          q: "How has the way people travel changed compared to the past? Talk about some differences.",
          keywords: ["예전: 여행사 패키지, 종이 지도", "지금: 앱으로 직접 다 예약", "SNS 보고 여행지 고름", "혼자 여행 늘어남", "편해졌지만 즉흥성 줄어듦"],
          answer: "I think travel has changed a lot. In the past, especially for my parents' generation, people usually went on package tours through a travel agency. You just followed a guide with a flag, and you used paper maps. Now, almost everyone plans everything themselves with apps. You book flights, hotels and even restaurants on your phone. Also, people choose where to go because of Instagram now. If a cafe looks pretty online, people fly there just to take a photo. And I see more people traveling alone these days, which you didn't see much before. So it's definitely more convenient now. But sometimes I feel like we lost a little bit of the surprise, because we already know everything before we go."
        }
      ]
    },
    {
      id: "staycation", name: "집에서 보내는 휴가", note: "집 + 영화 + 친구 이야기 조합",
      sets: [
        {
          type: "describe",
          q: "You indicated that you like to spend your vacations at home. What do you usually do when you have a vacation at home?",
          keywords: ["바빠서 쉬는 게 목표", "늦잠 + 배달 음식", "몰아보기 (드라마 정주행)", "밀린 집 정리", "저녁엔 한강 산책"],
          answer: "Honestly, I really like staying home for vacation, because I'm usually so busy, and I just want to rest. So the first thing I do is sleep in, without an alarm. That alone makes me happy. Then, I usually binge-watch a drama series I've been saving. Like, I'll watch a whole season in two days. I order delivery food a lot, too, like jjajangmyeon or fried chicken, because I don't want to cook on vacation. But I don't just lie around the whole time. I also clean out my closet or reorganize my room, which actually feels really good. And in the evening, I take a walk at the park to get some fresh air. It's simple, but it really recharges me."
        },
        {
          type: "routine",
          q: "Who do you like to spend time with when you're on vacation at home? What do you usually do together?",
          keywords: ["대학 친구 2명", "우리 집에 모임 (혼자 사니까)", "음식 시키고 보드게임/영화", "밤새 수다", "가끔 부모님 댁"],
          answer: "Hmm, when I'm on vacation at home, I usually spend time with two close friends from college. Since I live alone, they usually come to my place, because it's comfortable and no one bothers us. We order a lot of food, like pizza and tteokbokki, and then we play board games or watch a movie. But to be honest, we usually end up just talking. We talk about everything, like work, dating, our worries, and before we know it, it's two in the morning. Also, I try to visit my parents at least once during my vacation. My mom always cooks way too much food and gives me a bunch of side dishes to take home, so that's kind of a bonus."
        },
        {
          type: "experience",
          q: "Tell me about a memorable vacation you spent at home. What did you do, and why was it memorable?",
          keywords: ["작년 여름 휴가, 원래 제주도 계획", "태풍으로 비행기 취소", "어쩔 수 없이 집콕", "친구들 불러서 '집 캠핑' (텐트, 고기)", "제주보다 재밌었음"],
          answer: "Oh, I have a good one. Last summer, I actually planned a trip to Jeju Island with my friends. We booked everything. But the day before we left, a typhoon came, and all the flights got cancelled. We were so upset. So, um, instead, we decided to have a vacation at my place. One of my friends brought a small camping tent, and we set it up in my room, which was kind of ridiculous because my room is tiny. We grilled meat on a portable grill on my balcony, turned off the lights, and watched movies with a little projector, like we were camping. It was so silly, but we laughed the whole night. Honestly, I think it might have been more fun than Jeju. We still call it our 'Jeju trip'."
        }
      ]
    },
    {
      id: "music", name: "음악 감상하기", note: "콘서트 이야기와 연결",
      sets: [
        {
          type: "describe",
          q: "You indicated that you enjoy listening to music. What kind of music do you like? Who are some of your favorite musicians?",
          keywords: ["장르 안 가림, 주로 인디밴드 + 발라드", "아이유 = 가사가 좋음", "기분 따라 다르게", "운동할 땐 팝, 밤엔 잔잔한 노래", "음악 = 하루의 배경"],
          answer: "I listen to pretty much all kinds of music, but I mostly listen to Korean indie bands and ballads. One of my favorite singers is IU. I've liked her for a long time, and I think her lyrics are really special. They're like little stories, so when I listen, I kind of feel like she's talking to me. But it really depends on my mood. For example, when I'm working out or walking, I listen to upbeat pop songs, because they give me energy. And at night, before I sleep, I listen to calm, quiet songs. So, I'd say music is kind of like the background of my whole day. I can't really imagine my life without it."
        },
        {
          type: "routine",
          q: "When and where do you usually listen to music? How do you listen to it?",
          keywords: ["스트리밍 앱 + 무선 이어폰", "아침: 이동 중", "공부할 땐 가사 없는 음악", "산책할 때", "주말엔 스피커로 크게"],
          answer: "Hmm, I listen to music almost all the time, to be honest. I use a streaming app on my phone, and I always have my wireless earphones with me. In the morning, when I'm on the bus or subway, I listen to music to wake myself up. When I study, I listen to music without lyrics, like lo-fi or piano, because songs with lyrics are too distracting. And of course, when I go walking at the park, music is a must. On weekends, when I'm cleaning my apartment, I connect my phone to a small speaker and play songs really loud. I sing along, too, very badly. Luckily, I live alone, so nobody has to hear it."
        },
        {
          type: "experience",
          q: "How did you first get interested in music? How has your taste in music changed over time?",
          keywords: ["중학교 때 형/언니 MP3", "처음엔 아이돌만", "대학 때 친구 따라 인디 공연", "지금은 가사 중심", "나이 들면서 잔잔한 게 좋아짐"],
          answer: "Oh, I think I first got into music in middle school. My older brother had an MP3 player, and I used to secretly borrow it. Back then I only listened to idol groups, like everyone in my class. We even learned the dances. Then, in college, one of my friends took me to a small indie band concert in Hongdae. It was in a tiny club with like fifty people, but the music was so good, and I was kind of shocked. After that, I started listening to more indie bands. These days, I pay more attention to lyrics than to beats, and I like calmer songs. I guess my taste got quieter as I got older, haha. But I still listen to idol songs sometimes, when I need energy."
        }
      ]
    }
  ],

  // 돌발 주제 (서베이에 없는 주제, 주로 8~10번)
  unexpected: [
    {
      id: "recycle", name: "재활용",
      sets: [
        {
          type: "describe",
          q: "Let's talk about recycling. Tell me how people recycle in your country. What kinds of things do they recycle?",
          keywords: ["한국 분리수거 엄격", "플라스틱/캔/유리/종이 따로", "음식물 쓰레기 전용 봉투", "종량제 봉투 (돈 내고)", "처음엔 헷갈렸지만 익숙해짐"],
          answer: "Recycling in Korea is actually pretty strict. People have to separate their trash into different types, like plastic, cans, glass, and paper. Each apartment building usually has a recycling area with big bins for each type. Food waste is also separate. You have to put it in special bags or a special machine. And for regular trash, you have to buy official trash bags, so you basically pay for how much trash you throw away. When I first started living alone, honestly, it was really confusing. Like, I didn't know if a pizza box with grease on it was paper or trash. But now I'm used to it, and I think it's a really good system."
        },
        {
          type: "routine",
          q: "Tell me about your recycling routine at home. How do you recycle, and when do you take out the trash?",
          keywords: ["베란다에 상자 3개", "플라스틱은 씻고 라벨 떼기", "택배 박스 테이프 떼기", "일요일 저녁에 한 번에", "음식물은 냄새나서 자주"],
          answer: "Okay, so at home, I have three boxes on my balcony, one for plastic, one for cans and glass, and one for paper. Whenever I finish something, like a plastic water bottle, I rinse it out, take off the label, and throw it in the right box. With delivery boxes, I take off the tape first, which is kind of annoying, honestly. I order a lot online, so I have tons of boxes. Then, every Sunday evening, I take everything down to the recycling area in my building at once. Food waste is different, though. I take that out every two days or so, because, you know, it starts to smell, especially in the summer."
        },
        {
          type: "experience",
          q: "Tell me about a memorable experience related to recycling or throwing away trash. What happened?",
          keywords: ["이사 첫 주", "분리수거 날짜 몰라서 아무 날 냄", "경비 아저씨가 쪽지 붙임", "창피해서 직접 찾아가 사과", "이후 친해져서 인사함"],
          answer: "Oh, there's one embarrassing story. When I first moved into my apartment, I didn't know there were specific days for recycling. So, one Tuesday, I just took all my boxes and bottles down and left them there. The next day, I found a note on my door. It was from the security guard, and it said something like, 'Recycling is only on Sundays. Please follow the rules.' I was so embarrassed. So, I went down to his office and apologized, and he was actually really nice about it. He explained everything to me, like what goes where. And after that, we became kind of friendly. Now, every time I see him, we say hi, and sometimes he even keeps my packages for me."
        }
      ]
    },
    {
      id: "weather", name: "날씨·계절",
      sets: [
        {
          type: "describe",
          q: "Tell me about the weather in your country. What are the seasons like?",
          keywords: ["사계절 뚜렷", "봄: 벚꽃 + 미세먼지", "여름: 덥고 습함, 장마", "가을: 최고, 단풍", "겨울: 춥고 건조"],
          answer: "Korea has four distinct seasons. Spring is from about March to May. It's warm, and there are cherry blossoms everywhere, which is really pretty. But the bad part is fine dust. Some days, the air is so bad you need to wear a mask. Summer is really hot and humid, and there's a rainy season in July, so it rains almost every day for a few weeks. Fall is my favorite season. The sky is clear and blue, the weather is cool, and the mountains turn red and yellow. It's just perfect for walking. And winter is really cold and dry. It sometimes snows, too. So yeah, each season is really different, which I think is kind of nice."
        },
        {
          type: "routine",
          q: "What do people usually do in your country during your favorite season?",
          keywords: ["가을 = 제일 좋아", "등산 (단풍)", "야외 축제, 캠핑", "공원 피크닉", "나: 한강 산책 시간 늘림"],
          answer: "My favorite season is fall, so let me talk about that. In the fall, a lot of Koreans go hiking, because the mountains are so beautiful with the red and yellow leaves. On weekends, the hiking trails are full of people in colorful hiking clothes. There are also lots of outdoor festivals, like music festivals or food festivals, and many people go camping, because it's not too hot or too cold. For me, I usually spend more time at the park. I walk longer than usual, and sometimes I bring a mat and just sit on the grass and read. It's the best time of the year to be outside, and honestly, it's too short, so I try to enjoy every day of it."
        },
        {
          type: "compare",
          q: "How has the weather in your country changed compared to when you were young?",
          keywords: ["여름 훨씬 더워짐 (열대야)", "봄·가을 짧아짐", "갑작스런 폭우", "어릴 땐 겨울에 눈 많이", "기후변화 걱정"],
          answer: "Hmm, I think the weather has definitely changed. When I was a kid, summers were hot, but not like now. These days, it's so hot that even at night it's over twenty-five degrees, so it's hard to sleep without an air conditioner. Also, spring and fall feel much shorter. It's like it goes straight from winter to summer. And there's more sudden heavy rain now. A couple of years ago, some parts of Seoul were flooded, which was really shocking. On the other hand, when I was young, it used to snow a lot in winter, and we made snowmen. Now it doesn't snow as much. I think it's because of climate change, and honestly, it's a little scary."
        }
      ]
    },
    {
      id: "furniture", name: "가구",
      sets: [
        {
          type: "describe",
          q: "Tell me about the furniture in your home. What's your favorite piece of furniture, and why?",
          keywords: ["가구 많지 않음: 침대, 책상, 소파", "최애 = 작은 2인용 소파", "회색, 창가 옆", "거기서 영화 보고 낮잠", "첫 월급으로 산 것"],
          answer: "I don't have a lot of furniture, because my apartment is small. Just a bed, a desk, a bookshelf, and a small sofa. My favorite is definitely the sofa. It's a gray two-seater, and it's right next to the window. It's really soft, so the moment I sit on it, I just relax. I do almost everything there, like watch movies, eat snacks, and sometimes take naps, even though I have a bed, haha. It's also kind of special to me, because I bought it with my first big paycheck from a part-time job. So, every time I look at it, I feel kind of proud. It's not expensive or anything, but it's my favorite spot."
        },
        {
          type: "experience",
          q: "Tell me about the last time you bought a piece of furniture. What did you buy, and how did you buy it?",
          keywords: ["작년, 책상 의자", "허리 아파서", "매장 가서 직접 앉아봄", "온라인이 더 싸서 거기서 주문", "조립하다 나사 남음 ㅋㅋ"],
          answer: "The last thing I bought was a desk chair, last year. I study at my desk for many hours a day, and my old chair was really cheap, so my back started to hurt. So, first, I went to a furniture store and sat on a bunch of different chairs. The staff explained a lot about each one. I found one I liked, but then I checked online, and it was much cheaper there. So, um, I kind of felt bad, but I ordered it online. It came a few days later in a huge box, and I had to put it together myself. It took me like an hour, and at the end, there were two screws left over. I still don't know where they go. But the chair works fine, and my back feels much better."
        },
        {
          type: "rp_experience",
          q: "Have you ever had a problem with furniture you bought? What happened, and how did you deal with it?",
          keywords: ["온라인으로 책장 주문", "도착하니 판 하나 금감", "사진 찍어서 고객센터", "새 부품 일주일 기다림", "이후엔 배송 오면 바로 확인"],
          answer: "Yes, actually. A couple of years ago, I ordered a bookshelf online. When it arrived, I opened the box and started putting it together, and then I noticed that one of the shelves had a big crack in it. I was so annoyed, because I'd already started building it. So I took some pictures and sent them to the customer service center. They apologized and said they would send a new part, but it took about a week. So for a week, my books were all over the floor. Finally, the new part came, and it was fine. Since then, whenever I get a delivery, I check everything right away, before I do anything."
        }
      ]
    },
    {
      id: "tech", name: "기술·휴대폰",
      sets: [
        {
          type: "describe",
          q: "What kind of technology do you use most often? Why is it important to you?",
          keywords: ["당연히 스마트폰", "알람 → 뉴스 → 길찾기 → 결제", "지갑 안 들고 다님", "없으면 아무것도 못 함", "가끔 너무 의존하는 것 같아 걱정"],
          answer: "Definitely my smartphone. I use it for almost everything, from the moment I wake up to the moment I go to sleep. It's my alarm clock in the morning. Then I check the news and messages. When I go out, I use it to check bus times and find places on the map. I even use it to pay for things, so I don't really carry my wallet anymore. And of course, I watch videos and listen to music on it. So, honestly, if I lose my phone, I can't do anything. Sometimes that worries me a little, like, I'm too dependent on it. I tried a 'no phone day' once, but I gave up after three hours."
        },
        {
          type: "experience",
          q: "Tell me about a time you had a problem with a piece of technology. What happened, and how did you solve it?",
          keywords: ["작년, 폰을 변기에 빠뜨림 ㅠ", "바로 꺼냈지만 화면 안 켜짐", "쌀 속에 넣어봄 (효과 X)", "서비스센터, 수리비 비쌈", "사진 백업 안 해서 다 날림 → 지금은 자동 백업"],
          answer: "Oh, I have a really bad one. Last year, I dropped my phone in the toilet. Yeah, I know. I took it out right away, but the screen wouldn't turn on. I panicked and put it in a bag of rice, because I saw that on the internet, but it didn't work at all. So the next day, I took it to the service center, and the guy said it would cost almost as much as a new phone to fix it. So I just bought a new one. But the worst part was, I hadn't backed up my photos, so I lost like two years of pictures. I was so upset. Now, I always have auto backup turned on, and I never take my phone into the bathroom."
        },
        {
          type: "compare",
          q: "How has technology changed the way people live compared to the past?",
          keywords: ["예전: 공중전화, 종이 지도, 현금", "지금: 폰 하나로 다", "편리함 ↑", "대면 대화 ↓, 식당에서도 폰", "부모님도 이젠 유튜브"],
          answer: "Technology has changed our lives so much. When I was young, we used public phones, paper maps, and cash. If you wanted to meet a friend, you had to decide the exact time and place beforehand, because you couldn't just text them. Now, we do everything with one phone. We order food, take classes, and even see a doctor online. So life is way more convenient. But I think people talk face to face less now. Like, when I go to a restaurant, I often see families where everyone is just looking at their phones. That's kind of sad. Even my parents, who used to hate smartphones, now watch YouTube all day, haha."
        }
      ]
    },
    {
      id: "restaurant", name: "식당·음식",
      sets: [
        {
          type: "describe",
          q: "Tell me about a restaurant you like to go to. Where is it, and what's it like?",
          keywords: ["동네 작은 국수집", "할머니 사장님 혼자", "테이블 5개", "칼국수 6천원, 김치 맛집", "엄마 밥 생각남"],
          answer: "There's a small noodle restaurant near my apartment that I go to a lot. It's run by an old lady, and she does everything by herself, cooking and serving. The restaurant is really small, with only five tables, and it's a bit old, but very clean. Their main dish is kalguksu, which is a hot noodle soup, and it's only about six thousand won, which is really cheap these days. But honestly, the best part is the kimchi. It's so good, I always ask for more. When I eat there, it kind of reminds me of my mom's food. So, whenever I feel tired or a little lonely, I go there, and I feel better."
        },
        {
          type: "routine",
          q: "What kinds of food do you usually eat? Do you cook at home or eat out?",
          keywords: ["평일: 간단히 집밥", "계란, 김치볶음밥, 파스타", "주말: 친구랑 외식", "배달은 일주일 1~2번", "건강 생각해서 줄이려 노력"],
          answer: "On weekdays, I usually cook at home, because eating out every day is too expensive. But I'm not a great cook, so I make really simple things, like eggs, kimchi fried rice, or pasta. On weekends, I usually eat out with friends. We like to try new places, like Korean barbecue or Vietnamese noodles. I also order delivery food maybe once or twice a week, usually chicken or tteokbokki. I know it's not healthy, so I'm trying to cut down. Recently, I started making salads for lunch, and honestly, it's not as bad as I thought. I'm trying, at least."
        },
        {
          type: "experience",
          q: "Tell me about a memorable experience you had at a restaurant. What happened?",
          keywords: ["엄마 생신, 좋은 레스토랑 예약", "가보니 예약 기록 없음", "당황, 엄마 앞이라 창피", "매니저가 사과 + 창가 자리 + 디저트", "결국 좋은 추억"],
          answer: "Hmm, one time, for my mom's birthday, I made a reservation at a nice Italian restaurant. I booked it two weeks early. But when we got there, the staff said they didn't have my reservation. I was so shocked and embarrassed, especially in front of my mom. I showed them the confirmation message on my phone, and the manager came out and apologized a lot. It was their mistake. So they found us a table by the window, and they even gave us free dessert and a little birthday cake. My mom was really happy, and in the end, it turned into a really nice memory. But my heart was beating so fast at first."
        }
      ]
    }
  ],

  // 롤플레이 (11 정보 질문하기 / 12 문제 해결 / 13 관련 경험)
  roleplay: [
    {
      id: "rp_movie", name: "영화 약속",
      sets: [
        {
          type: "rp_ask",
          q: "I'd like to give you a situation and ask you to act it out. You want to see a movie with your friend this weekend. Call your friend and ask three or four questions to make plans.",
          keywords: ["Hey, it's me / 주말에 시간 돼?", "무슨 영화? (액션 vs 코미디)", "몇 시, 어느 극장?", "영화 전에 밥?", "내가 예매할게"],
          answer: "Hey, it's me. How are you doing? Listen, I was thinking we should go see a movie this weekend. Are you free on Saturday? Oh, great. So, what kind of movie do you feel like watching? There's a new action movie, and also a comedy that people say is really funny. Which one do you want? Okay. And what time is good for you? Afternoon or evening? Also, which theater should we go to? The one near your place or the one downtown? Oh, and do you want to grab dinner before the movie? I know a good place nearby. Okay, perfect. I'll book the tickets online and send you the details. See you Saturday!"
        },
        {
          type: "rp_problem",
          q: "I'm sorry, but there is a problem. When you get to the theater, you find out that the tickets you bought are for the wrong day. Call your friend, explain the situation, and offer two or three alternatives.",
          keywords: ["미안, 나 실수함", "표가 내일 걸로 예매됨", "대안1: 다른 시간 표 있는지 확인", "대안2: 내일 다시", "대안3: 오늘은 밥 + 다음에 영화, 내가 쏠게"],
          answer: "Hey, um, I'm really sorry, but I have some bad news. I'm at the theater right now, and I just found out that I booked the tickets for tomorrow, not today. I can't believe I did that. It's totally my fault. So, I was thinking about what we can do. First, I can check if there are any seats left for a later show tonight. It might be a bit late, like ten o'clock, but it's possible. Or, if you're free tomorrow, we can just use these tickets and come back tomorrow at the same time. Or, if you're not in the mood, let's just have dinner tonight, and we can watch the movie another time. Dinner's on me, of course. What do you think? Just let me know. Again, I'm so sorry."
        },
        {
          type: "rp_experience",
          q: "That's the end of the situation. Have you ever had a plan that didn't go the way you expected? Tell me what happened and how you dealt with it.",
          keywords: ["작년 친구 생일 서프라이즈", "케이크 들고 몰래 기다림", "친구가 다른 친구랑 이미 나감", "전화해서 다 들킴", "결국 같이 웃고 다음날 파티"],
          answer: "Yeah, actually, there was one time last year. It was my friend's birthday, and a few of us planned a surprise party at her place. Her roommate let us in, and we were waiting in the dark with a cake. But she didn't come home. One hour, two hours... Later, we found out she had gone out with her other friends to celebrate her birthday. We totally didn't think about that. In the end, one of us had to call her, so the surprise was completely ruined. She was like, 'Wait, you guys are at my place?' But she was actually really touched, so she came home early, and we had the party anyway. It wasn't the plan, but it turned out to be a fun night."
        }
      ]
    },
    {
      id: "rp_travel", name: "여행 / 항공",
      sets: [
        {
          type: "rp_ask",
          q: "I'd like to give you a situation and ask you to act it out. You are planning a trip and want to join a tour. Call the travel agency and ask three or four questions about the tour.",
          keywords: ["Hi, 투어 관련 문의", "일정이 어떻게 돼? 며칠?", "가격에 식사/호텔 포함?", "한 그룹 몇 명?", "취소하면 환불?"],
          answer: "Hi, I'm calling about the city tour I saw on your website. I'm planning a trip next month, and I'm thinking about joining it, so I have a few questions. First, could you tell me about the schedule? How many days is it, and where does it go? Okay. And what's included in the price? Are meals and the hotel included, or do I have to pay for those separately? I see. Also, how many people are usually in one group? I'm traveling alone, so I don't want a group that's too big. And one last thing, if something comes up and I need to cancel, can I get a full refund? Okay, that's really helpful. Thank you so much. I'll think about it and call you back."
        },
        {
          type: "rp_problem",
          q: "I'm sorry, but there is a problem. Your flight has been cancelled because of bad weather. Call the airline, explain your situation, and suggest two or three ways to solve the problem.",
          keywords: ["예약번호 / 결항 문자 받음", "내일 아침 중요한 일정 있음", "대안1: 오늘 밤 다른 비행기", "대안2: 다른 항공사로 변경", "대안3: 안 되면 호텔 제공 + 내일 첫 비행기"],
          answer: "Hello, I just got a message that my flight to Busan at six o'clock was cancelled because of the weather. My name is [Name], and my booking number is A-B-1-2-3. The thing is, I have a really important appointment tomorrow morning, so I really need to get there tonight. So, is there any other flight going there tonight? I don't mind a late one. If not, could you put me on another airline's flight? I heard you can do that sometimes. And if that's not possible either, could you give me a hotel room near the airport and a seat on the first flight tomorrow morning? Please let me know which option works. Thank you."
        },
        {
          type: "rp_experience",
          q: "That's the end of the situation. Have you ever had a problem while traveling, like with a flight, a hotel, or transportation? Tell me what happened and how you handled it.",
          keywords: ["오사카 호텔 체크인", "예약이 다음 달로 돼 있음", "방 없음 → 당황", "직원이 근처 자매 호텔 연결", "교훈: 날짜 두 번 확인"],
          answer: "Yeah, actually, when I went to Osaka, I had a problem with my hotel. We arrived late at night, really tired, and went to check in. But the guy at the front desk said my reservation was for next month. I checked my phone, and he was right. I chose the wrong month when I booked. I was so embarrassed, and that night, the hotel was fully booked. My friend and I were kind of panicking. But luckily, the staff was really kind. He called a sister hotel nearby, found us a room, and even drew us a little map. It was a bit more expensive, but we were just so thankful. Since then, I check the dates at least twice before I book anything."
        }
      ]
    },
    {
      id: "rp_concert", name: "공연 티켓",
      sets: [
        {
          type: "rp_ask",
          q: "I'd like to give you a situation and ask you to act it out. You want to buy tickets for a concert. Call the ticket office and ask three or four questions about the concert.",
          keywords: ["Hi, 이번 토요일 콘서트 문의", "남은 자리 있나? 어디?", "가격 + 학생/단체 할인?", "몇 시간? 음식 반입?", "주차/지하철"],
          answer: "Hi, I'm calling about the concert this Saturday at Olympic Park. I'd like to buy two tickets, but first I have a few questions. Are there any seats left? If possible, I'd like seats close to the stage. Oh, really? Okay, and how much are those? Is there any discount, like if I pay with a certain card? I see. Also, how long is the concert, and can we bring our own food and drinks inside? And one more thing, is there parking at the venue, or is it better to take the subway? Alright, that's everything. Thank you so much for your help. I'll book them online now."
        },
        {
          type: "rp_problem",
          q: "I'm sorry, but there is a problem. You bought concert tickets for you and your friend, but you can't go because something came up. Call your friend, explain the situation, and give two or three alternatives.",
          keywords: ["정말 미안, 나 못 가게 됨", "갑자기 가족 일 생김", "대안1: 다른 친구랑 가 (표 줄게)", "대안2: 양도해서 돈 나누기", "대안3: 다음 공연 내가 예매"],
          answer: "Hey, um, I'm really sorry, but I don't think I can go to the concert on Saturday. My grandmother is in the hospital, so I have to go to my hometown this weekend. I know we've been waiting for this for months, so I feel really bad. So, here's what I was thinking. First, you can still go with someone else. I'll just send you my ticket, no problem. Or, if you don't want to go without me, we can sell both tickets online. A lot of people are looking for them, so we can probably get our money back. Or, if they come back for another concert later this year, I'll book the tickets and pay for both of us. Let me know what you want to do, okay? Again, I'm so sorry."
        },
        {
          type: "rp_experience",
          q: "That's the end of the situation. Have you ever had to cancel or change plans at the last minute? Tell me what happened.",
          keywords: ["작년 친구 결혼식 날", "새벽에 장염", "도저히 못 감", "영상통화 + 축하금 보냄", "다음 주 밥 사주며 사과"],
          answer: "Yes, unfortunately. Last year, on the day of my close friend's wedding, I woke up at like four in the morning with a terrible stomachache. I think it was food poisoning from something I ate the night before. I tried to get ready, but I literally couldn't stand up. So, I had to text my friend and tell her I couldn't come. I felt so guilty, because it was her wedding, you know. I sent her some money as a gift, and her other friend video-called me during the ceremony, so I could at least watch. And the next week, after she came back from her honeymoon, I bought her a really nice dinner. She said it was totally fine, but I still feel bad about it."
        }
      ]
    },
    {
      id: "rp_furniture", name: "가구 구매 / 배송 문제",
      sets: [
        {
          type: "rp_ask",
          q: "I'd like to give you a situation and ask you to act it out. You want to buy a new piece of furniture. Call the furniture store and ask three or four questions about the item you want.",
          keywords: ["홈페이지에서 본 소파 문의", "사이즈 + 색상 종류", "재고 있나, 배송 얼마나 걸려?", "배송비/조립 포함?", "반품 가능?"],
          answer: "Hi, I saw a gray two-seater sofa on your website, and I'm interested in buying it. Could I ask you a few questions? First, what are the exact measurements? My apartment is pretty small, so I need to make sure it fits. And does it come in any other colors besides gray? Oh, okay. Is it in stock right now? If I order today, how long does delivery take? Also, is delivery free, and do you put it together for me, or do I have to do it myself? And last question, if it doesn't fit or I don't like it, can I return it? Great, thank you. That's really helpful."
        },
        {
          type: "rp_problem",
          q: "I'm sorry, but there is a problem. The furniture you ordered was delivered, but it is damaged. Call the store, explain the problem, and offer two or three solutions.",
          keywords: ["주문번호, 오늘 소파 도착", "다리 하나 부러짐 + 스크래치", "사진 보낼 수 있음", "해결1: 새 제품으로 교환", "해결2: 부품만 + 할인 / 해결3: 전액 환불"],
          answer: "Hello, I'm calling about a sofa I ordered from your store. My order number is 4-5-6-7-8. It was delivered this morning, but when I opened the box, I found that one of the legs was broken, and there's a big scratch on the side. I'm really disappointed, because I waited almost two weeks for it. I already took some pictures, so I can send them to you right now. So, how can we fix this? I'd like you to exchange it for a new one, if possible. If that takes too long, maybe you could just send me a new leg and give me a discount for the scratch. Or, if neither of those works, I'd just like a full refund, and you can pick it up. Please let me know. Thanks."
        },
        {
          type: "rp_experience",
          q: "That's the end of the situation. Have you ever bought something that was broken or had a problem? Tell me what happened and how you solved it.",
          keywords: ["작년 무선 이어폰 온라인 구매", "한쪽만 소리 남", "판매자 연락 → 답장 없음", "리뷰 + 고객센터 → 교환", "교훈: 공식 스토어"],
          answer: "Yes, last year I bought wireless earphones online. They were on sale, so I was really excited. But when they arrived, only the left side worked. The right one made no sound at all. So I messaged the seller, but they didn't reply for three days. I was so frustrated. Then I called the customer service center of the shopping site, explained everything, and sent them a video showing the problem. After that, things went quickly, and they sent me a new pair within a week. The new ones worked fine. But I learned my lesson. Now, for electronics, I only buy from official stores, even if it's a little more expensive."
        }
      ]
    }
  ]
};
