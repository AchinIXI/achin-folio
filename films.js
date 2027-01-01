/* The films, in order. Everything on a film page is filled in here.
   S     loops for the big screen: [name in m/, where the subject sits 0..1]. No S = red title card.
   film  key of the finished film in FULL, at the bottom. No film = no Watch button.
   say   one line about the story.   did = my own roles.   crew = [role, names], from the film's own credits.
   open / pre / shoot / post = blocks: h title, t text, m photos and clips (names), pairs before/after sliders, list, script, link = [words, address]. */
const FILMS = [
  {k:'timekhoti', t:'Time Khoti', kind:'Short film, 2026', hide:1,
    S:[['tk-seats',.56],['tk-counter',.55],['tk-teddy',.66],['tk-fire',.5],['tk-boy',.5],['tk-warehouse',.5],['tk-carwash',.62],['tk-screen',.5]],
    say:'Aadi is ten and lives on the street with Chintu, his patched-up teddy. Thrown out of a cinema for having no ticket, he goes to work for the ₹200.', did:['Director of photography (lead)','Editor (co-lead)','Behind the scenes (lead)','Lighting team','Storyboard and shot list','Concept board','Script breakdown'],
    pre:[
      {h:'Idea', t:'The first idea was about a man behind walls. It got turned down, and so did the next pitch. Then the scripting team wrote three scripts each, picked the best three, and the crew voted for this one.', m:['tk-plan-cafe','tk-plan-table']},
      {h:'Script', t:'Story by Skai Skandana Tippani. Screenplay with Samadrita Pal and Dhwani Jain.', script:`INT. TICKET COUNTER - EVENING

Aadi places the money he collected earlier on the counter. He takes a deep breath, puffs his chest feeling proud.

The cashier separates the money and sees there's one 50 rupees note, three 20 rupees note, three 10 rupees, two 5 rupees coin, one 2 rupees coin and two 1 rupee coin.

[154 Rupees in total]

                    THE CASHIER
               Kaafi nahi hai.

He picks up all the money back carefully.`},
      {h:'Storyboard', t:'Drawn and listed with Soham Salvi, Shria Silju Pillai and Ebrahim Bhanpurawala. The board was also the master shot list.', m:['tk-board-1','tk-board-2','tk-board-3','tk-board-4','tk-board-6','bts-68'],
        list:['Straight shots only when needed. A ¾ or side angle has depth.','Set the 180° line and keep it.','An action is only felt through the reaction.','Always draw the floor plan.',"Show, don't tell.",'Give the main character one colour.']},
      {h:'3D blocking', t:"The ticket counter and the warehouse were blocked in 3D first, with the camera down at Aadi's eye level.", m:['tk-previs-4','tk-previs-5','tk-previs-1','tk-previs-2','tk-previs-3']},
      {h:'Locations', t:'We looked at a mall, then a multiplex that asked for ₹80,000. After 15 to 20 calls we found Devi Cinema in Naroda.', m:['tk-scout-theatre','tk-scout-underpass','tk-scout-wall','tk-scout-road']},
      {h:'Light plan', wide:1, t:'I led the plan. The cinema starts warm and ends cold, and the last footpath brings the warmth back.', m:['tk-light-plan-1','tk-light-plan-2','tk-light-plan-3','tk-light-plan-4','tk-light-collar','tk-light-tickets','tk-light-note','tk-light-lamp','tk-light-hand-1','tk-light-hand-2','tk-light-hand-3'],
        list:[['Theatre','Projector beam and wall sconces. Warm to cool.'],['Ticket counter','Fluorescent. Neutral, a bit cool.'],['Footpath','Hard sun overhead. Bleached and warm.'],['Warehouse','Hard sun through the gaps. Warm and dusty.'],['Temple','Temple lights and sun. Warm.'],['Traffic signal','Low sun. Gold to dusky blue.'],['Ticket counter','Fluorescent. Cold and hostile.'],['Footpath','Flat, drained and cool.'],['Traffic signal','Signal lights, brake lights, streetlamps.'],['Theatre entrance','Streetlamps outside. Warm to cool.'],['Empty auditorium','Work lights. Pale and cold.'],['Footpath','One streetlamp. Warm and soft.']]},
      {h:'Test shoots', t:'Tests on 14, 17, 19, 29 and 30 September, then again on 2 October. I ran the camera and wrote down everything that went wrong.', m:['tk-test-kit','tk-test-studio','tk-test-floor','tk-test-light','tk-test-street','tk-test-warehouse','tk-test-trunks','tk-test-hall','tk-test-seats','tk-truck'],
        list:['We missed action while pulling focus.','Actors missed their X marks, so continuity broke.','The light jumped from shot to shot.','The light was too spread out and flat. It needed real blacks and highlights.','The grain made the grade fall apart.','We needed proxy files.']}],
    shoot:[
      {h:'On set', t:'Six shoot days in October: a cinema, a warehouse, a grocery shop, a car wash, an underpass and a footpath.', wide:1, m:['tk-on-slate','tk-on-eyepiece','tk-on-cinema','tk-on-cloth','tk-on-camera','tk-on-fence','tk-on-sun','tk-on-outside','tk-on-street','tk-on-stalls','tk-on-road','tk-on-boards','bts-69','set-*']},
      {h:'Camera', t:"The team's first cinema camera. I kept the gear safe and had every camera operator ready when they were needed.", list:['Sony FX6','16-35mm zoom, 35, 50 and 85mm primes','Tripod and trolley, gimbal','ND filters, 2 reflectors, 2 cutters','iPad as a monitor','3 camera assistants','Black cloth for lens changes']},
      {h:'Light', t:'An umbrella light in the warehouse. The corner under the bridge in four different lights, then the fire.', m:['tk-on-umbrella','tk-on-tent','tk-on-softlight','tk-on-corner-1','tk-on-corner-2','tk-on-corner-3','tk-on-corner-4','tk-on-fire']}],
    post:[
      {h:'Edit', t:'Cuts 2 to 6 in October, led with Ebrahim Bhanpurawala, pass after pass with our mentor Mike.', wide:1, m:['tk-timeline']},
      {h:'Colour', t:'Straight from the camera, then the grade. Colour by Krrish Vatsa.', pairs:['tk-grade']},
      {h:'Screen', t:'The film playing in the cinema is The Rink, 1916, with Charlie Chaplin. It is in the public domain.', m:['tk-452']},
      {h:'Sound', t:'Sound by Kenny Kurian, Joe Henry and Dhwani Jain.'},
      {h:'Paperwork', t:'I kept the record a 20-person team could work from, and put together the credits for 22 crew.', list:['47 tabs in the process document','More than 15,000 lines','4 sources checked against each other for the credits']},
      {h:'What stuck', list:['Videography and cinematography are different jobs.','A storyboard needs breathing room. Paper and the floor never match.','Light is continuity. Change it and the cut breaks.','Every department matters, and every role needs an owner.','On a 20-person crew, writing it down keeps everyone on the same page.']},
      {h:'From the crew', list:[['Kenny Kurian','“Made sure we could get as many good shots as possible… we could all see a dedication and passion for his craft.”'],['Joe Henry','“It was very good to work with him, like to work with another DP.”'],['Samadrita Pal','“Was chill and empathetic about teammates, got the job done.”'],['Aachintya Chandana','“Camera handling, direction, and also did lights. Also into editing.”']]}],
    frames:['tk-474','tk-67','tk-155','tk-56','tk-177','tk-265','tk-309','tk-342','tk-397','tk-518','tk-551'],
    crew:[['Director','Ebrahim Bhanpurawala'],['Associate director','Dhwani Jain'],['Story','Skai Skandana Tippani'],['Directors of photography','Achintya Bhatt (lead), Joe Henry'],['Lighting','Joe Henry, Achintya Bhatt, Shreyansh Raghuwanshi, Krrish Vatsa'],['Production design','Samadrita Pal (lead), Bhupendra Patidar, Vidhi Mistry, Muskan'],['Executive producers','Sambhav Mutreja (lead), Shreyansh Raghuwanshi'],['Editing','Achintya Bhatt and Ebrahim Bhanpurawala (leads), Aachintya Chandana, Nehal Bhole, Shreyansh Raghuwanshi'],['Production sound','Kenny Kurian (lead), Soham Salvi'],['Sound design and score','Kenny Kurian, Joe Henry, Dhwani Jain'],['Colour','Krrish Vatsa'],['VFX','Shreyansh Raghuwanshi, Shria Silju Pillai, Samadrita Pal'],['Made with','Zebu Animation Studio, DATSI School for Storytellers, Karnavati University']]},

  {k:'turning20', t:"I'm Turning 20", kind:'Experimental short film, 2026', hide:1,
    S:[['turning20-4',.5],['turning20-1',.5],['turning20-3',.5],['turning20-2',.5]],
    say:'It was just me and my camera. I was putting on a performance, and I was also the audience.', did:['Idea','Direction','Writing and poems','Camera and voice','Edit, with AI'],
    open:[{h:'Concept note', script:`Everybody puts on a performance now. Hardly anyone really talks about themselves, or their struggles.

I wanted to show 20 years of my life, so other people can see me the way I am.

Ever since I was a kid, I've had a camera with me, and I've always had a conversation with it. My feelings, my thoughts. I never posted them. I never said any of it to a crowd.

So I took all of those failed attempts, and I asked myself: who am I?

I am everything that has happened to me. I am everything I've allowed to happen to me. And a huge part of that is my friends and my family.

So it's all me, talking about my problems. But really, it's a thank you note to them.`}],
    pre:[],
    shoot:[
      {h:'My life, as I recorded it', wide:1, t:"There was no pre-production and there is no BTS. I streamed on Twitch for a while, I tried YouTube, and I talked to my camera a lot. I really liked to create, but I didn't post much of it.", m:['t20-mirror','t20-apr22','t20-oct22','t20-sep23','t20-fun','t20-coast']},
      {h:'The pile', list:[['3,227 clips','Twenty years of them, to sift through.'],['Three kinds of camera','My camera, my phone and a digicam.'],['One square frame','1:1, so all these different things can become one thing.']]}],
    post:[
      {h:'Time', wide:1, t:"Time was always in my videos, even the ones from 4 years ago. I'm making this video, and in 2 years I probably won't remember it. So the film runs on TVs and clocks.", m:['t20-tv','t20-watch','t20-tvs','t20-clock']},
      {h:'From my journal', t:'I write a lot. Some of it is in the film, very carefully.', script:`people, at the end of the day,
are like all the diaries i have;
the words with them are limited.
one day i too shall run out
of my pages with them,
and i'll read all these filled pages
in my head again;
thinking what more i could've said.`, list:['i was always a curious kid','who do you call when it\'s over?','why does my heart beat so loud?','no grudge is worth holding too long.','what am i, if not a mirror trying to look into itself?','what is love but a consequence of time spent.']},
      {h:'Mixed media', wide:1, t:'Old footage with 2D, 3D and collage on top. Very visually heavy, but it should never feel boring or too fast.', m:['t20-wire','t20-baby','t20-mesh','t20-polaroids','t20-faces']},
      {h:'AI', t:"I used AI for the execution. The ideas all came from me. I'd been putting this film off for a very long time, and going through all of that footage by hand would have taken forever.", list:['Learning how to prompt AI, and when to let it think.','Mostly with Claude.','Live action, 2D and 3D in one edit.']},
      {h:'Thank you', t:"For all the things you've done for me. I'm beyond grateful.", m:['t20-wall']}],
    crew:[['A film by','Achintya Bhatt'],['Made with','Claude and other AI tools'],['Thank you','My friends and my family']]},

  {k:'ankahee', t:'Ankahee', kind:'Short film, 2026', hide:1,
    S:D.shots.ankahee,
    say:'A film about everything left unsaid.', did:['Director of photography, with Kan Dadlani','Editor','Colour','Sound'],
    pre:[],
    shoot:[{h:'On set', t:"Yash Goyal's graduation film. A house, an office, a market, a bus by day and a bus by night. These clips are from Yash's making-of.", link:['Watch the making of','https://www.linkedin.com/posts/yashgoyal0604_ankahee-behindthescenes-shortfilm-ugcPost-7484123533804167168-Fzyy/'], wide:1,
      m:['an-on-table','an-on-camera','an-on-door','an-on-pointing','an-on-bus','an-on-market','an-on-tree','an-on-street','an-on-office','an-on-night','an-on-last-bus']}],
    post:[
      {h:'Edit', t:'120 clips from the camera, cut down to eight and a half minutes in Premiere Pro.'},
      {h:'Colour', t:'Straight from the camera, then my grade. Drag the line.', wide:1, pairs:['an-grade-street','an-grade-writing','an-grade-bus','an-grade-mirror']},
      {h:'Sound', t:'Some of it was recorded on a phone on location. These are from the sound folder.', list:['Bus and car engines','A kitchen clock and an old alarm','Light switches and an air conditioner','Paper and folders in an office','Morning birds','City rumble']},
      {h:'Screening', t:'Shown on a big screen.', m:['an-screening']}],
    crew:[['Director and producer','Yash Goyal'],['Written by','Mahima Shrimal, Yash Goyal'],['Director of photography','Kan Dadlani, Achintya Bhatt'],['Editor','Achintya Bhatt'],['Colour','Achintya Bhatt'],['Sound','Achintya Bhatt, UID Sound Hub'],['Cast','Suhani Tongya, Tapan Singhal'],['Title song','Zai'],['Still photography','Drishti Somani'],['Behind the scenes','Harsh'],['Makeup','Shikha Tayal'],['Costume','Prachi Goyal'],['Dubbing','Aditya Ranka']]},

  {k:'pehchaan', t:'Pehchaan', kind:'Short film, 2026', film:'pehchaan-film',
    S:D.shots.pehchaan,
    say:'Shireen is a runner who hides her arms under a towel. A film about women athletes, cheered for their strength and judged for how it looks.', did:['Director of photography, with others','Storyboard artist','Editing','Colour grading','Sound design','Behind the scenes'],
    pre:[
      {h:'Research', t:"Prabha Sane's graduation film. It began with surveys, interviews and long talks with women athletes.", link:["Prabha's full process on Behance",'https://www.behance.net/gallery/253595879/Pehchaan-A-Short-Film-on-Muscular-Feminity-in-India'], list:['On the field, strength gets applause. Off it, questions.','Muscle is still read as not feminine.','Small daily comments change how a person sees herself.','Women athletes end up living as two people.']},
      {h:'Script', t:'Six drafts. One cut from the last one: her arm in the race, then her aunt pressing it at home.', script:`EXT. TRACK - CONTINUOUS

The noise of the crowd builds. Then fades into a distant hum. Her breath and footsteps take over.

Her arm swings forward

Arm to Arm match Cut

INT. HOME - DAY (FLASHBACK)

A female hand pressing her arm muscle. It's her aunt.`},
      {h:'Storyboard', wide:1, t:'I drew the boards, almost 12 pages of them, with the lens, the length and the move written beside each shot.', m:['pe-bh-board-1','pe-bh-board-2','pe-sketch','pe-boards-desk','pe-shot-list']},
      {h:'Planning', t:'Ten at night outside a restaurant, with a laptop and a lot of paper.', m:['pe-laptop','pe-cafe']}],
    shoot:[
      {h:'Before sunrise', t:'Six in the morning, reflectors on the back of a scooter.', m:['pe-dawn-ride','pe-dusk-ride','pe-board-ride','pe-board-scooter','pe-board-hold','pe-roadside','pe-mirror']},
      {h:'Camera', wide:1, t:'Real places, natural light, a small crew. I was on the film camera and the BTS camera, so some of these are from the rest of the crew.', m:['pe-bh-tripod','pe-bh-track','pe-bh-floor','pe-bh-reading','pe-bh-reflectors','pe-rig','pe-track-camera','pe-gear','pe-drone-up','pe-drone','pe-monitor']},
      {h:'On the track', wide:1, m:['pe-sun','pe-dogs-walk','pe-directing','pe-long-shadows','pe-script-on-track','pe-setup','pe-crew-wall','pe-bh-shade','pe-shadow','pe-crew-low','pe-bh-arms-up','pe-track','pe-bh-selfie','pe-circle','pe-silhouette','pe-bh-wall']},
      {h:'The gym', t:'Same day, nine at night.', m:['pe-gym-crew','pe-gym']},
      {h:'Everyone', m:['pe-bh-group']}],
    post:[
      {h:'Edit', wide:1, t:'The race runs through the whole film. The memories cut into it, out of order.', m:['pe-bh-timeline']},
      {h:'Colour', t:'Straight from the camera, then the grade.', pairs:['pe-grade']},
      {h:'Sound', t:'The script asked for this: while she runs, the crowd drops to a hum and only her breath and her steps are left. At the finish line the sound rushes back.'}],
    crew:[['A film by','Prabha Sane'],['Camera, storyboard, edit, colour, sound and behind the scenes','Achintya Bhatt, with the crew'],['Some photos, the boards and the timeline',"From Prabha Sane's Behance"]]},
];
/* The finished films: d = length in seconds, embed = the YouTube or Vimeo embed link. Then name the key as film in the film above. */
const FULL = {
  'pehchaan-film': {t:'Pehchaan, a film by Prabha Sane', d:335, embed:'https://www.youtube-nocookie.com/embed/WJCS5ZtRIRk'},
};
