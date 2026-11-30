/* Prep with Abduaziz · CDI Materials (computer-delivered IELTS practice)

   Question text uses [[n]] for a gap answered by question n.
   Group types: table, notes, mcq (one answer), multi (choose several letters), match (drop-down letters).
   key: accepted answers per question. Alternatives are separated by "/", optional words go in (brackets).
   For "multi" groups, the key lists the correct letters and each correct letter scores one mark.
   script: the audioscript for each part. [[n:words]] marks where the answer to question n is spoken,
   {{words}} highlights key vocabulary. Leave '' until the tapescript is added. */
window.CDI_TESTS = [
  {
    id: 'listening-1',
    skill: 'listening',
    title: 'Listening Test 1',
    finalCheck: 120,          // seconds for the overall check after Part 4
    parts: [
      {
        n: 1, audio: 'cdi/listening-1/part1.mp3', dur: 464, range: [1, 10],
        groups: [
          { type: 'table', from: 1, to: 6,
            lead: 'Complete the table below.', rule: 'Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.',
            title: 'Beechen Festival',
            head: ['Date', 'Time', 'Activity', 'Place', 'Comments'],
            rows: [
              ['June 19th', '7 p.m.', '<i>Example</i><br><b>Concert</b>', 'the [[1]]', ''],
              ['June 20th', '[[2]] p.m.', 'tour', 'meet at the [[3]]', 'includes a visit to an old flour mill'],
              ['June 21st', 'all day', "children's [[4]] competition", 'Beechen Community Centre', 'bring a [[5]]'],
              ['June 21st', 'evening', 'fireworks', 'by the [[6]]', '']
            ] },
          { type: 'notes', from: 7, to: 10,
            lead: 'Complete the notes below.', rule: 'Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.',
            lines: [
              'This year, activities end by [[7]] p.m.',
              "There won't be any [[8]] in the town centre this year.",
              "The festival's web address is www.[[9]].com.",
              'Festival organisers would like to receive [[10]] online.'
            ] }
        ]
      },
      {
        n: 2, audio: 'cdi/listening-1/part2.mp3', dur: 396, range: [11, 20],
        groups: [
          { type: 'mcq', from: 11, to: 14, lead: 'Choose the correct letter, <b>A</b>, <b>B</b> or <b>C</b>.', title: 'Walking Holiday',
            qs: [
              { q: 11, t: 'Approximately how many passengers does the ferry hold?', o: ['160', '600', '2000'] },
              { q: 12, t: 'Which items should the tourists pack in a separate bag?', o: ['food', 'reading material', 'medicines'] },
              { q: 13, t: 'The hostel in La Vega de Liebana has', o: ['good washing facilities.', 'a games room.', 'a number of single bedrooms.'] },
              { q: 14, t: 'Residents at the hostel are not allowed to', o: ['take furniture out of the hostel building.', 'enter the hostel after a certain time.', 'smoke in the hostel gardens.'] }
            ] },
          { type: 'notes', from: 15, to: 17,
            lead: 'Complete the notes below.', rule: 'Write <b>NO MORE THAN THREE WORDS</b> for each answer.',
            title: 'Clothes and equipment',
            lines: [
              'Bring:',
              { indent: 1, t: 'boots with thick soles' },
              { indent: 1, t: 'spare [[15]]' },
              { indent: 1, t: 'light waterproofs' },
              { indent: 1, t: 'suncream: strength [[16]]' },
              { indent: 1, t: 'a [[17]] folder for map, etc.' }
            ] },
          { type: 'multi', from: 18, to: 20, pick: 3,
            lead: 'Choose <b>THREE</b> letters, <b>A–G</b>.',
            t: 'Which <b>THREE</b> of the following features of the area in Spain does the speaker talk about?',
            o: { A: 'altitude', B: 'coastline', C: 'economy', E: 'temperatures', F: 'vegetation', G: 'wildlife' } }
        ]
      },
      {
        n: 3, audio: 'cdi/listening-1/part3.mp3', dur: 403, range: [21, 30],
        groups: [
          { type: 'mcq', from: 21, to: 24, lead: 'Choose the correct letter, <b>A</b>, <b>B</b> or <b>C</b>.', title: 'Peer Assessment',
            qs: [
              { q: 21, t: 'Sally says many students see peer assessment as', o: ['a way for tutors to save time.', 'a useful learning tool.', 'a valuable form of assessment.'] },
              { q: 22, t: 'What do Steve and Sally agree is an advantage of peer assessment?', o: ["It's more reliable than self-assessment.", "It increases students' self-awareness.", 'It builds rapport between students.'] },
              { q: 23, t: 'If the peer assessment marks seem incorrect,', o: ['students should mark the assignments again.', 'the tutor should check those assignments.', 'the marking criteria should be rewritten.'] },
              { q: 24, t: 'How were the presentations in the research project marked?', o: ['Students and lecturers marked all the presentations.', 'Students chose which presentations they wanted to mark.', 'Lecturers marked a selection of presentations.'] }
            ] },
          { type: 'match', from: 25, to: 30,
            lead: 'How did the following categories of student markers compare with the rest of the group when marking student presentations?<br>Write the correct letter, <b>A</b>, <b>B</b> or <b>C</b>, next to questions 25–30.',
            o: { A: 'They gave higher marks.', B: 'They gave lower marks.', C: 'Their marks were not significantly different.' },
            title: 'Categories of student markers',
            items: [
              { q: 25, t: 'male students marking female presenters' },
              { q: 26, t: 'female students marking male presenters' },
              { q: 27, t: 'female students marking female presenters' },
              { q: 28, t: 'younger students marking older presenters' },
              { q: 29, t: 'students marking presenters from a different university' },
              { q: 30, t: 'students who had helped set criteria' }
            ] }
        ]
      },
      {
        n: 4, audio: 'cdi/listening-1/part4.mp3', dur: 415, range: [31, 40],
        groups: [
          { type: 'notes', from: 31, to: 40,
            lead: 'Complete the notes below.', rule: 'Write <b>ONE WORD ONLY</b> for each answer.',
            title: 'Bislama – The Pidgin English Language of Vanuatu',
            lines: [
              { h: 'Languages in Vanuatu' },
              { grid: [['Local languages:', 'Actively spoken languages:', '81'], ['', 'Declining languages:', '17'], ['', '[[31]] languages', '8'], ['', 'Total:', '106'], ['Foreign languages:', 'English is used in the [[32]] system', '']] },
              { h: 'Bislama' },
              { indent: 1, t: 'It is spoken by 90% of the population today.' },
              { indent: 1, t: 'In the past this language was described as [[33]]' },
              { h: 'History of Bislama' },
              { indent: 1, t: 'Around 1800 it was used as a common language on many ships.' },
              { indent: 1, t: 'After 1860 Vanuatu people worked in Australian [[34]]' },
              { indent: 1, t: 'After 1950 people moved to the [[35]]' },
              { h: 'Description of Bislama' },
              { sub: 'General' },
              { indent: 1, t: "Bislama should be called a '[[36]]' pidgin." },
              { sub: 'Vocabulary' },
              { indent: 1, t: 'Most words come from English.' },
              { indent: 1, t: 'Words such as "from" may have more [[37]] in Bislama.' },
              { indent: 1, t: 'Less than 10% of words are of [[38]] origin.' },
              { indent: 1, t: 'Pacific words describe the natural world and also local [[39]]' },
              { sub: 'Grammar' },
              { indent: 1, t: 'It is based on Vanuatu languages.' },
              { indent: 1, t: 'The word "long" acts as an important [[40]] in Bislama.' }
            ] }
        ]
      }
    ],
    key: {
      1: "(the) theatre/(the) theater/theather",
      2: "4.30/4:30/430/half past four",
      3: "(the) station",
      4: "cooking",
      5: "(a) plate",
      6: "(the) river",
      7: "11.15/11:15",
      8: "parking",
      9: "events",
      10: "feedback",
      11: "C",
      12: "B",
      13: "A",
      14: "B",
      15: "(spare) socks",
      16: "total block",
      17: "plastic",
      21: "A",
      22: "B",
      23: "B",
      24: "A",
      25: "B",
      26: "C",
      27: "C",
      28: "A",
      29: "C",
      30: "B",
      31: "extinct",
      32: "education",
      33: "broken",
      34: "plantation/plantations",
      35: "(the) city",
      36: "developed",
      37: "meanings",
      38: "French",
      39: "culture",
      40: "preposition",
      m18: ['A', 'F', 'G']
    },
    // Audioscript (machine transcript, lightly corrected)
    script: {
      1: "SECTION 1 IELTS listening, version 16208.\n\nYou will hear a number of different recordings and you will have to answer questions on what you hear.\n\nThere will be time for you to read the instructions and questions and you will have a chance to check your work.\n\nAll the recordings will be played once only.\n\nThe test is in four sections.\n\nWrite all your answers in the listening question booklet.\n\nAt the end of the test, you will be given ten minutes to transfer your answers to an answer sheet.\n\nNow turn to section one on page two of your question booklet.\n\nIn one, you will hear a man phoning to ask about a festival in a town called Beechen.\n\nFirst you have some time to look at questions one to six on page two.\n\nYou will see that there is an example that has been done for you.\n\nOn this occasion only, the conversation relating to this will be played first.\n\nBeechen Festival Office.\n\nOh hello, I want to check some details about the festival.\n\nI know tickets are running out fast and I haven't got access to the internet at present.\n\nMy computer is down.\n\nOkay, well the first activity is on June the 19th at 7pm and it's a concert with local musicians performing.\n\nLovely.\n\nThe activity on June the 19th is a concert.\n\nSo concert has been written in the space.\n\nNow we shall begin.\n\nYou should answer the questions as you listen because you will not hear the recording a second time.\n\nListen carefully and answer questions one to six.\n\nBeechen Festival Office.\n\nOh hello, I want to check some details about the festival.\n\nI know tickets are running out fast and I haven't got access to the internet at present.\n\nMy computer is down.\n\nOkay, well the first activity is on June the 19th at 7pm and it's a concert with local musicians performing.\n\nLovely.\n\nIs it in the [[1:theatre]] like last year?\n\nYes, that's right.\n\nAnd for the next activity on the 20th {{the times changed}}.\n\nIs that the tour?\n\nYes, now it does say on the tickets that it's a {{3.40}} start but {{that's an error}}.\n\nIt wasn't time to update them unfortunately so it should say [[2:4.30]] instead.\n\nThe correct time is on the website though.\n\nOh right, because one of my friends wants to go on that to see Beechen with an expert and find out about the town and its history.\n\nDoes she need to get a ticket in advance?\n\nNo, just turn up at the [[3:station]] where the guide will be waiting.\n\nThey'll start from there and I think the plan is to stop for a break in the park and there's no charge for the tour and the tour will finish with a visit to the 16th century mill where they used to make flour.\n\nIt's recently been restored.\n\nFine.\n\nAnd then on the 21st there's an all day event for children.\n\nOh, that could be good for my visitors.\n\nThey're bringing theirs you see.\n\nRight, well the plan was to have a {{painting competition}} for the kids but it's now going to be [[4:cooking]] instead and there'll be prizes for all the different age groups.\n\nOh great.\n\nAnd it's in Beechen Community Centre.\n\nOh yes, I know where that is.\n\nThey don't need to bring any ingredients but they'll need to have a [[5:plate]] to put whatever they've made on so they can display it and then take it home.\n\nSounds good.\n\nAnd are they going ahead with the fireworks in the evening or is that cancelled?\n\nThere was an article in the paper after last year's display which suggested it might not be happening again.\n\nThat's right, no, that's still on.\n\nIt's getting more popular each year and having it in the {{town square}} was starting to be a bit difficult because of the numbers which is why it's next to the [[6:river]] this time.\n\nIt'll be easy for large numbers of people to get to.\n\nYes, of course.\n\nI'm sure there's lots to look forward to.\n\nBefore you hear the rest of the conversation you have some time to look at questions 7-10 on page 2.\n\nNow listen and answer questions 7-10.\n\nOkay, now I just want to check how it's going to impact on me as a local resident.\n\nI mean some people last year thought it was too noisy at night.\n\nYes, I know.\n\nAnd that's why this year, evening events won't go on beyond [[7:11.15]].\n\nI know previously some activities lasted until {{11.45}} and the new time applies now to all the events every evening.\n\nOkay.\n\nAnd another change, perhaps you know about this already, is that because of high visitor numbers, [[8:parking]] in the town centre isn't going to be allowed.\n\nIt'll be {{outside town}}.\n\nOh yes, to keep the streets clear I suppose for all the visitors.\n\nI did know actually and it's not really going to be a problem for me.\n\nRight.\n\nI mean I can just walk into town from my home.\n\nOkay.\n\nWell anyway, if you want to check any more details about the festival, once you're back online you can look at www.[[9:events]].com and you'll be able to comment on what activities you enjoyed and what would really help the organisers would be if people could use the website to give [[10:feedback]] about what they enjoyed and that kind of thing.\n\nThis will help them plan for next year.\n\nThat's probably a good idea.\n\nAnd with pricing I know local residents.\n\nThat is the end of Section 1.\n\nYou now have half a minute to check your answers.",
      2: "Now turn to section 2 on page 3.\n\nSection 2 You will hear a tour guide talking to some tourists who are going on a walking holiday in Spain.\n\nFirst you have some time to look at questions 11-14 on page 3.\n\nNow listen carefully and answer questions 11-14.\n\nWell good evening everyone. My name is Gary Payne and I'll be the leader for your Walking Holiday in Spain.\n\nAnd the purpose of this evening's meeting is for us all to get to know each other in advance and for you to ask any questions you may have about the holiday.\n\nSo I'll begin by telling you a little bit about what to expect.\n\nNow the ferry crossing from England to Santander in Spain takes about 24 hours.\n\nWe'll be sailing on the Prince Regent, which was first launched in the 1980s, as well as the {{crew of 160}}.\n\nIt can [[11:accommodate about 2,000 people]] and {{600 cars}}.\n\nAnd it sails at an average speed of 37 kilometres an hour.\n\nThere'll be an on-board map on one of the decks which charts the ship's progress during the voyage.\n\nAlthough our mini bus will be on one of the vehicle decks in the boat, access to these decks is prohibited during the crossing, so when you leave our bus you'll have to take everything that you're likely to need with you, like toiletries or [[12:books and magazines]].\n\nIn fact it's probably a good idea to put these things in a {{separate bag}} beforehand.\n\nYou {{shouldn't need snacks}} on board as meals are provided and they're quite substantial.\n\nAnd if you don't feel well or get a headache, you can get {{tablets}} from me. I always carry an adequate supply.\n\nNow once we're in Spain, we'll be based at a hostel in a small village called La Vega de Liebana, about 120 kilometres from Santander.\n\nIt's a very picturesque area that's retained a lot of its traditional industry and culture.\n\nThe hostel accommodation's fairly simple. There are bunk beds and each room holds four to eight people.\n\nBut the [[13:bathrooms and showers are of a high standard]].\n\nThe hostel residents have the use of {{tennis courts}} nearby, if you feel like a game.\n\nWe'll be given breakfast and an evening meal at the hostel.\n\nIn general the hostel is relaxed, but there are a few rules which the owners enforce strictly.\n\n{{Smoking is not allowed anywhere inside the building}} and food and drink is banned in the dormitories.\n\nAny chairs or tables which you take outside into the gardens {{must be returned}} every evening to their original place.\n\nAnd finally the [[14:doors are locked after midnight]] out of consideration for other guests who are trying to sleep.\n\nBefore you hear the rest of the talk, you have some time to look at questions 15-20 on page 4.\n\nNow listen and answer questions 15-20.\n\nNow that's enough about travel and accommodation. But before I move on, I should say something briefly about equipment.\n\nThere's a list in the guidebook you've been sent, but I'll just elaborate on one or two items.\n\nFirst, boots. Make sure that the ones you bring have thick soles. That's the most important thing.\n\nDon't bring {{trainers}} for walking in, apart from anything else they're dangerous because they slip.\n\nIt's important to bring spare [[15:socks]].\n\nThen about waterproofs, I'd strongly advise you not to come with anything heavy, you know, with a thick lining.\n\nThe ideal things are those lightweight ones because they fold up small and although they do keep the wind out, they don't make you too hot.\n\nRight?\n\nNext, sun cream. This is absolutely essential. And regarding the strength, make sure you get what's known as [[16:total block]].\n\nEven {{Factor 25}} isn't good enough for those latitudes in July.\n\nThen, let's see, bring a folder to keep your map and other papers in, you know, one of those [[17:plastic]] ones.\n\nIt's not very likely to rain, but if it does, you'll find it soaks everything.\n\nSo, that's the practicalities over.\n\nNow let me tell you a little bit about the area in Spain where we'll be walking.\n\nThe Picos de Europa.\n\nIt's a very popular area for tourists because of its spectacular peaks.\n\nAlthough there are only {{25 kilometres from the sea}}, the highest peaks are [[18:more than 2,600 metres high]] and have year-round snow caps.\n\nOn the highest peaks, you've got [[19:alpine plants]] that are only free of their snow cover for a few months a year.\n\nThen you've got meadows that are full of wildflowers at certain times of the year.\n\nThen the northern slopes are covered by woodlands, giving homes to rare species such as [[20:wolves and bears]].\n\nAnd because of the variety of plant life, which survives in that part of Europe due to the traditional way of life there...\n\nThat is the end of section two.\n\nYou now have half a minute to check your answers.",
      3: "Now turn to section three on page five.\n\nSection 3. You will hear two students called Sally and Steve discussing Sally's project on peer assessment, a system where students mark each other's work.\n\nFirst you have some time to look at questions 21-24 on page 5.\n\nNow listen carefully and answer questions 21-24.\n\nI can't believe you're still in the library Sally. You've been here all day.\n\nAre you still working on your peer assessment project?\n\nHi Steve. Yes, I'm still here and I'm nowhere near finished.\n\nI'm still processing the reading I've done on peer assessment. I'm interested to see if students marking each other's work is beneficial.\n\nI know a lot of the other students are pretty {{skeptical}} about its value as a way of assessing their performance.\n\nThey think the [[21:tutors are in favour of it because they don't have to spend so long marking]].\n\nBut I disagree. I think we can learn a great deal from it.\n\nYes, I can see one advantage being that it saves time spent going over things in class.\n\nWell, initially it doesn't seem to work that way and it can be quite a time consuming business because sometimes things have to be marked again if the tutor thinks the students' assessments aren't reliable.\n\nThe real gain is the fact that the students learn to stand back and [[22:assess their own assignments objectively]] because they're much more familiar with the marking system.\n\nYes, I can see that. It gives them an opportunity to {{reflect on their own performance}}.\n\nAnd how do they feel about having another student mark their work? Is that good for {{rapport}}?\n\nIn some cases, yes. In some cases, no. I think more research is needed to answer that question.\n\nWhat happens if a tutor notices that the marks for a particular assignment seem wrong?\n\n{{Should the students mark them again?}}\n\nThat might not make any difference. So in that case, the [[23:tutor would have to remark all those assignments]] and then go through the marking criteria really carefully with the students on the next assignment with some sample answers.\n\nRight.\n\nI've been reading about a research project on peer assessment. The researchers invited a group of students from two different universities to attend a one-day conference.\n\nThey also invited some university lecturers to attend. Each student gave a short presentation on a project of their choice.\n\nEach of these presentations was assessed individually by [[24:all the participants, both students and lecturers]].\n\nTo support their marking, they used a set of assessment guidelines that had been prepared the day before by a random selection of students.\n\nBefore you hear the rest of the discussion, you have some time to look at questions 25 to 30 on page 6.\n\nNow listen and answer questions 25 to 30.\n\nSo were the student markers reliable?\n\nWell, comparisons were made between certain categories of student markers and the group as a whole, including the lecturers.\n\nThe findings showed that there were some variations in the way different groups marked. Gender did come into play, for example.\n\nI expect the male students were more generous when marking female presenters were they?\n\n{{Quite the reverse}}, actually. They were [[25:harder on the female presenters]] than on the males. Which wasn't what I'd expected either.\n\nDid female students show any bias towards male presenters?\n\n[[26:Interestingly not.]] So does that suggest women are fairer and more reliable markers than men?\n\nWell, I wouldn't go that far. It's only a small sample. But significantly, the results showed that [[27:when women marked other women, this didn't affect the grades they gave]].\n\nHmm. What about age? Were you able to come to any conclusions about that?\n\nYes, because we had some {{mature students}} presenting and we found the marks awarded to them by their younger peers were [[28:rather more generous]].\n\nI wonder why that is. Now, you said there were groups of students from two universities. Did they tend to favour students making presentations from their own universities?\n\n[[29:It didn't seem to influence marking one way or the other]], which is quite encouraging. We've been interested to see if students' personal relationships affected their objectivity.\n\nOne striking variation though was in the students who'd been asked to help {{devise the criteria}} for the marking scheme.\n\nThey were actually the [[30:toughest markers of all]], {{marking consistently below the tutors}}.\n\nReally? Well, it sounds as if it's generated lots of useful data. I expect you'll be here for a day.\n\nThat is the end of section 3. You now have half a minute to check your answers.",
      4: "Now turn to section 4 on page 7.\n\nSection 4 You will hear part of a linguistics lecture about a language called Bislama that is spoken in the Pacific Islands.\n\nFirst, you have some time to look at questions 31-40 on page 7.\n\nNow, listen carefully and answer questions 31 to 40.\n\nGood morning and welcome back to the series of linguistics lectures.\n\nToday I will be talking about the language Bislama, which is a form of Pidgin English.\n\nLinguists use the term Pidgin to describe new languages that are created by combining two or more existing languages, often in a simplified form.\n\nThe study of Pidgin languages is important because it provides us with information about language change and modification.\n\nThe Pidgin English known as Bislama is used in the South Pacific Nation of Vanuatu, a group of islands where 81 first languages are still regularly used by the local people.\n\nThere are a further 17 local languages that are {{in danger of dying out}} and 8 that are being identified as [[31:extinct]].\n\nThis gives a total of 106 first languages in all, a very high number for a small country with a population of just 200,000 people.\n\nThen thinking about foreign languages, English is the most important and has {{official status}}, largely because it is the medium for all [[32:education]] purposes.\n\nHowever, it is Bislama that is the most widely spoken language in the country, used regularly by more than 90% of the population.\n\nWe should note here that in earlier times some people had negative feelings towards the language.\n\nIn fact, for many years it was {{commonly referred to as}} a [[33:broken]] language and its use was discouraged.\n\nBut attitudes have changed dramatically and today the people of Vanuatu are very proud of this unique language.\n\nIt is only when we understand the historical context that we can comprehend just why Bislama developed in Vanuatu.\n\nThe first form of pidgin English in this region can be traced to around 1800 when foreign traders arrived and local people were recruited to work as sailors.\n\nOn board multilingual ships, there was an obvious need for a common tongue and pidgin English was born.\n\nThis early form of Bislama continued to spread as trade in the Pacific developed in Sandalwood and other local commodities.\n\nThen from about 1860 a lot of people from Vanuatu traveled to Australia to work on the new [[34:plantations]] as {{labourers}}.\n\nAgain, because of the multilingual nature of these workplaces, it was very important to have a common language.\n\nFinally, in modern times, there have been other pressures that have maintained the need for a common language.\n\nLike many other parts of the world from about the 1950s, Vanuatu experienced a significant {{migration}} of its people from small villages, into the [[35:city]], and it has been here that Bislama has really established itself as the country's first language.\n\nSo then, how can we describe the language itself?\n\nIn general terms, pidgin languages can be defined as extremely simple versions of the original language.\n\nHowever, this is not a {{satisfactory definition}} in this case, and linguists prefer to describe Bislama as a [[36:developed]] pidgin, because it has more rules and ideas than most simple pidgin languages found in other parts of the world.\n\nLet's think first about the vocabulary.\n\nBecause Britain was the colonial power, the majority of Bislama's vocabulary is derived from English.\n\nHowever, some care needs to be taken here.\n\nFor example, the word from in Bislama can also mean because of, so we need to be aware that words can have a {{wider range}} of [[37:meanings]] in Bislama.\n\nIndeed, there are numerous other potentially misleading terms, and English is not the only contributor to the vocabulary.\n\nAgain, because of the region's history, there are some words, {{around 5 to 10%}}, that are derived from [[38:French]].\n\nThen, a relatively small number of words have been taken from local, Pacific languages.\n\nUsually this is the case where there is no English equivalent for naturally occurring phenomena, or to describe some aspect of the [[39:culture]] that is {{unique to the country}}.\n\nFinally, a word about grammar. Although the vocabulary is based largely on English, it's important to note that the grammatical structure of Bislama is derived from patterns common in the local languages of Vanuatu.\n\nSo, for example, there are two distinct pronouns meaning, we.\n\nOne means, I and you, and another means, I and some others, but not you.\n\nSounds confusing in English, but in the local languages, such distinctions are common.\n\nA different example concerns the word, long. It is almost the only [[40:preposition]] in Bislama, and may be used in place of a whole range of English words such as, at, to, with, on, in, and so on.\n\nWell, that is the end of the formal part of the lecture. If you have any questions now, I'll be most happy to answer.\n\nThat is the end of section 4. You now have half a minute to check your answers."
    }
  },
  {
    id: 'listening-2',
    skill: 'listening',
    title: 'Listening Test 2',
    finalCheck: 120,
    parts: [
      {
        n: 1, audio: 'cdi/listening-2/part1.mp3', dur: 450, range: [1, 10],
        groups: [
          { type: 'form', from: 1, to: 10,
            lead: 'Complete the form below.', rule: 'Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.',
            title: 'Rental Property Application Form',
            rows: [
              ['<i>Example</i><br><b>Name:</b>', 'Susan <u>Smith</u>'],
              ['<b>Phone number:</b>', '[[1]] (mobile)'],
              ['<b>Email address:</b>', 'Susansmith@[[2]]'],
              ['<b>Current address:</b>', '234 Becketts Road<br>Brisbane. 4054'],
              ['<b>New Zealand Employer:</b>', 'Auckland Hospital'],
              ['<b>Occupation:</b>', 'a [[3]]'],
              ['<b>Rental start date:</b>', '8th February'],
              ['<b>Preferred property type:</b>', '• first preference: a house with a [[4]]<br>• second preference: an apartment with a big [[5]]'],
              ['<b>Bedrooms:</b>', 'two'],
              ['<b>Furnishings:</b>', 'a [[6]] is required'],
              ['<b>Maximum rent:</b>', '$ [[7]] per week'],
              ['<b>Preferred location:</b>', 'near the [[8]]'],
              ['<b>Other requirements:</b>', 'must have [[9]] nearby<br>would like [[10]] included in the rent']
            ] }
        ]
      },
      {
        n: 2, audio: 'cdi/listening-2/part2.mp3', dur: 369, range: [11, 20],
        groups: [
          { type: 'notes', from: 11, to: 20,
            lead: 'Complete the notes below.', rule: 'Write <b>NO MORE THAN THREE WORDS AND/OR A NUMBER</b> for each answer.',
            title: 'The Pre-school Family Centre',
            lines: [
              { h: 'Features of the Pre-school Family Centre' },
              { indent: 1, t: 'for children from [[11]] to 5 years old' },
              { indent: 1, t: 'run as a [[12]] by parents, who attend with their children' },
              { indent: 1, t: 'parents receive special [[13]] from the centre' },
              { indent: 1, t: "children's activities organised in [[14]] age groups" },
              { h: 'Facts about the Centre' },
              { indent: 1, t: 'sessions from 9.30–12.30 each morning' },
              { indent: 1, t: 'one afternoon session to help prepare older children for [[15]] at school' },
              { indent: 1, t: 'parents must make several [[16]] before they enrol their child' },
              { indent: 1, t: 'each centre is officially recognised and receives [[17]] funding' },
              { h: "Parents' Commitments" },
              { indent: 1, t: 'take on responsibility for a special [[18]]' },
              { indent: 1, t: 'attend one [[19]]' },
              { h: 'Practical Advice' },
              { indent: 1, t: 'attend regularly to help your child gain [[20]]' },
              { indent: 1, t: 'younger children may need to leave early' },
              { indent: 1, t: 'provide a snack for your child' }
            ] }
        ]
      },
      {
        n: 3, audio: 'cdi/listening-2/part3.mp3', dur: 414, range: [21, 30],
        groups: [
          { type: 'mcq', from: 21, to: 26, lead: 'Choose the correct letter, <b>A</b>, <b>B</b> or <b>C</b>.', title: 'Presentation on foot injuries among sports players',
            qs: [
              { q: 21, t: "John and Cath's presentation plans are different in", o: ['the examples used.', 'the order of information.', 'the main points made.'] },
              { q: 22, t: 'What do the students agree about the anatomy section of their presentation?', o: ['It would be better if Cath spoke about it.', 'It should be kept quite short.', 'It should be based on information from the internet.'] },
              { q: 23, t: 'What do the students agree to include in the last section?', o: ['visuals of injuries', 'demonstrations of treatment', 'interviews with patients'] },
              { q: 24, t: 'What is said about the different types of heel injury?', o: ['Diagnosis is straightforward.', 'They are expensive to treat.', 'Some are more serious than others.'] },
              { q: 25, t: 'On the subject of causes of heel injuries, the students agree to', o: ['focus on a single reason.', 'reject certain approaches.', 'use a source written by their professor.'] },
              { q: 26, t: 'What does Cath say about stretching as a treatment?', o: ['It is potentially risky.', 'It is commonly confused with strengthening.', 'It is the least effective part of treatment.'] }
            ] },
          { type: 'multi', from: 27, to: 28, pick: 2,
            lead: 'Choose <b>TWO</b> letters, <b>A–E</b>.',
            t: 'Which <b>TWO</b> treatment techniques did the female runner find useful for her swollen heel?',
            o: { A: 'massage', B: 'ultrasound', C: 'rest', D: 'balancing exercises', E: 'ice' } },
          { type: 'multi', from: 29, to: 30, pick: 2,
            lead: 'Choose <b>TWO</b> letters, <b>A–E</b>.',
            t: 'Which <b>TWO</b> sports did the male sprinter find most effective during his rehabilitation programme?',
            o: { A: 'swimming', B: 'weight-training', C: 'running on grass', D: 'cycling', E: 'jumping' } }
        ]
      },
      {
        n: 4, audio: 'cdi/listening-2/part4.mp3', dur: 376, range: [31, 40],
        groups: [
          { type: 'table', from: 31, to: 36,
            lead: 'Complete the table below.', rule: 'Write <b>NO MORE THAN THREE WORDS</b> for each answer.',
            title: 'Different Types of Supermarket Layout',
            head: ['Layout', 'Description', 'Advantages', 'Disadvantages'],
            rows: [
              ['Grid', 'parallel aisles', '• efficient use of floor space<br>• controls [[31]]', '• uninteresting layout<br>• shoppers can [[32]] through their shopping'],
              ['Free-form', '[[33]] organisation', '• customers need more [[34]] to find products', '• poor use of space, so less [[35]]'],
              ['Boutique', 'displays arranged around a food speciality', '• separates space into [[36]]<br>• creates attractive image', '• poor use of space']
            ] },
          { type: 'match', from: 37, to: 40,
            lead: 'Which types of products are placed in each location in supermarkets?<br>Choose <b>FOUR</b> answers from the box and write the correct letter, <b>A–F</b>, next to questions 37–40.',
            boxTitle: 'Types of Products',
            o: { A: 'more expensive products', B: 'most profitable products', C: 'products reduced in price', D: 'products aimed at children', E: 'products requiring careful selection', F: 'slow-moving products' },
            title: 'Locations',
            items: [
              { q: 37, t: 'quieter areas' },
              { q: 38, t: 'end of aisles' },
              { q: 39, t: 'middle shelves' },
              { q: 40, t: 'near the entrance' }
            ] }
        ]
      }
    ],
    key: {
      1: "614381997/0614381997",
      2: "post.com",
      3: "(a) chemist",
      4: "(a) garden",
      5: "(a) balcony",
      6: "(a) fridge/refrigerator",
      7: "400/$400",
      8: "(the) beach",
      9: "parking",
      10: "electricity",
      11: "3 months/three months",
      12: "(a) cooperative/co-operative",
      13: "training",
      14: "mixed",
      15: "reading",
      16: "visits",
      17: "(the) government",
      18: "job",
      19: "meeting",
      20: "confidence",
      21: "A",
      22: "B",
      23: "B",
      24: "C",
      25: "A",
      26: "A",
      31: "traffic flow",
      32: "rush",
      33: "random",
      34: "time",
      35: "cost-effective/cost effective",
      36: "smaller areas",
      37: "E",
      38: "F",
      39: "A",
      40: "B",
      m27: ['A', 'C'],
      m29: ['B', 'D']
    },
    // Audioscript (machine transcript, lightly corrected)
    script: {
      1: "IELTS listening, version 18134.\n\nYou will hear a number of different recordings and you will have to answer questions on what you hear.\n\nThere will be time for you to read the instructions and questions and you will have a chance to check your work. All the recordings will be played once only.\n\nThe test is in four sections. Write all your answers in the listening question booklet.\n\nAt the end of the test, you will be given 10 minutes to transfer your answers to an answer sheet. Now turn to section 1 on page 2 of your question booklet. Section 1.\n\nYou will hear a telephone conversation between a woman called Susan who is looking for accommodation to rent and a real estate agent. First, you have some time to look at questions 1 to 3 on page 2.\n\nYou will see that there is an example that has been done for you. On this occasion only, the conversation relating to this will be played first.\n\nThe woman's last name is Smith. So Smith has been written in the space.\n\nNow we shall begin. You should answer the questions as you listen because you will not hear the recording a second time. Listen carefully and answer questions 1 to 3.\n\nGood morning McMurray's real estate. Peter speaking. How may I help you?\n\nHi Peter. My name is Susan. I am calling from Australia. I will be moving to New Zealand soon and I was hoping you could help me find somewhere to live in Auckland.\n\nWould be pleased to. I just need to get some information about what you want so we can find the perfect place. Sounds good. Let's start with some personal details. What's your last name? It's Smith. And your phone number?\n\nI only have a mobile. Is that OK? That's fine. OK. It's [[1:614 381 997]]. But if you want to contact me usually the best way is by email. OK. What's your email address then?\n\nIt's Susan Smith at [[2:post.com]]. Thanks. Now you said you're living in Australia.\n\nRight. In Brisbane. OK. What's your address in Brisbane then?\n\n234 Becketts. That's B E C K E double T S. Road. Brisbane. 4054.\n\nRight. Will you be working in New Zealand? Yes. I have a job at Auckland Hospital. Oh.\n\nAre you a {{nurse}}? Most people assume that or think I'm a {{doctor}} but actually I'm a [[3:chemist]].\n\nOh sorry. That's OK. When will you need the accommodation from?\n\nWell I don't start work until the 25th of February but I'd like to give myself some time to settle in. A couple of weeks would be nice. Let's say from the 10th of February.\n\nAt least it's start from a Monday and the Monday closest to that is the 8th of February.\n\nWould that suit? That's fine.\n\nBefore you hear the rest of the conversation you have some time to look at questions 4 to 10 on page 2.\n\nNow listen and answer questions 4 to 10. OK. Let's talk about what kind of place you'd like to rent. Hmm. I like the outdoors so my dream would be a house that has its own [[4:garden]].\n\nIs there anything else you'd consider? An apartment for example? I don't know.\n\nThey usually don't have an outdoor area but I guess as an alternative if you could find me one with a large [[5:balcony]] I'd be happy. How many rooms do you want?\n\nUsually one bedroom places are too small. Two would be ideal. Now what would you like to have in the place when you move in? I'm bringing most of what I need with me.\n\nI have beds and sofas and a television all that sort of stuff so none of that is necessary. Sounds like you want to partially furnished house with a {{washing machine}}.\n\nActually I'm bringing that too. All I really need in the place is a [[6:fridge]]. I don't have one so we'll definitely need one. OK. Can you find something like that for around {{$350}} a week?\n\nWell I'll certainly try. I'll start looking for places that cost around {{$300}} and see if there's anything suitable. You definitely won't need to pay more than [[7:$400]] for something like that.\n\nOh that's good. I couldn't pay more than that. Alright I'll see what I can find. You're working at the hospital. Do you want to live somewhere near there?\n\nMost people think it's strange but I don't like living {{close to work}}. But I'm a mad keen surfer so it's important for me to be close to the [[8:beach]]. OK.\n\nDo you need to be near {{public transport}}?\n\nNo I usually drive to work because I work a lot of shift work. So wherever I live we'll need to have [[9:parking]] close to the doors so I won't have to walk far at night. Anything else?\n\nI've heard that power bills can get quite expensive especially in the winter.\n\nIt'd be great if [[10:electricity]] was part of the rent. OK. Just one last question for our records. Where did you hear about us? That is the end of Section 1. You now have half a minute to check your answers.",
      2: "Now turn to section two on page three.\n\nSection 2. You will hear an introductory talk to a group of parents about a special centre for young children.\n\nFirst, you have some time to look at questions 11-14 on page 3.\n\nNow listen carefully and answer questions 11-14.\n\nGood evening everyone and welcome to the Preschool Family Centre.\n\nIt's really good to see so many parents here and I hope this talk will help you to find out more about what we do here and how the centre works so you can decide if this sounds the right sort of place for your child.\n\nOkay, so first of all, what is the Preschool Family Centre?\n\nWell, basically it's a childhood education centre for children from [[11:3 months]] up to 5 years old.\n\nBut we're different from a lot of other organisations for preschool children.\n\nWe believe that the first educators of a child are their parents and so the Preschool Family Centre is organised as a [[12:cooperative]] by the parents which means it is the parents themselves who are responsible for running the centre and also for running each session.\n\nSo this means that we ask parents to attend the centre with their children on a regular basis.\n\nIn order to make this work, we offer [[13:training]] for parents, teaching them the skills they need to work with children and run the sessions.\n\nThe children do all sorts of different activities – art, music, singing and games – and these are all done in groups of [[14:mixed]] ages because we believe that by learning to play together, children learn how to make choices and how to respect people and things.\n\nBefore you hear the rest of the talk, you have some time to look at questions 15 to 20 on page 3.\n\nNow, listen and answer questions 15 to 20.\n\nNow some factual information.\n\nSessions run each morning from 9.30 to 12.30 and we have an extra session on Thursday afternoons which is solely for older children where we do some activities to help prepare them for [[15:reading]] before they start school.\n\nWe feel this is really important and can make a big difference when they get to school.\n\nAnd now, before you enroll your child in the centre, you need to make at least 5 [[16:visits]] with your child.\n\nThis is so you are fully aware of how the centre works before you enroll.\n\nThe centres are recognised as official pre-schools and so each centre is entitled to funding from the [[17:Government]].\n\nThe centre is a really wonderful experience but does require some work.\n\nSo I just like to talk about some of the commitments you will need to make if you decide to go ahead and enroll your child.\n\nA couple of points first.\n\nOnce you and your child have settled into the centre and are familiar with how things work, you will be asked to choose a particular [[18:job]] like secretary or gardener or librarian or something to be responsible for.\n\nAnd we have a [[19:meeting]] which we use to plan the programme and each parent is expected to attend this.\n\nNow just before we move on to answer any questions you have, I just quickly like to mention some of the ways you and your child are able to get the most out of the centre.\n\nIt's important that you attend regularly.\n\nThis way you will get to know other parents well and your child will develop [[20:confidence]] while he or she is here.\n\n{{Younger children might need to leave early}}.\n\nIt's better to leave early than to go home with an overtired child.\n\nWe do provide drinks for the children but we ask you to make sure your child has a snack to eat during the morning.\n\nNo crisps or chocolate please.\n\nRight, I think I'll stop there and ask if anyone's got any questions.\n\nThat is the end of section two.\n\nYou now have half a minute to check your answers.",
      3: "Now turn to section three on page four.\n\nSection 3. You will hear two sports physiotherapy students called John and Cath preparing a joint presentation on foot injuries in sports players. First, you have some time to look at questions 21 to 26 on page 4.\n\nNow listen carefully and answer questions 21 to 26.\n\nI've had a look at your draft presentation plan and compared it with mine Cath and we seem to have the {{same basic structure}}.\n\nWe've both included the same three main sections that's the anatomy of the foot, the injuries and the treatment and we've organized our presentations {{in the same way}} but the [[21:types of sports we've chosen to illustrate the possible injuries aren't the same]].\n\nI'll deal with the anatomy bit. I've got notes and a handout on that from Professor Gilligan's lecture. Oh I was hoping to do that. I've downloaded some useful stuff.\n\nI do think we should [[22:limit this section]] though. We don't want to spend much time on anatomy when the main focus is on the treatment.\n\nThat's true but in the last section maybe the two of us could [[23:show how some of these therapies actually work]]. I could be the patient and you could do the treatment.\n\nMmm good idea because it's {{hard to find pictures}} as injuries are mostly internal. It would be good to hear some {{first-hand accounts}} from injured athletes too. Yeah but we don't have time. No.\n\nShould we then discuss different types of heel injury? It's worth pointing out that these [[24:vary enormously in how bad they are]].\n\nIt might be just a pulled muscle or a bone injury which needs surgery. Sometimes only an expert can tell the difference. Excellent. I'll do the slides on that. Leave that one to me.\n\nNow what about causes of heel injuries?\n\nWell it's easy enough to list them overuse, improper footwear. Yes. Incorrect running style. They're all relevant but for simplicity let's just [[25:pick one cause]].\n\nSay stuff about changing your training habits suddenly. You mean like suddenly doing a lot of mountain training? Yes. That's a good idea.\n\nAnd there was research on that in the latest edition of Physiogeneral. Wasn't there?\n\nProfessor Gilligan recommended it to us. Great. You can leave the bit on stretching techniques to me. I really like all that stuff. So what's going to be your approach there?\n\nWell I'll summarise all the various techniques with visual support and then I'll make the point that the stretching should be carefully managed.\n\nObviously you have to be careful not to over stretch and to stretch only when your muscles are warmed up. Otherwise you could [[26:do yourself more harm than good]].\n\nIt's also important that on a supervised programme stretching is later on combined with balance exercises which stretch and also strengthen the muscles. Okay then.\n\nBefore you hear the rest of the discussion you have some time to look at questions 27 to 30 on page 5. Now listen and answer questions 27 to 30.\n\nIt's always useful to have some information on case studies at the end in case we're short of material. Did you manage to find anything? Yes.\n\nA female runner in her 30s talking about her treatment for a swollen heel. Initially she rested the injury. [[28:This did help to reduce the swelling]] although it was still a little bit uncomfortable.\n\nThen she applied an {{ice pack}} to the injury twice a day. Did that work? Well she persisted with this treatment for the first month but decided {{it wasn't helping}}.\n\nAfter this period she was shown how to use deep tissue massage techniques and was surprised at [[27:how much freedom of movement this created]] in her foot. Wasn't she having ultrasound treatment?\n\nYes she was having sessions at the hospital but she remained {{unconvinced}} about its value. She felt the same about the balancing exercises she was prescribed.\n\nOkay that's interesting. I looked at the aftercare program of a male sprinter who was allowed to do some sports activity as part of his rehabilitation.\n\nAfter four months of treatment he did some light running on grass wearing shoes that gave plenty of support to his injured heel. So it didn't hurt.\n\nWell he found the heel was {{sore afterwards}} and the same happened with some jumping exercises he was asked to try. Did he go to the gym and use weights?\n\nYes after a few weeks and [[29:if he used light weights he could train without pain]]. He also tried cycling and [[30:found this beneficial]] as his foot was not making contact with the ground.\n\nHe expected a similar result with swimming but found the repetitive kicking motion was actually {{aggravating the injury}}.\n\nWell both these case studies have failed.\n\nThat is the end of section three. You now have half a minute to check your answers.",
      4: "Now turn to section four on page six.\n\nSection 4. You will hear part of a lecture on the ways that supermarkets use layout to increase sales.\n\nFirst, you have some time to look at questions 31 to 40 on pages 6 and 7.\n\nNow listen carefully and answer questions 31 to 40.\n\nWe've been looking at marketing techniques which influence buying decisions.\n\nSome of these techniques are related to the way the products are presented in the store.\n\nFor supermarkets, the store layout is not as random as it seems.\n\nDecisions have to be made about the arrangement of the aisles where the customers walk, and the shelves and so on where the products are displayed.\n\nThe most common layout pattern is the grid layout, where parallel aisles are arranged in a rectangular pattern.\n\nSupermarkets like this layout as it allows them to utilize floor space efficiently by providing the greatest amount of display space proportionate to aisle space.\n\nAlso, this layout helps to manage [[31:traffic flow]] as it encourages people to all walk in one direction.\n\nThe main weaknesses of the grid layout are the monotony of rows of aisles, and the fact that it is easier for customers to [[32:rush]] through the supermarket without lingering.\n\nAnother layout pattern used by supermarkets is known as the freeform.\n\nHere, displays and aisles are arranged in a [[33:random]] pattern.\n\nThe good thing about this layout is that customers tend to spend more [[34:time]] in the store as they wander about looking for different products.\n\nIts main weakness is the inefficient use of space, which means it is less [[35:cost-effective]].\n\nThen we have the boutique layout, where everything is organized around a food specialty, such as the bakery.\n\nThe advantage of this layout is that it divides parts of the store into [[36:smaller areas]], which may be distinguished by changes in flooring or displays.\n\nA further advantage is that this style of layout is attractive to shoppers.\n\nSpace, however, is not used economically, and it is therefore expensive.\n\nThe choice of location of particular types of items in the store is also important.\n\nA supermarket's design aims to direct customers to the store's side and rear walls.\n\nItems typically displayed along the rear length of the store include meat and dairy products, since these appear on the grocery list of the majority of shoppers.\n\nThis means shoppers must pass by a large number of other items to get to them.\n\nItems which consumers tend to [[37:spend more time considering before buying]], such as cosmetics, are usually placed away from the busy areas so that people can look at them in comfort without feeling rushed.\n\nProducts placed at the end of aisles are clearly visible, and therefore these locations provide a greater opportunity for shoppers to view the products.\n\nConsumers tend to assume that items on display at the end of an aisle are {{on sale}}, but this is often not the case.\n\nIn fact, supermarket managers often place [[38:products which are not selling quickly enough]] in these positions.\n\nThe placement of products on shelves is very carefully planned.\n\nSupermarket executives use computer-generated plans to help them place products on shelves in a way that ensures consumers spend more.\n\nThe eye level of the average woman is 1m 60cm off the floor, which is the height of the middle shelves, so [[39:the things which cost more]] are placed here, while cheaper products are placed on higher or lower shelves.\n\nOnly items targeted at children break this rule. They are placed on the {{lowest shelves}}.\n\nSupermarkets also use a range of other marketing techniques to encourage consumers to spend more.\n\nIt's no accident that in nearly every supermarket, the fruit and vegetable department is the first shoppers come to as they enter the store.\n\nThese, together with flowers, produce [[40:a greater profit than any other department]].\n\nAfter complaints from parents, many supermarkets no longer place popular products aimed at children on the shelves next to the checkout.\n\nInstead, you are most likely to find products aimed at {{impulse buyers}}, such as chocolate, magazines and other treats here.\n\nMany supermarkets have also expanded into non-food areas such as clothing, entertainment and stationery.\n\nThese products often find...\n\nThat is the end of section 4.\n\nYou now have half a minute to check your answers."
    }
  }
];
