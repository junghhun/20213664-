export interface FixtureDetail {
  id: number;
  category: string;
  title: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  competition: string;
  round: string;
  status: string;
  desc: string;
  image: string;
  preview: string;
  homeLineup: { name: string; number: number; position: string }[];
  awayLineup: { name: string; number: number; position: string }[];
  homeFormation: string;
  awayFormation: string;
  headToHead: { date: string; competition: string; home: string; away: string; score: string }[];
  keyPlayers: { name: string; team: string; role: string; desc: string }[];
  matchInfo: { label: string; value: string }[];
}

export const fixtureDetails: Record<number, FixtureDetail> = {
  2: {
    id: 2,
    category: 'fixtures',
    title: '첼시 vs 리버풀',
    homeTeam: '첼시',
    awayTeam: '리버풀',
    date: '2026.05.02 (토)',
    time: '23:00 KST',
    location: '스탬포드 브릿지 (홈)',
    venue: 'Stamford Bridge, London',
    competition: '프리미어리그',
    round: '36라운드',
    status: '예정',
    desc: '프리미어리그 36라운드. 시즌 막판 순위 경쟁의 분수령이 될 빅매치. 홈에서 리버풀을 상대로 승점 3점을 노린다.',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20vs%20Liverpool%20Premier%20League%20football%20match%2C%20Stamford%20Bridge%20stadium%20atmosphere%2C%20blue%20jerseys%20vs%20red%20jerseys%2C%20intense%20competition%2C%20floodlights%20at%20night%2C%20dramatic%20sports%20photography&width=1800&height=600&seq=chelsea-fixture-liverpool-may26&orientation=landscape',
    preview: '시즌 막바지, 유럽 대항전 진출권을 놓고 치열한 경쟁을 벌이고 있는 첼시가 안방 스탬포드 브릿지에서 리버풀을 맞이한다. 양 팀 모두 승점 3점이 절실한 상황.\n\n첼시는 최근 5경기에서 3승 1무 1패로 상승세를 타고 있으며, 특히 홈에서 강한 모습을 보여주고 있다. 콜 팔머가 시즌 내내 꾸준한 활약을 펼치고 있고, 니콜라 잭슨의 폼도 살아나며 공격진의 파괴력이 한층 날카로워졌다.\n\n반면 리버풀은 원정에서 다소 기복 있는 경기력을 보이고 있지만, 모하메드 살라를 중심으로 한 역습은 여전히 위협적이다. 중원의 맥 알리스터와 소보슬라이가 경기를 조율하며 첼시의 수비 라인을 공략할 전망.\n\n양 팀의 최근 맞대결에서는 첼시가 2승 2무 1패로 근소한 우위를 점하고 있다. 이번 경기는 시즌 최종 순위를 가를 분수령이 될 전망이며, 양 팀 팬들의 뜨거운 관심이 집중되고 있다.',
    homeLineup: [
      { name: '산체스', number: 1, position: 'GK' },
      { name: '구스토', number: 27, position: 'RB' },
      { name: '포파나', number: 33, position: 'CB' },
      { name: '콜윌', number: 6, position: 'CB' },
      { name: '쿠쿠레야', number: 3, position: 'LB' },
      { name: '카이세도', number: 25, position: 'CDM' },
      { name: '엔조', number: 8, position: 'CM' },
      { name: '팔머', number: 20, position: 'RW' },
      { name: '은쿤쿠', number: 18, position: 'CAM' },
      { name: '산초', number: 19, position: 'LW' },
      { name: '잭슨', number: 15, position: 'ST' },
    ],
    awayLineup: [
      { name: '알리송', number: 1, position: 'GK' },
      { name: '아놀드', number: 66, position: 'RB' },
      { name: '코나테', number: 5, position: 'CB' },
      { name: '반다이크', number: 4, position: 'CB' },
      { name: '로버트슨', number: 26, position: 'LB' },
      { name: '맥 알리스터', number: 10, position: 'CDM' },
      { name: '소보슬라이', number: 8, position: 'CM' },
      { name: '살라', number: 11, position: 'RW' },
      { name: '각포', number: 18, position: 'CAM' },
      { name: '디아스', number: 7, position: 'LW' },
      { name: '누녜스', number: 9, position: 'ST' },
    ],
    homeFormation: '4-2-3-1',
    awayFormation: '4-2-3-1',
    headToHead: [
      { date: '2025.12.13', competition: '프리미어리그', home: '리버풀', away: '첼시', score: '1 - 1' },
      { date: '2025.05.04', competition: '프리미어리그', home: '첼시', away: '리버풀', score: '2 - 1' },
      { date: '2024.12.07', competition: '프리미어리그', home: '리버풀', away: '첼시', score: '2 - 0' },
      { date: '2024.04.20', competition: '프리미어리그', home: '첼시', away: '리버풀', score: '1 - 1' },
      { date: '2024.02.25', competition: '카라바오컵 결승', home: '첼시', away: '리버풀', score: '0 - 1' },
    ],
    keyPlayers: [
      { name: '콜 팔머', team: '첼시', role: '공격형 미드필더', desc: '시즌 16골 12도움. 첼시 공격의 중심이자 프리미어리그 최고의 플레이메이커 중 한 명.' },
      { name: '모하메드 살라', team: '리버풀', role: '윙어', desc: '시즌 19골 9도움. 여전히 리버풀 공격의 핵심이며, 첼시 수비진에 가장 위협적인 존재.' },
      { name: '모이세스 카이세도', team: '첼시', role: '수비형 미드필더', desc: '중원에서 압도적인 수비력과 빌드업 능력으로 첼시의 허리를 책임진다.' },
      { name: '버질 반다이크', team: '리버풀', role: '센터백', desc: '리버풀 수비의 핵심. 제공권과 리더십에서 압도적인 존재감을 발휘한다.' },
    ],
    matchInfo: [
      { label: '대회', value: '프리미어리그 2025-26' },
      { label: '라운드', value: '36R' },
      { label: '경기장', value: 'Stamford Bridge, London' },
      { label: '수용 인원', value: '40,341석' },
      { label: '주심', value: '마이클 올리버' },
      { label: '중계', value: 'SPOTV, 쿠팡플레이' },
    ],
  },
  5: {
    id: 5,
    category: 'fixtures',
    title: '아스톤 빌라 vs 첼시',
    homeTeam: '아스톤 빌라',
    awayTeam: '첼시',
    date: '2026.05.09 (토)',
    time: '23:00 KST',
    location: '빌라 파크 (원정)',
    venue: 'Villa Park, Birmingham',
    competition: '프리미어리그',
    round: '37라운드',
    status: '예정',
    desc: '프리미어리그 37라운드. 빌라 파크 원정 경기. 유럽 대항전 진출권이 걸린 중요한 맞대결이다.',
    image: 'https://readdy.ai/api/search-image?query=Aston%20Villa%20vs%20Chelsea%20away%20match%2C%20Villa%20Park%20stadium%2C%20blue%20Chelsea%20away%20kit%20in%20action%2C%20evening%20Premier%20League%20atmosphere%2C%20competitive%20football%20scene%2C%20dramatic%20lighting&width=1800&height=600&seq=chelsea-fixture-villa-may26&orientation=landscape',
    preview: '유럽 대항전 진출권을 향한 치열한 경쟁의 한복판에서 첼시가 빌라 파크로 원정을 떠난다. 아스톤 빌라 역시 유로파리그 진출을 목표로 하고 있어 양 팀 모두 물러설 수 없는 맞대결이다.\n\n첼시는 최근 원정 경기에서 다소 불안한 수비력을 노출했지만, 역습 상황에서의 스피드와 결정력은 리그 최상위권이다. 특히 팔머와 산초의 측면 조합은 상대 수비진에 큰 부담을 안겨줄 전망.\n\n아스톤 빌라는 올리 왓킨스가 시즌 15골로 팀 공격을 이끌고 있으며, 홈에서 강력한 압박과 빠른 전환 플레이가 인상적이다. 에메리 감독 특유의 전술적 유연함이 첼시에게 까다로운 상대로 작용할 것이다.\n\n빌라 파크는 첼시에게 항상 힘든 원정지였다. 최근 5번의 빌라 원정에서 첼시는 1승 2무 2패로 열세를 보이고 있어 이번 경기 결과가 더욱 주목된다.',
    homeLineup: [
      { name: '마르티네스', number: 1, position: 'GK' },
      { name: '캐시', number: 2, position: 'RB' },
      { name: '콘사', number: 4, position: 'CB' },
      { name: '토레스', number: 14, position: 'CB' },
      { name: '디뉴', number: 12, position: 'LB' },
      { name: '카마라', number: 44, position: 'CDM' },
      { name: '티레만스', number: 8, position: 'CM' },
      { name: '베일리', number: 31, position: 'RW' },
      { name: '맥긴', number: 7, position: 'CAM' },
      { name: '람지', number: 41, position: 'LW' },
      { name: '왓킨스', number: 11, position: 'ST' },
    ],
    awayLineup: [
      { name: '산체스', number: 1, position: 'GK' },
      { name: '구스토', number: 27, position: 'RB' },
      { name: '포파나', number: 33, position: 'CB' },
      { name: '콜윌', number: 6, position: 'CB' },
      { name: '쿠쿠레야', number: 3, position: 'LB' },
      { name: '카이세도', number: 25, position: 'CDM' },
      { name: '엔조', number: 8, position: 'CM' },
      { name: '팔머', number: 20, position: 'RW' },
      { name: '은쿤쿠', number: 18, position: 'CAM' },
      { name: '산초', number: 19, position: 'LW' },
      { name: '잭슨', number: 15, position: 'ST' },
    ],
    homeFormation: '4-4-1-1',
    awayFormation: '4-2-3-1',
    headToHead: [
      { date: '2025.11.29', competition: '프리미어리그', home: '첼시', away: '아스톤 빌라', score: '3 - 1' },
      { date: '2025.03.16', competition: '프리미어리그', home: '아스톤 빌라', away: '첼시', score: '2 - 2' },
      { date: '2024.10.05', competition: '프리미어리그', home: '첼시', away: '아스톤 빌라', score: '0 - 1' },
      { date: '2024.04.27', competition: '프리미어리그', home: '아스톤 빌라', away: '첼시', score: '2 - 0' },
      { date: '2023.09.23', competition: '프리미어리그', home: '첼시', away: '아스톤 빌라', score: '0 - 1' },
    ],
    keyPlayers: [
      { name: '올리 왓킨스', team: '아스톤 빌라', role: '스트라이커', desc: '시즌 15골 8도움. 빌라 공격의 중심이자 리그 최고 수준의 공격수 중 한 명.' },
      { name: '콜 팔머', team: '첼시', role: '공격형 미드필더', desc: '첼시의 에이스. 원정에서도 변함없는 클래스를 보여주며 차이를 만들어낼 선수.' },
      { name: '에밀리아노 마르티네스', team: '아스톤 빌라', role: '골키퍼', desc: '월드컵 우승 골키퍼의 위엄. 빅매치에서 더욱 빛나는 선방 능력의 소유자.' },
      { name: '레비 콜윌', team: '첼시', role: '센터백', desc: '왓킨스를 막아야 할 핵심 수비수. 빌드업과 대인 방어 모두에서 중요한 역할을 맡는다.' },
    ],
    matchInfo: [
      { label: '대회', value: '프리미어리그 2025-26' },
      { label: '라운드', value: '37R' },
      { label: '경기장', value: 'Villa Park, Birmingham' },
      { label: '수용 인원', value: '42,640석' },
      { label: '주심', value: '앤서니 테일러' },
      { label: '중계', value: 'SPOTV, 쿠팡플레이' },
    ],
  },
  7: {
    id: 7,
    category: 'fixtures',
    title: '첼시 vs 뉴캐슬 유나이티드',
    homeTeam: '첼시',
    awayTeam: '뉴캐슬',
    date: '2026.05.17 (일)',
    time: '00:00 KST',
    location: '스탬포드 브릿지 (홈)',
    venue: 'Stamford Bridge, London',
    competition: '프리미어리그',
    round: '38라운드',
    status: '예정',
    desc: '프리미어리그 38라운드 최종전. 시즌 마지막 홈 경기! 스탬포드 브릿지에서 팬들과 함께하는 피날레 매치.',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20vs%20Newcastle%20final%20day%20Premier%20League%2C%20Stamford%20Bridge%20full%20stadium%2C%20blue%20flags%20waving%2C%20emotional%20season%20finale%2C%20players%20celebrating%2C%20golden%20hour%20stadium%20photography&width=1800&height=600&seq=chelsea-fixture-newcastle-may26&orientation=landscape',
    preview: '기나긴 프리미어리그 시즌의 대미를 장식할 최종전. 첼시가 홈 스탬포드 브릿지에서 뉴캐슬 유나이티드를 상대로 시즌 마지막 경기를 치른다.\n\n시즌 내내 팬들의 뜨거운 응원을 받은 첼시는 마지막 홈 경기에서 반드시 승리로 보답하겠다는 각오다. 이 경기 결과에 따라 최종 리그 순위와 다음 시즌 유럽 대항전 진출 여부가 결정될 가능성이 높아 그 의미가 더욱 특별하다.\n\n뉴캐슬은 알렉산더 이삭을 중심으로 한 강력한 공격진과 브루노 기마랑이스가 조율하는 중원이 위협적이다. 특히 이삭은 이번 시즌 18골을 기록하며 리그 최고의 공격수 중 한 명으로 자리매김했다.\n\n시즌 피날레인 만큼 경기 후에는 팬들에게 감사 인사를 전하는 세리머니도 예정되어 있어, 승패를 떠나 감동적인 장면이 연출될 전망이다. 첼시 코리아 팬들도 한자리에 모여 시즌 마지막 순간을 함께할 예정이다.',
    homeLineup: [
      { name: '산체스', number: 1, position: 'GK' },
      { name: '구스토', number: 27, position: 'RB' },
      { name: '포파나', number: 33, position: 'CB' },
      { name: '콜윌', number: 6, position: 'CB' },
      { name: '쿠쿠레야', number: 3, position: 'LB' },
      { name: '카이세도', number: 25, position: 'CDM' },
      { name: '엔조', number: 8, position: 'CM' },
      { name: '팔머', number: 20, position: 'RW' },
      { name: '은쿤쿠', number: 18, position: 'CAM' },
      { name: '산초', number: 19, position: 'LW' },
      { name: '잭슨', number: 15, position: 'ST' },
    ],
    awayLineup: [
      { name: '포프', number: 22, position: 'GK' },
      { name: '트리피어', number: 2, position: 'RB' },
      { name: '샤르', number: 5, position: 'CB' },
      { name: '보트만', number: 4, position: 'CB' },
      { name: '번', number: 33, position: 'LB' },
      { name: '기마랑이스', number: 39, position: 'CDM' },
      { name: '토날리', number: 8, position: 'CM' },
      { name: '알미론', number: 24, position: 'RW' },
      { name: '조엘린통', number: 7, position: 'CAM' },
      { name: '고든', number: 10, position: 'LW' },
      { name: '이삭', number: 14, position: 'ST' },
    ],
    homeFormation: '4-2-3-1',
    awayFormation: '4-3-3',
    headToHead: [
      { date: '2025.12.20', competition: '프리미어리그', home: '뉴캐슬', away: '첼시', score: '1 - 2' },
      { date: '2025.04.12', competition: '프리미어리그', home: '첼시', away: '뉴캐슬', score: '3 - 2' },
      { date: '2024.11.02', competition: '프리미어리그', home: '뉴캐슬', away: '첼시', score: '1 - 1' },
      { date: '2024.03.30', competition: '프리미어리그', home: '첼시', away: '뉴캐슬', score: '2 - 0' },
      { date: '2023.11.25', competition: '프리미어리그', home: '뉴캐슬', away: '첼시', score: '4 - 1' },
    ],
    keyPlayers: [
      { name: '콜 팔머', team: '첼시', role: '공격형 미드필더', desc: '시즌 피날레를 장식할 첼시의 에이스. 홈 팬들 앞에서 최고의 퍼포먼스를 선보일 준비가 되어 있다.' },
      { name: '알렉산더 이삭', team: '뉴캐슬', role: '스트라이커', desc: '시즌 18골의 냉철한 마무리. 첼시 수비진에게 가장 위협적인 공격수.' },
      { name: '엔조 페르난데스', team: '첼시', role: '중앙 미드필더', desc: '중원의 사령관. 마지막 경기에서도 특유의 패스와 시야로 경기를 지배할 핵심 선수.' },
      { name: '브루노 기마랑이스', team: '뉴캐슬', role: '수비형 미드필더', desc: '뉴캐슬 중원의 심장. 뛰어난 볼 배급과 수비 가담으로 팀의 밸런스를 책임진다.' },
    ],
    matchInfo: [
      { label: '대회', value: '프리미어리그 2025-26' },
      { label: '라운드', value: '38R (최종전)' },
      { label: '경기장', value: 'Stamford Bridge, London' },
      { label: '수용 인원', value: '40,341석' },
      { label: '주심', value: '사이먼 후퍼' },
      { label: '중계', value: 'SPOTV, 쿠팡플레이' },
    ],
  },
};