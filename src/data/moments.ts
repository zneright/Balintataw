import type { Moment, Said } from './weave';

/**
 * MOMENTS
 * Short exchanges that make a scene easier to follow. Every one of them explains something the story
 * already has in it (who sells the Null-Iron, what the Shards lock away, why seven days): no new
 * history, no new promises, no side stories. They are lines only; `weave.ts` stages them from where
 * everybody is standing.
 */
const m = (after: string, said: Said[], rest: Partial<Omit<Moment, 'after' | 'said'>> = {}): Moment => ({ after, said, ...rest });

export const MOMENTS: Record<string, Moment[]> = {
  // ================================================================ ARC 1
  a1e1: [
    m('a1e1_s03_daki_06', [
      ['lira', 'kaelen', 'sad', 'heels', 'Kuya, kumikirot na naman ba ang pilat mo? Napapansin ko, ilang araw nang malamig ang kamay mo.', 'Brother, is the scar on your arm hurting again? I noticed your hand has been cold these past few days.', 'Gentle, watching his sleeve instead of his face.'],
      ['kaelen', 'lira', 'warm', 'sit', 'Huwag mo akong alalahanin, bunso. Sanay na ang balat ko sa baga at bakal.', 'Don\'t worry about me, little one. My skin is used to embers and steel.', 'A brother\'s easy lie. He hides the hand under the table.'],
    ]),
  ],
  a1e5: [
    m('a1e4_s01_vane_01', [
      ['kaelen', 'kaelen', 'pain', 'kneel_exhausted', 'Hindi ko na... maigalaw ang mga binti ko... parang nilalamon ng yelo at apoy ang loob ng dibdib ko...', 'I can\'t... move my legs anymore... it is as if ice and fire are devouring the inside of my chest...', 'THOUGHT Barely holding on.'],
      ['vane', 'kaelen', 'cold', 'loom', 'Ngunit bilang paggalang sa Ikaanim na Hari, ipapakita ko sa iyo ang tunay na pangil ng Puting Kaliskis!', 'But out of respect for the Sixth King, I will show you the true fang of the Pale Scale!', 'Ceremonial, already unbuckling the armor.'],
    ]),
    m('a1e4_s01_daki_01', [
      ['kaelen', 'daki', 'shock', 'kneel', 'Ama...?! Paano kayo nakarating dito?!', 'Father...?! How did you get here?!', 'A child again, all at once.'],
      ['lira', 'daki', 'shock', 'kneel', 'Tandang Daki!! Buhay po kayo!!', 'Old Daki!! You\'re alive!!', 'Laughing and crying in the same breath.'],
      ['daki', 'kaelen', 'warm', 'loom', 'Sinabi ko naman sa iyo, Kaelen... hindi pa ako ganoon katanda. May lumang daanan ng pampasabog mula sa pandayan pababa rito, at ako ang humukay noon. Magpahinga ka muna sa likod ko, Munting Prinsipe ng Tahimik na Gabi.', 'I told you, Kaelen... I am not that old yet. A blasting shaft runs from the forge down to here, and I am the one who dug it. Rest behind me for now, Little Prince of the Silent Night.', 'Over his shoulder, eyes never leaving Vane. Enormous tenderness.'],
    ], { as: { daki: { tl: 'Amang Daki', en: 'Father Daki' } } }),
    m('a1e4_s01_tala_01', [
      ['tala', 'daki', 'shock', 'idle_breathe', 'Siya si Punong-Heneral Dakila, ang Leon ng Apoy-Bayan na inakalang namatay labinlimang taon na ang nakalilipas!', 'He is Grand General Dakila, the Lion of Apoy-Bayan, thought dead for fifteen years!', 'The title comes out like a salute.'],
      ['kaelen', 'daki', 'shock', 'kneel', 'Punong-Heneral ng Apoy-Bayan...? Ama, kayo po ang kanang-kamay ng Emperador noon?!', 'Grand General of Apoy-Bayan...? Father, you were the Emperor\'s right hand?!', 'His whole childhood rearranging itself.'],
      ['vane', 'daki', 'angry', 'loom', 'Dakila! Peke ang libingan mo sa Kabisera! Iniwan mo ang tungkulin mo sa Imperyo upang itago ang huling supling ng isinumpang angkan ng Karimlan?!', 'Dakila! Your tomb in the Capital is a fake! You abandoned your duty to the Empire to hide the last child of the cursed bloodline of Karimlan?!', 'Fanatical, shaking.'],
      ['daki', 'vane', 'cold', 'loom', 'Iniwan ko ang digmaan dahil nalaman ko kung anong kasinungalingan ang pinaglilingkuran natin, Vane!', 'I left the throne of war because I discovered the lie we were serving, Vane!', 'A step with every phrase.'],
      ['daki', 'vane', 'cold', 'loom', 'Mas marangal pang gumawa ng araro sa putikan kaysa maging berdugo ng isang huwad na kasaysayan!', 'It is nobler to forge plows in the mud than to be the executioner of a false history!', 'The truest thing he has ever said.'],
      ['daki', 'tala', 'warm', 'loom', 'Prinsesa Tala ng Bahay-Solis! Ang laki mo na. Sanggol ka pa noong huli kitang buhatin. Kunin mo sina Kaelen at Lira. Buksan mo ang lagusan sa likod, ako ang pipigil sa halimaw na ito!', 'Princess Tala of the House of Solis! You have changed so much since I last carried you as a baby. Take Kaelen and Lira. Open the passage behind us while I hold back this beast!', 'Fond for one sentence, a general for the rest.'],
      ['tala', 'daki', 'cold', 'clutch', 'Masusunod po, Punong-Heneral Dakila! Hindi ko po kayo bibiguin!', 'As you command, Grand General Dakila! I will not fail you!', 'A soldier\'s salute, and she means it with her life.'],
    ], { as: { daki: { tl: 'Dakila', en: 'Dakila' }, tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e4_s01_daki_04', [
      ['soren', 'daki', 'cold', 'command', 'Mga mamamana sa itaas! Huwag ninyong hayaang makatakas ang prinsesa at ang dalawang bata! Tudlain sila!', 'Archers above! Do not let the princess and the two children escape through the passage! Shoot them!', 'Orders, clipped. He does not look at the children.'],
      ['daki', 'soren', 'shout', 'loom', 'Ako ang kalaban ninyo, mga aso ng Puting Kaliskis! Tumingin kayo sa akin!', 'I am your enemy, dogs of the Pale Scale! Look at me!', 'Pulling every eye in the hall onto himself.'],
    ], { wear: { daki: ['general'] }, as: { daki: { tl: 'Dakila', en: 'Dakila' }, tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e4_s01_daki_02', [
      ['lira', 'kaelen', 'shock', 'clutch', 'Ang ubo ni Tandang Daki! Kaya pala hindi gumagaling sa gamot ko... nasusunog na ang loob ng dibdib niya!', 'Old Daki\'s cough! So that is why my medicine never worked... the inside of his chest is burning!', 'A healer understanding too late.'],
      ['vane', 'daki', 'smirk', 'loom', 'Hahaha! Ang Sakit ng Baga-Bato ng mga matatandang maharlika ng Apoy! Bulok na pala ang loob ng katawan mo, Heneral!', 'Hahaha! The Stone-Lung Sickness of the old nobles of Fire! So the inside of your body is already rotten, General!', 'Delighted.'],
    ], { as: { daki: { tl: 'Dakila', en: 'Dakila' }, tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e4_s02_daki_02', [
      ['vane', 'daki', 'shock', 'grab', 'Bitawan mo ang sibat ko, baliw na matanda! Paano ka pa nakakapaglabas ng init?!', 'Let go of my spear, you mad old man! How are you still giving off heat?!', 'Fear, for the first time in years.'],
      ['daki', 'vane', 'smirk', 'grab', 'Ang panday ay hindi natatakot sa malamig na bakal, Vane... kami ang nagtutunaw nito!', 'A smith does not fear cold iron, Vane... we are the ones who melt it!', 'Blood in his teeth, and proud.'],
    ], { as: { daki: { tl: 'Dakila', en: 'Dakila' }, tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('end:koro-ng-kaluluwa', [
      ['kaelen', 'tala', 'shout', 'reach', 'Bitawan mo ako, Alya! Tutulungan ko si Ama!', 'Let go of me, Alya! I have to help Father!', 'Fighting her grip.'],
      ['tala', 'kaelen', 'pain', 'grab', 'Huwag mong sayangin ang buhay na ibinibigay niya sa iyo, Kaelen! Tingnan mo ang itaas... babagsak na ang buong dambana!', 'Do not waste the life he is giving you, Kaelen! Look up... the whole shrine is about to fall!', 'Shouted, because gentle would not reach him.'],
      ['vane', 'soren', 'pain', 'command', 'Hayaan na ninyo ang matanda at ang panday! Mang-aawit ng Kaluluwa ang batang babae. Mas mahalaga siya sa Punong-Inkisisyon kaysa sa kahit anong bato! Kunin siya, Soren!', 'Leave the old man and the smith! The girl is a Soul-Singer. She is worth more to the High Inquisition than any stone! Take her, Soren!', 'Half mad with pain, and still greedy.'],
    ], { as: { tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e4_s03_lira_02', [
      ['kaelen', 'soren', 'shout', 'reach', 'SOREN!! Ibalik mo si Lira!! Ako na lang ang kunin mo!!', 'SOREN!! Give Lira back to me!! Take me instead of her!!', 'Climbing broken stone with bleeding hands.'],
      ['soren', 'kaelen', 'cold', 'idle_breathe', 'Kung gusto mo siyang bawiin, Kaelen... mabuhay ka, at hanapin mo ako sa Kabisera ng Orden!', 'If you want her back, Kaelen... live, and find me in the Capital of the Order!', 'An order that is really a plea.'],
    ]),
    m('a1e5_s04_kaelen_01', [
      ['tala', 'kaelen', 'pain', 'grab', 'Kaelen, gumising ka! Wala na sila sa itaas. At kapag hindi pa tayo pumasok sa lagusan ngayon, malilibing tayo nang buhay, at walang magliligtas kay Lira!', 'Kaelen, wake up! They are gone. If we don\'t enter the passage now, we will be buried alive, and no one will save Lira!', 'Hauling him back by the shoulder.'],
      ['daki', 'kaelen', 'warm', 'kneel_exhausted', 'Tama ang prinsesa, Kaelen... huminahon ang puso mo!', 'The princess is right, Kaelen... let your heart be calm!', 'A teacher\'s voice, with hardly any breath behind it.'],
      ['kaelen', 'daki', 'pain', 'kneel', 'Ama! Kumapit kayo sa balikat ko. Bubuhatin ko kayo palabas sa ilog!', 'Father! Hold on to my shoulder. I will carry you out to the river!', 'Refusing to see the wound.'],
      ['daki', 'kaelen', 'warm', 'kneel_exhausted', 'Hindi na aabot sa ilog ang matandang ito, anak... at kung walang maiiwan dito para isara ang lagusan, dadaganan kayo ng buong bundok.', 'This old smith will not make it to the river, son... and if no one stays to wall off this passage, the whole mountain will fall on you.', 'Gentle. He decided this long ago.'],
    ], { as: { daki: { tl: 'Amang Daki', en: 'Father Daki' } }, score: 'farewell', wear: { daki: ['general', 'wound'], kaelen: ['brand', 'ribbon', 'bagaBack'] }, set: { statueAt: undefined } }),
    m('a1e5_s04_daki_01', [
      ['kaelen', 'daki', 'pain', 'kneel', 'Huwag po kayong magsalita nang ganyan, Ama! Sino na po ang magtuturo sa akin sa pandayan?!', 'Don\'t talk like that, Father! Who will teach me at the forge when you are gone?!', 'Bargaining, crying openly.'],
      ['daki', 'kaelen', 'warm', 'kneel_exhausted', 'Naituro ko na sa iyo ang lahat ng alam ko sa bakal... at labinlimang taon kang naging mabuting anak sa akin. Higit pa iyon sa hiningi ko.', 'I have passed on to you all I know of steel... and more than that, for fifteen years you have been a good son to me.', 'Slowly. He wants every word to be kept.'],
      ['daki', 'kaelen', 'pain', 'kneel_exhausted', 'Makinig kayong dalawa, Kaelen, Prinsesa Tala. Malaking kasinungalingan ang sinasabi nila kung bakit nawasak ang Karimlan.', 'Listen, both of you, Kaelen, Princess Tala. The fall of Karimlan was one great lie.', 'Urgent now. Time is going.'],
    ], { as: { daki: { tl: 'Amang Daki', en: 'Father Daki' } }, score: 'farewell', wear: { daki: ['general', 'wound'], kaelen: ['brand', 'ribbon', 'bagaBack'] }, set: { statueAt: undefined } }),
    m('a1e4_s03_daki_01', [
      ['daki', 'tala', 'shout', 'kneel_exhausted', 'Bantayan mo siya, Prinsesa Tala! Siya ang huling pag-asa ng Kalayaan!', 'Watch over him, Princess Tala! He is the last hope of Kalayaan!', 'Pushing his son into her arms with the last of his strength.'],
    ], { as: { daki: { tl: 'Amang Daki', en: 'Father Daki' } }, score: 'farewell', wear: { daki: ['general', 'wound'], kaelen: ['brand', 'ribbon', 'bagaBack'] }, set: { statueAt: undefined } }),
  ],
  a1e6: [
    m('a1e6_s01_tala_01', [
      ['tala', 'kaelen', 'shock', 'reachUp', 'Bumibigay na rin ang bubong ng lagusang ito! Kailangan na nating tumalon sa ilog sa ibaba!', 'The roof of this passage is giving way too! We have to jump into the river below!', 'Urgent, looking up.'],
      ['kaelen', 'tala', 'cold', 'idle_breathe', 'Tama ka. Hindi ako pwedeng mamatay rito.', 'You\'re right. I can\'t die here.', 'He gets up. That is all, and it costs him everything.'],
    ], { as: { tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e6_s02_tala_01', [
      ['kaelen', 'tala', 'sad', 'rest', 'Ang buong gitnang bahagi ng Bantay-Bato... gumuho kasama ng dambana.', 'The whole middle of Bantay-Bato... it fell together with the shrine.', 'Hollow.'],
    ], { as: { tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e6_s02_tala_02', [
      ['kaelen', 'tala', 'cold', 'idle', 'Hintayin mo ako, Lira. Kahit saan ka pa nila itago, susundan kita.', 'Wait for me, Lira. Whatever corner of Kalayaan they hide you in, I will follow you.', 'To the shrinking ship.'],
    ], { as: { tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e6_s02_kaelen_02', [
      ['tala', 'kaelen', 'sad', 'reach', 'Kaelen? Ano\'ng nangyayari sa iyo? Kumikirot na naman ba ang bato sa dibdib mo?', 'Kaelen? What is happening to you? Is the stone in your chest hurting again?', 'A hand halfway to his shoulder.'],
      ['kaelen', 'tala', 'neutral', 'rest', 'Wala ito. Pagod lang siguro sa laban kanina. Kailangan na nating umakyat sa lumang daan sa gubat.', 'It is nothing. Only tired from the fight. We need to climb the old forest road.', 'He hides it, as he always hides it.'],
      ['tala', 'kaelen', 'shock', 'idle_breathe', 'Ang Punong-Plota ng Apoy-Bayan! Dumating na ang mga barkong-pandigma ng ama ko para isara ang buong hangganan!', 'The main fleet of Apoy-Bayan! My father\'s warships have come to close the whole border!', 'Looking up sharply.'],
      ['tala', 'kaelen', 'cold', 'idle_breathe', 'Dito tayo sa likod ng mga bato, Kaelen. Oras na para sabihin ko sa iyo ang lahat ng nalalaman ko.', 'Here, behind the rocks, Kaelen. It is time I told you everything I know.', 'Decided.'],
    ], { home: true, as: { tala: { tl: '"Alya"', en: '"Alya"' } } }),
    m('a1e6_s03_kaelen_01', [
      ['kaelen', 'kaelen', 'closed', 'kneel', 'Paalam, Tandang Daki... Punong-Heneral Dakila. Hindi ko sasayangin ang buhay na binili ninyo ng dugo ninyo.', 'Farewell, Old Daki... Grand General Dakila. I will not waste the life you bought with your blood.', 'THOUGHT Forehead to the stones.'],
    ]),
    m('a1e4_s04_tala_03', [
      ['kaelen', 'tala', 'cold', 'idle_breathe', 'At hawak na nila ngayon si Lira. Sabi ni Soren, hanapin ko siya sa Kabisera ng Orden. Pupunta ako roon ngayon din.', 'And now the Pale Scale has Lira. Soren told me to find him in the Capital of the Order. I will go there right now and take my sister back.', 'Already turning to leave.'],
      ['tala', 'kaelen', 'angry', 'reach', 'At ano ang gagawin mo pagdating mo roon? Susugod ka mag-isa, habang dumudugo ang ilong mo tuwing gagamitin mo ang Bato ng Karimlan?!', 'And what will you do when you get there? Charge in alone, with your nose bleeding every time you use the Stone of Karimlan?!', 'Sharp because she is frightened for him.'],
      ['tala', 'kaelen', 'neutral', 'idle_breathe', 'Hindi iisa ang kuta ng Puting Kaliskis. Nakakalat sa buong kontinente ang mga bilangguan nila. At hindi mo pa kayang kontrolin ang bato sa dibdib mo.', 'The Pale Scale does not keep to one fortress. Their prisons are scattered across the continent. And you don\'t yet know how to control the sixth stone in your chest.', 'Reasoned, slower.'],
      ['tala', 'kaelen', 'neutral', 'idle_breathe', 'May iisang lugar lang kung saan nagtatagpo ang lahat ng ulat-paniktik ng limang kaharian, at kung saan nakatago ang mga sinaunang aklat tungkol sa mahika: ang Lumulutang na Akademya ng Alapaap.', 'There is only one place where the spy reports of all five kingdoms meet, and where the ancient books of magic are kept: the Floating Academy of Alapaap.', 'Laying it out like a map.'],
      ['kaelen', 'tala', 'neutral', 'idle_breathe', 'Nandoon din ba sa Alapaap ang prinsesa ng Lulan-Tubig na binanggit ni Ama bago siya mamatay?', 'Is the princess of Lulan-Tubig, the one Father named before he died, in Alapaap too?', 'His father\'s last words, handled with care.'],
      ['tala', 'kaelen', 'neutral', 'idle_breathe', 'Oo. Sa susunod na linggo ay magsisimula na ang Limang-Taong Pagtitipon. Darating doon si Prinsesa Mayari ng Tubig, pati na ang mga tagapagmana ng Hangin, Lupa, at Gubat.', 'Yes. Next week the Five-Year Gathering begins. Princess Mayari of Water will be there, and the heirs of Wind, Earth, and Forest.', 'Seeing the plan form in him.'],
      ['kaelen', 'tala', 'cold', 'crossed', 'Para lang sa mga maharlika at piling salamangkero ang Alapaap. Paano makakapasok doon ang isang panday na may itinatagong ipinagbabawal na bato?', 'Alapaap is only for nobles and chosen mages. How would a humble smith hiding a forbidden stone get in?', 'A fair question.'],
      ['tala', 'kaelen', 'smirk', 'idle_breathe', 'Bawat maharlikang kalahok sa Pagtitipon ay may karapatang magsama ng isang pansariling panday-sandata at tagapagbantay.', 'Every noble who takes part may bring a personal weaponsmith and guard.', 'She has been waiting to say it.'],
      ['tala', 'kaelen', 'neutral', 'offer', 'Makipagkasundo ka sa akin, Kaelen. Magpanggap ka bilang aking pansariling panday, at tulungan mo akong tuklasin ang lihim na binuwisan ng buhay ni Heneral Dakila.', 'Make a pact with me, Kaelen. Pose as my personal smith, and help me uncover the secret General Dakila gave his life for.', 'An open hand between equals.'],
      ['tala', 'kaelen', 'neutral', 'offer', 'Bilang kapalit, gagamitin ko ang buong kapangyarihan ko bilang Prinsesa para itago ang pagkakakilanlan mo, turuan kang kontrolin ang Soul-Cradle mo, at hanapin kung saang bilangguan dinala ni Soren si Lira!', 'In return, I will use all my power as Princess to hide who you are, teach you to control your Soul-Cradle, and find which prison Soren took Lira to!', 'Every word meant.'],
      ['kaelen', 'tala', 'cold', 'idle_breathe', 'Kapag nalaman ng iyong amang Emperador na itinatago mo ang huling supling ng Karimlan, ituturing ka ring traydor ng sarili mong kaharian, Tala. Handa ka bang itaya ang korona mo?', 'If your father the Emperor learns you are hiding the last child of Karimlan, your own kingdom will call you a traitor too, Tala. Are you ready to stake your crown?', 'Testing the steel.'],
      ['tala', 'kaelen', 'cold', 'command', 'Kung ang koronang iyon ay binuo sa ibabaw ng kasinungalingan at pagtataksil... ako mismo ang tutunaw nito at magpapanday ng bago!', 'If that crown was built on lies and betrayal... I will melt it down myself and forge a new one!', 'The line she will be remembered for.'],
      ['kaelen', 'tala', 'cold', 'loom', 'Hindi ako luluhod sa iyo na parang alipin, Prinsesa Tala... pero bilang kasangga mo, pangako ko sa iyo ang talim na ito.', 'I will not kneel to you as a servant, Princess Tala... but as your ally, I pledge you this blade.', 'He draws himself up. An equal.'],
    ]),
    m('a1e6_s03_tala_02', [
      ['tala', 'kaelen', 'warm', 'idle_breathe', 'Tawagin mo na lang akong Tala kapag tayong dalawa lang, Kaelen. Masakit sa tainga ang Kamahalan kapag galing sa iyo.', 'Just call me Tala when it is only the two of us, Kaelen. "Your Highness" hurts my ears when it comes from you.', 'Nose wrinkled. The air loosens.'],
      ['kaelen', 'tala', 'warm', 'idle_breathe', 'Masusunod... Tala.', 'As you wish... Tala.', 'Almost a smile.'],
    ]),
    m('a1e6_s04_tala_02', [
      ['kaelen', 'kaelen', 'closed', 'kneel', 'Isabay ang paghinga sa tibok ng bakal... ibalik ang lakas sa loob ng selyo...', 'Match the breath to the beat of the steel... bring the power back inside the seal...', 'THOUGHT Slow, in rhythm.'],
    ]),
    m('a1e6_s04_kaelen_01', [
      ['tala', 'kaelen', 'neutral', 'rest', 'Pansamantalang selyo pa lang iyan. Sa Alapaap, pag-aaralan natin kung paano mo iyan gagamitin sa laban nang hindi nasisira ang katawan mo.', 'That is only a temporary seal. In Alapaap, we will study how you can use it in battle without destroying your body.', 'Pleased, and hiding it.'],
    ]),
    m('a1e6_s05_tala_02', [
      ['kaelen', 'tala', 'neutral', 'idle_breathe', 'Oo. Laging sinasabi ni Ama noon, wala raw magandang makikita sa labas ng bundok namin... ngayon, naiintindihan ko na kung bakit.', 'Yes. Father always said there was nothing worth seeing outside our mountain... now I understand why he kept me there.', 'Fond, and sore.'],
      ['tala', 'kaelen', 'sad', 'idle_breathe', 'Hindi magiging madali sa Alapaap, Kaelen. Mababa ang tingin ng mga maharlika roon sa mga galing sa hangganan. Lalo na ang kuya kong si Prinsipe Dayaw.', 'What you will face in Alapaap is not easy, Kaelen. The nobles there look down on people from the border, above all my brother, Prince Dayaw.', 'Honest warning.'],
    ]),
    m('a1e6_s05_kaelen_01', [
      ['tala', 'kaelen', 'neutral', 'offer', 'Siya si Kaelen, ang aking bagong panday-sandata para sa Pagtitipon. Huwag ninyo siyang abalahin.', 'This is Kaelen, my new weaponsmith for the Gathering. Do not trouble him.', 'To the gate guards. Princess voice, effortless.'],
    ]),
    m('a1e4_s07_kaelen_01', [
      ['kaelen', 'kaelen', 'cold', 'rest', 'Pero ngayon, bitbit ko sa likod ko ang kasalanan at pag-asa ng anim na kaharian.', 'But now I carry on my back the sin and the hope of six kingdoms.', 'THOUGHT The green ribbon moves on his wrist.'],
      ['tala', 'kaelen', 'warm', 'reach', 'Kaelen! Halika sa unahan ng barko! Tingnan mo ang nasa kabila ng mga ulap!', 'Kaelen! Come to the front of the ship! Look what is beyond the clouds!', 'Delight she forgets to hide.'],
      ['kaelen', 'tala', 'warm', 'idle_breathe', 'Nandiyan na ako, Tala.', 'I\'m coming, Tala.', 'He turns his back on the mountain.'],
      ['tala', 'kaelen', 'warm', 'idle_breathe', 'Masdan mo ang puso ng Kalayaan, Kaelen...', 'Behold the heart of Kalayaan, Kaelen...', 'Hushed.'],
      ['kaelen', 'tala', 'shock', 'idle_breathe', 'Ang Lungsod sa Ibabaw ng Langit.', 'The City Above the Sky.', 'No breath left for more.'],
    ]),
  ],
  // ================================================================ ARC 2
};
