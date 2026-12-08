// Голосовой пакет (Higgsfield Seed Audio + локальный Qwen3-TTS). Собран audio/build_pack.py из audio/lines.json.
window.RL = window.RL || {};
RL.voicePack = {
 "lines": {
  "это городок почему здесь в каждом доме живет своя загадка куда пойдем сегодня": {
   "file": "audio/vo/g_map.mp3",
   "who": "narrator",
   "id": "g_map",
   "gain": 0.55
  },
  "этот домик пока закрыт откроем его в следующий раз": {
   "file": "audio/vo/g_locked.mp3",
   "who": "narrator",
   "id": "g_locked",
   "gain": 0.61
  },
  "ура я была права": {
   "file": "audio/vo/g_cheer_asya.mp3",
   "who": "asya",
   "id": "g_cheer_asya",
   "gain": 0.48
  },
  "ура я угадал": {
   "file": "audio/vo/g_cheer_tim.mp3",
   "who": "tim",
   "id": "g_cheer_tim",
   "gain": 0.5
  },
  "дом тепла наступила зима и на замерзшем озере совсем озяб наш робик": {
   "file": "audio/vo/h_narr.mp3",
   "who": "narrator",
   "id": "h_narr",
   "gain": 0.57
  },
  "брр я замерз где бы мне погреться": {
   "file": "audio/vo/h_intro.mp3",
   "who": "robik",
   "id": "h_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "ася и тим спорят а вы как думаете": {
   "file": "audio/vo/h_guess.mp3",
   "who": "robik",
   "id": "h_guess",
   "fx": "robotC",
   "gain": 0.71
  },
  "погрейся в ладошках они теплые": {
   "file": "audio/vo/h_asya.mp3",
   "who": "asya",
   "id": "h_asya",
   "gain": 0.46
  },
  "лучше в воде стакан стоял на солнце": {
   "file": "audio/vo/h_tim.mp3",
   "who": "tim",
   "id": "h_tim",
   "gain": 0.63
  },
  "возьми меня в ладошки и подержи": {
   "file": "audio/vo/h_c_hand.mp3",
   "who": "robik",
   "id": "h_c_hand",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь опусти зонд в стакан с водой": {
   "file": "audio/vo/h_c_water.mp3",
   "who": "robik",
   "id": "h_c_water",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой как тепло": {
   "file": "audio/vo/h_r_up.mp3",
   "who": "robik",
   "id": "h_r_up",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой холодно": {
   "file": "audio/vo/h_r_down.mp3",
   "who": "robik",
   "id": "h_r_down",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил ладошка": {
   "file": "audio/vo/h_rec_hand.mp3",
   "who": "robik",
   "id": "h_rec_hand",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил вода": {
   "file": "audio/vo/h_rec_water.mp3",
   "who": "robik",
   "id": "h_rec_water",
   "fx": "robotC",
   "gain": 0.7
  },
  "права ася ладошки теплее а тим молодец что предложил проверить": {
   "file": "audio/vo/h_win_hand.mp3",
   "who": "robik",
   "id": "h_win_hand",
   "fx": "robotC",
   "gain": 0.68
  },
  "прав тим вода на солнце нагрелась сильнее ладошек вот это открытие": {
   "file": "audio/vo/h_win_water.mp3",
   "who": "robik",
   "id": "h_win_water",
   "fx": "robotC",
   "gain": 0.71
  },
  "одинаково вот это открытие правы оба": {
   "file": "audio/vo/h_tie.mp3",
   "who": "robik",
   "id": "h_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "помогите мне растопить лед грейте меня ладошками по очереди": {
   "file": "audio/vo/h_game.mp3",
   "who": "robik",
   "id": "h_game",
   "fx": "robotC",
   "gain": 0.7
  },
  "ура льдинка растаяла передайте меня следующему": {
   "file": "audio/vo/h_g_melt.mp3",
   "who": "robik",
   "id": "h_g_melt",
   "fx": "robotC",
   "gain": 0.71
  },
  "тур второй грейте меня": {
   "file": "audio/vo/h_g_round2.mp3",
   "who": "robik",
   "id": "h_g_round2",
   "fx": "robotC",
   "gain": 0.72
  },
  "тур третий грейте меня": {
   "file": "audio/vo/h_g_round3.mp3",
   "who": "robik",
   "id": "h_g_round3",
   "fx": "robotC",
   "gain": 0.71
  },
  "ура весь лед растаял спасибо мне тепло": {
   "file": "audio/vo/h_g_done.mp3",
   "who": "robik",
   "id": "h_g_done",
   "fx": "robotC",
   "gain": 0.72
  },
  "мы узнали ладошки теплые и это можно измерить наклейка огонек в альбом группы": {
   "file": "audio/vo/h_sticker.mp3",
   "who": "robik",
   "id": "h_sticker",
   "fx": "robotC",
   "gain": 0.71
  },
  "башня звуков наступила ночь и в домике сов все сладко спят": {
   "file": "audio/vo/s_narr.mp3",
   "who": "narrator",
   "id": "s_narr",
   "gain": 0.64
  },
  "тсс в домике сов спит малыш а мне нужно пройти мимо за печеньем как сделать будильник потише": {
   "file": "audio/vo/s_intro.mp3",
   "who": "robik",
   "id": "s_intro",
   "fx": "robotC",
   "gain": 0.73
  },
  "чем накрыть будильник чтобы стало тише всего": {
   "file": "audio/vo/s_guess.mp3",
   "who": "robik",
   "id": "s_guess",
   "fx": "robotC",
   "gain": 0.72
  },
  "шарф толстый значит лучше": {
   "file": "audio/vo/s_tim.mp3",
   "who": "tim",
   "id": "s_tim",
   "gain": 0.72
  },
  "пупырка она же мягкая": {
   "file": "audio/vo/s_asya.mp3",
   "who": "asya",
   "id": "s_asya",
   "gain": 0.71
  },
  "а может газета": {
   "file": "audio/vo/s_paper.mp3",
   "who": "robik",
   "id": "s_paper",
   "fx": "robotC",
   "gain": 0.71
  },
  "сначала послушаем открытый будильник": {
   "file": "audio/vo/s_c_open.mp3",
   "who": "robik",
   "id": "s_c_open",
   "fx": "robotC",
   "gain": 0.71
  },
  "накройте коробку шарфом держите меня на одном месте": {
   "file": "audio/vo/s_c_scarf.mp3",
   "who": "robik",
   "id": "s_c_scarf",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь накройте пупырчатой пленкой": {
   "file": "audio/vo/s_c_bubble.mp3",
   "who": "robik",
   "id": "s_c_bubble",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь газетой": {
   "file": "audio/vo/s_c_paper.mp3",
   "who": "robik",
   "id": "s_c_paper",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой как громко": {
   "file": "audio/vo/s_r_loud.mp3",
   "who": "robik",
   "id": "s_r_loud",
   "fx": "robotC",
   "gain": 0.7
  },
  "слышу но потише": {
   "file": "audio/vo/s_r_mid.mp3",
   "who": "robik",
   "id": "s_r_mid",
   "fx": "robotC",
   "gain": 0.7
  },
  "тихо тихо": {
   "file": "audio/vo/s_r_quiet.mp3",
   "who": "robik",
   "id": "s_r_quiet",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил без всего": {
   "file": "audio/vo/s_rec_open.mp3",
   "who": "robik",
   "id": "s_rec_open",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил шарф": {
   "file": "audio/vo/s_rec_scarf.mp3",
   "who": "robik",
   "id": "s_rec_scarf",
   "fx": "robotC",
   "gain": 0.66
  },
  "запомнил пленка": {
   "file": "audio/vo/s_rec_bubble.mp3",
   "who": "robik",
   "id": "s_rec_bubble",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил газета": {
   "file": "audio/vo/s_rec_paper.mp3",
   "who": "robik",
   "id": "s_rec_paper",
   "fx": "robotC",
   "gain": 0.71
  },
  "тише всего с шарфом прав тим а ася молодец что спорила так и узнали": {
   "file": "audio/vo/s_win_scarf.mp3",
   "who": "robik",
   "id": "s_win_scarf",
   "fx": "robotC",
   "gain": 0.71
  },
  "тише всего с пленкой права ася вот это открытие": {
   "file": "audio/vo/s_win_bubble.mp3",
   "who": "robik",
   "id": "s_win_bubble",
   "fx": "robotC",
   "gain": 0.71
  },
  "тише всего с газетой никто не угадал вот это открытие": {
   "file": "audio/vo/s_win_paper.mp3",
   "who": "robik",
   "id": "s_win_paper",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково значит оба материала глушат звук хорошо": {
   "file": "audio/vo/s_tie.mp3",
   "who": "robik",
   "id": "s_tie",
   "fx": "robotC",
   "gain": 0.7
  },
  "помогите мне дойти до печенья пока тихо я иду шумно совенок ворочается": {
   "file": "audio/vo/s_game.mp3",
   "who": "robik",
   "id": "s_game",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой совенок проснулся баю бай малыш давайте еще тише": {
   "file": "audio/vo/s_g_wake.mp3",
   "who": "robik",
   "id": "s_g_wake",
   "fx": "robotC",
   "gain": 0.71
  },
  "ура печенье совенок снова сладко спит": {
   "file": "audio/vo/s_g_done1.mp3",
   "who": "robik",
   "id": "s_g_done1",
   "fx": "robotC",
   "gain": 0.71
  },
  "ура печенье и никто не проснулся": {
   "file": "audio/vo/s_g_done0.mp3",
   "who": "robik",
   "id": "s_g_done0",
   "fx": "robotC",
   "gain": 0.71
  },
  "мы узнали мягкие и толстые вещи глушат звук наклейка колокольчик в альбом группы": {
   "file": "audio/vo/s_sticker.mp3",
   "who": "robik",
   "id": "s_sticker",
   "fx": "robotC",
   "gain": 0.71
  },
  "маяк света ночью на море опустился туман а маяк погас": {
   "file": "audio/vo/l_narr.mp3",
   "who": "narrator",
   "id": "l_narr",
   "gain": 0.63
  },
  "ой кораблик не видит берега надо зажечь маяк только чем закрыть фонарь от ветра чтобы свет прошел": {
   "file": "audio/vo/l_intro.mp3",
   "who": "robik",
   "id": "l_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "чем закрыть фонарь чтобы света прошло больше всего": {
   "file": "audio/vo/l_guess.mp3",
   "who": "robik",
   "id": "l_guess",
   "fx": "robotC",
   "gain": 0.71
  },
  "стекло оно же прозрачное": {
   "file": "audio/vo/l_asya.mp3",
   "who": "asya",
   "id": "l_asya",
   "gain": 0.84
  },
  "калька тонкая свет пройдет": {
   "file": "audio/vo/l_tim.mp3",
   "who": "tim",
   "id": "l_tim",
   "gain": 0.61
  },
  "а может картон": {
   "file": "audio/vo/l_card.mp3",
   "who": "robik",
   "id": "l_card",
   "fx": "robotC",
   "gain": 0.7
  },
  "сначала посветите фонариком прямо на меня": {
   "file": "audio/vo/l_c_open.mp3",
   "who": "robik",
   "id": "l_c_open",
   "fx": "robotC",
   "gain": 0.71
  },
  "поставьте цветное стекло между фонариком и мной": {
   "file": "audio/vo/l_c_glass.mp3",
   "who": "robik",
   "id": "l_c_glass",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь поставьте кальку": {
   "file": "audio/vo/l_c_paper.mp3",
   "who": "robik",
   "id": "l_c_paper",
   "fx": "robotC",
   "gain": 0.7
  },
  "а теперь картон": {
   "file": "audio/vo/l_c_card.mp3",
   "who": "robik",
   "id": "l_c_card",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой как ярко": {
   "file": "audio/vo/l_r_bright.mp3",
   "who": "robik",
   "id": "l_r_bright",
   "fx": "robotC",
   "gain": 0.71
  },
  "свет пробивается": {
   "file": "audio/vo/l_r_mid.mp3",
   "who": "robik",
   "id": "l_r_mid",
   "fx": "robotC",
   "gain": 0.7
  },
  "темно темно": {
   "file": "audio/vo/l_r_dark.mp3",
   "who": "robik",
   "id": "l_r_dark",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил стекло": {
   "file": "audio/vo/l_rec_glass.mp3",
   "who": "robik",
   "id": "l_rec_glass",
   "fx": "robotC",
   "gain": 0.92
  },
  "запомнил калька": {
   "file": "audio/vo/l_rec_paper.mp3",
   "who": "robik",
   "id": "l_rec_paper",
   "fx": "robotC",
   "gain": 0.82
  },
  "запомнил картон": {
   "file": "audio/vo/l_rec_card.mp3",
   "who": "robik",
   "id": "l_rec_card",
   "fx": "robotC",
   "gain": 0.71
  },
  "больше всего света пропускает стекло права ася а тим молодец что спорил": {
   "file": "audio/vo/l_win_glass.mp3",
   "who": "robik",
   "id": "l_win_glass",
   "fx": "robotC",
   "gain": 0.71
  },
  "больше всего света пропускает калька прав тим вот это открытие": {
   "file": "audio/vo/l_win_paper.mp3",
   "who": "robik",
   "id": "l_win_paper",
   "fx": "robotC",
   "gain": 0.74
  },
  "картон пропустил больше всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/l_win_card.mp3",
   "who": "robik",
   "id": "l_win_card",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково оба материала пропускают свет": {
   "file": "audio/vo/l_tie.mp3",
   "who": "robik",
   "id": "l_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "помогите кораблику доплыть до берега мигайте фонариком включили выключили каждая вспышка шаг кораблика": {
   "file": "audio/vo/l_game.mp3",
   "who": "robik",
   "id": "l_game",
   "fx": "robotC",
   "gain": 0.71
  },
  "ура кораблик в гавани маяк снова светит": {
   "file": "audio/vo/l_g_done.mp3",
   "who": "robik",
   "id": "l_g_done",
   "fx": "robotC",
   "gain": 0.7
  },
  "мы узнали прозрачные вещи пропускают свет а плотные нет наклейка лучик в альбом группы": {
   "file": "audio/vo/l_sticker.mp3",
   "who": "robik",
   "id": "l_sticker",
   "fx": "robotC",
   "gain": 0.71
  },
  "метеостанция уже много дней нет дождя и цветы в саду совсем завяли": {
   "file": "audio/vo/w_narr.mp3",
   "who": "narrator",
   "id": "w_narr",
   "gain": 0.59
  },
  "жарко цветам нужен дождик а дождь это вода в воздухе давайте найдем где она прячется": {
   "file": "audio/vo/w_intro.mp3",
   "who": "robik",
   "id": "w_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "где в воздухе больше всего невидимой воды": {
   "file": "audio/vo/w_guess.mp3",
   "who": "robik",
   "id": "w_guess",
   "fx": "robotC",
   "gain": 0.71
  },
  "у мокрой губки она же мокрая": {
   "file": "audio/vo/w_asya.mp3",
   "who": "asya",
   "id": "w_asya",
   "gain": 0.59
  },
  "в дыхании зимой оно как пар": {
   "file": "audio/vo/w_tim.mp3",
   "who": "tim",
   "id": "w_tim",
   "gain": 0.69
  },
  "а может у полотенца": {
   "file": "audio/vo/w_towel.mp3",
   "who": "robik",
   "id": "w_towel",
   "fx": "robotC",
   "gain": 0.7
  },
  "сначала послушаем обычный воздух": {
   "file": "audio/vo/w_c_air.mp3",
   "who": "robik",
   "id": "w_c_air",
   "fx": "robotC",
   "gain": 0.71
  },
  "поднесите меня к сухому полотенцу": {
   "file": "audio/vo/w_c_towel.mp3",
   "who": "robik",
   "id": "w_c_towel",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь к мокрой губке": {
   "file": "audio/vo/w_c_sponge.mp3",
   "who": "robik",
   "id": "w_c_sponge",
   "fx": "robotC",
   "gain": 0.71
  },
  "подышите на меня ха а а": {
   "file": "audio/vo/w_c_breath.mp3",
   "who": "robik",
   "id": "w_c_breath",
   "fx": "robotC",
   "gain": 0.71
  },
  "ой сыро капельки": {
   "file": "audio/vo/w_r_wet.mp3",
   "who": "robik",
   "id": "w_r_wet",
   "fx": "robotC",
   "gain": 0.7
  },
  "чуть влажно": {
   "file": "audio/vo/w_r_mid.mp3",
   "who": "robik",
   "id": "w_r_mid",
   "fx": "robotC",
   "gain": 0.71
  },
  "сухо сухо": {
   "file": "audio/vo/w_r_dry.mp3",
   "who": "robik",
   "id": "w_r_dry",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил воздух": {
   "file": "audio/vo/w_rec_air.mp3",
   "who": "robik",
   "id": "w_rec_air",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил полотенце": {
   "file": "audio/vo/w_rec_towel.mp3",
   "who": "robik",
   "id": "w_rec_towel",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил губка": {
   "file": "audio/vo/w_rec_sponge.mp3",
   "who": "robik",
   "id": "w_rec_sponge",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил дыхание": {
   "file": "audio/vo/w_rec_breath.mp3",
   "who": "robik",
   "id": "w_rec_breath",
   "fx": "robotC",
   "gain": 0.7
  },
  "больше всего воды в дыхании прав тим а ася молодец что спорила": {
   "file": "audio/vo/w_win_breath.mp3",
   "who": "robik",
   "id": "w_win_breath",
   "fx": "robotC",
   "gain": 0.71
  },
  "больше всего воды у мокрой губки права ася вот это открытие": {
   "file": "audio/vo/w_win_sponge.mp3",
   "who": "robik",
   "id": "w_win_sponge",
   "fx": "robotC",
   "gain": 0.71
  },
  "у сухого полотенца больше всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/w_win_towel.mp3",
   "who": "robik",
   "id": "w_win_towel",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково вода прячется и там и там": {
   "file": "audio/vo/w_tie.mp3",
   "who": "robik",
   "id": "w_tie",
   "fx": "robotC",
   "gain": 0.7
  },
  "помогите вырастить тучку дышите на меня по очереди ха а а когда тучка вырастет польется дождик": {
   "file": "audio/vo/w_game.mp3",
   "who": "robik",
   "id": "w_game",
   "fx": "robotC",
   "gain": 0.71
  },
  "дождик цветок расцвел передайте меня следующему": {
   "file": "audio/vo/w_g_next.mp3",
   "who": "robik",
   "id": "w_g_next",
   "fx": "robotC",
   "gain": 0.71
  },
  "тур второй дышите на меня": {
   "file": "audio/vo/w_g_round2.mp3",
   "who": "robik",
   "id": "w_g_round2",
   "fx": "robotC",
   "gain": 0.7
  },
  "тур третий дышите на меня": {
   "file": "audio/vo/w_g_round3.mp3",
   "who": "robik",
   "id": "w_g_round3",
   "fx": "robotC",
   "gain": 0.7
  },
  "ура все цветы расцвели спасибо за дождик": {
   "file": "audio/vo/w_g_done.mp3",
   "who": "robik",
   "id": "w_g_done",
   "fx": "robotC",
   "gain": 0.71
  },
  "мы узнали вода прячется в воздухе а больше всего ее в нашем дыхании наклейка капелька в альбом группы": {
   "file": "audio/vo/w_sticker.mp3",
   "who": "robik",
   "id": "w_sticker",
   "fx": "robotC",
   "gain": 0.72
  },
  "дом тепла к робику пришел в гости котенок он замерз на улице и ищет где улечься": {
   "file": "audio/vo/heat2_narr.mp3",
   "who": "narrator",
   "id": "heat2_narr",
   "gain": 0.6
  },
  "давайте найдем котенку самое теплое место в комнате я буду градусником": {
   "file": "audio/vo/heat2_intro.mp3",
   "who": "robik",
   "id": "heat2_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "где в комнате теплее всего": {
   "file": "audio/vo/heat2_guess.mp3",
   "who": "robik",
   "id": "heat2_guess",
   "fx": "robotC",
   "gain": 0.71
  },
  "у окна там солнышко светит": {
   "file": "audio/vo/heat2_opt_window.mp3",
   "who": "asya",
   "id": "heat2_opt_window",
   "gain": 0.58
  },
  "у батареи она же греет": {
   "file": "audio/vo/heat2_opt_radiator.mp3",
   "who": "tim",
   "id": "heat2_opt_radiator",
   "gain": 0.51
  },
  "а может на полу на ковре": {
   "file": "audio/vo/heat2_opt_floor.mp3",
   "who": "robik",
   "id": "heat2_opt_floor",
   "fx": "robotC",
   "gain": 0.73
  },
  "сначала положите меня на стол это обычная комната": {
   "file": "audio/vo/heat2_c_table.mp3",
   "who": "robik",
   "id": "heat2_c_table",
   "fx": "robotC",
   "gain": 0.73
  },
  "запомнил стол": {
   "file": "audio/vo/heat2_m_table.mp3",
   "who": "robik",
   "id": "heat2_m_table",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь положите меня у окна на подоконник": {
   "file": "audio/vo/heat2_c_window.mp3",
   "who": "robik",
   "id": "heat2_c_window",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил окно": {
   "file": "audio/vo/heat2_m_window.mp3",
   "who": "robik",
   "id": "heat2_m_window",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь рядом с батареей только саму батарею не трогайте": {
   "file": "audio/vo/heat2_c_radiator.mp3",
   "who": "robik",
   "id": "heat2_c_radiator",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил батарея": {
   "file": "audio/vo/heat2_m_radiator.mp3",
   "who": "robik",
   "id": "heat2_m_radiator",
   "fx": "robotC",
   "gain": 0.71
  },
  "и последнее место пол": {
   "file": "audio/vo/heat2_c_floor.mp3",
   "who": "robik",
   "id": "heat2_c_floor",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил пол": {
   "file": "audio/vo/heat2_m_floor.mp3",
   "who": "robik",
   "id": "heat2_m_floor",
   "fx": "robotC",
   "gain": 0.71
  },
  "теплее всего у батареи прав тим а алиса молодец что спорила": {
   "file": "audio/vo/heat2_win_radiator.mp3",
   "who": "robik",
   "id": "heat2_win_radiator",
   "fx": "robotC",
   "gain": 0.63
  },
  "теплее всего у окна права алиса вот это да": {
   "file": "audio/vo/heat2_win_window.mp3",
   "who": "robik",
   "id": "heat2_win_window",
   "fx": "robotC",
   "gain": 0.63
  },
  "теплее всего на полу вот это открытие может там теплый пол": {
   "file": "audio/vo/heat2_win_floor.mp3",
   "who": "robik",
   "id": "heat2_win_floor",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково везде почти одна и та же температура": {
   "file": "audio/vo/heat2_tie.mp3",
   "who": "robik",
   "id": "heat2_tie",
   "fx": "robotC",
   "gain": 0.7
  },
  "котенок замерз согрейте меня ладошками я буду грелкой": {
   "file": "audio/vo/heat2_game.mp3",
   "who": "robik",
   "id": "heat2_game",
   "fx": "robotC",
   "gain": 0.78
  },
  "мы узнали термометр показывает где теплее а где прохладнее наклейка огонек в альбом группы": {
   "file": "audio/vo/heat2_sticker.mp3",
   "who": "robik",
   "id": "heat2_sticker",
   "fx": "robotC",
   "gain": 0.66
  },
  "давайте найдем самое светлое место я умею мерить свет": {
   "file": "audio/vo/light2_intro.mp3",
   "who": "robik",
   "id": "light2_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "где в комнате светлее всего": {
   "file": "audio/vo/light2_guess.mp3",
   "who": "robik",
   "id": "light2_guess",
   "fx": "robotC",
   "gain": 0.7
  },
  "у окна там солнышко": {
   "file": "audio/vo/light2_opt_window.mp3",
   "who": "asya",
   "id": "light2_opt_window",
   "gain": 0.89
  },
  "под лампой она яркая": {
   "file": "audio/vo/light2_opt_lamp.mp3",
   "who": "tim",
   "id": "light2_opt_lamp",
   "gain": 0.67
  },
  "а может в углу": {
   "file": "audio/vo/light2_opt_corner.mp3",
   "who": "robik",
   "id": "light2_opt_corner",
   "fx": "robotC",
   "gain": 0.71
  },
  "положите меня на подоконник": {
   "file": "audio/vo/light2_c_window.mp3",
   "who": "robik",
   "id": "light2_c_window",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь под лампу": {
   "file": "audio/vo/light2_c_lamp.mp3",
   "who": "robik",
   "id": "light2_c_lamp",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил лампа": {
   "file": "audio/vo/light2_m_lamp.mp3",
   "who": "robik",
   "id": "light2_m_lamp",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь в угол комнаты": {
   "file": "audio/vo/light2_c_corner.mp3",
   "who": "robik",
   "id": "light2_c_corner",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил угол": {
   "file": "audio/vo/light2_m_corner.mp3",
   "who": "robik",
   "id": "light2_m_corner",
   "fx": "robotC",
   "gain": 0.71
  },
  "и последнее спрячьте меня под стол": {
   "file": "audio/vo/light2_c_under.mp3",
   "who": "robik",
   "id": "light2_c_under",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил под столом": {
   "file": "audio/vo/light2_m_under.mp3",
   "who": "robik",
   "id": "light2_m_under",
   "fx": "robotC",
   "gain": 0.71
  },
  "светлее всего у окна права алиса вот это да": {
   "file": "audio/vo/light2_win_window.mp3",
   "who": "robik",
   "id": "light2_win_window",
   "fx": "robotC",
   "gain": 0.66
  },
  "светлее всего под лампой прав тим вот где читать книжку": {
   "file": "audio/vo/light2_win_lamp.mp3",
   "who": "robik",
   "id": "light2_win_lamp",
   "fx": "robotC",
   "gain": 0.73
  },
  "светлее всего в углу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/light2_win_corner.mp3",
   "who": "robik",
   "id": "light2_win_corner",
   "fx": "robotC",
   "gain": 0.71
  },
  "под столом светлее всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/light2_win_under.mp3",
   "who": "robik",
   "id": "light2_win_under",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково читать можно и там и там": {
   "file": "audio/vo/light2_tie.mp3",
   "who": "robik",
   "id": "light2_tie",
   "fx": "robotC",
   "gain": 0.72
  },
  "посветите смотрительнице на книжку двигайте фонарик ближе и дальше не слишком темно и не слишком ярко": {
   "file": "audio/vo/light2_game.mp3",
   "who": "robik",
   "id": "light2_game",
   "fx": "robotC",
   "gain": 0.73
  },
  "мы узнали в комнате есть светлые места и тени и прибор показывает где наклейка лучик в альбом группы": {
   "file": "audio/vo/light2_sticker.mp3",
   "who": "robik",
   "id": "light2_sticker",
   "fx": "robotC",
   "gain": 0.73
  },
  "башня звуков сегодня в башне концерт и робик выбирает кто будет главным барабанщиком": {
   "file": "audio/vo/sound2_narr.mp3",
   "who": "narrator",
   "id": "sound2_narr",
   "gain": 0.57
  },
  "барабанщиком станет самый громкий звук давайте узнаем какой": {
   "file": "audio/vo/sound2_intro.mp3",
   "who": "robik",
   "id": "sound2_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "какой звук будет громче всех": {
   "file": "audio/vo/sound2_guess.mp3",
   "who": "robik",
   "id": "sound2_guess",
   "fx": "robotC",
   "gain": 0.7
  },
  "хлопок он звонкий": {
   "file": "audio/vo/sound2_opt_clap.mp3",
   "who": "asya",
   "id": "sound2_opt_clap",
   "gain": 0.62
  },
  "топот пол прямо дрожит": {
   "file": "audio/vo/sound2_opt_stomp.mp3",
   "who": "tim",
   "id": "sound2_opt_stomp",
   "gain": 0.54
  },
  "а может голос": {
   "file": "audio/vo/sound2_opt_voice.mp3",
   "who": "robik",
   "id": "sound2_opt_voice",
   "fx": "robotC",
   "gain": 0.71
  },
  "сначала пошепчите мне что нибудь": {
   "file": "audio/vo/sound2_c_whisper.mp3",
   "who": "robik",
   "id": "sound2_c_whisper",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил шепот": {
   "file": "audio/vo/sound2_m_whisper.mp3",
   "who": "robik",
   "id": "sound2_m_whisper",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь скажите что нибудь обычным голосом не кричите": {
   "file": "audio/vo/sound2_c_voice.mp3",
   "who": "robik",
   "id": "sound2_c_voice",
   "fx": "robotC",
   "gain": 0.72
  },
  "запомнил голос": {
   "file": "audio/vo/sound2_m_voice.mp3",
   "who": "robik",
   "id": "sound2_m_voice",
   "fx": "robotC",
   "gain": 0.7
  },
  "а теперь похлопайте в ладоши": {
   "file": "audio/vo/sound2_c_clap.mp3",
   "who": "robik",
   "id": "sound2_c_clap",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил хлопок": {
   "file": "audio/vo/sound2_m_clap.mp3",
   "who": "robik",
   "id": "sound2_m_clap",
   "fx": "robotC",
   "gain": 0.7
  },
  "и потопайте ногами": {
   "file": "audio/vo/sound2_c_stomp.mp3",
   "who": "robik",
   "id": "sound2_c_stomp",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил топот": {
   "file": "audio/vo/sound2_m_stomp.mp3",
   "who": "robik",
   "id": "sound2_m_stomp",
   "fx": "robotC",
   "gain": 0.67
  },
  "громче всех хлопок права алиса хлопок будет барабанщиком": {
   "file": "audio/vo/sound2_win_clap.mp3",
   "who": "robik",
   "id": "sound2_win_clap",
   "fx": "robotC",
   "gain": 0.66
  },
  "громче всех топот прав тим топот будет барабанщиком": {
   "file": "audio/vo/sound2_win_stomp.mp3",
   "who": "robik",
   "id": "sound2_win_stomp",
   "fx": "robotC",
   "gain": 0.73
  },
  "громче всех голос вот это открытие будем петь": {
   "file": "audio/vo/sound2_win_voice.mp3",
   "who": "robik",
   "id": "sound2_win_voice",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково будет два барабанщика": {
   "file": "audio/vo/sound2_tie.mp3",
   "who": "robik",
   "id": "sound2_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "шумозавр отстучит на барабане а вы повторите хлопками ровно столько же раз": {
   "file": "audio/vo/sound2_game.mp3",
   "who": "robik",
   "id": "sound2_game",
   "fx": "robotC",
   "gain": 0.8
  },
  "мы узнали звуки бывают тихие и громкие и громкость можно измерить наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound2_sticker.mp3",
   "who": "robik",
   "id": "sound2_sticker",
   "fx": "robotC",
   "gain": 0.71
  },
  "метеостанция робик смотрит на облака и думает откуда в небе столько воды": {
   "file": "audio/vo/weather2_narr.mp3",
   "who": "narrator",
   "id": "weather2_narr",
   "gain": 0.57
  },
  "вода умеет улетать в воздух давайте узнаем откуда она улетает больше всего": {
   "file": "audio/vo/weather2_intro.mp3",
   "who": "robik",
   "id": "weather2_intro",
   "fx": "robotC",
   "gain": 0.7
  },
  "откуда в воздух улетает больше всего воды": {
   "file": "audio/vo/weather2_guess.mp3",
   "who": "robik",
   "id": "weather2_guess",
   "fx": "robotC",
   "gain": 0.71
  },
  "из теплой от чая же идет пар": {
   "file": "audio/vo/weather2_opt_warmcup.mp3",
   "who": "asya",
   "id": "weather2_opt_warmcup",
   "gain": 0.69
  },
  "от цветка мы его только что полили": {
   "file": "audio/vo/weather2_opt_plant.mp3",
   "who": "tim",
   "id": "weather2_opt_plant",
   "gain": 0.62
  },
  "а может из холодной": {
   "file": "audio/vo/weather2_opt_coldcup.mp3",
   "who": "robik",
   "id": "weather2_opt_coldcup",
   "fx": "robotC",
   "gain": 0.7
  },
  "подержите меня над стаканом с холодной водой": {
   "file": "audio/vo/weather2_c_coldcup.mp3",
   "who": "robik",
   "id": "weather2_c_coldcup",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил холодная вода": {
   "file": "audio/vo/weather2_m_coldcup.mp3",
   "who": "robik",
   "id": "weather2_m_coldcup",
   "fx": "robotC",
   "gain": 0.71
  },
  "теперь у политого цветка около листьев": {
   "file": "audio/vo/weather2_c_plant.mp3",
   "who": "robik",
   "id": "weather2_c_plant",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил цветок": {
   "file": "audio/vo/weather2_m_plant.mp3",
   "who": "robik",
   "id": "weather2_m_plant",
   "fx": "robotC",
   "gain": 0.71
  },
  "а теперь над стаканом с теплой водой": {
   "file": "audio/vo/weather2_c_warmcup.mp3",
   "who": "robik",
   "id": "weather2_c_warmcup",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил теплая вода": {
   "file": "audio/vo/weather2_m_warmcup.mp3",
   "who": "robik",
   "id": "weather2_m_warmcup",
   "fx": "robotC",
   "gain": 0.71
  },
  "больше всего воды улетает из теплого стакана права алиса вот это открытие": {
   "file": "audio/vo/weather2_win_warmcup.mp3",
   "who": "robik",
   "id": "weather2_win_warmcup",
   "fx": "robotC",
   "gain": 0.6
  },
  "больше всего воды у цветка прав тим вот это да": {
   "file": "audio/vo/weather2_win_plant.mp3",
   "who": "robik",
   "id": "weather2_win_plant",
   "fx": "robotC",
   "gain": 0.61
  },
  "больше всего воды над холодным стаканом вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/weather2_win_coldcup.mp3",
   "who": "robik",
   "id": "weather2_win_coldcup",
   "fx": "robotC",
   "gain": 0.71
  },
  "почти одинаково вода улетает отовсюду понемножку": {
   "file": "audio/vo/weather2_tie.mp3",
   "who": "robik",
   "id": "weather2_tie",
   "fx": "robotC",
   "gain": 0.7
  },
  "сделаем радугу сначала дышите на меня это дождик потом не дышите и ждите солнышко": {
   "file": "audio/vo/weather2_game.mp3",
   "who": "robik",
   "id": "weather2_game",
   "fx": "robotC",
   "gain": 0.79
  },
  "мы узнали вода улетает в воздух и прибор это замечает наклейка капелька в альбом группы": {
   "file": "audio/vo/weather2_sticker.mp3",
   "who": "robik",
   "id": "weather2_sticker",
   "fx": "robotC",
   "gain": 0.77
  },
  "маяк света смотрительница маяка хочет почитать книжку но не знает где в комнате светлее": {
   "file": "audio/vo/light2_narr.mp3",
   "who": "narrator",
   "id": "light2_narr",
   "gain": 0.62
  },
  "здравствуйте ребята помогите мне найти самое светлое место чтобы читать книжку": {
   "file": "audio/vo/light2_guest0.mp3",
   "who": "keeper",
   "id": "light2_guest0",
   "gain": 0.84
  },
  "р р р я шумозавр обожаю громкие звуки можно я тоже послушаю": {
   "file": "audio/vo/sound2_guest0.mp3",
   "who": "shum",
   "id": "sound2_guest0",
   "gain": 0.94
  },
  "уху у кто это шумит я так сладко спал": {
   "file": "audio/vo/g_owlet_wake.mp3",
   "who": "owlet",
   "id": "g_owlet_wake",
   "gain": 0.54
  },
  "прав тим вода оказалась теплее ладошек вот это открытие": {
   "file": "audio/vo/heat1_win_water.mp3",
   "who": "robik",
   "id": "heat1_win_water",
   "fx": "robotC",
   "gain": 0.75
  },
  "мы узнали тепло можно измерить наклейка огонек в альбом группы": {
   "file": "audio/vo/heat1_sticker.mp3",
   "who": "robik",
   "id": "heat1_sticker",
   "fx": "robotC",
   "gain": 0.63
  },
  "я теплый положите меня к котенку и уберите руки смотрим сколько я продержу тепло": {
   "file": "audio/vo/heat2_g_warm.mp3",
   "who": "robik",
   "id": "heat2_g_warm",
   "fx": "robotC",
   "gain": 0.66
  },
  "теплый теперь накройте меня платочком и уберите руки будет ли дольше": {
   "file": "audio/vo/heat2_g_warm2.mp3",
   "who": "robik",
   "id": "heat2_g_warm2",
   "fx": "robotC",
   "gain": 0.75
  },
  "ой грелка остыла котенок проснулся давайте еще раз но теперь с платочком": {
   "file": "audio/vo/heat2_g_next.mp3",
   "who": "robik",
   "id": "heat2_g_next",
   "fx": "robotC",
   "gain": 0.59
  },
  "грелка снова остыла сравните когда тепло держалось дольше": {
   "file": "audio/vo/heat2_g_done.mp3",
   "who": "robik",
   "id": "heat2_g_done",
   "fx": "robotC",
   "gain": 0.58
  },
  "мы узнали одни вещи пропускают свет лучше другие хуже и это можно измерить наклейка лучик в альбом группы": {
   "file": "audio/vo/light1_sticker.mp3",
   "who": "robik",
   "id": "light1_sticker",
   "fx": "robotC",
   "gain": 0.54
  },
  "темно букв не видно поднесите фонарик ближе": {
   "file": "audio/vo/light2_g_dark.mp3",
   "who": "robik",
   "id": "light2_g_dark",
   "fx": "robotC",
   "gain": 0.59
  },
  "ой слепит отодвиньте фонарик подальше": {
   "file": "audio/vo/light2_g_bright.mp3",
   "who": "robik",
   "id": "light2_g_bright",
   "fx": "robotC",
   "gain": 0.62
  },
  "спасибо ребята я дочитала книжку": {
   "file": "audio/vo/light2_g_done.mp3",
   "who": "keeper",
   "id": "light2_g_done",
   "gain": 0.93
  },
  "ура мы нашли сколько света нужно для чтения": {
   "file": "audio/vo/light2_g_robik.mp3",
   "who": "robik",
   "id": "light2_g_robik",
   "fx": "robotC",
   "gain": 0.64
  },
  "мы узнали разные вещи глушат звук по разному и это можно измерить наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound1_sticker.mp3",
   "who": "robik",
   "id": "sound1_sticker",
   "fx": "robotC",
   "gain": 0.67
  },
  "ваша очередь хлопайте": {
   "file": "audio/vo/sound2_g_turn.mp3",
   "who": "robik",
   "id": "sound2_g_turn",
   "fx": "robotC",
   "gain": 0.7
  },
  "точно как у шумозавра": {
   "file": "audio/vo/sound2_g_ok.mp3",
   "who": "robik",
   "id": "sound2_g_ok",
   "fx": "robotC",
   "gain": 0.69
  },
  "ой не совпало послушайте еще раз": {
   "file": "audio/vo/sound2_g_miss.mp3",
   "who": "robik",
   "id": "sound2_g_miss",
   "fx": "robotC",
   "gain": 0.67
  },
  "ничего попробуем следующий ритм": {
   "file": "audio/vo/sound2_g_skip.mp3",
   "who": "robik",
   "id": "sound2_g_skip",
   "fx": "robotC",
   "gain": 0.66
  },
  "слушайте новый ритм": {
   "file": "audio/vo/sound2_g_listen.mp3",
   "who": "robik",
   "id": "sound2_g_listen",
   "fx": "robotC",
   "gain": 0.63
  },
  "ура вы настоящие барабанщики": {
   "file": "audio/vo/sound2_g_done.mp3",
   "who": "robik",
   "id": "sound2_g_done",
   "fx": "robotC",
   "gain": 0.68
  },
  "здорово постучали в следующий раз получится еще точнее": {
   "file": "audio/vo/sound2_g_end.mp3",
   "who": "robik",
   "id": "sound2_g_end",
   "fx": "robotC",
   "gain": 0.7
  },
  "р р р отличный концерт спасибо ребята": {
   "file": "audio/vo/sound2_g_guest.mp3",
   "who": "shum",
   "id": "sound2_g_guest",
   "gain": 1.0
  },
  "мы узнали в воздухе прячется вода и прибор показывает где ее больше наклейка капелька в альбом группы": {
   "file": "audio/vo/weather1_sticker.mp3",
   "who": "robik",
   "id": "weather1_sticker",
   "fx": "robotC",
   "gain": 0.69
  },
  "дождик есть теперь не дышите ждем пока станет сухо": {
   "file": "audio/vo/weather2_g_rain.mp3",
   "who": "robik",
   "id": "weather2_g_rain",
   "fx": "robotC",
   "gain": 0.61
  },
  "высохло новая полоска радуги": {
   "file": "audio/vo/weather2_g_dry.mp3",
   "who": "robik",
   "id": "weather2_g_dry",
   "fx": "robotC",
   "gain": 0.7
  },
  "еще дождик дышите на меня": {
   "file": "audio/vo/weather2_g_again.mp3",
   "who": "robik",
   "id": "weather2_g_again",
   "fx": "robotC",
   "gain": 0.79
  },
  "ура радуга видите после дождика воздух потихоньку стал сухим": {
   "file": "audio/vo/weather2_g_done.mp3",
   "who": "robik",
   "id": "weather2_g_done",
   "fx": "robotC",
   "gain": 0.74
  },
  "дом тепла робик ждет гостей и налил всем теплого чаю но гости задерживаются а чай остывает": {
   "file": "audio/vo/heat3_narr.mp3",
   "who": "narrator",
   "id": "heat3_narr",
   "gain": 0.58
  },
  "как сберечь чай теплым может надеть на чашку шубку давайте проверим": {
   "file": "audio/vo/heat3_intro.mp3",
   "who": "robik",
   "id": "heat3_intro",
   "fx": "robotC",
   "gain": 0.61
  },
  "в какой чашке вода осталась теплее всего": {
   "file": "audio/vo/heat3_guess.mp3",
   "who": "robik",
   "id": "heat3_guess",
   "fx": "robotC",
   "gain": 0.64
  },
  "в шарфе он же теплый": {
   "file": "audio/vo/heat3_opt_scarf.mp3",
   "who": "asya",
   "id": "heat3_opt_scarf",
   "gain": 0.6
  },
  "под фольгой она блестящая как у космонавтов": {
   "file": "audio/vo/heat3_opt_foil.mp3",
   "who": "tim",
   "id": "heat3_opt_foil",
   "gain": 0.79
  },
  "а может без ничего разницы нет": {
   "file": "audio/vo/heat3_opt_bare.mp3",
   "who": "robik",
   "id": "heat3_opt_bare",
   "fx": "robotC",
   "gain": 0.68
  },
  "сначала опустите меня в чашку куда воду налили только что": {
   "file": "audio/vo/heat3_c_fresh.mp3",
   "who": "robik",
   "id": "heat3_c_fresh",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил свежая вода": {
   "file": "audio/vo/heat3_m_fresh.mp3",
   "who": "robik",
   "id": "heat3_m_fresh",
   "fx": "robotC",
   "gain": 0.82
  },
  "теперь в чашку которая стояла без ничего": {
   "file": "audio/vo/heat3_c_bare.mp3",
   "who": "robik",
   "id": "heat3_c_bare",
   "fx": "robotC",
   "gain": 0.94
  },
  "запомнил без ничего": {
   "file": "audio/vo/heat3_m_bare.mp3",
   "who": "robik",
   "id": "heat3_m_bare",
   "fx": "robotC",
   "gain": 0.67
  },
  "а теперь в чашку под фольгой снимите фольгу на минутку": {
   "file": "audio/vo/heat3_c_foil.mp3",
   "who": "robik",
   "id": "heat3_c_foil",
   "fx": "robotC",
   "gain": 0.65
  },
  "запомнил фольга": {
   "file": "audio/vo/heat3_m_foil.mp3",
   "who": "robik",
   "id": "heat3_m_foil",
   "fx": "robotC",
   "gain": 0.67
  },
  "и последняя чашка в шарфе": {
   "file": "audio/vo/heat3_c_scarf.mp3",
   "who": "robik",
   "id": "heat3_c_scarf",
   "fx": "robotC",
   "gain": 1.0
  },
  "ой теплее": {
   "file": "audio/vo/heat3_r_rising.mp3",
   "who": "robik",
   "id": "heat3_r_rising",
   "fx": "robotC",
   "gain": 0.77
  },
  "ой прохладнее": {
   "file": "audio/vo/heat3_r_falling.mp3",
   "who": "robik",
   "id": "heat3_r_falling",
   "fx": "robotC",
   "gain": 0.71
  },
  "теплее всего вода в шарфе права алиса шубка помогла": {
   "file": "audio/vo/heat3_win_scarf.mp3",
   "who": "robik",
   "id": "heat3_win_scarf",
   "fx": "robotC",
   "gain": 0.77
  },
  "теплее всего вода под фольгой прав тим вот это да": {
   "file": "audio/vo/heat3_win_foil.mp3",
   "who": "robik",
   "id": "heat3_win_foil",
   "fx": "robotC",
   "gain": 0.7
  },
  "теплее всего вода без ничего вот это открытие давайте подумаем что случилось": {
   "file": "audio/vo/heat3_win_bare.mp3",
   "who": "robik",
   "id": "heat3_win_bare",
   "fx": "robotC",
   "gain": 0.69
  },
  "почти одинаково во всех чашках вода почти одной температуры": {
   "file": "audio/vo/heat3_tie.mp3",
   "who": "robik",
   "id": "heat3_tie",
   "fx": "robotC",
   "gain": 0.8
  },
  "ой я перепутал чашки помогите найти нужную опускайте меня в чашки по очереди": {
   "file": "audio/vo/heat3_game.mp3",
   "who": "robik",
   "id": "heat3_game",
   "fx": "robotC",
   "gain": 0.67
  },
  "холодновато попробуйте другую чашку": {
   "file": "audio/vo/heat3_g_low.mp3",
   "who": "robik",
   "id": "heat3_g_low",
   "fx": "robotC",
   "gain": 0.79
  },
  "теплее чем нужно попробуйте другую": {
   "file": "audio/vo/heat3_g_high.mp3",
   "who": "robik",
   "id": "heat3_g_high",
   "fx": "robotC",
   "gain": 0.6
  },
  "все чашки нашлись чай для гостей готов": {
   "file": "audio/vo/heat3_g_done.mp3",
   "who": "robik",
   "id": "heat3_g_done",
   "fx": "robotC",
   "gain": 0.87
  },
  "найдите чашку где вода теплее всего": {
   "file": "audio/vo/heat3_z0.mp3",
   "who": "robik",
   "id": "heat3_z0",
   "fx": "robotC",
   "gain": 1.0
  },
  "нашли это самая теплая чашка": {
   "file": "audio/vo/heat3_zok0.mp3",
   "who": "robik",
   "id": "heat3_zok0",
   "fx": "robotC",
   "gain": 0.86
  },
  "а теперь найдите где вода прохладнее всего": {
   "file": "audio/vo/heat3_z1.mp3",
   "who": "robik",
   "id": "heat3_z1",
   "fx": "robotC",
   "gain": 0.87
  },
  "точно здесь прохладнее всех": {
   "file": "audio/vo/heat3_zok1.mp3",
   "who": "robik",
   "id": "heat3_zok1",
   "fx": "robotC",
   "gain": 0.84
  },
  "и последняя загадка где вода которую налили только что": {
   "file": "audio/vo/heat3_z2.mp3",
   "who": "robik",
   "id": "heat3_z2",
   "fx": "robotC",
   "gain": 0.59
  },
  "ура вот она свежая": {
   "file": "audio/vo/heat3_zok2.mp3",
   "who": "robik",
   "id": "heat3_zok2",
   "fx": "robotC",
   "gain": 0.84
  },
  "мы узнали шубка не греет но помогает сберечь тепло наклейка огонек в альбом группы": {
   "file": "audio/vo/heat3_sticker.mp3",
   "who": "robik",
   "id": "heat3_sticker",
   "fx": "robotC",
   "gain": 0.64
  },
  "маяк света смотритель маяка нашел старые цветные стекла через них фонарь светит разными цветами": {
   "file": "audio/vo/light3_narr.mp3",
   "who": "narrator",
   "id": "light3_narr",
   "gain": 0.69
  },
  "интересно через какое цветное стеклышко проходит больше всего света я буду мерить": {
   "file": "audio/vo/light3_intro.mp3",
   "who": "robik",
   "id": "light3_intro",
   "fx": "robotC",
   "gain": 0.57
  },
  "через какую пленку пройдет больше всего света": {
   "file": "audio/vo/light3_guess.mp3",
   "who": "robik",
   "id": "light3_guess",
   "fx": "robotC",
   "gain": 0.6
  },
  "желтая она как солнышко": {
   "file": "audio/vo/light3_opt_yellow.mp3",
   "who": "asya",
   "id": "light3_opt_yellow",
   "gain": 0.68
  },
  "красная она самая яркая": {
   "file": "audio/vo/light3_opt_red.mp3",
   "who": "tim",
   "id": "light3_opt_red",
   "gain": 0.64
  },
  "а может синяя": {
   "file": "audio/vo/light3_opt_blue.mp3",
   "who": "robik",
   "id": "light3_opt_blue",
   "fx": "robotC",
   "gain": 0.58
  },
  "сначала посветите на меня фонариком без пленки": {
   "file": "audio/vo/light3_c_open.mp3",
   "who": "robik",
   "id": "light3_c_open",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил без пленки": {
   "file": "audio/vo/light3_m_open.mp3",
   "who": "robik",
   "id": "light3_m_open",
   "fx": "robotC",
   "gain": 0.78
  },
  "теперь накройте меня желтой пленкой и светите": {
   "file": "audio/vo/light3_c_yellow.mp3",
   "who": "robik",
   "id": "light3_c_yellow",
   "fx": "robotC",
   "gain": 0.65
  },
  "запомнил желтая": {
   "file": "audio/vo/light3_m_yellow.mp3",
   "who": "robik",
   "id": "light3_m_yellow",
   "fx": "robotC",
   "gain": 0.66
  },
  "а теперь красной пленкой": {
   "file": "audio/vo/light3_c_red.mp3",
   "who": "robik",
   "id": "light3_c_red",
   "fx": "robotC",
   "gain": 0.87
  },
  "запомнил красная": {
   "file": "audio/vo/light3_m_red.mp3",
   "who": "robik",
   "id": "light3_m_red",
   "fx": "robotC",
   "gain": 0.68
  },
  "и последняя синяя пленка": {
   "file": "audio/vo/light3_c_blue.mp3",
   "who": "robik",
   "id": "light3_c_blue",
   "fx": "robotC",
   "gain": 0.63
  },
  "запомнил синяя": {
   "file": "audio/vo/light3_m_blue.mp3",
   "who": "robik",
   "id": "light3_m_blue",
   "fx": "robotC",
   "gain": 0.75
  },
  "больше всего света прошло через желтую пленку права алиса вот это да": {
   "file": "audio/vo/light3_win_yellow.mp3",
   "who": "robik",
   "id": "light3_win_yellow",
   "fx": "robotC",
   "gain": 0.57
  },
  "больше всего света прошло через красную пленку прав тим вот это да": {
   "file": "audio/vo/light3_win_red.mp3",
   "who": "robik",
   "id": "light3_win_red",
   "fx": "robotC",
   "gain": 0.69
  },
  "больше всего света прошло через синюю пленку вот это открытие": {
   "file": "audio/vo/light3_win_blue.mp3",
   "who": "robik",
   "id": "light3_win_blue",
   "fx": "robotC",
   "gain": 0.57
  },
  "почти одинаково все пленки пропустили почти одинаково света": {
   "file": "audio/vo/light3_tie.mp3",
   "who": "robik",
   "id": "light3_tie",
   "fx": "robotC",
   "gain": 0.74
  },
  "кораблики в море ждут сигналов маяка помогите мне светить так как нужно": {
   "file": "audio/vo/light3_game.mp3",
   "who": "robik",
   "id": "light3_game",
   "fx": "robotC",
   "gain": 0.68
  },
  "темновато нужно светлее": {
   "file": "audio/vo/light3_g_low.mp3",
   "who": "robik",
   "id": "light3_g_low",
   "fx": "robotC",
   "gain": 0.8
  },
  "слишком ярко нужно потемнее": {
   "file": "audio/vo/light3_g_high.mp3",
   "who": "robik",
   "id": "light3_g_high",
   "fx": "robotC",
   "gain": 0.93
  },
  "все кораблики получили сигналы и плывут домой": {
   "file": "audio/vo/light3_g_done.mp3",
   "who": "robik",
   "id": "light3_g_done",
   "fx": "robotC",
   "gain": 0.58
  },
  "первый сигнал ярко светите фонариком прямо на меня": {
   "file": "audio/vo/light3_z0.mp3",
   "who": "robik",
   "id": "light3_z0",
   "fx": "robotC",
   "gain": 0.72
  },
  "есть яркий сигнал кораблик увидел": {
   "file": "audio/vo/light3_zok0.mp3",
   "who": "robik",
   "id": "light3_zok0",
   "fx": "robotC",
   "gain": 1.0
  },
  "второй сигнал чуть чуть накройте меня цветной пленкой": {
   "file": "audio/vo/light3_z1.mp3",
   "who": "robik",
   "id": "light3_z1",
   "fx": "robotC",
   "gain": 0.51
  },
  "есть тусклый сигнал": {
   "file": "audio/vo/light3_zok1.mp3",
   "who": "robik",
   "id": "light3_zok1",
   "fx": "robotC",
   "gain": 0.88
  },
  "третий сигнал темно закройте меня ладошкой": {
   "file": "audio/vo/light3_z2.mp3",
   "who": "robik",
   "id": "light3_z2",
   "fx": "robotC",
   "gain": 0.64
  },
  "темно кораблик понял": {
   "file": "audio/vo/light3_zok2.mp3",
   "who": "robik",
   "id": "light3_zok2",
   "fx": "robotC",
   "gain": 0.9
  },
  "и последний снова ярко": {
   "file": "audio/vo/light3_z3.mp3",
   "who": "robik",
   "id": "light3_z3",
   "fx": "robotC",
   "gain": 0.69
  },
  "ура последний сигнал": {
   "file": "audio/vo/light3_zok3.mp3",
   "who": "robik",
   "id": "light3_zok3",
   "fx": "robotC",
   "gain": 1.0
  },
  "мы узнали цветные пленки задерживают часть света одни больше другие меньше наклейка лучик в альбом группы": {
   "file": "audio/vo/light3_sticker.mp3",
   "who": "robik",
   "id": "light3_sticker",
   "fx": "robotC",
   "gain": 0.6
  },
  "башня звуков шумозавр зовет друзей на прогулку звонком но друзья живут кто близко а кто далеко": {
   "file": "audio/vo/sound3_narr.mp3",
   "who": "narrator",
   "id": "sound3_narr",
   "gain": 0.53
  },
  "р р р я звоню звоню а друзья не все прибегают почему так": {
   "file": "audio/vo/sound3_guest0.mp3",
   "who": "shum",
   "id": "sound3_guest0",
   "gain": 1.0
  },
  "давайте узнаем как слышно звонок близко и далеко я буду слушать": {
   "file": "audio/vo/sound3_intro.mp3",
   "who": "robik",
   "id": "sound3_intro",
   "fx": "robotC",
   "gain": 0.6
  },
  "где робик услышит звонок тише всего": {
   "file": "audio/vo/sound3_guess.mp3",
   "who": "robik",
   "id": "sound3_guess",
   "fx": "robotC",
   "gain": 0.68
  },
  "далеко звук по дороге устает": {
   "file": "audio/vo/sound3_opt_far.mp3",
   "who": "asya",
   "id": "sound3_opt_far",
   "gain": 0.79
  },
  "везде одинаково звонок то один и тот же": {
   "file": "audio/vo/sound3_opt_same.mp3",
   "who": "tim",
   "id": "sound3_opt_same",
   "gain": 0.53
  },
  "а может близко": {
   "file": "audio/vo/sound3_opt_near.mp3",
   "who": "robik",
   "id": "sound3_opt_near",
   "fx": "robotC",
   "gain": 0.62
  },
  "сначала послушаем тишину звонок пока не включаем": {
   "file": "audio/vo/sound3_c_quiet.mp3",
   "who": "robik",
   "id": "sound3_c_quiet",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил тишина": {
   "file": "audio/vo/sound3_m_quiet.mp3",
   "who": "robik",
   "id": "sound3_m_quiet",
   "fx": "robotC",
   "gain": 0.84
  },
  "включите звонок в одном шаге от меня": {
   "file": "audio/vo/sound3_c_near.mp3",
   "who": "robik",
   "id": "sound3_c_near",
   "fx": "robotC",
   "gain": 0.72
  },
  "запомнил 1 шаг": {
   "file": "audio/vo/sound3_m_near.mp3",
   "who": "robik",
   "id": "sound3_m_near",
   "fx": "robotC",
   "gain": 0.91
  },
  "теперь отойдите на три шага": {
   "file": "audio/vo/sound3_c_mid.mp3",
   "who": "robik",
   "id": "sound3_c_mid",
   "fx": "robotC",
   "gain": 0.67
  },
  "запомнил 3 шага": {
   "file": "audio/vo/sound3_m_mid.mp3",
   "who": "robik",
   "id": "sound3_m_mid",
   "fx": "robotC",
   "gain": 0.73
  },
  "а теперь на шесть шагов далеко далеко": {
   "file": "audio/vo/sound3_c_far.mp3",
   "who": "robik",
   "id": "sound3_c_far",
   "fx": "robotC",
   "gain": 0.76
  },
  "запомнил 6 шагов": {
   "file": "audio/vo/sound3_m_far.mp3",
   "who": "robik",
   "id": "sound3_m_far",
   "fx": "robotC",
   "gain": 0.62
  },
  "тише всего звонок далеко в шести шагах права алиса": {
   "file": "audio/vo/sound3_win_far.mp3",
   "who": "robik",
   "id": "sound3_win_far",
   "fx": "robotC",
   "gain": 0.59
  },
  "тише всего звонок в трех шагах вот это открытие давайте послушаем еще раз": {
   "file": "audio/vo/sound3_win_mid.mp3",
   "who": "robik",
   "id": "sound3_win_mid",
   "fx": "robotC",
   "gain": 0.68
  },
  "тише всего звонок близко вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/sound3_win_near.mp3",
   "who": "robik",
   "id": "sound3_win_near",
   "fx": "robotC",
   "gain": 0.59
  },
  "почти одинаково прав тим звонок слышно почти одинаково и близко и далеко": {
   "file": "audio/vo/sound3_tie.mp3",
   "who": "robik",
   "id": "sound3_tie",
   "fx": "robotC",
   "gain": 0.76
  },
  "шумозавр будет заказывать громкость звонка поставьте звонок так чтобы я услышал как раз столько": {
   "file": "audio/vo/sound3_game.mp3",
   "who": "robik",
   "id": "sound3_game",
   "fx": "robotC",
   "gain": 0.74
  },
  "совсем тихо подойдите ближе": {
   "file": "audio/vo/sound3_g_low.mp3",
   "who": "robik",
   "id": "sound3_g_low",
   "fx": "robotC",
   "gain": 0.75
  },
  "громковато отойдите подальше": {
   "file": "audio/vo/sound3_g_high.mp3",
   "who": "robik",
   "id": "sound3_g_high",
   "fx": "robotC",
   "gain": 0.89
  },
  "все заказы выполнены теперь шумозавр знает как звать друзей": {
   "file": "audio/vo/sound3_g_done.mp3",
   "who": "robik",
   "id": "sound3_g_done",
   "fx": "robotC",
   "gain": 0.86
  },
  "р р р хочу громко": {
   "file": "audio/vo/sound3_z0.mp3",
   "who": "shum",
   "id": "sound3_z0",
   "gain": 0.56
  },
  "громко шумозавр доволен": {
   "file": "audio/vo/sound3_zok0.mp3",
   "who": "robik",
   "id": "sound3_zok0",
   "fx": "robotC",
   "gain": 0.84
  },
  "а теперь не громко и не тихо": {
   "file": "audio/vo/sound3_z1.mp3",
   "who": "shum",
   "id": "sound3_z1",
   "gain": 0.89
  },
  "как раз не громко и не тихо": {
   "file": "audio/vo/sound3_zok1.mp3",
   "who": "robik",
   "id": "sound3_zok1",
   "fx": "robotC",
   "gain": 0.89
  },
  "а теперь тихонько но чтобы слышно": {
   "file": "audio/vo/sound3_z2.mp3",
   "who": "shum",
   "id": "sound3_z2",
   "gain": 0.79
  },
  "тихонько ура": {
   "file": "audio/vo/sound3_zok2.mp3",
   "who": "robik",
   "id": "sound3_zok2",
   "fx": "robotC",
   "gain": 0.9
  },
  "мы узнали один и тот же звук близко громче а далеко тише наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound3_sticker.mp3",
   "who": "robik",
   "id": "sound3_sticker",
   "fx": "robotC",
   "gain": 0.61
  },
  "метеостанция робик заметил в пакете на цветке изнутри появились капельки откуда они там": {
   "file": "audio/vo/weather3_narr.mp3",
   "who": "narrator",
   "id": "weather3_narr",
   "gain": 0.7
  },
  "может цветок выдыхает воду давайте проверим прибором": {
   "file": "audio/vo/weather3_intro.mp3",
   "who": "robik",
   "id": "weather3_intro",
   "fx": "robotC",
   "gain": 0.63
  },
  "где воздух окажется самым влажным": {
   "file": "audio/vo/weather3_guess.mp3",
   "who": "robik",
   "id": "weather3_guess",
   "fx": "robotC",
   "gain": 0.74
  },
  "в пакете с цветком цветок дышит": {
   "file": "audio/vo/weather3_opt_plantbag.mp3",
   "who": "tim",
   "id": "weather3_opt_plantbag",
   "gain": 0.86
  },
  "в пустом пакете там воздух заперт": {
   "file": "audio/vo/weather3_opt_emptybag.mp3",
   "who": "asya",
   "id": "weather3_opt_emptybag",
   "gain": 0.71
  },
  "а может везде одинаково": {
   "file": "audio/vo/weather3_opt_same.mp3",
   "who": "robik",
   "id": "weather3_opt_same",
   "fx": "robotC",
   "gain": 0.94
  },
  "сначала послушаем воздух в комнате": {
   "file": "audio/vo/weather3_c_air.mp3",
   "who": "robik",
   "id": "weather3_c_air",
   "fx": "robotC",
   "gain": 0.99
  },
  "запомнил комната": {
   "file": "audio/vo/weather3_m_air.mp3",
   "who": "robik",
   "id": "weather3_m_air",
   "fx": "robotC",
   "gain": 0.64
  },
  "теперь положите меня в пустой пакет": {
   "file": "audio/vo/weather3_c_emptybag.mp3",
   "who": "robik",
   "id": "weather3_c_emptybag",
   "fx": "robotC",
   "gain": 0.63
  },
  "запомнил пустой пакет": {
   "file": "audio/vo/weather3_m_emptybag.mp3",
   "who": "robik",
   "id": "weather3_m_emptybag",
   "fx": "robotC",
   "gain": 0.82
  },
  "а теперь в пакет с цветком около листьев": {
   "file": "audio/vo/weather3_c_plantbag.mp3",
   "who": "robik",
   "id": "weather3_c_plantbag",
   "fx": "robotC",
   "gain": 0.62
  },
  "запомнил пакет с цветком": {
   "file": "audio/vo/weather3_m_plantbag.mp3",
   "who": "robik",
   "id": "weather3_m_plantbag",
   "fx": "robotC",
   "gain": 0.94
  },
  "влажнее всего в пакете с цветком прав тим вот это открытие": {
   "file": "audio/vo/weather3_win_plantbag.mp3",
   "who": "robik",
   "id": "weather3_win_plantbag",
   "fx": "robotC",
   "gain": 0.75
  },
  "влажнее всего в пустом пакете права алиса вот это да": {
   "file": "audio/vo/weather3_win_emptybag.mp3",
   "who": "robik",
   "id": "weather3_win_emptybag",
   "fx": "robotC",
   "gain": 0.67
  },
  "почти одинаково в обоих пакетах влажность почти одна и та же": {
   "file": "audio/vo/weather3_tie.mp3",
   "who": "robik",
   "id": "weather3_tie",
   "fx": "robotC",
   "gain": 0.61
  },
  "ростку нужна теплица не сухо и не мокро я буду теплицей а вы погодой": {
   "file": "audio/vo/weather3_game.mp3",
   "who": "robik",
   "id": "weather3_game",
   "fx": "robotC",
   "gain": 0.64
  },
  "сухо подышите на меня": {
   "file": "audio/vo/weather3_g_low.mp3",
   "who": "robik",
   "id": "weather3_g_low",
   "fx": "robotC",
   "gain": 0.63
  },
  "слишком сыро подождите пусть подсохнет": {
   "file": "audio/vo/weather3_g_high.mp3",
   "who": "robik",
   "id": "weather3_g_high",
   "fx": "robotC",
   "gain": 0.97
  },
  "росток вырос вы отлично управляете погодой": {
   "file": "audio/vo/weather3_g_done.mp3",
   "who": "robik",
   "id": "weather3_g_done",
   "fx": "robotC",
   "gain": 0.63
  },
  "росток хочет пить тихонько подышите на меня": {
   "file": "audio/vo/weather3_z0.mp3",
   "who": "robik",
   "id": "weather3_z0",
   "fx": "robotC",
   "gain": 0.63
  },
  "влажно росток доволен": {
   "file": "audio/vo/weather3_zok0.mp3",
   "who": "robik",
   "id": "weather3_zok0",
   "fx": "robotC",
   "gain": 0.83
  },
  "ой слишком сыро давайте проветрим не дышим и ждем": {
   "file": "audio/vo/weather3_z1.mp3",
   "who": "robik",
   "id": "weather3_z1",
   "fx": "robotC",
   "gain": 0.59
  },
  "проветрили сухо": {
   "file": "audio/vo/weather3_zok1.mp3",
   "who": "robik",
   "id": "weather3_zok1",
   "fx": "robotC",
   "gain": 0.63
  },
  "а теперь снова чуть чуть влажно подышите легонько": {
   "file": "audio/vo/weather3_z2.mp3",
   "who": "robik",
   "id": "weather3_z2",
   "fx": "robotC",
   "gain": 0.62
  },
  "ура росток растет": {
   "file": "audio/vo/weather3_zok2.mp3",
   "who": "robik",
   "id": "weather3_zok2",
   "fx": "robotC",
   "gain": 0.8
  },
  "мы узнали в пакете с цветком воздух становится влажным наклейка капелька в альбом группы": {
   "file": "audio/vo/weather3_sticker.mp3",
   "who": "robik",
   "id": "weather3_sticker",
   "fx": "robotC",
   "gain": 0.6
  },
  "теплица робик поливает грядку но одни ростки любят кислый полив а другие спокойный как вода как узнать какой полив кислый": {
   "file": "audio/vo/acid1_narr.mp3",
   "who": "narrator",
   "id": "acid1_narr",
   "gain": 0.6
  },
  "у меня есть кислинка метр чем меньше число тем кислее около семи спокойно как вода а больше уже мыльное давайте проверим": {
   "file": "audio/vo/acid1_intro.mp3",
   "who": "robik",
   "id": "acid1_intro",
   "fx": "robotC",
   "gain": 0.62
  },
  "в каком стаканчике кислее всего": {
   "file": "audio/vo/acid1_guess.mp3",
   "who": "robik",
   "id": "acid1_guess",
   "fx": "robotC",
   "gain": 1.0
  },
  "яблочный сок зеленые яблоки такие кислые аж морщусь": {
   "file": "audio/vo/acid1_opt_apple.mp3",
   "who": "asya",
   "id": "acid1_opt_apple",
   "gain": 1.0
  },
  "лимонный лимон кислее всех на свете": {
   "file": "audio/vo/acid1_opt_lemon.mp3",
   "who": "tim",
   "id": "acid1_opt_lemon",
   "gain": 0.65
  },
  "а может мыльная вода": {
   "file": "audio/vo/acid1_opt_soap.mp3",
   "who": "robik",
   "id": "acid1_opt_soap",
   "fx": "robotC",
   "gain": 0.67
  },
  "сначала опустите меня в чистую воду": {
   "file": "audio/vo/acid1_c_water.mp3",
   "who": "robik",
   "id": "acid1_c_water",
   "fx": "robotC",
   "gain": 0.78
  },
  "теперь в лимонный сок": {
   "file": "audio/vo/acid1_c_lemon.mp3",
   "who": "robik",
   "id": "acid1_c_lemon",
   "fx": "robotC",
   "gain": 0.68
  },
  "запомнил лимонный сок": {
   "file": "audio/vo/acid1_m_lemon.mp3",
   "who": "robik",
   "id": "acid1_m_lemon",
   "fx": "robotC",
   "gain": 1.0
  },
  "промойте меня водой а теперь в мыльную воду": {
   "file": "audio/vo/acid1_c_soap.mp3",
   "who": "robik",
   "id": "acid1_c_soap",
   "fx": "robotC",
   "gain": 0.72
  },
  "запомнил мыльная вода": {
   "file": "audio/vo/acid1_m_soap.mp3",
   "who": "robik",
   "id": "acid1_m_soap",
   "fx": "robotC",
   "gain": 0.74
  },
  "снова промойте и последний яблочный сок": {
   "file": "audio/vo/acid1_c_apple.mp3",
   "who": "robik",
   "id": "acid1_c_apple",
   "fx": "robotC",
   "gain": 0.65
  },
  "запомнил яблочный сок": {
   "file": "audio/vo/acid1_m_apple.mp3",
   "who": "robik",
   "id": "acid1_m_apple",
   "fx": "robotC",
   "gain": 0.74
  },
  "ой мыльное": {
   "file": "audio/vo/acid1_r_loud.mp3",
   "who": "robik",
   "id": "acid1_r_loud",
   "fx": "robotC",
   "gain": 0.62
  },
  "спокойно как вода": {
   "file": "audio/vo/acid1_r_mid.mp3",
   "who": "robik",
   "id": "acid1_r_mid",
   "fx": "robotC",
   "gain": 0.64
  },
  "ой кисло": {
   "file": "audio/vo/acid1_r_quiet.mp3",
   "who": "robik",
   "id": "acid1_r_quiet",
   "fx": "robotC",
   "gain": 0.57
  },
  "кислее всего лимонный сок прав тим у него самое маленькое число": {
   "file": "audio/vo/acid1_win_lemon.mp3",
   "who": "robik",
   "id": "acid1_win_lemon",
   "fx": "robotC",
   "gain": 0.67
  },
  "кислее всего яблочный сок права алиса вот это да": {
   "file": "audio/vo/acid1_win_apple.mp3",
   "who": "robik",
   "id": "acid1_win_apple",
   "fx": "robotC",
   "gain": 0.76
  },
  "кислее всего мыльная вода вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/acid1_win_soap.mp3",
   "who": "robik",
   "id": "acid1_win_soap",
   "fx": "robotC",
   "gain": 0.68
  },
  "почти одинаково лимонный и яблочный сок почти одинаково кислые": {
   "file": "audio/vo/acid1_tie.mp3",
   "who": "robik",
   "id": "acid1_tie",
   "fx": "robotC",
   "gain": 0.8
  },
  "каждый росток просит свой полив помогите найти стаканчик с нужной кислинкой": {
   "file": "audio/vo/acid1_game.mp3",
   "who": "robik",
   "id": "acid1_game",
   "fx": "robotC",
   "gain": 0.76
  },
  "слишком кисло попробуйте другой стаканчик": {
   "file": "audio/vo/acid1_g_low.mp3",
   "who": "robik",
   "id": "acid1_g_low",
   "fx": "robotC",
   "gain": 0.62
  },
  "слишком мыльно попробуйте другой": {
   "file": "audio/vo/acid1_g_high.mp3",
   "who": "robik",
   "id": "acid1_g_high",
   "fx": "robotC",
   "gain": 0.9
  },
  "все ростки политы грядка зацвела": {
   "file": "audio/vo/acid1_g_done.mp3",
   "who": "robik",
   "id": "acid1_g_done",
   "fx": "robotC",
   "gain": 0.96
  },
  "этот росток любит кислое опустите меня в кислый стаканчик": {
   "file": "audio/vo/acid1_z0.mp3",
   "who": "robik",
   "id": "acid1_z0",
   "fx": "robotC",
   "gain": 0.59
  },
  "кисленько росток доволен": {
   "file": "audio/vo/acid1_zok0.mp3",
   "who": "robik",
   "id": "acid1_zok0",
   "fx": "robotC",
   "gain": 0.81
  },
  "а этот любит спокойный полив как вода": {
   "file": "audio/vo/acid1_z1.mp3",
   "who": "robik",
   "id": "acid1_z1",
   "fx": "robotC",
   "gain": 0.9
  },
  "спокойно как вода росток пьет": {
   "file": "audio/vo/acid1_zok1.mp3",
   "who": "robik",
   "id": "acid1_zok1",
   "fx": "robotC",
   "gain": 0.75
  },
  "а этот росток хитрый найдите мыльный стаканчик": {
   "file": "audio/vo/acid1_z2.mp3",
   "who": "robik",
   "id": "acid1_z2",
   "fx": "robotC",
   "gain": 0.62
  },
  "нашли мыльный ура": {
   "file": "audio/vo/acid1_zok2.mp3",
   "who": "robik",
   "id": "acid1_zok2",
   "fx": "robotC",
   "gain": 0.67
  },
  "мы узнали соки бывают кислыми вода спокойная а мыльная вода совсем другая наклейка лимончик в альбом группы": {
   "file": "audio/vo/acid1_sticker.mp3",
   "who": "robik",
   "id": "acid1_sticker",
   "fx": "robotC",
   "gain": 0.66
  },
  "теплица робик пьет чай с друзьями вдруг в одной чашке чай стал светлым а в другой темным чай как будто превращается": {
   "file": "audio/vo/acid2_narr.mp3",
   "who": "narrator",
   "id": "acid2_narr",
   "gain": 0.67
  },
  "чай хамелеон давайте узнаем что с ним случилось мой кислинка метр поможет": {
   "file": "audio/vo/acid2_intro.mp3",
   "who": "robik",
   "id": "acid2_intro",
   "fx": "robotC",
   "gain": 0.77
  },
  "какой чай окажется кислее всего": {
   "file": "audio/vo/acid2_guess.mp3",
   "who": "robik",
   "id": "acid2_guess",
   "fx": "robotC",
   "gain": 0.73
  },
  "с лимоном лимон же кислый мы проверяли": {
   "file": "audio/vo/acid2_opt_lemon.mp3",
   "who": "asya",
   "id": "acid2_opt_lemon",
   "gain": 0.91
  },
  "с содой чай стал совсем темный значит самый кислый": {
   "file": "audio/vo/acid2_opt_soda.mp3",
   "who": "tim",
   "id": "acid2_opt_soda",
   "gain": 0.79
  },
  "а может с сахаром": {
   "file": "audio/vo/acid2_opt_sugar.mp3",
   "who": "robik",
   "id": "acid2_opt_sugar",
   "fx": "robotC",
   "gain": 0.69
  },
  "сначала опустите меня в простой чай": {
   "file": "audio/vo/acid2_c_tea.mp3",
   "who": "robik",
   "id": "acid2_c_tea",
   "fx": "robotC",
   "gain": 1.0
  },
  "запомнил чай": {
   "file": "audio/vo/acid2_m_tea.mp3",
   "who": "robik",
   "id": "acid2_m_tea",
   "fx": "robotC",
   "gain": 0.89
  },
  "теперь в чай с лимоном смотрите какой он светлый": {
   "file": "audio/vo/acid2_c_lemon.mp3",
   "who": "robik",
   "id": "acid2_c_lemon",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил с лимоном": {
   "file": "audio/vo/acid2_m_lemon.mp3",
   "who": "robik",
   "id": "acid2_m_lemon",
   "fx": "robotC",
   "gain": 0.65
  },
  "промойте меня а теперь в чай с содой какой он темный": {
   "file": "audio/vo/acid2_c_soda.mp3",
   "who": "robik",
   "id": "acid2_c_soda",
   "fx": "robotC",
   "gain": 0.6
  },
  "запомнил с содой": {
   "file": "audio/vo/acid2_m_soda.mp3",
   "who": "robik",
   "id": "acid2_m_soda",
   "fx": "robotC",
   "gain": 1.0
  },
  "снова промойте и последний чай с сахаром": {
   "file": "audio/vo/acid2_c_sugar.mp3",
   "who": "robik",
   "id": "acid2_c_sugar",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил с сахаром": {
   "file": "audio/vo/acid2_m_sugar.mp3",
   "who": "robik",
   "id": "acid2_m_sugar",
   "fx": "robotC",
   "gain": 0.69
  },
  "спокойно почти как вода": {
   "file": "audio/vo/acid2_r_mid.mp3",
   "who": "robik",
   "id": "acid2_r_mid",
   "fx": "robotC",
   "gain": 0.75
  },
  "кислее всего чай с лимоном права алиса лимон добавил кислинки": {
   "file": "audio/vo/acid2_win_lemon.mp3",
   "who": "robik",
   "id": "acid2_win_lemon",
   "fx": "robotC",
   "gain": 0.82
  },
  "кислее всего чай с содой прав тим вот это да": {
   "file": "audio/vo/acid2_win_soda.mp3",
   "who": "robik",
   "id": "acid2_win_soda",
   "fx": "robotC",
   "gain": 0.69
  },
  "кислее всего чай с сахаром вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/acid2_win_sugar.mp3",
   "who": "robik",
   "id": "acid2_win_sugar",
   "fx": "robotC",
   "gain": 0.58
  },
  "почти одинаково все стаканчики чая почти одинаково кислые": {
   "file": "audio/vo/acid2_tie.mp3",
   "who": "robik",
   "id": "acid2_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "я загадаю чай а вы найдите стаканчик подскажите куда меня опустить": {
   "file": "audio/vo/acid2_game.mp3",
   "who": "robik",
   "id": "acid2_game",
   "fx": "robotC",
   "gain": 0.69
  },
  "все загадки отгаданы чай хамелеон больше не прячется": {
   "file": "audio/vo/acid2_g_done.mp3",
   "who": "robik",
   "id": "acid2_g_done",
   "fx": "robotC",
   "gain": 0.72
  },
  "найдите самый кислый чай": {
   "file": "audio/vo/acid2_z0.mp3",
   "who": "robik",
   "id": "acid2_z0",
   "fx": "robotC",
   "gain": 0.78
  },
  "кисленько это чай с лимоном": {
   "file": "audio/vo/acid2_zok0.mp3",
   "who": "robik",
   "id": "acid2_zok0",
   "fx": "robotC",
   "gain": 1.0
  },
  "а теперь простой чай почти как вода": {
   "file": "audio/vo/acid2_z1.mp3",
   "who": "robik",
   "id": "acid2_z1",
   "fx": "robotC",
   "gain": 0.78
  },
  "нашли простой чай": {
   "file": "audio/vo/acid2_zok1.mp3",
   "who": "robik",
   "id": "acid2_zok1",
   "fx": "robotC",
   "gain": 0.61
  },
  "и последняя загадка найдите темный мыльный чай": {
   "file": "audio/vo/acid2_z2.mp3",
   "who": "robik",
   "id": "acid2_z2",
   "fx": "robotC",
   "gain": 0.64
  },
  "ура это чай с содой": {
   "file": "audio/vo/acid2_zok2.mp3",
   "who": "robik",
   "id": "acid2_zok2",
   "fx": "robotC",
   "gain": 0.78
  },
  "мы узнали лимон делает чай кислее и светлее а сода мыльным и темным наклейка чайничек в альбом группы": {
   "file": "audio/vo/acid2_sticker.mp3",
   "who": "robik",
   "id": "acid2_sticker",
   "fx": "robotC",
   "gain": 0.66
  },
  "теплица робик оставил молоко на окне а утром оно стало густым и кисленьким робик удивился молоко превратилось": {
   "file": "audio/vo/acid3_narr.mp3",
   "who": "narrator",
   "id": "acid3_narr",
   "gain": 0.64
  },
  "кефир йогурт и ряженка тоже сделаны из молока какой из них кислее всех давайте проверим": {
   "file": "audio/vo/acid3_intro.mp3",
   "who": "robik",
   "id": "acid3_intro",
   "fx": "robotC",
   "gain": 0.67
  },
  "что окажется кислее всего": {
   "file": "audio/vo/acid3_guess.mp3",
   "who": "robik",
   "id": "acid3_guess",
   "fx": "robotC",
   "gain": 0.67
  },
  "йогурт он густой в нем кислинки больше всего": {
   "file": "audio/vo/acid3_opt_yogurt.mp3",
   "who": "asya",
   "id": "acid3_opt_yogurt",
   "gain": 0.88
  },
  "кефир он пахнет кисленько": {
   "file": "audio/vo/acid3_opt_kefir.mp3",
   "who": "tim",
   "id": "acid3_opt_kefir",
   "gain": 0.65
  },
  "а может ряженка": {
   "file": "audio/vo/acid3_opt_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_opt_ryazhenka",
   "fx": "robotC",
   "gain": 0.64
  },
  "сначала опустите меня в молоко": {
   "file": "audio/vo/acid3_c_milk.mp3",
   "who": "robik",
   "id": "acid3_c_milk",
   "fx": "robotC",
   "gain": 0.9
  },
  "запомнил молоко": {
   "file": "audio/vo/acid3_m_milk.mp3",
   "who": "robik",
   "id": "acid3_m_milk",
   "fx": "robotC",
   "gain": 0.56
  },
  "промойте меня теперь в кефир": {
   "file": "audio/vo/acid3_c_kefir.mp3",
   "who": "robik",
   "id": "acid3_c_kefir",
   "fx": "robotC",
   "gain": 0.78
  },
  "запомнил кефир": {
   "file": "audio/vo/acid3_m_kefir.mp3",
   "who": "robik",
   "id": "acid3_m_kefir",
   "fx": "robotC",
   "gain": 0.7
  },
  "снова промойте а теперь в йогурт": {
   "file": "audio/vo/acid3_c_yogurt.mp3",
   "who": "robik",
   "id": "acid3_c_yogurt",
   "fx": "robotC",
   "gain": 0.72
  },
  "запомнил йогурт": {
   "file": "audio/vo/acid3_m_yogurt.mp3",
   "who": "robik",
   "id": "acid3_m_yogurt",
   "fx": "robotC",
   "gain": 0.62
  },
  "и последняя ряженка": {
   "file": "audio/vo/acid3_c_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_c_ryazhenka",
   "fx": "robotC",
   "gain": 0.67
  },
  "запомнил ряженка": {
   "file": "audio/vo/acid3_m_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_m_ryazhenka",
   "fx": "robotC",
   "gain": 1.0
  },
  "кисленько": {
   "file": "audio/vo/acid3_r_quiet.mp3",
   "who": "robik",
   "id": "acid3_r_quiet",
   "fx": "robotC",
   "gain": 0.63
  },
  "кислее всего кефир прав тим нос не обманул": {
   "file": "audio/vo/acid3_win_kefir.mp3",
   "who": "robik",
   "id": "acid3_win_kefir",
   "fx": "robotC",
   "gain": 0.66
  },
  "кислее всего йогурт права алиса вот это да": {
   "file": "audio/vo/acid3_win_yogurt.mp3",
   "who": "robik",
   "id": "acid3_win_yogurt",
   "fx": "robotC",
   "gain": 0.74
  },
  "кислее всего ряженка вот это открытие": {
   "file": "audio/vo/acid3_win_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_win_ryazhenka",
   "fx": "robotC",
   "gain": 0.63
  },
  "почти одинаково кефир йогурт и ряженка почти одинаково кислые": {
   "file": "audio/vo/acid3_tie.mp3",
   "who": "robik",
   "id": "acid3_tie",
   "fx": "robotC",
   "gain": 0.75
  },
  "ой я перепутал стаканчики помогите найти нужный по кислинке": {
   "file": "audio/vo/acid3_game.mp3",
   "who": "robik",
   "id": "acid3_game",
   "fx": "robotC",
   "gain": 0.69
  },
  "кисловато попробуйте другой стаканчик": {
   "file": "audio/vo/acid3_g_low.mp3",
   "who": "robik",
   "id": "acid3_g_low",
   "fx": "robotC",
   "gain": 0.95
  },
  "не такой кислый попробуйте другой": {
   "file": "audio/vo/acid3_g_high.mp3",
   "who": "robik",
   "id": "acid3_g_high",
   "fx": "robotC",
   "gain": 0.8
  },
  "все стаканчики нашлись молочная загадка разгадана": {
   "file": "audio/vo/acid3_g_done.mp3",
   "who": "robik",
   "id": "acid3_g_done",
   "fx": "robotC",
   "gain": 0.7
  },
  "найдите самый кислый стаканчик": {
   "file": "audio/vo/acid3_z0.mp3",
   "who": "robik",
   "id": "acid3_z0",
   "fx": "robotC",
   "gain": 1.0
  },
  "нашли здесь кислее всех": {
   "file": "audio/vo/acid3_zok0.mp3",
   "who": "robik",
   "id": "acid3_zok0",
   "fx": "robotC",
   "gain": 1.0
  },
  "а теперь найдите молоко оно почти как вода": {
   "file": "audio/vo/acid3_z1.mp3",
   "who": "robik",
   "id": "acid3_z1",
   "fx": "robotC",
   "gain": 0.72
  },
  "точно это молоко": {
   "file": "audio/vo/acid3_zok1.mp3",
   "who": "robik",
   "id": "acid3_zok1",
   "fx": "robotC",
   "gain": 0.76
  },
  "и последняя загадка где ряженка": {
   "file": "audio/vo/acid3_z2.mp3",
   "who": "robik",
   "id": "acid3_z2",
   "fx": "robotC",
   "gain": 0.66
  },
  "ура вот она ряженка": {
   "file": "audio/vo/acid3_zok2.mp3",
   "who": "robik",
   "id": "acid3_zok2",
   "fx": "robotC",
   "gain": 0.76
  },
  "мы узнали из молока получаются кефир йогурт и ряженка и они кислее молока наклейка молочко в альбом группы": {
   "file": "audio/vo/acid3_sticker.mp3",
   "who": "robik",
   "id": "acid3_sticker",
   "fx": "robotC",
   "gain": 0.66
  },
  "дом здоровья алиса приложила ладошку к груди и услышала тук тук тук тук кто там стучит": {
   "file": "audio/vo/body1_narr.mp3",
   "who": "narrator",
   "id": "body1_narr",
   "gain": 0.63
  },
  "это стучит сердечко оно работает все время давайте узнаем когда оно стучит быстрее": {
   "file": "audio/vo/body1_intro.mp3",
   "who": "robik",
   "id": "body1_intro",
   "fx": "robotC",
   "gain": 0.65
  },
  "когда сердечко застучит быстрее всего": {
   "file": "audio/vo/body1_guess.mp3",
   "who": "robik",
   "id": "body1_guess",
   "fx": "robotC",
   "gain": 0.75
  },
  "после прыжков когда я бегаю сердечко прямо прыгает": {
   "file": "audio/vo/body1_opt_jumps.mp3",
   "who": "asya",
   "id": "body1_opt_jumps",
   "gain": 0.68
  },
  "всегда одинаково сердечко как часики тикает ровно": {
   "file": "audio/vo/body1_opt_same.mp3",
   "who": "tim",
   "id": "body1_opt_same",
   "gain": 0.7
  },
  "а может после отдыха": {
   "file": "audio/vo/body1_opt_after.mp3",
   "who": "robik",
   "id": "body1_opt_after",
   "fx": "robotC",
   "gain": 0.78
  },
  "сначала посидим спокойно наденьте меня на пальчик и не шевелитесь": {
   "file": "audio/vo/body1_c_rest.mp3",
   "who": "robik",
   "id": "body1_c_rest",
   "fx": "robotC",
   "gain": 0.6
  },
  "запомнил покой": {
   "file": "audio/vo/body1_m_rest.mp3",
   "who": "robik",
   "id": "body1_m_rest",
   "fx": "robotC",
   "gain": 0.94
  },
  "теперь снимите клипсу и сделайте десять прыжков считаем вместе потом сразу садитесь и надевайте меня": {
   "file": "audio/vo/body1_c_jumps.mp3",
   "who": "robik",
   "id": "body1_c_jumps",
   "fx": "robotC",
   "gain": 0.64
  },
  "запомнил после прыжков": {
   "file": "audio/vo/body1_m_jumps.mp3",
   "who": "robik",
   "id": "body1_m_jumps",
   "fx": "robotC",
   "gain": 0.92
  },
  "а теперь отдохнем целую минутку сидим тихо и дышим медленно": {
   "file": "audio/vo/body1_c_after.mp3",
   "who": "robik",
   "id": "body1_c_after",
   "fx": "robotC",
   "gain": 0.57
  },
  "запомнил после отдыха": {
   "file": "audio/vo/body1_m_after.mp3",
   "who": "robik",
   "id": "body1_m_after",
   "fx": "robotC",
   "gain": 0.76
  },
  "ого как быстро стучит": {
   "file": "audio/vo/body1_r_loud.mp3",
   "who": "robik",
   "id": "body1_r_loud",
   "fx": "robotC",
   "gain": 0.65
  },
  "стучит бодренько": {
   "file": "audio/vo/body1_r_mid.mp3",
   "who": "robik",
   "id": "body1_r_mid",
   "fx": "robotC",
   "gain": 0.61
  },
  "тук тук спокойно": {
   "file": "audio/vo/body1_r_quiet.mp3",
   "who": "robik",
   "id": "body1_r_quiet",
   "fx": "robotC",
   "gain": 0.83
  },
  "быстрее всего сердечко стучит после прыжков права алиса": {
   "file": "audio/vo/body1_win_jumps.mp3",
   "who": "robik",
   "id": "body1_win_jumps",
   "fx": "robotC",
   "gain": 0.57
  },
  "быстрее всего стучит после отдыха вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/body1_win_after.mp3",
   "who": "robik",
   "id": "body1_win_after",
   "fx": "robotC",
   "gain": 0.62
  },
  "почти одинаково прав тим сердечко стучало почти ровно": {
   "file": "audio/vo/body1_tie.mp3",
   "who": "robik",
   "id": "body1_tie",
   "fx": "robotC",
   "gain": 0.79
  },
  "робик тоже хочет делать зарядку помогите то разгоним сердечко то успокоим": {
   "file": "audio/vo/body1_game.mp3",
   "who": "robik",
   "id": "body1_game",
   "fx": "robotC",
   "gain": 0.64
  },
  "совсем спокойно можно чуть подвигаться": {
   "file": "audio/vo/body1_g_low.mp3",
   "who": "robik",
   "id": "body1_g_low",
   "fx": "robotC",
   "gain": 0.67
  },
  "быстро стучит посидим и подышим": {
   "file": "audio/vo/body1_g_high.mp3",
   "who": "robik",
   "id": "body1_g_high",
   "fx": "robotC",
   "gain": 1.0
  },
  "зарядка окончена сердечко сильное и отдохнувшее": {
   "file": "audio/vo/body1_g_done.mp3",
   "who": "robik",
   "id": "body1_g_done",
   "fx": "robotC",
   "gain": 0.74
  },
  "сначала посидим спокойно дышим медленно": {
   "file": "audio/vo/body1_z0.mp3",
   "who": "robik",
   "id": "body1_z0",
   "fx": "robotC",
   "gain": 0.82
  },
  "спокойно сердечко отдыхает": {
   "file": "audio/vo/body1_zok0.mp3",
   "who": "robik",
   "id": "body1_zok0",
   "fx": "robotC",
   "gain": 0.65
  },
  "а теперь зарядка немножко попрыгайте и сразу садитесь": {
   "file": "audio/vo/body1_z1.mp3",
   "who": "robik",
   "id": "body1_z1",
   "fx": "robotC",
   "gain": 0.66
  },
  "бодро сердечко разогналось": {
   "file": "audio/vo/body1_zok1.mp3",
   "who": "robik",
   "id": "body1_zok1",
   "fx": "robotC",
   "gain": 1.0
  },
  "а теперь успокоим сердечко сидим тихо и дышим медленно медленно": {
   "file": "audio/vo/body1_z2.mp3",
   "who": "robik",
   "id": "body1_z2",
   "fx": "robotC",
   "gain": 0.7
  },
  "успокоилось молодцы": {
   "file": "audio/vo/body1_zok2.mp3",
   "who": "robik",
   "id": "body1_zok2",
   "fx": "robotC",
   "gain": 0.79
  },
  "мы узнали когда мы двигаемся сердечко стучит быстрее а когда отдыхаем успокаивается наклейка сердечко в альбом группы": {
   "file": "audio/vo/body1_sticker.mp3",
   "who": "robik",
   "id": "body1_sticker",
   "fx": "robotC",
   "gain": 0.63
  },
  "дом здоровья тим пришел с прогулки и у него замерзли ручки алиса говорит потри ладошки и станет тепло": {
   "file": "audio/vo/body2_narr.mp3",
   "who": "narrator",
   "id": "body2_narr",
   "gain": 0.51
  },
  "правда ли ладошки греются если их потереть давайте проверим я буду мерить": {
   "file": "audio/vo/body2_intro.mp3",
   "who": "robik",
   "id": "body2_intro",
   "fx": "robotC",
   "gain": 0.6
  },
  "когда ладошки окажутся теплее всего": {
   "file": "audio/vo/body2_guess.mp3",
   "who": "robik",
   "id": "body2_guess",
   "fx": "robotC",
   "gain": 0.66
  },
  "после растирания я тер и ручки согрелись": {
   "file": "audio/vo/body2_opt_rubbed.mp3",
   "who": "tim",
   "id": "body2_opt_rubbed",
   "gain": 0.67
  },
  "как есть ладошки всегда теплые тереть не нужно": {
   "file": "audio/vo/body2_opt_palm.mp3",
   "who": "asya",
   "id": "body2_opt_palm",
   "gain": 0.89
  },
  "а может после холодного стаканчика": {
   "file": "audio/vo/body2_opt_cold.mp3",
   "who": "robik",
   "id": "body2_opt_cold",
   "fx": "robotC",
   "gain": 0.77
  },
  "сначала послушаем воздух в комнате меня пока никто не держит": {
   "file": "audio/vo/body2_c_air.mp3",
   "who": "robik",
   "id": "body2_c_air",
   "fx": "robotC",
   "gain": 0.64
  },
  "теперь зажмите меня в ладошках ничего не делаем просто держим": {
   "file": "audio/vo/body2_c_palm.mp3",
   "who": "robik",
   "id": "body2_c_palm",
   "fx": "robotC",
   "gain": 0.6
  },
  "положите меня на стол потрите ладошки десять раз и снова зажмите меня": {
   "file": "audio/vo/body2_c_rubbed.mp3",
   "who": "robik",
   "id": "body2_c_rubbed",
   "fx": "robotC",
   "gain": 0.64
  },
  "запомнил растерли": {
   "file": "audio/vo/body2_m_rubbed.mp3",
   "who": "robik",
   "id": "body2_m_rubbed",
   "fx": "robotC",
   "gain": 0.97
  },
  "а теперь коснитесь холодного стаканчика чуть чуть и сразу зажмите меня": {
   "file": "audio/vo/body2_c_cold.mp3",
   "who": "robik",
   "id": "body2_c_cold",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил после льда": {
   "file": "audio/vo/body2_m_cold.mp3",
   "who": "robik",
   "id": "body2_m_cold",
   "fx": "robotC",
   "gain": 0.64
  },
  "ой теплеет": {
   "file": "audio/vo/body2_r_rising.mp3",
   "who": "robik",
   "id": "body2_r_rising",
   "fx": "robotC",
   "gain": 0.55
  },
  "теплее всего ладошки после растирания прав тим": {
   "file": "audio/vo/body2_win_rubbed.mp3",
   "who": "robik",
   "id": "body2_win_rubbed",
   "fx": "robotC",
   "gain": 0.68
  },
  "теплее всего ладошки как есть права алиса вот это да": {
   "file": "audio/vo/body2_win_palm.mp3",
   "who": "robik",
   "id": "body2_win_palm",
   "fx": "robotC",
   "gain": 0.66
  },
  "теплее всего после холодного стаканчика вот это открытие давайте подумаем что случилось": {
   "file": "audio/vo/body2_win_cold.mp3",
   "who": "robik",
   "id": "body2_win_cold",
   "fx": "robotC",
   "gain": 0.6
  },
  "почти одинаково ладошки были почти одной температуры": {
   "file": "audio/vo/body2_tie.mp3",
   "who": "robik",
   "id": "body2_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "робик замерз согрейте меня ладошками а потом попробуем остудить": {
   "file": "audio/vo/body2_game.mp3",
   "who": "robik",
   "id": "body2_game",
   "fx": "robotC",
   "gain": 0.71
  },
  "холодно подержите меня в ладошках": {
   "file": "audio/vo/body2_g_low.mp3",
   "who": "robik",
   "id": "body2_g_low",
   "fx": "robotC",
   "gain": 0.67
  },
  "теплее чем нужно положите меня на стол": {
   "file": "audio/vo/body2_g_high.mp3",
   "who": "robik",
   "id": "body2_g_high",
   "fx": "robotC",
   "gain": 0.57
  },
  "робик согрелся и остыл ладошки отлично работают": {
   "file": "audio/vo/body2_g_done.mp3",
   "who": "robik",
   "id": "body2_g_done",
   "fx": "robotC",
   "gain": 0.61
  },
  "потрите ладошки и крепко зажмите меня согрейте": {
   "file": "audio/vo/body2_z0.mp3",
   "who": "robik",
   "id": "body2_z0",
   "fx": "robotC",
   "gain": 0.65
  },
  "тепло спасибо ладошки грелки": {
   "file": "audio/vo/body2_zok0.mp3",
   "who": "robik",
   "id": "body2_zok0",
   "fx": "robotC",
   "gain": 0.94
  },
  "ой жарковато положите меня на стол и подождите": {
   "file": "audio/vo/body2_z1.mp3",
   "who": "robik",
   "id": "body2_z1",
   "fx": "robotC",
   "gain": 0.65
  },
  "остыл как в комнате": {
   "file": "audio/vo/body2_zok1.mp3",
   "who": "robik",
   "id": "body2_zok1",
   "fx": "robotC",
   "gain": 0.64
  },
  "а теперь снова согрейте меня просто подержите в ладошках": {
   "file": "audio/vo/body2_z2.mp3",
   "who": "robik",
   "id": "body2_z2",
   "fx": "robotC",
   "gain": 0.62
  },
  "ура мне тепло и уютно": {
   "file": "audio/vo/body2_zok2.mp3",
   "who": "robik",
   "id": "body2_zok2",
   "fx": "robotC",
   "gain": 0.76
  },
  "мы узнали ладошки теплые а если их потереть становятся еще теплее наклейка ладошка в альбом группы": {
   "file": "audio/vo/body2_sticker.mp3",
   "who": "robik",
   "id": "body2_sticker",
   "fx": "robotC",
   "gain": 0.61
  },
  "дом здоровья вечером мама поет тиму колыбельную и он засыпает а на празднике все пляшут под веселую музыку": {
   "file": "audio/vo/body3_narr.mp3",
   "who": "narrator",
   "id": "body3_narr",
   "gain": 0.57
  },
  "интересно а сердечко слышит музыку давайте проверим как оно стучит под разные песенки": {
   "file": "audio/vo/body3_intro.mp3",
   "who": "robik",
   "id": "body3_intro",
   "fx": "robotC",
   "gain": 0.58
  },
  "под какую песенку сердечко застучит медленнее всего": {
   "file": "audio/vo/body3_guess.mp3",
   "who": "robik",
   "id": "body3_guess",
   "fx": "robotC",
   "gain": 0.64
  },
  "под колыбельную под нее даже сердечко засыпает": {
   "file": "audio/vo/body3_opt_lullaby.mp3",
   "who": "asya",
   "id": "body3_opt_lullaby",
   "gain": 1.0
  },
  "одинаково сердечко внутри оно музыку не слышит": {
   "file": "audio/vo/body3_opt_same.mp3",
   "who": "tim",
   "id": "body3_opt_same",
   "gain": 0.77
  },
  "а может под веселый танец": {
   "file": "audio/vo/body3_opt_dance.mp3",
   "who": "robik",
   "id": "body3_opt_dance",
   "fx": "robotC",
   "gain": 0.63
  },
  "сначала просто посидим тихо наденьте меня на пальчик": {
   "file": "audio/vo/body3_c_sit.mp3",
   "who": "robik",
   "id": "body3_c_sit",
   "fx": "robotC",
   "gain": 0.61
  },
  "запомнил сидим": {
   "file": "audio/vo/body3_m_sit.mp3",
   "who": "robik",
   "id": "body3_m_sit",
   "fx": "robotC",
   "gain": 0.7
  },
  "включите колыбельную медленно покачиваемся и дышим тихо тихо": {
   "file": "audio/vo/body3_c_lullaby.mp3",
   "who": "robik",
   "id": "body3_c_lullaby",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил колыбельная": {
   "file": "audio/vo/body3_m_lullaby.mp3",
   "who": "robik",
   "id": "body3_m_lullaby",
   "fx": "robotC",
   "gain": 0.74
  },
  "а теперь снимите клипсу и потанцуйте под веселую песенку потом сразу садитесь и надевайте меня": {
   "file": "audio/vo/body3_c_dance.mp3",
   "who": "robik",
   "id": "body3_c_dance",
   "fx": "robotC",
   "gain": 0.61
  },
  "запомнил танец": {
   "file": "audio/vo/body3_m_dance.mp3",
   "who": "robik",
   "id": "body3_m_dance",
   "fx": "robotC",
   "gain": 0.8
  },
  "тук тук тихонько": {
   "file": "audio/vo/body3_r_quiet.mp3",
   "who": "robik",
   "id": "body3_r_quiet",
   "fx": "robotC",
   "gain": 0.72
  },
  "медленнее всего сердечко стучит под колыбельную права алиса": {
   "file": "audio/vo/body3_win_lullaby.mp3",
   "who": "robik",
   "id": "body3_win_lullaby",
   "fx": "robotC",
   "gain": 0.56
  },
  "медленнее всего стучит после танца вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/body3_win_dance.mp3",
   "who": "robik",
   "id": "body3_win_dance",
   "fx": "robotC",
   "gain": 0.63
  },
  "почти одинаково прав тим под обе песенки сердечко стучало почти ровно": {
   "file": "audio/vo/body3_tie.mp3",
   "who": "robik",
   "id": "body3_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "робик будет заказывать как стучать сердечку а вы помогайте музыкой и движениями": {
   "file": "audio/vo/body3_game.mp3",
   "who": "robik",
   "id": "body3_game",
   "fx": "robotC",
   "gain": 0.73
  },
  "совсем медленно можно чуть подвигаться": {
   "file": "audio/vo/body3_g_low.mp3",
   "who": "robik",
   "id": "body3_g_low",
   "fx": "robotC",
   "gain": 0.87
  },
  "быстро стучит посидим и подышим под колыбельную": {
   "file": "audio/vo/body3_g_high.mp3",
   "who": "robik",
   "id": "body3_g_high",
   "fx": "robotC",
   "gain": 0.65
  },
  "все заказы выполнены теперь вы умеете помогать своему сердечку": {
   "file": "audio/vo/body3_g_done.mp3",
   "who": "robik",
   "id": "body3_g_done",
   "fx": "robotC",
   "gain": 0.77
  },
  "первый заказ быстро немножко потанцуйте и сразу садитесь": {
   "file": "audio/vo/body3_z0.mp3",
   "who": "robik",
   "id": "body3_z0",
   "fx": "robotC",
   "gain": 0.66
  },
  "быстро вот это танец": {
   "file": "audio/vo/body3_zok0.mp3",
   "who": "robik",
   "id": "body3_zok0",
   "fx": "robotC",
   "gain": 0.75
  },
  "второй заказ медленно включаем колыбельную и покачиваемся": {
   "file": "audio/vo/body3_z1.mp3",
   "who": "robik",
   "id": "body3_z1",
   "fx": "robotC",
   "gain": 0.64
  },
  "медленно сердечко отдыхает": {
   "file": "audio/vo/body3_zok1.mp3",
   "who": "robik",
   "id": "body3_zok1",
   "fx": "robotC",
   "gain": 0.63
  },
  "и последний заказ как обычно просто посидите и послушайте тишину": {
   "file": "audio/vo/body3_z2.mp3",
   "who": "robik",
   "id": "body3_z2",
   "fx": "robotC",
   "gain": 0.8
  },
  "как обычно ура все заказы готовы": {
   "file": "audio/vo/body3_zok2.mp3",
   "who": "robik",
   "id": "body3_zok2",
   "fx": "robotC",
   "gain": 0.66
  },
  "мы узнали под тихую песенку сердечко отдыхает а в веселом танце стучит быстрее наклейка нотка в альбом группы": {
   "file": "audio/vo/body3_sticker.mp3",
   "who": "robik",
   "id": "body3_sticker",
   "fx": "robotC",
   "gain": 0.67
  },
  "зал силы алиса и тим собирают рюкзак в поход рюкзак становится все тяжелее лямки тянут плечи вниз": {
   "file": "audio/vo/force1_narr.mp3",
   "who": "narrator",
   "id": "force1_narr",
   "gain": 0.62
  },
  "что тянет вниз сильнее всего повесьте вещи на мой крючок и я почувствую": {
   "file": "audio/vo/force1_intro.mp3",
   "who": "robik",
   "id": "force1_intro",
   "fx": "robotC",
   "gain": 0.73
  },
  "что сильнее всего потянет мой крючок вниз": {
   "file": "audio/vo/force1_guess.mp3",
   "who": "robik",
   "id": "force1_guess",
   "fx": "robotC",
   "gain": 0.65
  },
  "яблоко оно круглое и сочное внутри много сока": {
   "file": "audio/vo/force1_opt_apple.mp3",
   "who": "asya",
   "id": "force1_opt_apple",
   "gain": 1.0
  },
  "книжка в ней столько страниц": {
   "file": "audio/vo/force1_opt_book.mp3",
   "who": "tim",
   "id": "force1_opt_book",
   "gain": 0.76
  },
  "а может машинка она же железная": {
   "file": "audio/vo/force1_opt_car.mp3",
   "who": "robik",
   "id": "force1_opt_car",
   "fx": "robotC",
   "gain": 0.9
  },
  "сначала повесьте на мой крючок пустой мешочек": {
   "file": "audio/vo/force1_c_empty.mp3",
   "who": "robik",
   "id": "force1_c_empty",
   "fx": "robotC",
   "gain": 1.0
  },
  "запомнил пустой мешочек": {
   "file": "audio/vo/force1_m_empty.mp3",
   "who": "robik",
   "id": "force1_m_empty",
   "fx": "robotC",
   "gain": 0.95
  },
  "теперь положите в мешочек машинку": {
   "file": "audio/vo/force1_c_car.mp3",
   "who": "robik",
   "id": "force1_c_car",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил машинка": {
   "file": "audio/vo/force1_m_car.mp3",
   "who": "robik",
   "id": "force1_m_car",
   "fx": "robotC",
   "gain": 0.86
  },
  "достаньте машинку и положите яблоко": {
   "file": "audio/vo/force1_c_apple.mp3",
   "who": "robik",
   "id": "force1_c_apple",
   "fx": "robotC",
   "gain": 0.94
  },
  "запомнил яблоко": {
   "file": "audio/vo/force1_m_apple.mp3",
   "who": "robik",
   "id": "force1_m_apple",
   "fx": "robotC",
   "gain": 0.78
  },
  "а теперь вместо яблока книжку": {
   "file": "audio/vo/force1_c_book.mp3",
   "who": "robik",
   "id": "force1_c_book",
   "fx": "robotC",
   "gain": 0.97
  },
  "запомнил книжка": {
   "file": "audio/vo/force1_m_book.mp3",
   "who": "robik",
   "id": "force1_m_book",
   "fx": "robotC",
   "gain": 0.74
  },
  "ух как тянет": {
   "file": "audio/vo/force1_r_loud.mp3",
   "who": "robik",
   "id": "force1_r_loud",
   "fx": "robotC",
   "gain": 0.49
  },
  "тянет понемножку": {
   "file": "audio/vo/force1_r_mid.mp3",
   "who": "robik",
   "id": "force1_r_mid",
   "fx": "robotC",
   "gain": 0.6
  },
  "легко легко": {
   "file": "audio/vo/force1_r_quiet.mp3",
   "who": "robik",
   "id": "force1_r_quiet",
   "fx": "robotC",
   "gain": 0.56
  },
  "сильнее всего тянет книжка прав тим вот какая тяжелая": {
   "file": "audio/vo/force1_win_book.mp3",
   "who": "robik",
   "id": "force1_win_book",
   "fx": "robotC",
   "gain": 0.7
  },
  "сильнее всего тянет яблоко права алиса вот это да": {
   "file": "audio/vo/force1_win_apple.mp3",
   "who": "robik",
   "id": "force1_win_apple",
   "fx": "robotC",
   "gain": 0.71
  },
  "сильнее всего тянет машинка вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force1_win_car.mp3",
   "who": "robik",
   "id": "force1_win_car",
   "fx": "robotC",
   "gain": 0.64
  },
  "почти одинаково все вещи тянут крючок почти одинаково": {
   "file": "audio/vo/force1_tie.mp3",
   "who": "robik",
   "id": "force1_tie",
   "fx": "robotC",
   "gain": 0.69
  },
  "я буду подъемным краном соберите в мешочек груз какой я попрошу и повесьте на мой крючок": {
   "file": "audio/vo/force1_game.mp3",
   "who": "robik",
   "id": "force1_game",
   "fx": "robotC",
   "gain": 0.71
  },
  "легковато добавьте что нибудь в мешочек": {
   "file": "audio/vo/force1_g_low.mp3",
   "who": "robik",
   "id": "force1_g_low",
   "fx": "robotC",
   "gain": 0.8
  },
  "тяжеловато выньте что нибудь из мешочка": {
   "file": "audio/vo/force1_g_high.mp3",
   "who": "robik",
   "id": "force1_g_high",
   "fx": "robotC",
   "gain": 0.75
  },
  "все грузы подняты отличная работа строители": {
   "file": "audio/vo/force1_g_done.mp3",
   "who": "robik",
   "id": "force1_g_done",
   "fx": "robotC",
   "gain": 0.67
  },
  "первый груз легкий положите в мешочек что нибудь легкое": {
   "file": "audio/vo/force1_z0.mp3",
   "who": "robik",
   "id": "force1_z0",
   "fx": "robotC",
   "gain": 0.62
  },
  "легкий груз поднят": {
   "file": "audio/vo/force1_zok0.mp3",
   "who": "robik",
   "id": "force1_zok0",
   "fx": "robotC",
   "gain": 0.81
  },
  "второй груз средний не легкий и не тяжелый": {
   "file": "audio/vo/force1_z1.mp3",
   "who": "robik",
   "id": "force1_z1",
   "fx": "robotC",
   "gain": 0.6
  },
  "средний груз поехал": {
   "file": "audio/vo/force1_zok1.mp3",
   "who": "robik",
   "id": "force1_zok1",
   "fx": "robotC",
   "gain": 0.81
  },
  "а теперь тяжелый груз добавьте что нибудь потяжелее": {
   "file": "audio/vo/force1_z2.mp3",
   "who": "robik",
   "id": "force1_z2",
   "fx": "robotC",
   "gain": 0.67
  },
  "ух тяжелый груз поднят": {
   "file": "audio/vo/force1_zok2.mp3",
   "who": "robik",
   "id": "force1_zok2",
   "fx": "robotC",
   "gain": 0.58
  },
  "мы узнали тяжелые вещи тянут вниз сильнее чем легкие наклейка рюкзачок в альбом группы": {
   "file": "audio/vo/force1_sticker.mp3",
   "who": "robik",
   "id": "force1_sticker",
   "fx": "robotC",
   "gain": 0.58
  },
  "зал силы алиса растягивает резиночку для волос а резиночка тянет пальцы обратно тим удивляется она что сильная": {
   "file": "audio/vo/force2_narr.mp3",
   "who": "narrator",
   "id": "force2_narr",
   "gain": 0.57
  },
  "давайте проверим как сильно тянет резиночка привяжите ее к моему крючку": {
   "file": "audio/vo/force2_intro.mp3",
   "who": "robik",
   "id": "force2_intro",
   "fx": "robotC",
   "gain": 0.72
  },
  "когда резинка потянет мой крючок сильнее всего": {
   "file": "audio/vo/force2_guess.mp3",
   "who": "robik",
   "id": "force2_guess",
   "fx": "robotC",
   "gain": 0.7
  },
  "когда растянем на две ладошки резинке тогда тяжело": {
   "file": "audio/vo/force2_opt_twopalm.mp3",
   "who": "asya",
   "id": "force2_opt_twopalm",
   "gain": 0.97
  },
  "всегда одинаково резинка то одна и та же": {
   "file": "audio/vo/force2_opt_same.mp3",
   "who": "tim",
   "id": "force2_opt_same",
   "gain": 0.67
  },
  "а может когда растянем чуть чуть": {
   "file": "audio/vo/force2_opt_little.mp3",
   "who": "robik",
   "id": "force2_opt_little",
   "fx": "robotC",
   "gain": 0.88
  },
  "сначала не тяните резинка просто лежит": {
   "file": "audio/vo/force2_c_loose.mp3",
   "who": "robik",
   "id": "force2_c_loose",
   "fx": "robotC",
   "gain": 0.69
  },
  "запомнил не растянута": {
   "file": "audio/vo/force2_m_loose.mp3",
   "who": "robik",
   "id": "force2_m_loose",
   "fx": "robotC",
   "gain": 0.82
  },
  "теперь растяните резинку чуть чуть на пальчик": {
   "file": "audio/vo/force2_c_little.mp3",
   "who": "robik",
   "id": "force2_c_little",
   "fx": "robotC",
   "gain": 0.59
  },
  "запомнил чуть чуть": {
   "file": "audio/vo/force2_m_little.mp3",
   "who": "robik",
   "id": "force2_m_little",
   "fx": "robotC",
   "gain": 0.66
  },
  "а теперь растяните на одну ладошку": {
   "file": "audio/vo/force2_c_palm.mp3",
   "who": "robik",
   "id": "force2_c_palm",
   "fx": "robotC",
   "gain": 0.8
  },
  "запомнил на ладошку": {
   "file": "audio/vo/force2_m_palm.mp3",
   "who": "robik",
   "id": "force2_m_palm",
   "fx": "robotC",
   "gain": 0.8
  },
  "и последний раз на две ладошки держите крепко": {
   "file": "audio/vo/force2_c_twopalm.mp3",
   "who": "robik",
   "id": "force2_c_twopalm",
   "fx": "robotC",
   "gain": 0.84
  },
  "запомнил на две ладошки": {
   "file": "audio/vo/force2_m_twopalm.mp3",
   "who": "robik",
   "id": "force2_m_twopalm",
   "fx": "robotC",
   "gain": 0.72
  },
  "ух как сильно тянет": {
   "file": "audio/vo/force2_r_loud.mp3",
   "who": "robik",
   "id": "force2_r_loud",
   "fx": "robotC",
   "gain": 0.81
  },
  "тянет все сильнее": {
   "file": "audio/vo/force2_r_mid.mp3",
   "who": "robik",
   "id": "force2_r_mid",
   "fx": "robotC",
   "gain": 0.6
  },
  "тянет слабенько": {
   "file": "audio/vo/force2_r_quiet.mp3",
   "who": "robik",
   "id": "force2_r_quiet",
   "fx": "robotC",
   "gain": 0.92
  },
  "сильнее всего резинка тянет когда ее растянули на две ладошки права алиса": {
   "file": "audio/vo/force2_win_twopalm.mp3",
   "who": "robik",
   "id": "force2_win_twopalm",
   "fx": "robotC",
   "gain": 0.61
  },
  "сильнее всего резинка тянет на одной ладошке вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force2_win_palm.mp3",
   "who": "robik",
   "id": "force2_win_palm",
   "fx": "robotC",
   "gain": 0.6
  },
  "сильнее всего резинка тянет чуть чуть растянутая вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force2_win_little.mp3",
   "who": "robik",
   "id": "force2_win_little",
   "fx": "robotC",
   "gain": 0.58
  },
  "почти одинаково прав тим резинка тянет почти одинаково как ни растягивай": {
   "file": "audio/vo/force2_tie.mp3",
   "who": "robik",
   "id": "force2_tie",
   "fx": "robotC",
   "gain": 0.82
  },
  "теперь растяните резиночку как раз так как я попрошу и подержите": {
   "file": "audio/vo/force2_game.mp3",
   "who": "robik",
   "id": "force2_game",
   "fx": "robotC",
   "gain": 0.67
  },
  "слабовато растяните чуть дальше": {
   "file": "audio/vo/force2_g_low.mp3",
   "who": "robik",
   "id": "force2_g_low",
   "fx": "robotC",
   "gain": 0.86
  },
  "слишком сильно отпустите чуть чуть назад": {
   "file": "audio/vo/force2_g_high.mp3",
   "who": "robik",
   "id": "force2_g_high",
   "fx": "robotC",
   "gain": 0.6
  },
  "все задания выполнены вы отлично чувствуете резиночку": {
   "file": "audio/vo/force2_g_done.mp3",
   "who": "robik",
   "id": "force2_g_done",
   "fx": "robotC",
   "gain": 0.74
  },
  "сначала растяните резинку совсем чуть чуть": {
   "file": "audio/vo/force2_z0.mp3",
   "who": "robik",
   "id": "force2_z0",
   "fx": "robotC",
   "gain": 0.84
  },
  "чуть чуть как раз": {
   "file": "audio/vo/force2_zok0.mp3",
   "who": "robik",
   "id": "force2_zok0",
   "fx": "robotC",
   "gain": 0.57
  },
  "а теперь посильнее примерно на ладошку": {
   "file": "audio/vo/force2_z1.mp3",
   "who": "robik",
   "id": "force2_z1",
   "fx": "robotC",
   "gain": 0.81
  },
  "как раз посередине": {
   "file": "audio/vo/force2_zok1.mp3",
   "who": "robik",
   "id": "force2_zok1",
   "fx": "robotC",
   "gain": 0.74
  },
  "а теперь сильно растяните подальше и держите": {
   "file": "audio/vo/force2_z2.mp3",
   "who": "robik",
   "id": "force2_z2",
   "fx": "robotC",
   "gain": 0.75
  },
  "ух сильно ура": {
   "file": "audio/vo/force2_zok2.mp3",
   "who": "robik",
   "id": "force2_zok2",
   "fx": "robotC",
   "gain": 0.74
  },
  "мы узнали чем сильнее растянешь резинку тем сильнее она тянет назад наклейка резиночка в альбом группы": {
   "file": "audio/vo/force2_sticker.mp3",
   "who": "robik",
   "id": "force2_sticker",
   "fx": "robotC",
   "gain": 0.57
  },
  "зал силы тим катает кубики в коробочке как на санках по полу коробочка едет легко а на ковре будто застревает": {
   "file": "audio/vo/force3_narr.mp3",
   "who": "narrator",
   "id": "force3_narr",
   "gain": 0.69
  },
  "где тянуть коробочку легче а где труднее прицепите ее к моему крючку и я почувствую": {
   "file": "audio/vo/force3_intro.mp3",
   "who": "robik",
   "id": "force3_intro",
   "fx": "robotC",
   "gain": 0.66
  },
  "где мне придется тянуть коробочку сильнее всего": {
   "file": "audio/vo/force3_guess.mp3",
   "who": "robik",
   "id": "force3_guess",
   "fx": "robotC",
   "gain": 0.63
  },
  "по ковру он мохнатый коробочка цепляется": {
   "file": "audio/vo/force3_opt_carpet.mp3",
   "who": "tim",
   "id": "force3_opt_carpet",
   "gain": 0.63
  },
  "по столу он твердый и большой": {
   "file": "audio/vo/force3_opt_table.mp3",
   "who": "asya",
   "id": "force3_opt_table",
   "gain": 0.63
  },
  "а может по подносу": {
   "file": "audio/vo/force3_opt_tray.mp3",
   "who": "robik",
   "id": "force3_opt_tray",
   "fx": "robotC",
   "gain": 0.63
  },
  "сначала прицепите коробочку и не тяните пусть постоит": {
   "file": "audio/vo/force3_c_still.mp3",
   "who": "robik",
   "id": "force3_c_still",
   "fx": "robotC",
   "gain": 0.66
  },
  "запомнил стоит на месте": {
   "file": "audio/vo/force3_m_still.mp3",
   "who": "robik",
   "id": "force3_m_still",
   "fx": "robotC",
   "gain": 1.0
  },
  "теперь медленно тяните коробочку по подносу": {
   "file": "audio/vo/force3_c_tray.mp3",
   "who": "robik",
   "id": "force3_c_tray",
   "fx": "robotC",
   "gain": 0.55
  },
  "запомнил поднос": {
   "file": "audio/vo/force3_m_tray.mp3",
   "who": "robik",
   "id": "force3_m_tray",
   "fx": "robotC",
   "gain": 0.81
  },
  "а теперь по столу так же медленно": {
   "file": "audio/vo/force3_c_table.mp3",
   "who": "robik",
   "id": "force3_c_table",
   "fx": "robotC",
   "gain": 1.0
  },
  "и последний раз по ковру": {
   "file": "audio/vo/force3_c_carpet.mp3",
   "who": "robik",
   "id": "force3_c_carpet",
   "fx": "robotC",
   "gain": 0.9
  },
  "запомнил ковер": {
   "file": "audio/vo/force3_m_carpet.mp3",
   "who": "robik",
   "id": "force3_m_carpet",
   "fx": "robotC",
   "gain": 0.76
  },
  "ух тяжело тянуть": {
   "file": "audio/vo/force3_r_loud.mp3",
   "who": "robik",
   "id": "force3_r_loud",
   "fx": "robotC",
   "gain": 0.66
  },
  "едет но с трудом": {
   "file": "audio/vo/force3_r_mid.mp3",
   "who": "robik",
   "id": "force3_r_mid",
   "fx": "robotC",
   "gain": 0.6
  },
  "легко скользит": {
   "file": "audio/vo/force3_r_quiet.mp3",
   "who": "robik",
   "id": "force3_r_quiet",
   "fx": "robotC",
   "gain": 0.62
  },
  "труднее всего тянуть по ковру прав тим ворсинки цепляются": {
   "file": "audio/vo/force3_win_carpet.mp3",
   "who": "robik",
   "id": "force3_win_carpet",
   "fx": "robotC",
   "gain": 0.64
  },
  "труднее всего тянуть по столу права алиса вот это да": {
   "file": "audio/vo/force3_win_table.mp3",
   "who": "robik",
   "id": "force3_win_table",
   "fx": "robotC",
   "gain": 0.68
  },
  "труднее всего тянуть по подносу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force3_win_tray.mp3",
   "who": "robik",
   "id": "force3_win_tray",
   "fx": "robotC",
   "gain": 0.63
  },
  "почти одинаково везде тянуть почти одинаково трудно": {
   "file": "audio/vo/force3_tie.mp3",
   "who": "robik",
   "id": "force3_tie",
   "fx": "robotC",
   "gain": 0.69
  },
  "коробочка поедет по трем дорожкам тяните ее так ровно чтобы стрелка не убегала из зеленой полосы": {
   "file": "audio/vo/force3_game.mp3",
   "who": "robik",
   "id": "force3_game",
   "fx": "robotC",
   "gain": 0.65
  },
  "слабовато тяните чуть сильнее": {
   "file": "audio/vo/force3_g_low.mp3",
   "who": "robik",
   "id": "force3_g_low",
   "fx": "robotC",
   "gain": 0.8
  },
  "слишком сильно тяните помягче": {
   "file": "audio/vo/force3_g_high.mp3",
   "who": "robik",
   "id": "force3_g_high",
   "fx": "robotC",
   "gain": 0.96
  },
  "все дорожки пройдены коробочка санки довольна": {
   "file": "audio/vo/force3_g_done.mp3",
   "who": "robik",
   "id": "force3_g_done",
   "fx": "robotC",
   "gain": 0.61
  },
  "первая дорожка гладкий поднос тяните тихонько и ровно": {
   "file": "audio/vo/force3_z0.mp3",
   "who": "robik",
   "id": "force3_z0",
   "fx": "robotC",
   "gain": 0.6
  },
  "ровненько коробочка доехала": {
   "file": "audio/vo/force3_zok0.mp3",
   "who": "robik",
   "id": "force3_zok0",
   "fx": "robotC",
   "gain": 0.8
  },
  "вторая дорожка по столу": {
   "file": "audio/vo/force3_z1.mp3",
   "who": "robik",
   "id": "force3_z1",
   "fx": "robotC",
   "gain": 0.55
  },
  "отлично ровная езда": {
   "file": "audio/vo/force3_zok1.mp3",
   "who": "robik",
   "id": "force3_zok1",
   "fx": "robotC",
   "gain": 0.82
  },
  "и последняя по ковру тут придется потянуть сильнее": {
   "file": "audio/vo/force3_z2.mp3",
   "who": "robik",
   "id": "force3_z2",
   "fx": "robotC",
   "gain": 0.63
  },
  "ура даже по ковру доехали": {
   "file": "audio/vo/force3_zok2.mp3",
   "who": "robik",
   "id": "force3_zok2",
   "fx": "robotC",
   "gain": 0.95
  },
  "мы узнали по гладкому тянуть легко а по шершавому трудно наклейка санки в альбом группы": {
   "file": "audio/vo/force3_sticker.mp3",
   "who": "robik",
   "id": "force3_sticker",
   "fx": "robotC",
   "gain": 0.66
  },
  "площадка робик строит гоночную трассу горку он сделал из доски и книжек а машинка уже ждет старта": {
   "file": "audio/vo/move1_narr.mp3",
   "who": "narrator",
   "id": "move1_narr",
   "gain": 0.6
  },
  "я хочу чтобы машинка укатилась как можно дальше какую горку построить давайте проверим": {
   "file": "audio/vo/move1_intro.mp3",
   "who": "robik",
   "id": "move1_intro",
   "fx": "robotC",
   "gain": 0.6
  },
  "с какой горки машинка укатится дальше всего": {
   "file": "audio/vo/move1_guess.mp3",
   "who": "robik",
   "id": "move1_guess",
   "fx": "robotC",
   "gain": 0.66
  },
  "с высокой она разгонится как ракета": {
   "file": "audio/vo/move1_opt_high.mp3",
   "who": "tim",
   "id": "move1_opt_high",
   "gain": 0.7
  },
  "одинаково машинка то одна и та же": {
   "file": "audio/vo/move1_opt_same.mp3",
   "who": "asya",
   "id": "move1_opt_same",
   "gain": 0.93
  },
  "а может с низкой": {
   "file": "audio/vo/move1_opt_low.mp3",
   "who": "robik",
   "id": "move1_opt_low",
   "fx": "robotC",
   "gain": 0.71
  },
  "сначала поставьте машинку прямо передо мной у самой горки": {
   "file": "audio/vo/move1_c_start.mp3",
   "who": "robik",
   "id": "move1_c_start",
   "fx": "robotC",
   "gain": 0.59
  },
  "запомнил у робика": {
   "file": "audio/vo/move1_m_start.mp3",
   "who": "robik",
   "id": "move1_m_start",
   "fx": "robotC",
   "gain": 0.64
  },
  "положите под горку одну книжку отпустите машинку и подождите пока она остановится": {
   "file": "audio/vo/move1_c_low.mp3",
   "who": "robik",
   "id": "move1_c_low",
   "fx": "robotC",
   "gain": 0.63
  },
  "запомнил одна книжка": {
   "file": "audio/vo/move1_m_low.mp3",
   "who": "robik",
   "id": "move1_m_low",
   "fx": "robotC",
   "gain": 0.79
  },
  "теперь горка повыше на двух книжках отпускайте": {
   "file": "audio/vo/move1_c_mid.mp3",
   "who": "robik",
   "id": "move1_c_mid",
   "fx": "robotC",
   "gain": 0.63
  },
  "запомнил две книжки": {
   "file": "audio/vo/move1_m_mid.mp3",
   "who": "robik",
   "id": "move1_m_mid",
   "fx": "robotC",
   "gain": 0.72
  },
  "а теперь самая высокая горка на трех книжках поехали": {
   "file": "audio/vo/move1_c_high.mp3",
   "who": "robik",
   "id": "move1_c_high",
   "fx": "robotC",
   "gain": 0.7
  },
  "запомнил три книжки": {
   "file": "audio/vo/move1_m_high.mp3",
   "who": "robik",
   "id": "move1_m_high",
   "fx": "robotC",
   "gain": 0.75
  },
  "ого как далеко укатилась": {
   "file": "audio/vo/move1_r_loud.mp3",
   "who": "robik",
   "id": "move1_r_loud",
   "fx": "robotC",
   "gain": 0.59
  },
  "укатилась подальше": {
   "file": "audio/vo/move1_r_mid.mp3",
   "who": "robik",
   "id": "move1_r_mid",
   "fx": "robotC",
   "gain": 0.71
  },
  "близко близко": {
   "file": "audio/vo/move1_r_quiet.mp3",
   "who": "robik",
   "id": "move1_r_quiet",
   "fx": "robotC",
   "gain": 0.57
  },
  "дальше всего машинка укатилась с высокой горки прав тим": {
   "file": "audio/vo/move1_win_high.mp3",
   "who": "robik",
   "id": "move1_win_high",
   "fx": "robotC",
   "gain": 0.66
  },
  "дальше всего машинка укатилась со средней горки вот это открытие давайте прокатим еще раз": {
   "file": "audio/vo/move1_win_mid.mp3",
   "who": "robik",
   "id": "move1_win_mid",
   "fx": "robotC",
   "gain": 0.65
  },
  "дальше всего машинка укатилась с низкой горки вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/move1_win_low.mp3",
   "who": "robik",
   "id": "move1_win_low",
   "fx": "robotC",
   "gain": 0.63
  },
  "почти одинаково права алиса машинка укатилась почти одинаково с любой горки": {
   "file": "audio/vo/move1_tie.mp3",
   "who": "robik",
   "id": "move1_tie",
   "fx": "robotC",
   "gain": 0.76
  },
  "на моей трассе есть три парковки близко посередине и далеко поставьте машинку на нужную парковку": {
   "file": "audio/vo/move1_game.mp3",
   "who": "robik",
   "id": "move1_game",
   "fx": "robotC",
   "gain": 0.66
  },
  "слишком близко отвезите машинку подальше": {
   "file": "audio/vo/move1_g_low.mp3",
   "who": "robik",
   "id": "move1_g_low",
   "fx": "robotC",
   "gain": 0.74
  },
  "далековато подвезите машинку ближе ко мне": {
   "file": "audio/vo/move1_g_high.mp3",
   "who": "robik",
   "id": "move1_g_high",
   "fx": "robotC",
   "gain": 0.69
  },
  "все машинки на парковках трасса готова к гонкам": {
   "file": "audio/vo/move1_g_done.mp3",
   "who": "robik",
   "id": "move1_g_done",
   "fx": "robotC",
   "gain": 0.71
  },
  "первая парковка совсем рядом со мной": {
   "file": "audio/vo/move1_z0.mp3",
   "who": "robik",
   "id": "move1_z0",
   "fx": "robotC",
   "gain": 0.79
  },
  "припарковались близко": {
   "file": "audio/vo/move1_zok0.mp3",
   "who": "robik",
   "id": "move1_zok0",
   "fx": "robotC",
   "gain": 1.0
  },
  "а теперь парковка посередине дорожки": {
   "file": "audio/vo/move1_z1.mp3",
   "who": "robik",
   "id": "move1_z1",
   "fx": "robotC",
   "gain": 0.8
  },
  "и последняя парковка далеко далеко у финиша": {
   "file": "audio/vo/move1_z2.mp3",
   "who": "robik",
   "id": "move1_z2",
   "fx": "robotC",
   "gain": 0.61
  },
  "ура доехали до финиша": {
   "file": "audio/vo/move1_zok2.mp3",
   "who": "robik",
   "id": "move1_zok2",
   "fx": "robotC",
   "gain": 0.88
  },
  "мы узнали чем выше горка тем сильнее машинка разгоняется и тем дальше катится наклейка машинка в альбом группы": {
   "file": "audio/vo/move1_sticker.mp3",
   "who": "robik",
   "id": "move1_sticker",
   "fx": "robotC",
   "gain": 0.79
  },
  "площадка на коврике нарисовано болото с кочками робик объявляет соревнование лягушат кто как умеет прыгать": {
   "file": "audio/vo/move2_narr.mp3",
   "who": "narrator",
   "id": "move2_narr",
   "gain": 0.59
  },
  "ква сегодня вы лягушата давайте узнаем как прыгнуть дальше всего я буду мерить": {
   "file": "audio/vo/move2_intro.mp3",
   "who": "robik",
   "id": "move2_intro",
   "fx": "robotC",
   "gain": 0.69
  },
  "как лягушонок прыгнет дальше всего": {
   "file": "audio/vo/move2_guess.mp3",
   "who": "robik",
   "id": "move2_guess",
   "fx": "robotC",
   "gain": 0.92
  },
  "со взмахом рук руки тянут меня вперед": {
   "file": "audio/vo/move2_opt_swing.mp3",
   "who": "asya",
   "id": "move2_opt_swing",
   "gain": 0.7
  },
  "на одной ножке вся сила в одну ногу как у кузнечика": {
   "file": "audio/vo/move2_opt_oneleg.mp3",
   "who": "tim",
   "id": "move2_opt_oneleg",
   "gain": 0.74
  },
  "а может все равно одинаково": {
   "file": "audio/vo/move2_opt_same.mp3",
   "who": "robik",
   "id": "move2_opt_same",
   "fx": "robotC",
   "gain": 0.63
  },
  "сначала просто встаньте у черты носочками к ней не прыгаем": {
   "file": "audio/vo/move2_c_line.mp3",
   "who": "robik",
   "id": "move2_c_line",
   "fx": "robotC",
   "gain": 0.63
  },
  "запомнил у черты": {
   "file": "audio/vo/move2_m_line.mp3",
   "who": "robik",
   "id": "move2_m_line",
   "fx": "robotC",
   "gain": 0.79
  },
  "спрячьте руки за спину прыгайте двумя ногами вперед и замрите": {
   "file": "audio/vo/move2_c_hands.mp3",
   "who": "robik",
   "id": "move2_c_hands",
   "fx": "robotC",
   "gain": 0.67
  },
  "запомнил руки за спиной": {
   "file": "audio/vo/move2_m_hands.mp3",
   "who": "robik",
   "id": "move2_m_hands",
   "fx": "robotC",
   "gain": 0.8
  },
  "вернитесь к черте теперь махните руками вперед и прыгайте двумя ногами": {
   "file": "audio/vo/move2_c_swing.mp3",
   "who": "robik",
   "id": "move2_c_swing",
   "fx": "robotC",
   "gain": 0.64
  },
  "запомнил взмах рук": {
   "file": "audio/vo/move2_m_swing.mp3",
   "who": "robik",
   "id": "move2_m_swing",
   "fx": "robotC",
   "gain": 0.7
  },
  "и последний прыжок на одной ножке приземляйтесь на обе ноги и замрите": {
   "file": "audio/vo/move2_c_oneleg.mp3",
   "who": "robik",
   "id": "move2_c_oneleg",
   "fx": "robotC",
   "gain": 0.71
  },
  "запомнил одна ножка": {
   "file": "audio/vo/move2_m_oneleg.mp3",
   "who": "robik",
   "id": "move2_m_oneleg",
   "fx": "robotC",
   "gain": 0.79
  },
  "ква вот это прыжок": {
   "file": "audio/vo/move2_r_loud.mp3",
   "who": "robik",
   "id": "move2_r_loud",
   "fx": "robotC",
   "gain": 0.76
  },
  "хороший прыжок": {
   "file": "audio/vo/move2_r_mid.mp3",
   "who": "robik",
   "id": "move2_r_mid",
   "fx": "robotC",
   "gain": 0.66
  },
  "совсем рядом": {
   "file": "audio/vo/move2_r_quiet.mp3",
   "who": "robik",
   "id": "move2_r_quiet",
   "fx": "robotC",
   "gain": 0.8
  },
  "дальше всего прыжок со взмахом рук права алиса": {
   "file": "audio/vo/move2_win_swing.mp3",
   "who": "robik",
   "id": "move2_win_swing",
   "fx": "robotC",
   "gain": 0.64
  },
  "дальше всего прыжок на одной ножке прав тим вот это да": {
   "file": "audio/vo/move2_win_oneleg.mp3",
   "who": "robik",
   "id": "move2_win_oneleg",
   "fx": "robotC",
   "gain": 0.68
  },
  "дальше всего прыжок с руками за спиной вот это открытие давайте попрыгаем еще раз": {
   "file": "audio/vo/move2_win_hands.mp3",
   "who": "robik",
   "id": "move2_win_hands",
   "fx": "robotC",
   "gain": 0.65
  },
  "почти одинаково все прыжки получились почти одной длины": {
   "file": "audio/vo/move2_tie.mp3",
   "who": "robik",
   "id": "move2_tie",
   "fx": "robotC",
   "gain": 0.69
  },
  "на болоте три кочки у берега посередине и далеко лягушонок встань на нужную кочку и замри можно просто шагать": {
   "file": "audio/vo/move2_game.mp3",
   "who": "robik",
   "id": "move2_game",
   "fx": "robotC",
   "gain": 0.61
  },
  "слишком близко отойдите подальше": {
   "file": "audio/vo/move2_g_low.mp3",
   "who": "robik",
   "id": "move2_g_low",
   "fx": "robotC",
   "gain": 0.82
  },
  "далековато подойдите ближе ко мне": {
   "file": "audio/vo/move2_g_high.mp3",
   "who": "robik",
   "id": "move2_g_high",
   "fx": "robotC",
   "gain": 0.95
  },
  "все кочки найдены вы настоящие лягушата": {
   "file": "audio/vo/move2_g_done.mp3",
   "who": "robik",
   "id": "move2_g_done",
   "fx": "robotC",
   "gain": 0.66
  },
  "первая кочка у самого берега рядом со мной": {
   "file": "audio/vo/move2_z0.mp3",
   "who": "robik",
   "id": "move2_z0",
   "fx": "robotC",
   "gain": 0.89
  },
  "ква лягушонок на кочке у берега": {
   "file": "audio/vo/move2_zok0.mp3",
   "who": "robik",
   "id": "move2_zok0",
   "fx": "robotC",
   "gain": 0.88
  },
  "теперь перебирайтесь на кочку посередине": {
   "file": "audio/vo/move2_z1.mp3",
   "who": "robik",
   "id": "move2_z1",
   "fx": "robotC",
   "gain": 1.0
  },
  "есть кочка посередине": {
   "file": "audio/vo/move2_zok1.mp3",
   "who": "robik",
   "id": "move2_zok1",
   "fx": "robotC",
   "gain": 0.9
  },
  "и последняя кочка далеко далеко на том краю болота": {
   "file": "audio/vo/move2_z2.mp3",
   "who": "robik",
   "id": "move2_z2",
   "fx": "robotC",
   "gain": 0.6
  },
  "ура лягушонок перебрался через болото": {
   "file": "audio/vo/move2_zok2.mp3",
   "who": "robik",
   "id": "move2_zok2",
   "fx": "robotC",
   "gain": 1.0
  },
  "мы узнали если махнуть руками прыжок получается дальше наклейка лягушонок в альбом группы": {
   "file": "audio/vo/move2_sticker.mp3",
   "who": "robik",
   "id": "move2_sticker",
   "fx": "robotC",
   "gain": 0.64
  },
  "площадка робик хочет проложить для машинки новую дорожку есть гладкий пол пушистый ковер и мягкое полотенце": {
   "file": "audio/vo/move3_narr.mp3",
   "who": "narrator",
   "id": "move3_narr",
   "gain": 0.58
  },
  "по какой дорожке машинка уедет дальше всего горка будет одна и та же давайте проверим": {
   "file": "audio/vo/move3_intro.mp3",
   "who": "robik",
   "id": "move3_intro",
   "fx": "robotC",
   "gain": 0.62
  },
  "по какой дорожке машинка укатится дальше всего": {
   "file": "audio/vo/move3_guess.mp3",
   "who": "robik",
   "id": "move3_guess",
   "fx": "robotC",
   "gain": 0.63
  },
  "по гладкому полу там скользко как на льду": {
   "file": "audio/vo/move3_opt_floor.mp3",
   "who": "tim",
   "id": "move3_opt_floor",
   "gain": 0.62
  },
  "по ковру он мягкий машинке по нему удобно ехать": {
   "file": "audio/vo/move3_opt_carpet.mp3",
   "who": "asya",
   "id": "move3_opt_carpet",
   "gain": 0.71
  },
  "а может по полотенцу": {
   "file": "audio/vo/move3_opt_towel.mp3",
   "who": "robik",
   "id": "move3_opt_towel",
   "fx": "robotC",
   "gain": 0.6
  },
  "первая дорожка гладкий пол отпустите машинку с горки": {
   "file": "audio/vo/move3_c_floor.mp3",
   "who": "robik",
   "id": "move3_c_floor",
   "fx": "robotC",
   "gain": 0.68
  },
  "запомнил гладкий пол": {
   "file": "audio/vo/move3_m_floor.mp3",
   "who": "robik",
   "id": "move3_m_floor",
   "fx": "robotC",
   "gain": 0.92
  },
  "теперь постелите ковер у горки отпускайте машинку": {
   "file": "audio/vo/move3_c_carpet.mp3",
   "who": "robik",
   "id": "move3_c_carpet",
   "fx": "robotC",
   "gain": 0.64
  },
  "а теперь мягкое полотенце поехали": {
   "file": "audio/vo/move3_c_towel.mp3",
   "who": "robik",
   "id": "move3_c_towel",
   "fx": "robotC",
   "gain": 0.67
  },
  "проехала немножко": {
   "file": "audio/vo/move3_r_mid.mp3",
   "who": "robik",
   "id": "move3_r_mid",
   "fx": "robotC",
   "gain": 0.63
  },
  "застряла совсем близко": {
   "file": "audio/vo/move3_r_quiet.mp3",
   "who": "robik",
   "id": "move3_r_quiet",
   "fx": "robotC",
   "gain": 0.92
  },
  "дальше всего машинка укатилась по гладкому полу прав тим": {
   "file": "audio/vo/move3_win_floor.mp3",
   "who": "robik",
   "id": "move3_win_floor",
   "fx": "robotC",
   "gain": 0.82
  },
  "дальше всего машинка укатилась по ковру права алиса вот это да": {
   "file": "audio/vo/move3_win_carpet.mp3",
   "who": "robik",
   "id": "move3_win_carpet",
   "fx": "robotC",
   "gain": 0.68
  },
  "дальше всего машинка укатилась по полотенцу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/move3_win_towel.mp3",
   "who": "robik",
   "id": "move3_win_towel",
   "fx": "robotC",
   "gain": 0.58
  },
  "почти одинаково по всем дорожкам машинка проехала почти одинаково": {
   "file": "audio/vo/move3_tie.mp3",
   "who": "robik",
   "id": "move3_tie",
   "fx": "robotC",
   "gain": 0.71
  },
  "я хочу увидеть друга подходите ко мне и отходите пока не встанете как раз там где нужно": {
   "file": "audio/vo/move3_game.mp3",
   "who": "robik",
   "id": "move3_game",
   "fx": "robotC",
   "gain": 0.64
  },
  "слишком близко сделай шаг назад": {
   "file": "audio/vo/move3_g_low.mp3",
   "who": "robik",
   "id": "move3_g_low",
   "fx": "robotC",
   "gain": 0.74
  },
  "далековато подойди ко мне поближе": {
   "file": "audio/vo/move3_g_high.mp3",
   "who": "robik",
   "id": "move3_g_high",
   "fx": "robotC",
   "gain": 0.7
  },
  "я увидел всех друзей спасибо за прогулку": {
   "file": "audio/vo/move3_g_done.mp3",
   "who": "robik",
   "id": "move3_g_done",
   "fx": "robotC",
   "gain": 0.73
  },
  "подойди ко мне близко чтобы можно было обняться": {
   "file": "audio/vo/move3_z0.mp3",
   "who": "robik",
   "id": "move3_z0",
   "fx": "robotC",
   "gain": 0.65
  },
  "привет друг ты совсем рядом": {
   "file": "audio/vo/move3_zok0.mp3",
   "who": "robik",
   "id": "move3_zok0",
   "fx": "robotC",
   "gain": 1.0
  },
  "а теперь отойди подальше и помаши мне рукой": {
   "file": "audio/vo/move3_z1.mp3",
   "who": "robik",
   "id": "move3_z1",
   "fx": "robotC",
   "gain": 0.61
  },
  "вижу тебя издалека": {
   "file": "audio/vo/move3_zok1.mp3",
   "who": "robik",
   "id": "move3_zok1",
   "fx": "robotC",
   "gain": 0.87
  },
  "и последнее встань не близко и не далеко посередине": {
   "file": "audio/vo/move3_z2.mp3",
   "who": "robik",
   "id": "move3_z2",
   "fx": "robotC",
   "gain": 0.67
  },
  "как раз посередине ура": {
   "file": "audio/vo/move3_zok2.mp3",
   "who": "robik",
   "id": "move3_zok2",
   "fx": "robotC",
   "gain": 1.0
  },
  "мы узнали по гладкой дорожке машинка катится далеко а мягкая и пушистая ее тормозит наклейка дорожка в альбом группы": {
   "file": "audio/vo/move3_sticker.mp3",
   "who": "robik",
   "id": "move3_sticker",
   "fx": "robotC",
   "gain": 0.56
  },
  "сначала измерим потом сравним": {
   "file": "audio/vo/cmp_none.mp3",
   "who": "robik",
   "id": "cmp_none",
   "fx": "robotC",
   "gain": 1.0
  },
  "игры с наклоном выбирай лабиринт снежный шар или тихоня": {
   "file": "audio/vo/arc_menu.mp3",
   "who": "robik",
   "id": "arc_menu",
   "fx": "robotC",
   "gain": 0.67
  },
  "наклоняй и шарик покатится докати его до домика": {
   "file": "audio/vo/arc_maze0.mp3",
   "who": "robik",
   "id": "arc_maze0",
   "fx": "robotC",
   "gain": 0.64
  },
  "новый лабиринт ищи дорожку к домику": {
   "file": "audio/vo/arc_maze1.mp3",
   "who": "robik",
   "id": "arc_maze1",
   "fx": "robotC",
   "gain": 0.63
  },
  "самый хитрый лабиринт змейкой не торопись": {
   "file": "audio/vo/arc_maze2.mp3",
   "who": "robik",
   "id": "arc_maze2",
   "fx": "robotC",
   "gain": 0.6
  },
  "ура все лабиринты пройдены начнем сначала": {
   "file": "audio/vo/arc_mazeall.mp3",
   "who": "robik",
   "id": "arc_mazeall",
   "fx": "robotC",
   "gain": 0.57
  },
  "ура все лабиринты пройдены и звездочки собраны начнем сначала": {
   "file": "audio/vo/arc_mazeallst.mp3",
   "who": "robik",
   "id": "arc_mazeallst",
   "fx": "robotC",
   "gain": 0.65
  },
  "шарик дома и звездочка с ним дальше новый лабиринт": {
   "file": "audio/vo/arc_mazest.mp3",
   "who": "robik",
   "id": "arc_mazest",
   "fx": "robotC",
   "gain": 0.63
  },
  "шарик дома дальше новый лабиринт": {
   "file": "audio/vo/arc_mazewin.mp3",
   "who": "robik",
   "id": "arc_mazewin",
   "fx": "robotC",
   "gain": 0.95
  },
  "это волшебный снежный шар встряхни его и пойдет снег": {
   "file": "audio/vo/arc_globe.mp3",
   "who": "robik",
   "id": "arc_globe",
   "fx": "robotC",
   "gain": 0.77
  },
  "ух какая метель а теперь не двигай шар смотри как снег ложится": {
   "file": "audio/vo/arc_storm1.mp3",
   "who": "robik",
   "id": "arc_storm1",
   "fx": "robotC",
   "gain": 0.66
  },
  "опять метель тише тише пусть снег уляжется": {
   "file": "audio/vo/arc_storm2.mp3",
   "who": "robik",
   "id": "arc_storm2",
   "fx": "robotC",
   "gain": 0.58
  },
  "снег улегся красиво встряхни еще раз": {
   "file": "audio/vo/arc_calm.mp3",
   "who": "robik",
   "id": "arc_calm",
   "fx": "robotC",
   "gain": 0.64
  },
  "совенок уснул отнеси его в гнездышко только плавно плавно чтобы не разбудить": {
   "file": "audio/vo/arc_quiet0.mp3",
   "who": "robik",
   "id": "arc_quiet0",
   "fx": "robotC",
   "gain": 0.58
  },
  "еще один соня теперь будь еще аккуратнее": {
   "file": "audio/vo/arc_quiet1.mp3",
   "who": "robik",
   "id": "arc_quiet1",
   "fx": "robotC",
   "gain": 0.68
  },
  "ой совенок проснулся покачаем его и снова в путь еще тише": {
   "file": "audio/vo/arc_awake.mp3",
   "who": "robik",
   "id": "arc_awake",
   "fx": "robotC",
   "gain": 0.67
  },
  "тише тише совенок шевельнулся": {
   "file": "audio/vo/arc_wake1.mp3",
   "who": "robik",
   "id": "arc_wake1",
   "fx": "robotC",
   "gain": 0.64
  },
  "осторожно еще рывок и проснется": {
   "file": "audio/vo/arc_wake2.mp3",
   "who": "robik",
   "id": "arc_wake2",
   "fx": "robotC",
   "gain": 1.0
  },
  "все совята спят в гнездышке вот это тишина": {
   "file": "audio/vo/arc_qall.mp3",
   "who": "robik",
   "id": "arc_qall",
   "fx": "robotC",
   "gain": 0.63
  },
  "совенок спит в гнездышке тихо тихо": {
   "file": "audio/vo/arc_qwin.mp3",
   "who": "robik",
   "id": "arc_qwin",
   "fx": "robotC",
   "gain": 0.87
  },
  "игры с робиком выбирай лабиринт снежный шар тихоня светлячок или птичка": {
   "file": "audio/vo/arc_menu2.mp3",
   "who": "robik",
   "id": "arc_menu2",
   "fx": "robotC",
   "gain": 0.75
  },
  "помоги светлячку зажечь фонарики закроешь робика ладошкой светлячок спустится посветишь фонариком взлетит": {
   "file": "audio/vo/ff_intro.mp3",
   "who": "robik",
   "id": "ff_intro",
   "fx": "robotC",
   "gain": 0.74
  },
  "еще раз фонарики теперь в другом порядке": {
   "file": "audio/vo/ff_again.mp3",
   "who": "robik",
   "id": "ff_again",
   "fx": "robotC",
   "gain": 0.73
  },
  "светлячок вниз к нижнему фонарику закрой робика ладошкой": {
   "file": "audio/vo/ff_low.mp3",
   "who": "robik",
   "id": "ff_low",
   "fx": "robotC",
   "gain": 0.59
  },
  "теперь серединка чуть чуть прикрой робика ладошкой": {
   "file": "audio/vo/ff_mid.mp3",
   "who": "robik",
   "id": "ff_mid",
   "fx": "robotC",
   "gain": 0.63
  },
  "а теперь высоко посвети на робика фонариком": {
   "file": "audio/vo/ff_high.mp3",
   "who": "robik",
   "id": "ff_high",
   "fx": "robotC",
   "gain": 0.68
  },
  "весь сад светится спасибо светлячок": {
   "file": "audio/vo/ff_done.mp3",
   "who": "robik",
   "id": "ff_done",
   "fx": "robotC",
   "gain": 1.0
  },
  "птичка летит за нотками говори тише она летит низко громче взлетает выше спой ей песенку": {
   "file": "audio/vo/bird_intro.mp3",
   "who": "robik",
   "id": "bird_intro",
   "fx": "robotC",
   "gain": 0.71
  },
  "новая песенка нотки прячутся то выше то ниже": {
   "file": "audio/vo/bird_again.mp3",
   "who": "robik",
   "id": "bird_again",
   "fx": "robotC",
   "gain": 0.66
  },
  "вот какая песенка получилась послушай": {
   "file": "audio/vo/bird_done.mp3",
   "who": "robik",
   "id": "bird_done",
   "fx": "robotC",
   "gain": 0.6
  },
  "алиса и тим спорят а вы как думаете": {
   "file": "audio/vo/heat1_guess.mp3",
   "who": "robik",
   "id": "heat1_guess",
   "fx": "robotC",
   "gain": 0.62
  },
  "права алиса ладошки теплее а тим молодец что предложил проверить": {
   "file": "audio/vo/heat1_win_hand.mp3",
   "who": "robik",
   "id": "heat1_win_hand",
   "fx": "robotC",
   "gain": 0.65
  },
  "больше всего света пропускает стекло права алиса а тим молодец что спорил": {
   "file": "audio/vo/light1_win_glass.mp3",
   "who": "robik",
   "id": "light1_win_glass",
   "fx": "robotC",
   "gain": 0.71
  },
  "тише всего с шарфом прав тим а алиса молодец что спорила так и узнали": {
   "file": "audio/vo/sound1_win_scarf.mp3",
   "who": "robik",
   "id": "sound1_win_scarf",
   "fx": "robotC",
   "gain": 0.84
  },
  "тише всего с пленкой права алиса вот это открытие": {
   "file": "audio/vo/sound1_win_bubble.mp3",
   "who": "robik",
   "id": "sound1_win_bubble",
   "fx": "robotC",
   "gain": 0.64
  },
  "больше всего воды в дыхании прав тим а алиса молодец что спорила": {
   "file": "audio/vo/weather1_win_breath.mp3",
   "who": "robik",
   "id": "weather1_win_breath",
   "fx": "robotC",
   "gain": 0.57
  },
  "больше всего воды у мокрой губки права алиса вот это открытие": {
   "file": "audio/vo/weather1_win_sponge.mp3",
   "who": "robik",
   "id": "weather1_win_sponge",
   "fx": "robotC",
   "gain": 0.72
  },
  "как вы думаете почему так вышло расскажите мне я запишу ваши мысли": {
   "file": "audio/vo/exp_ask.mp3",
   "who": "robik",
   "id": "exp_ask",
   "fx": "robotC",
   "gain": 0.71
  },
  "меняем только одно а все остальное не трогаем тогда опыт честный": {
   "file": "audio/vo/exp_fair.mp3",
   "who": "robik",
   "id": "exp_fair",
   "fx": "robotC",
   "gain": 0.6
  },
  "проверим еще раз настоящие ученые всегда повторяют опыт": {
   "file": "audio/vo/exp_again.mp3",
   "who": "robik",
   "id": "exp_again",
   "fx": "robotC",
   "gain": 0.57
  },
  "а теперь придумайте свой опыт в лаборатории можно мерить что угодно": {
   "file": "audio/vo/exp_invent.mp3",
   "who": "robik",
   "id": "exp_invent",
   "fx": "robotC",
   "gain": 0.6
  },
  "гимнастика для глаз закройте глаза и сосчитайте до пяти посмотрите вверх и вниз влево и вправо а теперь далеко далеко в окно": {
   "file": "audio/vo/eye_gym.mp3",
   "who": "robik",
   "id": "eye_gym",
   "fx": "robotC",
   "gain": 0.75
  },
  "тихо тихо послушаю как шумит комната": {
   "file": "audio/vo/arc_bird_calib.mp3",
   "who": "robik",
   "id": "arc_bird_calib",
   "fx": "robotC",
   "gain": 0.85
  },
  "ой тише птичка пугается и прячется в облако": {
   "file": "audio/vo/arc_bird_loud.mp3",
   "who": "robik",
   "id": "arc_bird_loud",
   "fx": "robotC",
   "gain": 0.7
  },
  "спой птичке песенку тоненьким голоском птичка взлетит низким голосом опустится": {
   "file": "audio/vo/arc_bird_pitch.mp3",
   "who": "robik",
   "id": "arc_bird_pitch",
   "fx": "robotC",
   "gain": 0.71
  },
  "гимнастика для глаз голову не крутим смотрим только глазками следите за светлячком": {
   "file": "audio/vo/eg_intro.mp3",
   "who": "robik",
   "id": "eg_intro",
   "fx": "robotC",
   "gain": 0.74
  },
  "закройте глазки светлячок спрятался раз два три четыре пять открываем": {
   "file": "audio/vo/eg_close.mp3",
   "who": "robik",
   "id": "eg_close",
   "fx": "robotC",
   "gain": 0.63
  },
  "светлячок летит вверх и вниз вверх и вниз": {
   "file": "audio/vo/eg_updown.mp3",
   "who": "robik",
   "id": "eg_updown",
   "fx": "robotC",
   "gain": 0.58
  },
  "а теперь влево и вправо": {
   "file": "audio/vo/eg_side.mp3",
   "who": "robik",
   "id": "eg_side",
   "fx": "robotC",
   "gain": 0.66
  },
  "нарисуем глазками круг": {
   "file": "audio/vo/eg_circle.mp3",
   "who": "robik",
   "id": "eg_circle",
   "fx": "robotC",
   "gain": 0.84
  },
  "а теперь в другую сторону": {
   "file": "audio/vo/eg_circle2.mp3",
   "who": "robik",
   "id": "eg_circle2",
   "fx": "robotC",
   "gain": 0.77
  },
  "светлячок рисует восьмерку следим глазками": {
   "file": "audio/vo/eg_eight.mp3",
   "who": "robik",
   "id": "eg_eight",
   "fx": "robotC",
   "gain": 0.64
  },
  "поморгайте быстро быстро как бабочка крылышками": {
   "file": "audio/vo/eg_blink.mp3",
   "who": "robik",
   "id": "eg_blink",
   "fx": "robotC",
   "gain": 0.72
  },
  "светлячок прилетел к самому носу а теперь посмотрите далеко далеко в окно": {
   "file": "audio/vo/eg_far.mp3",
   "who": "robik",
   "id": "eg_far",
   "fx": "robotC",
   "gain": 0.63
  },
  "молодцы глазки отдохнули и снова готовы к опытам": {
   "file": "audio/vo/eg_done.mp3",
   "who": "robik",
   "id": "eg_done",
   "fx": "robotC",
   "gain": 0.62
  }
 }
};
