export interface LiveWithdrawalProof {
  id: string;
  phone: string;
  amount: number;
  date: string;
  comment: string;
  isNew?: boolean;
}

const PHONE_PREFIXES = ['+25675', '+25678', '+25670', '+25677', '+25674', '+25676', '+256075', '+256078', '+256070'];
const AMOUNTS = [
  8500, 10000, 10500, 12000, 20000, 21500, 25000, 41200, 68000, 95000,
  150000, 220000, 310000, 470000, 585000, 660000, 750000, 820000, 950000, 1200000, 3500000, 7600000
];

const COMMENTS = [
  'I got mine guys, withdraw received in 3 minutes!',
  'Guys it works i have finally found a place to invest money. No more office works',
  'Cash deposit received from LIPA TECHNOLOGY SOLUTIONS LTD. Received with thanks.',
  'Thanks Lipa Technologies and Creative Assembly, my withdrawal just landed',
  'It really friend come and join received in less than 5mins thank you',
  'I just withdraw and its in my MoMo account now',
  'Another withdrawal confirmed thanks 🙏',
  'Payment received successfully via MTN Mobile Money',
  'Airtel Money instant cash out approved and credited',
  'My daily profit withdrawal just dropped, 100% legit and fast',
  'Members this bussiness is real and its amazing because I received my money with in just 5minutes',
  'It’s real, easy and fast withdrawal 24/7',
  'Received UGX payment on fee:0. Reason: Automated Node Payout. New balance updated.',
  'Withdrawal landed on time! Best automated AI system in Uganda',
  'Smooth cashout, no delays at all.'
];

export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateLiveProofRecord(): LiveWithdrawalProof {
  const prefix = PHONE_PREFIXES[Math.floor(Math.random() * PHONE_PREFIXES.length)];
  const suffix = Math.floor(100 + Math.random() * 900);
  const amount = AMOUNTS[Math.floor(Math.random() * AMOUNTS.length)];
  const comment = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
  const d = new Date();
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  const timeStr = `${hours}:${mins}`;

  return {
    id: 'proof-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    phone: `${prefix}****${suffix}`,
    amount,
    date: `${getTodayDateString()} ${timeStr}`,
    comment,
    isNew: true
  };
}

export const LIVE_WITHDRAWAL_RECORDS: LiveWithdrawalProof[] = [
  { id: '1', phone: '+25675****640', amount: 585000, date: getTodayDateString(), comment: 'I got mine guys' },
  { id: '2', phone: '+25678****968', amount: 6500, date: getTodayDateString(), comment: 'Guys it works i have finally found a place to invest money. No more office works' },
  { id: '3', phone: '+256075****334', amount: 21320, date: getTodayDateString(), comment: 'Axis is doing it so far' },
  { id: '4', phone: '+25670****951', amount: 470000, date: getTodayDateString(), comment: 'It really friend come and join received in less than 5mins thank you' },
  { id: '5', phone: '+25670****343', amount: 10020, date: getTodayDateString(), comment: 'Cash deposit of UGX 8,718 from LIPA TECHNOLOGY SOLUTIONS LTD. Balance UGX 23,772. Trans ID:153905249722.' },
  { id: '6', phone: '+25678****544', amount: 21100, date: getTodayDateString(), comment: 'I just withdraw 18990 its real' },
  { id: '7', phone: '+25678****606', amount: 10000, date: getTodayDateString(), comment: 'Thanks have received mine' },
  { id: '8', phone: '+25674****664', amount: 10000, date: getTodayDateString(), comment: 'Kawa thanks Lipa Technologies' },
  { id: '9', phone: '+25675****318', amount: 10100, date: getTodayDateString(), comment: 'Members this bussiness is real and its amazing because I received my money with in just 5minutes' },
  { id: '10', phone: '+25670****925', amount: 750000, date: getTodayDateString(), comment: 'It’s real,easy and fast' },
  { id: '11', phone: '+25677****199', amount: 10000, date: getTodayDateString(), comment: 'Thank you' },
  { id: '12', phone: '+256070****019', amount: 8000, date: getTodayDateString(), comment: 'It really works💪' },
  { id: '13', phone: '+25676****874', amount: 9870, date: getTodayDateString(), comment: "It's not real, i am scumed,it didn't reach" },
  { id: '14', phone: '+25674****210', amount: 9200000, date: getTodayDateString(), comment: "Wow it's working" },
  { id: '15', phone: '+25670****044', amount: 41100, date: getTodayDateString(), comment: 'I have got mine its real, join guys and make money, thanks Axis UG' },
  { id: '16', phone: '+256076****501', amount: 7000, date: getTodayDateString(), comment: 'Very true and nice no scum' },
  { id: '17', phone: '+25676****306', amount: 9970, date: getTodayDateString(), comment: 'Received' },
  { id: '18', phone: '+25675****555', amount: 7600000, date: getTodayDateString(), comment: 'Thank you for being real' },
  { id: '19', phone: '+256073****455', amount: 21250, date: getTodayDateString(), comment: 'Thanks for the good work' },
  { id: '20', phone: '+256074****087', amount: 10000, date: getTodayDateString(), comment: 'I just withdrew UGX 9,000 from AXIS! 💰 The money arrived within 5 minutes.' },
  { id: '21', phone: '+25679****830', amount: 10000, date: getTodayDateString(), comment: 'I have received mine with in no time' },
  { id: '22', phone: '+25678****564', amount: 21000, date: getTodayDateString(), comment: 'I had dought but after receiving this money i can trust this Axiscio gonna invite more heart broken friends to get happiness' },
  { id: '23', phone: '+25676****885', amount: 660000, date: getTodayDateString(), comment: 'Another withdraw confirmed thanks 🙏' },
  { id: '24', phone: '+25676****420', amount: 6700, date: getTodayDateString(), comment: 'It real lol' },
  { id: '25', phone: '+25678****994', amount: 805000, date: getTodayDateString(), comment: 'Bambi byadala thank you' },
  { id: '26', phone: '+25675****028', amount: 10000, date: getTodayDateString(), comment: 'Thanks so much amm very happy' },
  { id: '27', phone: '+25677****267', amount: 10000, date: getTodayDateString(), comment: 'Payment received' },
  { id: '28', phone: '+25676****225', amount: 10130, date: getTodayDateString(), comment: 'You have received UGX 8817 from LIPA TECHNOLOGY SOLUTIONS LTD on fee:0. Reason: KKB2608041422319483538146. New balance: UGX 15836. ID: 42525276455.' },
  { id: '29', phone: '+25678****000', amount: 10000, date: getTodayDateString(), comment: "It's real, fast and accurate. I actually got mine." },
  { id: '30', phone: '+25677****217', amount: 11000, date: getTodayDateString(), comment: 'You have received UGX 9600 from LIPA TECHNOLOGY SOLUTIONS LTD on fee:0. Reason: 1786020685522. New balance: UGX 18220. ID: 42578535967.' },
  { id: '31', phone: '+25674****935', amount: 8200, date: getTodayDateString(), comment: 'Hi Here we go . Am here and still investing' },
  { id: '32', phone: '+25674****624', amount: 12950, date: getTodayDateString(), comment: 'its real and fast withdrawals and easy deposits' },
  { id: '33', phone: '+25675****916', amount: 655000, date: getTodayDateString(), comment: 'Thanks i have received my first withdrawal' },
  { id: '34', phone: '+25676****910', amount: 8400, date: getTodayDateString(), comment: 'Thanks for my withdrawal' },
  { id: '35', phone: '+25676****412', amount: 10000, date: getTodayDateString(), comment: 'I have just got my money now' },
  { id: '36', phone: '+256075****506', amount: 900000, date: getTodayDateString(), comment: "It's really I have got my money" },
  { id: '37', phone: '+256078****020', amount: 6700, date: getTodayDateString(), comment: 'You have received UGX 5730 from LIPA TECHNOLOGY SOLUTIONS LTD onfee:0. Reason: 1785950108837.' },
  { id: '38', phone: '+25677****691', amount: 10000, date: getTodayDateString(), comment: 'My first withdraw' },
  { id: '39', phone: '+25673****297', amount: 10500, date: getTodayDateString(), comment: 'I just withdrew UGX 9,450 from AXIS! 💰 The money arrived within 5 minutes. Join now and claim UGX6000 free trial funds' },
  { id: '40', phone: '+256079****736', amount: 6500, date: getTodayDateString(), comment: 'Plz this actually works' },
  { id: '41', phone: '+25675****319', amount: 870000, date: getTodayDateString(), comment: 'My first withdraw comes through. Thanks' },
  { id: '42', phone: '+25677****591', amount: 6900, date: getTodayDateString(), comment: 'Guys things r real Try & si' },
  { id: '43', phone: '+25677****791', amount: 12230, date: getTodayDateString(), comment: 'I finally received my money, this investment is real Guyz . My rating will be 5/5. Thanks so much.' },
  { id: '44', phone: '+25677****328', amount: 10000, date: getTodayDateString(), comment: "It's real buddies just got mine minute ago" },
  { id: '45', phone: '+256074****981', amount: 8000, date: getTodayDateString(), comment: '27' },
  { id: '46', phone: '+25676****331', amount: 10890, date: getTodayDateString(), comment: "I'm glad to see the income I remain magu pro max" },
  { id: '47', phone: '+25676****293', amount: 10000, date: getTodayDateString(), comment: 'Wow I received my money' },
  { id: '48', phone: '+256074****018', amount: 795000, date: getTodayDateString(), comment: "Its real guy's" },
  { id: '49', phone: '+25670****698', amount: 10500, date: getTodayDateString(), comment: 'I received my money 💰' },
  { id: '50', phone: '+25630****47', amount: 6500, date: getTodayDateString(), comment: 'Hey' }
];
