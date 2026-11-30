// Голосовой пакет (Higgsfield Seed Audio + локальный Qwen3-TTS). Собран audio/build_pack.py из audio/lines.json.
window.RL = window.RL || {};
RL.voicePack = {
 "lines": {
  "это городок почему здесь в каждом доме живет своя загадка куда пойдем сегодня": {
   "file": "audio/vo/g_map.mp3",
   "who": "narrator",
   "id": "g_map"
  },
  "этот домик пока закрыт откроем его в следующий раз": {
   "file": "audio/vo/g_locked.mp3",
   "who": "narrator",
   "id": "g_locked"
  },
  "ура я была права": {
   "file": "audio/vo/g_cheer_asya.mp3",
   "who": "asya",
   "id": "g_cheer_asya"
  },
  "ура я угадал": {
   "file": "audio/vo/g_cheer_tim.mp3",
   "who": "tim",
   "id": "g_cheer_tim"
  },
  "дом тепла наступила зима и на замерзшем озере совсем озяб наш робик": {
   "file": "audio/vo/h_narr.mp3",
   "who": "narrator",
   "id": "h_narr"
  },
  "брр я замерз где бы мне погреться": {
   "file": "audio/vo/h_intro.mp3",
   "who": "robik",
   "id": "h_intro",
   "fx": "robotC"
  },
  "ася и тим спорят а вы как думаете": {
   "file": "audio/vo/h_guess.mp3",
   "who": "robik",
   "id": "h_guess",
   "fx": "robotC"
  },
  "погрейся в ладошках они теплые": {
   "file": "audio/vo/h_asya.mp3",
   "who": "asya",
   "id": "h_asya"
  },
  "лучше в воде стакан стоял на солнце": {
   "file": "audio/vo/h_tim.mp3",
   "who": "tim",
   "id": "h_tim"
  },
  "возьми меня в ладошки и подержи": {
   "file": "audio/vo/h_c_hand.mp3",
   "who": "robik",
   "id": "h_c_hand",
   "fx": "robotC"
  },
  "а теперь опусти зонд в стакан с водой": {
   "file": "audio/vo/h_c_water.mp3",
   "who": "robik",
   "id": "h_c_water",
   "fx": "robotC"
  },
  "ой как тепло": {
   "file": "audio/vo/h_r_up.mp3",
   "who": "robik",
   "id": "h_r_up",
   "fx": "robotC"
  },
  "ой холодно": {
   "file": "audio/vo/h_r_down.mp3",
   "who": "robik",
   "id": "h_r_down",
   "fx": "robotC"
  },
  "запомнил ладошка": {
   "file": "audio/vo/h_rec_hand.mp3",
   "who": "robik",
   "id": "h_rec_hand",
   "fx": "robotC"
  },
  "запомнил вода": {
   "file": "audio/vo/h_rec_water.mp3",
   "who": "robik",
   "id": "h_rec_water",
   "fx": "robotC"
  },
  "права ася ладошки теплее а тим молодец что предложил проверить": {
   "file": "audio/vo/h_win_hand.mp3",
   "who": "robik",
   "id": "h_win_hand",
   "fx": "robotC"
  },
  "прав тим вода на солнце нагрелась сильнее ладошек вот это открытие": {
   "file": "audio/vo/h_win_water.mp3",
   "who": "robik",
   "id": "h_win_water",
   "fx": "robotC"
  },
  "одинаково вот это открытие правы оба": {
   "file": "audio/vo/h_tie.mp3",
   "who": "robik",
   "id": "h_tie",
   "fx": "robotC"
  },
  "помогите мне растопить лед грейте меня ладошками по очереди": {
   "file": "audio/vo/h_game.mp3",
   "who": "robik",
   "id": "h_game",
   "fx": "robotC"
  },
  "ура льдинка растаяла передайте меня следующему": {
   "file": "audio/vo/h_g_melt.mp3",
   "who": "robik",
   "id": "h_g_melt",
   "fx": "robotC"
  },
  "тур второй грейте меня": {
   "file": "audio/vo/h_g_round2.mp3",
   "who": "robik",
   "id": "h_g_round2",
   "fx": "robotC"
  },
  "тур третий грейте меня": {
   "file": "audio/vo/h_g_round3.mp3",
   "who": "robik",
   "id": "h_g_round3",
   "fx": "robotC"
  },
  "ура весь лед растаял спасибо мне тепло": {
   "file": "audio/vo/h_g_done.mp3",
   "who": "robik",
   "id": "h_g_done",
   "fx": "robotC"
  },
  "мы узнали ладошки теплые и это можно измерить наклейка огонек в альбом группы": {
   "file": "audio/vo/h_sticker.mp3",
   "who": "robik",
   "id": "h_sticker",
   "fx": "robotC"
  },
  "башня звуков наступила ночь и в домике сов все сладко спят": {
   "file": "audio/vo/s_narr.mp3",
   "who": "narrator",
   "id": "s_narr"
  },
  "тсс в домике сов спит малыш а мне нужно пройти мимо за печеньем как сделать будильник потише": {
   "file": "audio/vo/s_intro.mp3",
   "who": "robik",
   "id": "s_intro",
   "fx": "robotC"
  },
  "чем накрыть будильник чтобы стало тише всего": {
   "file": "audio/vo/s_guess.mp3",
   "who": "robik",
   "id": "s_guess",
   "fx": "robotC"
  },
  "шарф толстый значит лучше": {
   "file": "audio/vo/s_tim.mp3",
   "who": "tim",
   "id": "s_tim"
  },
  "пупырка она же мягкая": {
   "file": "audio/vo/s_asya.mp3",
   "who": "asya",
   "id": "s_asya"
  },
  "а может газета": {
   "file": "audio/vo/s_paper.mp3",
   "who": "robik",
   "id": "s_paper",
   "fx": "robotC"
  },
  "сначала послушаем открытый будильник": {
   "file": "audio/vo/s_c_open.mp3",
   "who": "robik",
   "id": "s_c_open",
   "fx": "robotC"
  },
  "накройте коробку шарфом держите меня на одном месте": {
   "file": "audio/vo/s_c_scarf.mp3",
   "who": "robik",
   "id": "s_c_scarf",
   "fx": "robotC"
  },
  "теперь накройте пупырчатой пленкой": {
   "file": "audio/vo/s_c_bubble.mp3",
   "who": "robik",
   "id": "s_c_bubble",
   "fx": "robotC"
  },
  "а теперь газетой": {
   "file": "audio/vo/s_c_paper.mp3",
   "who": "robik",
   "id": "s_c_paper",
   "fx": "robotC"
  },
  "ой как громко": {
   "file": "audio/vo/s_r_loud.mp3",
   "who": "robik",
   "id": "s_r_loud",
   "fx": "robotC"
  },
  "слышу но потише": {
   "file": "audio/vo/s_r_mid.mp3",
   "who": "robik",
   "id": "s_r_mid",
   "fx": "robotC"
  },
  "тихо тихо": {
   "file": "audio/vo/s_r_quiet.mp3",
   "who": "robik",
   "id": "s_r_quiet",
   "fx": "robotC"
  },
  "запомнил без всего": {
   "file": "audio/vo/s_rec_open.mp3",
   "who": "robik",
   "id": "s_rec_open",
   "fx": "robotC"
  },
  "запомнил шарф": {
   "file": "audio/vo/s_rec_scarf.mp3",
   "who": "robik",
   "id": "s_rec_scarf",
   "fx": "robotC"
  },
  "запомнил пленка": {
   "file": "audio/vo/s_rec_bubble.mp3",
   "who": "robik",
   "id": "s_rec_bubble",
   "fx": "robotC"
  },
  "запомнил газета": {
   "file": "audio/vo/s_rec_paper.mp3",
   "who": "robik",
   "id": "s_rec_paper",
   "fx": "robotC"
  },
  "тише всего с шарфом прав тим а ася молодец что спорила так и узнали": {
   "file": "audio/vo/s_win_scarf.mp3",
   "who": "robik",
   "id": "s_win_scarf",
   "fx": "robotC"
  },
  "тише всего с пленкой права ася вот это открытие": {
   "file": "audio/vo/s_win_bubble.mp3",
   "who": "robik",
   "id": "s_win_bubble",
   "fx": "robotC"
  },
  "тише всего с газетой никто не угадал вот это открытие": {
   "file": "audio/vo/s_win_paper.mp3",
   "who": "robik",
   "id": "s_win_paper",
   "fx": "robotC"
  },
  "почти одинаково значит оба материала глушат звук хорошо": {
   "file": "audio/vo/s_tie.mp3",
   "who": "robik",
   "id": "s_tie",
   "fx": "robotC"
  },
  "помогите мне дойти до печенья пока тихо я иду шумно совенок ворочается": {
   "file": "audio/vo/s_game.mp3",
   "who": "robik",
   "id": "s_game",
   "fx": "robotC"
  },
  "ой совенок проснулся баю бай малыш давайте еще тише": {
   "file": "audio/vo/s_g_wake.mp3",
   "who": "robik",
   "id": "s_g_wake",
   "fx": "robotC"
  },
  "ура печенье совенок снова сладко спит": {
   "file": "audio/vo/s_g_done1.mp3",
   "who": "robik",
   "id": "s_g_done1",
   "fx": "robotC"
  },
  "ура печенье и никто не проснулся": {
   "file": "audio/vo/s_g_done0.mp3",
   "who": "robik",
   "id": "s_g_done0",
   "fx": "robotC"
  },
  "мы узнали мягкие и толстые вещи глушат звук наклейка колокольчик в альбом группы": {
   "file": "audio/vo/s_sticker.mp3",
   "who": "robik",
   "id": "s_sticker",
   "fx": "robotC"
  },
  "маяк света ночью на море опустился туман а маяк погас": {
   "file": "audio/vo/l_narr.mp3",
   "who": "narrator",
   "id": "l_narr"
  },
  "ой кораблик не видит берега надо зажечь маяк только чем закрыть фонарь от ветра чтобы свет прошел": {
   "file": "audio/vo/l_intro.mp3",
   "who": "robik",
   "id": "l_intro",
   "fx": "robotC"
  },
  "чем закрыть фонарь чтобы света прошло больше всего": {
   "file": "audio/vo/l_guess.mp3",
   "who": "robik",
   "id": "l_guess",
   "fx": "robotC"
  },
  "стекло оно же прозрачное": {
   "file": "audio/vo/l_asya.mp3",
   "who": "asya",
   "id": "l_asya"
  },
  "калька тонкая свет пройдет": {
   "file": "audio/vo/l_tim.mp3",
   "who": "tim",
   "id": "l_tim"
  },
  "а может картон": {
   "file": "audio/vo/l_card.mp3",
   "who": "robik",
   "id": "l_card",
   "fx": "robotC"
  },
  "сначала посветите фонариком прямо на меня": {
   "file": "audio/vo/l_c_open.mp3",
   "who": "robik",
   "id": "l_c_open",
   "fx": "robotC"
  },
  "поставьте цветное стекло между фонариком и мной": {
   "file": "audio/vo/l_c_glass.mp3",
   "who": "robik",
   "id": "l_c_glass",
   "fx": "robotC"
  },
  "теперь поставьте кальку": {
   "file": "audio/vo/l_c_paper.mp3",
   "who": "robik",
   "id": "l_c_paper",
   "fx": "robotC"
  },
  "а теперь картон": {
   "file": "audio/vo/l_c_card.mp3",
   "who": "robik",
   "id": "l_c_card",
   "fx": "robotC"
  },
  "ой как ярко": {
   "file": "audio/vo/l_r_bright.mp3",
   "who": "robik",
   "id": "l_r_bright",
   "fx": "robotC"
  },
  "свет пробивается": {
   "file": "audio/vo/l_r_mid.mp3",
   "who": "robik",
   "id": "l_r_mid",
   "fx": "robotC"
  },
  "темно темно": {
   "file": "audio/vo/l_r_dark.mp3",
   "who": "robik",
   "id": "l_r_dark",
   "fx": "robotC"
  },
  "запомнил стекло": {
   "file": "audio/vo/l_rec_glass.mp3",
   "who": "robik",
   "id": "l_rec_glass",
   "fx": "robotC"
  },
  "запомнил калька": {
   "file": "audio/vo/l_rec_paper.mp3",
   "who": "robik",
   "id": "l_rec_paper",
   "fx": "robotC"
  },
  "запомнил картон": {
   "file": "audio/vo/l_rec_card.mp3",
   "who": "robik",
   "id": "l_rec_card",
   "fx": "robotC"
  },
  "больше всего света пропускает стекло права ася а тим молодец что спорил": {
   "file": "audio/vo/l_win_glass.mp3",
   "who": "robik",
   "id": "l_win_glass",
   "fx": "robotC"
  },
  "больше всего света пропускает калька прав тим вот это открытие": {
   "file": "audio/vo/l_win_paper.mp3",
   "who": "robik",
   "id": "l_win_paper",
   "fx": "robotC"
  },
  "картон пропустил больше всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/l_win_card.mp3",
   "who": "robik",
   "id": "l_win_card",
   "fx": "robotC"
  },
  "почти одинаково оба материала пропускают свет": {
   "file": "audio/vo/l_tie.mp3",
   "who": "robik",
   "id": "l_tie",
   "fx": "robotC"
  },
  "помогите кораблику доплыть до берега мигайте фонариком включили выключили каждая вспышка шаг кораблика": {
   "file": "audio/vo/l_game.mp3",
   "who": "robik",
   "id": "l_game",
   "fx": "robotC"
  },
  "ура кораблик в гавани маяк снова светит": {
   "file": "audio/vo/l_g_done.mp3",
   "who": "robik",
   "id": "l_g_done",
   "fx": "robotC"
  },
  "мы узнали прозрачные вещи пропускают свет а плотные нет наклейка лучик в альбом группы": {
   "file": "audio/vo/l_sticker.mp3",
   "who": "robik",
   "id": "l_sticker",
   "fx": "robotC"
  },
  "метеостанция уже много дней нет дождя и цветы в саду совсем завяли": {
   "file": "audio/vo/w_narr.mp3",
   "who": "narrator",
   "id": "w_narr"
  },
  "жарко цветам нужен дождик а дождь это вода в воздухе давайте найдем где она прячется": {
   "file": "audio/vo/w_intro.mp3",
   "who": "robik",
   "id": "w_intro",
   "fx": "robotC"
  },
  "где в воздухе больше всего невидимой воды": {
   "file": "audio/vo/w_guess.mp3",
   "who": "robik",
   "id": "w_guess",
   "fx": "robotC"
  },
  "у мокрой губки она же мокрая": {
   "file": "audio/vo/w_asya.mp3",
   "who": "asya",
   "id": "w_asya"
  },
  "в дыхании зимой оно как пар": {
   "file": "audio/vo/w_tim.mp3",
   "who": "tim",
   "id": "w_tim"
  },
  "а может у полотенца": {
   "file": "audio/vo/w_towel.mp3",
   "who": "robik",
   "id": "w_towel",
   "fx": "robotC"
  },
  "сначала послушаем обычный воздух": {
   "file": "audio/vo/w_c_air.mp3",
   "who": "robik",
   "id": "w_c_air",
   "fx": "robotC"
  },
  "поднесите меня к сухому полотенцу": {
   "file": "audio/vo/w_c_towel.mp3",
   "who": "robik",
   "id": "w_c_towel",
   "fx": "robotC"
  },
  "а теперь к мокрой губке": {
   "file": "audio/vo/w_c_sponge.mp3",
   "who": "robik",
   "id": "w_c_sponge",
   "fx": "robotC"
  },
  "подышите на меня ха а а": {
   "file": "audio/vo/w_c_breath.mp3",
   "who": "robik",
   "id": "w_c_breath",
   "fx": "robotC"
  },
  "ой сыро капельки": {
   "file": "audio/vo/w_r_wet.mp3",
   "who": "robik",
   "id": "w_r_wet",
   "fx": "robotC"
  },
  "чуть влажно": {
   "file": "audio/vo/w_r_mid.mp3",
   "who": "robik",
   "id": "w_r_mid",
   "fx": "robotC"
  },
  "сухо сухо": {
   "file": "audio/vo/w_r_dry.mp3",
   "who": "robik",
   "id": "w_r_dry",
   "fx": "robotC"
  },
  "запомнил воздух": {
   "file": "audio/vo/w_rec_air.mp3",
   "who": "robik",
   "id": "w_rec_air",
   "fx": "robotC"
  },
  "запомнил полотенце": {
   "file": "audio/vo/w_rec_towel.mp3",
   "who": "robik",
   "id": "w_rec_towel",
   "fx": "robotC"
  },
  "запомнил губка": {
   "file": "audio/vo/w_rec_sponge.mp3",
   "who": "robik",
   "id": "w_rec_sponge",
   "fx": "robotC"
  },
  "запомнил дыхание": {
   "file": "audio/vo/w_rec_breath.mp3",
   "who": "robik",
   "id": "w_rec_breath",
   "fx": "robotC"
  },
  "больше всего воды в дыхании прав тим а ася молодец что спорила": {
   "file": "audio/vo/w_win_breath.mp3",
   "who": "robik",
   "id": "w_win_breath",
   "fx": "robotC"
  },
  "больше всего воды у мокрой губки права ася вот это открытие": {
   "file": "audio/vo/w_win_sponge.mp3",
   "who": "robik",
   "id": "w_win_sponge",
   "fx": "robotC"
  },
  "у сухого полотенца больше всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/w_win_towel.mp3",
   "who": "robik",
   "id": "w_win_towel",
   "fx": "robotC"
  },
  "почти одинаково вода прячется и там и там": {
   "file": "audio/vo/w_tie.mp3",
   "who": "robik",
   "id": "w_tie",
   "fx": "robotC"
  },
  "помогите вырастить тучку дышите на меня по очереди ха а а когда тучка вырастет польется дождик": {
   "file": "audio/vo/w_game.mp3",
   "who": "robik",
   "id": "w_game",
   "fx": "robotC"
  },
  "дождик цветок расцвел передайте меня следующему": {
   "file": "audio/vo/w_g_next.mp3",
   "who": "robik",
   "id": "w_g_next",
   "fx": "robotC"
  },
  "тур второй дышите на меня": {
   "file": "audio/vo/w_g_round2.mp3",
   "who": "robik",
   "id": "w_g_round2",
   "fx": "robotC"
  },
  "тур третий дышите на меня": {
   "file": "audio/vo/w_g_round3.mp3",
   "who": "robik",
   "id": "w_g_round3",
   "fx": "robotC"
  },
  "ура все цветы расцвели спасибо за дождик": {
   "file": "audio/vo/w_g_done.mp3",
   "who": "robik",
   "id": "w_g_done",
   "fx": "robotC"
  },
  "мы узнали вода прячется в воздухе а больше всего ее в нашем дыхании наклейка капелька в альбом группы": {
   "file": "audio/vo/w_sticker.mp3",
   "who": "robik",
   "id": "w_sticker",
   "fx": "robotC"
  },
  "дом тепла к робику пришел в гости котенок он замерз на улице и ищет где улечься": {
   "file": "audio/vo/heat2_narr.mp3",
   "who": "narrator",
   "id": "heat2_narr"
  },
  "давайте найдем котенку самое теплое место в комнате я буду градусником": {
   "file": "audio/vo/heat2_intro.mp3",
   "who": "robik",
   "id": "heat2_intro",
   "fx": "robotC"
  },
  "где в комнате теплее всего": {
   "file": "audio/vo/heat2_guess.mp3",
   "who": "robik",
   "id": "heat2_guess",
   "fx": "robotC"
  },
  "у окна там солнышко светит": {
   "file": "audio/vo/heat2_opt_window.mp3",
   "who": "asya",
   "id": "heat2_opt_window"
  },
  "у батареи она же греет": {
   "file": "audio/vo/heat2_opt_radiator.mp3",
   "who": "tim",
   "id": "heat2_opt_radiator"
  },
  "а может на полу на ковре": {
   "file": "audio/vo/heat2_opt_floor.mp3",
   "who": "robik",
   "id": "heat2_opt_floor",
   "fx": "robotC"
  },
  "сначала положите меня на стол это обычная комната": {
   "file": "audio/vo/heat2_c_table.mp3",
   "who": "robik",
   "id": "heat2_c_table",
   "fx": "robotC"
  },
  "запомнил стол": {
   "file": "audio/vo/heat2_m_table.mp3",
   "who": "robik",
   "id": "heat2_m_table",
   "fx": "robotC"
  },
  "теперь положите меня у окна на подоконник": {
   "file": "audio/vo/heat2_c_window.mp3",
   "who": "robik",
   "id": "heat2_c_window",
   "fx": "robotC"
  },
  "запомнил окно": {
   "file": "audio/vo/heat2_m_window.mp3",
   "who": "robik",
   "id": "heat2_m_window",
   "fx": "robotC"
  },
  "а теперь рядом с батареей только саму батарею не трогайте": {
   "file": "audio/vo/heat2_c_radiator.mp3",
   "who": "robik",
   "id": "heat2_c_radiator",
   "fx": "robotC"
  },
  "запомнил батарея": {
   "file": "audio/vo/heat2_m_radiator.mp3",
   "who": "robik",
   "id": "heat2_m_radiator",
   "fx": "robotC"
  },
  "и последнее место пол": {
   "file": "audio/vo/heat2_c_floor.mp3",
   "who": "robik",
   "id": "heat2_c_floor",
   "fx": "robotC"
  },
  "запомнил пол": {
   "file": "audio/vo/heat2_m_floor.mp3",
   "who": "robik",
   "id": "heat2_m_floor",
   "fx": "robotC"
  },
  "теплее всего у батареи прав тим а алиса молодец что спорила": {
   "file": "audio/vo/heat2_win_radiator.mp3",
   "who": "robik",
   "id": "heat2_win_radiator",
   "fx": "robotC"
  },
  "теплее всего у окна права алиса вот это да": {
   "file": "audio/vo/heat2_win_window.mp3",
   "who": "robik",
   "id": "heat2_win_window",
   "fx": "robotC"
  },
  "теплее всего на полу вот это открытие может там теплый пол": {
   "file": "audio/vo/heat2_win_floor.mp3",
   "who": "robik",
   "id": "heat2_win_floor",
   "fx": "robotC"
  },
  "почти одинаково везде почти одна и та же температура": {
   "file": "audio/vo/heat2_tie.mp3",
   "who": "robik",
   "id": "heat2_tie",
   "fx": "robotC"
  },
  "котенок замерз согрейте меня ладошками я буду грелкой": {
   "file": "audio/vo/heat2_game.mp3",
   "who": "robik",
   "id": "heat2_game",
   "fx": "robotC"
  },
  "мы узнали термометр показывает где теплее а где прохладнее наклейка огонек в альбом группы": {
   "file": "audio/vo/heat2_sticker.mp3",
   "who": "robik",
   "id": "heat2_sticker",
   "fx": "robotC"
  },
  "давайте найдем самое светлое место я умею мерить свет": {
   "file": "audio/vo/light2_intro.mp3",
   "who": "robik",
   "id": "light2_intro",
   "fx": "robotC"
  },
  "где в комнате светлее всего": {
   "file": "audio/vo/light2_guess.mp3",
   "who": "robik",
   "id": "light2_guess",
   "fx": "robotC"
  },
  "у окна там солнышко": {
   "file": "audio/vo/light2_opt_window.mp3",
   "who": "asya",
   "id": "light2_opt_window"
  },
  "под лампой она яркая": {
   "file": "audio/vo/light2_opt_lamp.mp3",
   "who": "tim",
   "id": "light2_opt_lamp"
  },
  "а может в углу": {
   "file": "audio/vo/light2_opt_corner.mp3",
   "who": "robik",
   "id": "light2_opt_corner",
   "fx": "robotC"
  },
  "положите меня на подоконник": {
   "file": "audio/vo/light2_c_window.mp3",
   "who": "robik",
   "id": "light2_c_window",
   "fx": "robotC"
  },
  "теперь под лампу": {
   "file": "audio/vo/light2_c_lamp.mp3",
   "who": "robik",
   "id": "light2_c_lamp",
   "fx": "robotC"
  },
  "запомнил лампа": {
   "file": "audio/vo/light2_m_lamp.mp3",
   "who": "robik",
   "id": "light2_m_lamp",
   "fx": "robotC"
  },
  "а теперь в угол комнаты": {
   "file": "audio/vo/light2_c_corner.mp3",
   "who": "robik",
   "id": "light2_c_corner",
   "fx": "robotC"
  },
  "запомнил угол": {
   "file": "audio/vo/light2_m_corner.mp3",
   "who": "robik",
   "id": "light2_m_corner",
   "fx": "robotC"
  },
  "и последнее спрячьте меня под стол": {
   "file": "audio/vo/light2_c_under.mp3",
   "who": "robik",
   "id": "light2_c_under",
   "fx": "robotC"
  },
  "запомнил под столом": {
   "file": "audio/vo/light2_m_under.mp3",
   "who": "robik",
   "id": "light2_m_under",
   "fx": "robotC"
  },
  "светлее всего у окна права алиса вот это да": {
   "file": "audio/vo/light2_win_window.mp3",
   "who": "robik",
   "id": "light2_win_window",
   "fx": "robotC"
  },
  "светлее всего под лампой прав тим вот где читать книжку": {
   "file": "audio/vo/light2_win_lamp.mp3",
   "who": "robik",
   "id": "light2_win_lamp",
   "fx": "robotC"
  },
  "светлее всего в углу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/light2_win_corner.mp3",
   "who": "robik",
   "id": "light2_win_corner",
   "fx": "robotC"
  },
  "под столом светлее всех вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/light2_win_under.mp3",
   "who": "robik",
   "id": "light2_win_under",
   "fx": "robotC"
  },
  "почти одинаково читать можно и там и там": {
   "file": "audio/vo/light2_tie.mp3",
   "who": "robik",
   "id": "light2_tie",
   "fx": "robotC"
  },
  "посветите смотрительнице на книжку двигайте фонарик ближе и дальше не слишком темно и не слишком ярко": {
   "file": "audio/vo/light2_game.mp3",
   "who": "robik",
   "id": "light2_game",
   "fx": "robotC"
  },
  "мы узнали в комнате есть светлые места и тени и прибор показывает где наклейка лучик в альбом группы": {
   "file": "audio/vo/light2_sticker.mp3",
   "who": "robik",
   "id": "light2_sticker",
   "fx": "robotC"
  },
  "башня звуков сегодня в башне концерт и робик выбирает кто будет главным барабанщиком": {
   "file": "audio/vo/sound2_narr.mp3",
   "who": "narrator",
   "id": "sound2_narr"
  },
  "барабанщиком станет самый громкий звук давайте узнаем какой": {
   "file": "audio/vo/sound2_intro.mp3",
   "who": "robik",
   "id": "sound2_intro",
   "fx": "robotC"
  },
  "какой звук будет громче всех": {
   "file": "audio/vo/sound2_guess.mp3",
   "who": "robik",
   "id": "sound2_guess",
   "fx": "robotC"
  },
  "хлопок он звонкий": {
   "file": "audio/vo/sound2_opt_clap.mp3",
   "who": "asya",
   "id": "sound2_opt_clap"
  },
  "топот пол прямо дрожит": {
   "file": "audio/vo/sound2_opt_stomp.mp3",
   "who": "tim",
   "id": "sound2_opt_stomp"
  },
  "а может голос": {
   "file": "audio/vo/sound2_opt_voice.mp3",
   "who": "robik",
   "id": "sound2_opt_voice",
   "fx": "robotC"
  },
  "сначала пошепчите мне что нибудь": {
   "file": "audio/vo/sound2_c_whisper.mp3",
   "who": "robik",
   "id": "sound2_c_whisper",
   "fx": "robotC"
  },
  "запомнил шепот": {
   "file": "audio/vo/sound2_m_whisper.mp3",
   "who": "robik",
   "id": "sound2_m_whisper",
   "fx": "robotC"
  },
  "теперь скажите что нибудь обычным голосом не кричите": {
   "file": "audio/vo/sound2_c_voice.mp3",
   "who": "robik",
   "id": "sound2_c_voice",
   "fx": "robotC"
  },
  "запомнил голос": {
   "file": "audio/vo/sound2_m_voice.mp3",
   "who": "robik",
   "id": "sound2_m_voice",
   "fx": "robotC"
  },
  "а теперь похлопайте в ладоши": {
   "file": "audio/vo/sound2_c_clap.mp3",
   "who": "robik",
   "id": "sound2_c_clap",
   "fx": "robotC"
  },
  "запомнил хлопок": {
   "file": "audio/vo/sound2_m_clap.mp3",
   "who": "robik",
   "id": "sound2_m_clap",
   "fx": "robotC"
  },
  "и потопайте ногами": {
   "file": "audio/vo/sound2_c_stomp.mp3",
   "who": "robik",
   "id": "sound2_c_stomp",
   "fx": "robotC"
  },
  "запомнил топот": {
   "file": "audio/vo/sound2_m_stomp.mp3",
   "who": "robik",
   "id": "sound2_m_stomp",
   "fx": "robotC"
  },
  "громче всех хлопок права алиса хлопок будет барабанщиком": {
   "file": "audio/vo/sound2_win_clap.mp3",
   "who": "robik",
   "id": "sound2_win_clap",
   "fx": "robotC"
  },
  "громче всех топот прав тим топот будет барабанщиком": {
   "file": "audio/vo/sound2_win_stomp.mp3",
   "who": "robik",
   "id": "sound2_win_stomp",
   "fx": "robotC"
  },
  "громче всех голос вот это открытие будем петь": {
   "file": "audio/vo/sound2_win_voice.mp3",
   "who": "robik",
   "id": "sound2_win_voice",
   "fx": "robotC"
  },
  "почти одинаково будет два барабанщика": {
   "file": "audio/vo/sound2_tie.mp3",
   "who": "robik",
   "id": "sound2_tie",
   "fx": "robotC"
  },
  "шумозавр отстучит на барабане а вы повторите хлопками ровно столько же раз": {
   "file": "audio/vo/sound2_game.mp3",
   "who": "robik",
   "id": "sound2_game",
   "fx": "robotC"
  },
  "мы узнали звуки бывают тихие и громкие и громкость можно измерить наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound2_sticker.mp3",
   "who": "robik",
   "id": "sound2_sticker",
   "fx": "robotC"
  },
  "метеостанция робик смотрит на облака и думает откуда в небе столько воды": {
   "file": "audio/vo/weather2_narr.mp3",
   "who": "narrator",
   "id": "weather2_narr"
  },
  "вода умеет улетать в воздух давайте узнаем откуда она улетает больше всего": {
   "file": "audio/vo/weather2_intro.mp3",
   "who": "robik",
   "id": "weather2_intro",
   "fx": "robotC"
  },
  "откуда в воздух улетает больше всего воды": {
   "file": "audio/vo/weather2_guess.mp3",
   "who": "robik",
   "id": "weather2_guess",
   "fx": "robotC"
  },
  "из теплой от чая же идет пар": {
   "file": "audio/vo/weather2_opt_warmcup.mp3",
   "who": "asya",
   "id": "weather2_opt_warmcup"
  },
  "от цветка мы его только что полили": {
   "file": "audio/vo/weather2_opt_plant.mp3",
   "who": "tim",
   "id": "weather2_opt_plant"
  },
  "а может из холодной": {
   "file": "audio/vo/weather2_opt_coldcup.mp3",
   "who": "robik",
   "id": "weather2_opt_coldcup",
   "fx": "robotC"
  },
  "подержите меня над стаканом с холодной водой": {
   "file": "audio/vo/weather2_c_coldcup.mp3",
   "who": "robik",
   "id": "weather2_c_coldcup",
   "fx": "robotC"
  },
  "запомнил холодная вода": {
   "file": "audio/vo/weather2_m_coldcup.mp3",
   "who": "robik",
   "id": "weather2_m_coldcup",
   "fx": "robotC"
  },
  "теперь у политого цветка около листьев": {
   "file": "audio/vo/weather2_c_plant.mp3",
   "who": "robik",
   "id": "weather2_c_plant",
   "fx": "robotC"
  },
  "запомнил цветок": {
   "file": "audio/vo/weather2_m_plant.mp3",
   "who": "robik",
   "id": "weather2_m_plant",
   "fx": "robotC"
  },
  "а теперь над стаканом с теплой водой": {
   "file": "audio/vo/weather2_c_warmcup.mp3",
   "who": "robik",
   "id": "weather2_c_warmcup",
   "fx": "robotC"
  },
  "запомнил теплая вода": {
   "file": "audio/vo/weather2_m_warmcup.mp3",
   "who": "robik",
   "id": "weather2_m_warmcup",
   "fx": "robotC"
  },
  "больше всего воды улетает из теплого стакана права алиса вот это открытие": {
   "file": "audio/vo/weather2_win_warmcup.mp3",
   "who": "robik",
   "id": "weather2_win_warmcup",
   "fx": "robotC"
  },
  "больше всего воды у цветка прав тим вот это да": {
   "file": "audio/vo/weather2_win_plant.mp3",
   "who": "robik",
   "id": "weather2_win_plant",
   "fx": "robotC"
  },
  "больше всего воды над холодным стаканом вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/weather2_win_coldcup.mp3",
   "who": "robik",
   "id": "weather2_win_coldcup",
   "fx": "robotC"
  },
  "почти одинаково вода улетает отовсюду понемножку": {
   "file": "audio/vo/weather2_tie.mp3",
   "who": "robik",
   "id": "weather2_tie",
   "fx": "robotC"
  },
  "сделаем радугу сначала дышите на меня это дождик потом не дышите и ждите солнышко": {
   "file": "audio/vo/weather2_game.mp3",
   "who": "robik",
   "id": "weather2_game",
   "fx": "robotC"
  },
  "мы узнали вода улетает в воздух и прибор это замечает наклейка капелька в альбом группы": {
   "file": "audio/vo/weather2_sticker.mp3",
   "who": "robik",
   "id": "weather2_sticker",
   "fx": "robotC"
  },
  "маяк света смотрительница маяка хочет почитать книжку но не знает где в комнате светлее": {
   "file": "audio/vo/light2_narr.mp3",
   "who": "narrator",
   "id": "light2_narr"
  },
  "здравствуйте ребята помогите мне найти самое светлое место чтобы читать книжку": {
   "file": "audio/vo/light2_guest0.mp3",
   "who": "keeper",
   "id": "light2_guest0"
  },
  "р р р я шумозавр обожаю громкие звуки можно я тоже послушаю": {
   "file": "audio/vo/sound2_guest0.mp3",
   "who": "shum",
   "id": "sound2_guest0"
  },
  "уху у кто это шумит я так сладко спал": {
   "file": "audio/vo/g_owlet_wake.mp3",
   "who": "owlet",
   "id": "g_owlet_wake"
  },
  "прав тим вода оказалась теплее ладошек вот это открытие": {
   "file": "audio/vo/heat1_win_water.mp3",
   "who": "robik",
   "id": "heat1_win_water",
   "fx": "robotC"
  },
  "мы узнали тепло можно измерить наклейка огонек в альбом группы": {
   "file": "audio/vo/heat1_sticker.mp3",
   "who": "robik",
   "id": "heat1_sticker",
   "fx": "robotC"
  },
  "я теплый положите меня к котенку и уберите руки смотрим сколько я продержу тепло": {
   "file": "audio/vo/heat2_g_warm.mp3",
   "who": "robik",
   "id": "heat2_g_warm",
   "fx": "robotC"
  },
  "теплый теперь накройте меня платочком и уберите руки будет ли дольше": {
   "file": "audio/vo/heat2_g_warm2.mp3",
   "who": "robik",
   "id": "heat2_g_warm2",
   "fx": "robotC"
  },
  "ой грелка остыла котенок проснулся давайте еще раз но теперь с платочком": {
   "file": "audio/vo/heat2_g_next.mp3",
   "who": "robik",
   "id": "heat2_g_next",
   "fx": "robotC"
  },
  "грелка снова остыла сравните когда тепло держалось дольше": {
   "file": "audio/vo/heat2_g_done.mp3",
   "who": "robik",
   "id": "heat2_g_done",
   "fx": "robotC"
  },
  "мы узнали одни вещи пропускают свет лучше другие хуже и это можно измерить наклейка лучик в альбом группы": {
   "file": "audio/vo/light1_sticker.mp3",
   "who": "robik",
   "id": "light1_sticker",
   "fx": "robotC"
  },
  "темно букв не видно поднесите фонарик ближе": {
   "file": "audio/vo/light2_g_dark.mp3",
   "who": "robik",
   "id": "light2_g_dark",
   "fx": "robotC"
  },
  "ой слепит отодвиньте фонарик подальше": {
   "file": "audio/vo/light2_g_bright.mp3",
   "who": "robik",
   "id": "light2_g_bright",
   "fx": "robotC"
  },
  "спасибо ребята я дочитала книжку": {
   "file": "audio/vo/light2_g_done.mp3",
   "who": "keeper",
   "id": "light2_g_done"
  },
  "ура мы нашли сколько света нужно для чтения": {
   "file": "audio/vo/light2_g_robik.mp3",
   "who": "robik",
   "id": "light2_g_robik",
   "fx": "robotC"
  },
  "мы узнали разные вещи глушат звук по разному и это можно измерить наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound1_sticker.mp3",
   "who": "robik",
   "id": "sound1_sticker",
   "fx": "robotC"
  },
  "ваша очередь хлопайте": {
   "file": "audio/vo/sound2_g_turn.mp3",
   "who": "robik",
   "id": "sound2_g_turn",
   "fx": "robotC"
  },
  "точно как у шумозавра": {
   "file": "audio/vo/sound2_g_ok.mp3",
   "who": "robik",
   "id": "sound2_g_ok",
   "fx": "robotC"
  },
  "ой не совпало послушайте еще раз": {
   "file": "audio/vo/sound2_g_miss.mp3",
   "who": "robik",
   "id": "sound2_g_miss",
   "fx": "robotC"
  },
  "ничего попробуем следующий ритм": {
   "file": "audio/vo/sound2_g_skip.mp3",
   "who": "robik",
   "id": "sound2_g_skip",
   "fx": "robotC"
  },
  "слушайте новый ритм": {
   "file": "audio/vo/sound2_g_listen.mp3",
   "who": "robik",
   "id": "sound2_g_listen",
   "fx": "robotC"
  },
  "ура вы настоящие барабанщики": {
   "file": "audio/vo/sound2_g_done.mp3",
   "who": "robik",
   "id": "sound2_g_done",
   "fx": "robotC"
  },
  "здорово постучали в следующий раз получится еще точнее": {
   "file": "audio/vo/sound2_g_end.mp3",
   "who": "robik",
   "id": "sound2_g_end",
   "fx": "robotC"
  },
  "р р р отличный концерт спасибо ребята": {
   "file": "audio/vo/sound2_g_guest.mp3",
   "who": "shum",
   "id": "sound2_g_guest"
  },
  "мы узнали в воздухе прячется вода и прибор показывает где ее больше наклейка капелька в альбом группы": {
   "file": "audio/vo/weather1_sticker.mp3",
   "who": "robik",
   "id": "weather1_sticker",
   "fx": "robotC"
  },
  "дождик есть теперь не дышите ждем пока станет сухо": {
   "file": "audio/vo/weather2_g_rain.mp3",
   "who": "robik",
   "id": "weather2_g_rain",
   "fx": "robotC"
  },
  "высохло новая полоска радуги": {
   "file": "audio/vo/weather2_g_dry.mp3",
   "who": "robik",
   "id": "weather2_g_dry",
   "fx": "robotC"
  },
  "еще дождик дышите на меня": {
   "file": "audio/vo/weather2_g_again.mp3",
   "who": "robik",
   "id": "weather2_g_again",
   "fx": "robotC"
  },
  "ура радуга видите после дождика воздух потихоньку стал сухим": {
   "file": "audio/vo/weather2_g_done.mp3",
   "who": "robik",
   "id": "weather2_g_done",
   "fx": "robotC"
  },
  "дом тепла робик ждет гостей и налил всем теплого чаю но гости задерживаются а чай остывает": {
   "file": "audio/vo/heat3_narr.mp3",
   "who": "narrator",
   "id": "heat3_narr"
  },
  "как сберечь чай теплым может надеть на чашку шубку давайте проверим": {
   "file": "audio/vo/heat3_intro.mp3",
   "who": "robik",
   "id": "heat3_intro",
   "fx": "robotC"
  },
  "в какой чашке вода осталась теплее всего": {
   "file": "audio/vo/heat3_guess.mp3",
   "who": "robik",
   "id": "heat3_guess",
   "fx": "robotC"
  },
  "в шарфе он же теплый": {
   "file": "audio/vo/heat3_opt_scarf.mp3",
   "who": "asya",
   "id": "heat3_opt_scarf"
  },
  "под фольгой она блестящая как у космонавтов": {
   "file": "audio/vo/heat3_opt_foil.mp3",
   "who": "tim",
   "id": "heat3_opt_foil"
  },
  "а может без ничего разницы нет": {
   "file": "audio/vo/heat3_opt_bare.mp3",
   "who": "robik",
   "id": "heat3_opt_bare",
   "fx": "robotC"
  },
  "сначала опустите меня в чашку куда воду налили только что": {
   "file": "audio/vo/heat3_c_fresh.mp3",
   "who": "robik",
   "id": "heat3_c_fresh",
   "fx": "robotC"
  },
  "запомнил свежая вода": {
   "file": "audio/vo/heat3_m_fresh.mp3",
   "who": "robik",
   "id": "heat3_m_fresh",
   "fx": "robotC"
  },
  "теперь в чашку которая стояла без ничего": {
   "file": "audio/vo/heat3_c_bare.mp3",
   "who": "robik",
   "id": "heat3_c_bare",
   "fx": "robotC"
  },
  "запомнил без ничего": {
   "file": "audio/vo/heat3_m_bare.mp3",
   "who": "robik",
   "id": "heat3_m_bare",
   "fx": "robotC"
  },
  "а теперь в чашку под фольгой снимите фольгу на минутку": {
   "file": "audio/vo/heat3_c_foil.mp3",
   "who": "robik",
   "id": "heat3_c_foil",
   "fx": "robotC"
  },
  "запомнил фольга": {
   "file": "audio/vo/heat3_m_foil.mp3",
   "who": "robik",
   "id": "heat3_m_foil",
   "fx": "robotC"
  },
  "и последняя чашка в шарфе": {
   "file": "audio/vo/heat3_c_scarf.mp3",
   "who": "robik",
   "id": "heat3_c_scarf",
   "fx": "robotC"
  },
  "ой теплее": {
   "file": "audio/vo/heat3_r_rising.mp3",
   "who": "robik",
   "id": "heat3_r_rising",
   "fx": "robotC"
  },
  "ой прохладнее": {
   "file": "audio/vo/heat3_r_falling.mp3",
   "who": "robik",
   "id": "heat3_r_falling",
   "fx": "robotC"
  },
  "теплее всего вода в шарфе права алиса шубка помогла": {
   "file": "audio/vo/heat3_win_scarf.mp3",
   "who": "robik",
   "id": "heat3_win_scarf",
   "fx": "robotC"
  },
  "теплее всего вода под фольгой прав тим вот это да": {
   "file": "audio/vo/heat3_win_foil.mp3",
   "who": "robik",
   "id": "heat3_win_foil",
   "fx": "robotC"
  },
  "теплее всего вода без ничего вот это открытие давайте подумаем что случилось": {
   "file": "audio/vo/heat3_win_bare.mp3",
   "who": "robik",
   "id": "heat3_win_bare",
   "fx": "robotC"
  },
  "почти одинаково во всех чашках вода почти одной температуры": {
   "file": "audio/vo/heat3_tie.mp3",
   "who": "robik",
   "id": "heat3_tie",
   "fx": "robotC"
  },
  "ой я перепутал чашки помогите найти нужную опускайте меня в чашки по очереди": {
   "file": "audio/vo/heat3_game.mp3",
   "who": "robik",
   "id": "heat3_game",
   "fx": "robotC"
  },
  "холодновато попробуйте другую чашку": {
   "file": "audio/vo/heat3_g_low.mp3",
   "who": "robik",
   "id": "heat3_g_low",
   "fx": "robotC"
  },
  "теплее чем нужно попробуйте другую": {
   "file": "audio/vo/heat3_g_high.mp3",
   "who": "robik",
   "id": "heat3_g_high",
   "fx": "robotC"
  },
  "все чашки нашлись чай для гостей готов": {
   "file": "audio/vo/heat3_g_done.mp3",
   "who": "robik",
   "id": "heat3_g_done",
   "fx": "robotC"
  },
  "найдите чашку где вода теплее всего": {
   "file": "audio/vo/heat3_z0.mp3",
   "who": "robik",
   "id": "heat3_z0",
   "fx": "robotC"
  },
  "нашли это самая теплая чашка": {
   "file": "audio/vo/heat3_zok0.mp3",
   "who": "robik",
   "id": "heat3_zok0",
   "fx": "robotC"
  },
  "а теперь найдите где вода прохладнее всего": {
   "file": "audio/vo/heat3_z1.mp3",
   "who": "robik",
   "id": "heat3_z1",
   "fx": "robotC"
  },
  "точно здесь прохладнее всех": {
   "file": "audio/vo/heat3_zok1.mp3",
   "who": "robik",
   "id": "heat3_zok1",
   "fx": "robotC"
  },
  "и последняя загадка где вода которую налили только что": {
   "file": "audio/vo/heat3_z2.mp3",
   "who": "robik",
   "id": "heat3_z2",
   "fx": "robotC"
  },
  "ура вот она свежая": {
   "file": "audio/vo/heat3_zok2.mp3",
   "who": "robik",
   "id": "heat3_zok2",
   "fx": "robotC"
  },
  "мы узнали шубка не греет но помогает сберечь тепло наклейка огонек в альбом группы": {
   "file": "audio/vo/heat3_sticker.mp3",
   "who": "robik",
   "id": "heat3_sticker",
   "fx": "robotC"
  },
  "маяк света смотритель маяка нашел старые цветные стекла через них фонарь светит разными цветами": {
   "file": "audio/vo/light3_narr.mp3",
   "who": "narrator",
   "id": "light3_narr"
  },
  "интересно через какое цветное стеклышко проходит больше всего света я буду мерить": {
   "file": "audio/vo/light3_intro.mp3",
   "who": "robik",
   "id": "light3_intro",
   "fx": "robotC"
  },
  "через какую пленку пройдет больше всего света": {
   "file": "audio/vo/light3_guess.mp3",
   "who": "robik",
   "id": "light3_guess",
   "fx": "robotC"
  },
  "желтая она как солнышко": {
   "file": "audio/vo/light3_opt_yellow.mp3",
   "who": "asya",
   "id": "light3_opt_yellow"
  },
  "красная она самая яркая": {
   "file": "audio/vo/light3_opt_red.mp3",
   "who": "tim",
   "id": "light3_opt_red"
  },
  "а может синяя": {
   "file": "audio/vo/light3_opt_blue.mp3",
   "who": "robik",
   "id": "light3_opt_blue",
   "fx": "robotC"
  },
  "сначала посветите на меня фонариком без пленки": {
   "file": "audio/vo/light3_c_open.mp3",
   "who": "robik",
   "id": "light3_c_open",
   "fx": "robotC"
  },
  "запомнил без пленки": {
   "file": "audio/vo/light3_m_open.mp3",
   "who": "robik",
   "id": "light3_m_open",
   "fx": "robotC"
  },
  "теперь накройте меня желтой пленкой и светите": {
   "file": "audio/vo/light3_c_yellow.mp3",
   "who": "robik",
   "id": "light3_c_yellow",
   "fx": "robotC"
  },
  "запомнил желтая": {
   "file": "audio/vo/light3_m_yellow.mp3",
   "who": "robik",
   "id": "light3_m_yellow",
   "fx": "robotC"
  },
  "а теперь красной пленкой": {
   "file": "audio/vo/light3_c_red.mp3",
   "who": "robik",
   "id": "light3_c_red",
   "fx": "robotC"
  },
  "запомнил красная": {
   "file": "audio/vo/light3_m_red.mp3",
   "who": "robik",
   "id": "light3_m_red",
   "fx": "robotC"
  },
  "и последняя синяя пленка": {
   "file": "audio/vo/light3_c_blue.mp3",
   "who": "robik",
   "id": "light3_c_blue",
   "fx": "robotC"
  },
  "запомнил синяя": {
   "file": "audio/vo/light3_m_blue.mp3",
   "who": "robik",
   "id": "light3_m_blue",
   "fx": "robotC"
  },
  "больше всего света прошло через желтую пленку права алиса вот это да": {
   "file": "audio/vo/light3_win_yellow.mp3",
   "who": "robik",
   "id": "light3_win_yellow",
   "fx": "robotC"
  },
  "больше всего света прошло через красную пленку прав тим вот это да": {
   "file": "audio/vo/light3_win_red.mp3",
   "who": "robik",
   "id": "light3_win_red",
   "fx": "robotC"
  },
  "больше всего света прошло через синюю пленку вот это открытие": {
   "file": "audio/vo/light3_win_blue.mp3",
   "who": "robik",
   "id": "light3_win_blue",
   "fx": "robotC"
  },
  "почти одинаково все пленки пропустили почти одинаково света": {
   "file": "audio/vo/light3_tie.mp3",
   "who": "robik",
   "id": "light3_tie",
   "fx": "robotC"
  },
  "кораблики в море ждут сигналов маяка помогите мне светить так как нужно": {
   "file": "audio/vo/light3_game.mp3",
   "who": "robik",
   "id": "light3_game",
   "fx": "robotC"
  },
  "темновато нужно светлее": {
   "file": "audio/vo/light3_g_low.mp3",
   "who": "robik",
   "id": "light3_g_low",
   "fx": "robotC"
  },
  "слишком ярко нужно потемнее": {
   "file": "audio/vo/light3_g_high.mp3",
   "who": "robik",
   "id": "light3_g_high",
   "fx": "robotC"
  },
  "все кораблики получили сигналы и плывут домой": {
   "file": "audio/vo/light3_g_done.mp3",
   "who": "robik",
   "id": "light3_g_done",
   "fx": "robotC"
  },
  "первый сигнал ярко светите фонариком прямо на меня": {
   "file": "audio/vo/light3_z0.mp3",
   "who": "robik",
   "id": "light3_z0",
   "fx": "robotC"
  },
  "есть яркий сигнал кораблик увидел": {
   "file": "audio/vo/light3_zok0.mp3",
   "who": "robik",
   "id": "light3_zok0",
   "fx": "robotC"
  },
  "второй сигнал чуть чуть накройте меня цветной пленкой": {
   "file": "audio/vo/light3_z1.mp3",
   "who": "robik",
   "id": "light3_z1",
   "fx": "robotC"
  },
  "есть тусклый сигнал": {
   "file": "audio/vo/light3_zok1.mp3",
   "who": "robik",
   "id": "light3_zok1",
   "fx": "robotC"
  },
  "третий сигнал темно закройте меня ладошкой": {
   "file": "audio/vo/light3_z2.mp3",
   "who": "robik",
   "id": "light3_z2",
   "fx": "robotC"
  },
  "темно кораблик понял": {
   "file": "audio/vo/light3_zok2.mp3",
   "who": "robik",
   "id": "light3_zok2",
   "fx": "robotC"
  },
  "и последний снова ярко": {
   "file": "audio/vo/light3_z3.mp3",
   "who": "robik",
   "id": "light3_z3",
   "fx": "robotC"
  },
  "ура последний сигнал": {
   "file": "audio/vo/light3_zok3.mp3",
   "who": "robik",
   "id": "light3_zok3",
   "fx": "robotC"
  },
  "мы узнали цветные пленки задерживают часть света одни больше другие меньше наклейка лучик в альбом группы": {
   "file": "audio/vo/light3_sticker.mp3",
   "who": "robik",
   "id": "light3_sticker",
   "fx": "robotC"
  },
  "башня звуков шумозавр зовет друзей на прогулку звонком но друзья живут кто близко а кто далеко": {
   "file": "audio/vo/sound3_narr.mp3",
   "who": "narrator",
   "id": "sound3_narr"
  },
  "р р р я звоню звоню а друзья не все прибегают почему так": {
   "file": "audio/vo/sound3_guest0.mp3",
   "who": "shum",
   "id": "sound3_guest0"
  },
  "давайте узнаем как слышно звонок близко и далеко я буду слушать": {
   "file": "audio/vo/sound3_intro.mp3",
   "who": "robik",
   "id": "sound3_intro",
   "fx": "robotC"
  },
  "где робик услышит звонок тише всего": {
   "file": "audio/vo/sound3_guess.mp3",
   "who": "robik",
   "id": "sound3_guess",
   "fx": "robotC"
  },
  "далеко звук по дороге устает": {
   "file": "audio/vo/sound3_opt_far.mp3",
   "who": "asya",
   "id": "sound3_opt_far"
  },
  "везде одинаково звонок то один и тот же": {
   "file": "audio/vo/sound3_opt_same.mp3",
   "who": "tim",
   "id": "sound3_opt_same"
  },
  "а может близко": {
   "file": "audio/vo/sound3_opt_near.mp3",
   "who": "robik",
   "id": "sound3_opt_near",
   "fx": "robotC"
  },
  "сначала послушаем тишину звонок пока не включаем": {
   "file": "audio/vo/sound3_c_quiet.mp3",
   "who": "robik",
   "id": "sound3_c_quiet",
   "fx": "robotC"
  },
  "запомнил тишина": {
   "file": "audio/vo/sound3_m_quiet.mp3",
   "who": "robik",
   "id": "sound3_m_quiet",
   "fx": "robotC"
  },
  "включите звонок в одном шаге от меня": {
   "file": "audio/vo/sound3_c_near.mp3",
   "who": "robik",
   "id": "sound3_c_near",
   "fx": "robotC"
  },
  "запомнил 1 шаг": {
   "file": "audio/vo/sound3_m_near.mp3",
   "who": "robik",
   "id": "sound3_m_near",
   "fx": "robotC"
  },
  "теперь отойдите на три шага": {
   "file": "audio/vo/sound3_c_mid.mp3",
   "who": "robik",
   "id": "sound3_c_mid",
   "fx": "robotC"
  },
  "запомнил 3 шага": {
   "file": "audio/vo/sound3_m_mid.mp3",
   "who": "robik",
   "id": "sound3_m_mid",
   "fx": "robotC"
  },
  "а теперь на шесть шагов далеко далеко": {
   "file": "audio/vo/sound3_c_far.mp3",
   "who": "robik",
   "id": "sound3_c_far",
   "fx": "robotC"
  },
  "запомнил 6 шагов": {
   "file": "audio/vo/sound3_m_far.mp3",
   "who": "robik",
   "id": "sound3_m_far",
   "fx": "robotC"
  },
  "тише всего звонок далеко в шести шагах права алиса": {
   "file": "audio/vo/sound3_win_far.mp3",
   "who": "robik",
   "id": "sound3_win_far",
   "fx": "robotC"
  },
  "тише всего звонок в трех шагах вот это открытие давайте послушаем еще раз": {
   "file": "audio/vo/sound3_win_mid.mp3",
   "who": "robik",
   "id": "sound3_win_mid",
   "fx": "robotC"
  },
  "тише всего звонок близко вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/sound3_win_near.mp3",
   "who": "robik",
   "id": "sound3_win_near",
   "fx": "robotC"
  },
  "почти одинаково прав тим звонок слышно почти одинаково и близко и далеко": {
   "file": "audio/vo/sound3_tie.mp3",
   "who": "robik",
   "id": "sound3_tie",
   "fx": "robotC"
  },
  "шумозавр будет заказывать громкость звонка поставьте звонок так чтобы я услышал как раз столько": {
   "file": "audio/vo/sound3_game.mp3",
   "who": "robik",
   "id": "sound3_game",
   "fx": "robotC"
  },
  "совсем тихо подойдите ближе": {
   "file": "audio/vo/sound3_g_low.mp3",
   "who": "robik",
   "id": "sound3_g_low",
   "fx": "robotC"
  },
  "громковато отойдите подальше": {
   "file": "audio/vo/sound3_g_high.mp3",
   "who": "robik",
   "id": "sound3_g_high",
   "fx": "robotC"
  },
  "все заказы выполнены теперь шумозавр знает как звать друзей": {
   "file": "audio/vo/sound3_g_done.mp3",
   "who": "robik",
   "id": "sound3_g_done",
   "fx": "robotC"
  },
  "р р р хочу громко": {
   "file": "audio/vo/sound3_z0.mp3",
   "who": "shum",
   "id": "sound3_z0"
  },
  "громко шумозавр доволен": {
   "file": "audio/vo/sound3_zok0.mp3",
   "who": "robik",
   "id": "sound3_zok0",
   "fx": "robotC"
  },
  "а теперь не громко и не тихо": {
   "file": "audio/vo/sound3_z1.mp3",
   "who": "shum",
   "id": "sound3_z1"
  },
  "как раз не громко и не тихо": {
   "file": "audio/vo/sound3_zok1.mp3",
   "who": "robik",
   "id": "sound3_zok1",
   "fx": "robotC"
  },
  "а теперь тихонько но чтобы слышно": {
   "file": "audio/vo/sound3_z2.mp3",
   "who": "shum",
   "id": "sound3_z2"
  },
  "тихонько ура": {
   "file": "audio/vo/sound3_zok2.mp3",
   "who": "robik",
   "id": "sound3_zok2",
   "fx": "robotC"
  },
  "мы узнали один и тот же звук близко громче а далеко тише наклейка колокольчик в альбом группы": {
   "file": "audio/vo/sound3_sticker.mp3",
   "who": "robik",
   "id": "sound3_sticker",
   "fx": "robotC"
  },
  "метеостанция робик заметил в пакете на цветке изнутри появились капельки откуда они там": {
   "file": "audio/vo/weather3_narr.mp3",
   "who": "narrator",
   "id": "weather3_narr"
  },
  "может цветок выдыхает воду давайте проверим прибором": {
   "file": "audio/vo/weather3_intro.mp3",
   "who": "robik",
   "id": "weather3_intro",
   "fx": "robotC"
  },
  "где воздух окажется самым влажным": {
   "file": "audio/vo/weather3_guess.mp3",
   "who": "robik",
   "id": "weather3_guess",
   "fx": "robotC"
  },
  "в пакете с цветком цветок дышит": {
   "file": "audio/vo/weather3_opt_plantbag.mp3",
   "who": "tim",
   "id": "weather3_opt_plantbag"
  },
  "в пустом пакете там воздух заперт": {
   "file": "audio/vo/weather3_opt_emptybag.mp3",
   "who": "asya",
   "id": "weather3_opt_emptybag"
  },
  "а может везде одинаково": {
   "file": "audio/vo/weather3_opt_same.mp3",
   "who": "robik",
   "id": "weather3_opt_same",
   "fx": "robotC"
  },
  "сначала послушаем воздух в комнате": {
   "file": "audio/vo/weather3_c_air.mp3",
   "who": "robik",
   "id": "weather3_c_air",
   "fx": "robotC"
  },
  "запомнил комната": {
   "file": "audio/vo/weather3_m_air.mp3",
   "who": "robik",
   "id": "weather3_m_air",
   "fx": "robotC"
  },
  "теперь положите меня в пустой пакет": {
   "file": "audio/vo/weather3_c_emptybag.mp3",
   "who": "robik",
   "id": "weather3_c_emptybag",
   "fx": "robotC"
  },
  "запомнил пустой пакет": {
   "file": "audio/vo/weather3_m_emptybag.mp3",
   "who": "robik",
   "id": "weather3_m_emptybag",
   "fx": "robotC"
  },
  "а теперь в пакет с цветком около листьев": {
   "file": "audio/vo/weather3_c_plantbag.mp3",
   "who": "robik",
   "id": "weather3_c_plantbag",
   "fx": "robotC"
  },
  "запомнил пакет с цветком": {
   "file": "audio/vo/weather3_m_plantbag.mp3",
   "who": "robik",
   "id": "weather3_m_plantbag",
   "fx": "robotC"
  },
  "влажнее всего в пакете с цветком прав тим вот это открытие": {
   "file": "audio/vo/weather3_win_plantbag.mp3",
   "who": "robik",
   "id": "weather3_win_plantbag",
   "fx": "robotC"
  },
  "влажнее всего в пустом пакете права алиса вот это да": {
   "file": "audio/vo/weather3_win_emptybag.mp3",
   "who": "robik",
   "id": "weather3_win_emptybag",
   "fx": "robotC"
  },
  "почти одинаково в обоих пакетах влажность почти одна и та же": {
   "file": "audio/vo/weather3_tie.mp3",
   "who": "robik",
   "id": "weather3_tie",
   "fx": "robotC"
  },
  "ростку нужна теплица не сухо и не мокро я буду теплицей а вы погодой": {
   "file": "audio/vo/weather3_game.mp3",
   "who": "robik",
   "id": "weather3_game",
   "fx": "robotC"
  },
  "сухо подышите на меня": {
   "file": "audio/vo/weather3_g_low.mp3",
   "who": "robik",
   "id": "weather3_g_low",
   "fx": "robotC"
  },
  "слишком сыро подождите пусть подсохнет": {
   "file": "audio/vo/weather3_g_high.mp3",
   "who": "robik",
   "id": "weather3_g_high",
   "fx": "robotC"
  },
  "росток вырос вы отлично управляете погодой": {
   "file": "audio/vo/weather3_g_done.mp3",
   "who": "robik",
   "id": "weather3_g_done",
   "fx": "robotC"
  },
  "росток хочет пить тихонько подышите на меня": {
   "file": "audio/vo/weather3_z0.mp3",
   "who": "robik",
   "id": "weather3_z0",
   "fx": "robotC"
  },
  "влажно росток доволен": {
   "file": "audio/vo/weather3_zok0.mp3",
   "who": "robik",
   "id": "weather3_zok0",
   "fx": "robotC"
  },
  "ой слишком сыро давайте проветрим не дышим и ждем": {
   "file": "audio/vo/weather3_z1.mp3",
   "who": "robik",
   "id": "weather3_z1",
   "fx": "robotC"
  },
  "проветрили сухо": {
   "file": "audio/vo/weather3_zok1.mp3",
   "who": "robik",
   "id": "weather3_zok1",
   "fx": "robotC"
  },
  "а теперь снова чуть чуть влажно подышите легонько": {
   "file": "audio/vo/weather3_z2.mp3",
   "who": "robik",
   "id": "weather3_z2",
   "fx": "robotC"
  },
  "ура росток растет": {
   "file": "audio/vo/weather3_zok2.mp3",
   "who": "robik",
   "id": "weather3_zok2",
   "fx": "robotC"
  },
  "мы узнали в пакете с цветком воздух становится влажным наклейка капелька в альбом группы": {
   "file": "audio/vo/weather3_sticker.mp3",
   "who": "robik",
   "id": "weather3_sticker",
   "fx": "robotC"
  },
  "теплица робик поливает грядку но одни ростки любят кислый полив а другие спокойный как вода как узнать какой полив кислый": {
   "file": "audio/vo/acid1_narr.mp3",
   "who": "narrator",
   "id": "acid1_narr"
  },
  "у меня есть кислинка метр чем меньше число тем кислее около семи спокойно как вода а больше уже мыльное давайте проверим": {
   "file": "audio/vo/acid1_intro.mp3",
   "who": "robik",
   "id": "acid1_intro",
   "fx": "robotC"
  },
  "в каком стаканчике кислее всего": {
   "file": "audio/vo/acid1_guess.mp3",
   "who": "robik",
   "id": "acid1_guess",
   "fx": "robotC"
  },
  "яблочный сок зеленые яблоки такие кислые аж морщусь": {
   "file": "audio/vo/acid1_opt_apple.mp3",
   "who": "asya",
   "id": "acid1_opt_apple"
  },
  "лимонный лимон кислее всех на свете": {
   "file": "audio/vo/acid1_opt_lemon.mp3",
   "who": "tim",
   "id": "acid1_opt_lemon"
  },
  "а может мыльная вода": {
   "file": "audio/vo/acid1_opt_soap.mp3",
   "who": "robik",
   "id": "acid1_opt_soap",
   "fx": "robotC"
  },
  "сначала опустите меня в чистую воду": {
   "file": "audio/vo/acid1_c_water.mp3",
   "who": "robik",
   "id": "acid1_c_water",
   "fx": "robotC"
  },
  "теперь в лимонный сок": {
   "file": "audio/vo/acid1_c_lemon.mp3",
   "who": "robik",
   "id": "acid1_c_lemon",
   "fx": "robotC"
  },
  "запомнил лимонный сок": {
   "file": "audio/vo/acid1_m_lemon.mp3",
   "who": "robik",
   "id": "acid1_m_lemon",
   "fx": "robotC"
  },
  "промойте меня водой а теперь в мыльную воду": {
   "file": "audio/vo/acid1_c_soap.mp3",
   "who": "robik",
   "id": "acid1_c_soap",
   "fx": "robotC"
  },
  "запомнил мыльная вода": {
   "file": "audio/vo/acid1_m_soap.mp3",
   "who": "robik",
   "id": "acid1_m_soap",
   "fx": "robotC"
  },
  "снова промойте и последний яблочный сок": {
   "file": "audio/vo/acid1_c_apple.mp3",
   "who": "robik",
   "id": "acid1_c_apple",
   "fx": "robotC"
  },
  "запомнил яблочный сок": {
   "file": "audio/vo/acid1_m_apple.mp3",
   "who": "robik",
   "id": "acid1_m_apple",
   "fx": "robotC"
  },
  "ой мыльное": {
   "file": "audio/vo/acid1_r_loud.mp3",
   "who": "robik",
   "id": "acid1_r_loud",
   "fx": "robotC"
  },
  "спокойно как вода": {
   "file": "audio/vo/acid1_r_mid.mp3",
   "who": "robik",
   "id": "acid1_r_mid",
   "fx": "robotC"
  },
  "ой кисло": {
   "file": "audio/vo/acid1_r_quiet.mp3",
   "who": "robik",
   "id": "acid1_r_quiet",
   "fx": "robotC"
  },
  "кислее всего лимонный сок прав тим у него самое маленькое число": {
   "file": "audio/vo/acid1_win_lemon.mp3",
   "who": "robik",
   "id": "acid1_win_lemon",
   "fx": "robotC"
  },
  "кислее всего яблочный сок права алиса вот это да": {
   "file": "audio/vo/acid1_win_apple.mp3",
   "who": "robik",
   "id": "acid1_win_apple",
   "fx": "robotC"
  },
  "кислее всего мыльная вода вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/acid1_win_soap.mp3",
   "who": "robik",
   "id": "acid1_win_soap",
   "fx": "robotC"
  },
  "почти одинаково лимонный и яблочный сок почти одинаково кислые": {
   "file": "audio/vo/acid1_tie.mp3",
   "who": "robik",
   "id": "acid1_tie",
   "fx": "robotC"
  },
  "каждый росток просит свой полив помогите найти стаканчик с нужной кислинкой": {
   "file": "audio/vo/acid1_game.mp3",
   "who": "robik",
   "id": "acid1_game",
   "fx": "robotC"
  },
  "слишком кисло попробуйте другой стаканчик": {
   "file": "audio/vo/acid1_g_low.mp3",
   "who": "robik",
   "id": "acid1_g_low",
   "fx": "robotC"
  },
  "слишком мыльно попробуйте другой": {
   "file": "audio/vo/acid1_g_high.mp3",
   "who": "robik",
   "id": "acid1_g_high",
   "fx": "robotC"
  },
  "все ростки политы грядка зацвела": {
   "file": "audio/vo/acid1_g_done.mp3",
   "who": "robik",
   "id": "acid1_g_done",
   "fx": "robotC"
  },
  "этот росток любит кислое опустите меня в кислый стаканчик": {
   "file": "audio/vo/acid1_z0.mp3",
   "who": "robik",
   "id": "acid1_z0",
   "fx": "robotC"
  },
  "кисленько росток доволен": {
   "file": "audio/vo/acid1_zok0.mp3",
   "who": "robik",
   "id": "acid1_zok0",
   "fx": "robotC"
  },
  "а этот любит спокойный полив как вода": {
   "file": "audio/vo/acid1_z1.mp3",
   "who": "robik",
   "id": "acid1_z1",
   "fx": "robotC"
  },
  "спокойно как вода росток пьет": {
   "file": "audio/vo/acid1_zok1.mp3",
   "who": "robik",
   "id": "acid1_zok1",
   "fx": "robotC"
  },
  "а этот росток хитрый найдите мыльный стаканчик": {
   "file": "audio/vo/acid1_z2.mp3",
   "who": "robik",
   "id": "acid1_z2",
   "fx": "robotC"
  },
  "нашли мыльный ура": {
   "file": "audio/vo/acid1_zok2.mp3",
   "who": "robik",
   "id": "acid1_zok2",
   "fx": "robotC"
  },
  "мы узнали соки бывают кислыми вода спокойная а мыльная вода совсем другая наклейка лимончик в альбом группы": {
   "file": "audio/vo/acid1_sticker.mp3",
   "who": "robik",
   "id": "acid1_sticker",
   "fx": "robotC"
  },
  "теплица робик пьет чай с друзьями вдруг в одной чашке чай стал светлым а в другой темным чай как будто превращается": {
   "file": "audio/vo/acid2_narr.mp3",
   "who": "narrator",
   "id": "acid2_narr"
  },
  "чай хамелеон давайте узнаем что с ним случилось мой кислинка метр поможет": {
   "file": "audio/vo/acid2_intro.mp3",
   "who": "robik",
   "id": "acid2_intro",
   "fx": "robotC"
  },
  "какой чай окажется кислее всего": {
   "file": "audio/vo/acid2_guess.mp3",
   "who": "robik",
   "id": "acid2_guess",
   "fx": "robotC"
  },
  "с лимоном лимон же кислый мы проверяли": {
   "file": "audio/vo/acid2_opt_lemon.mp3",
   "who": "asya",
   "id": "acid2_opt_lemon"
  },
  "с содой чай стал совсем темный значит самый кислый": {
   "file": "audio/vo/acid2_opt_soda.mp3",
   "who": "tim",
   "id": "acid2_opt_soda"
  },
  "а может с сахаром": {
   "file": "audio/vo/acid2_opt_sugar.mp3",
   "who": "robik",
   "id": "acid2_opt_sugar",
   "fx": "robotC"
  },
  "сначала опустите меня в простой чай": {
   "file": "audio/vo/acid2_c_tea.mp3",
   "who": "robik",
   "id": "acid2_c_tea",
   "fx": "robotC"
  },
  "запомнил чай": {
   "file": "audio/vo/acid2_m_tea.mp3",
   "who": "robik",
   "id": "acid2_m_tea",
   "fx": "robotC"
  },
  "теперь в чай с лимоном смотрите какой он светлый": {
   "file": "audio/vo/acid2_c_lemon.mp3",
   "who": "robik",
   "id": "acid2_c_lemon",
   "fx": "robotC"
  },
  "запомнил с лимоном": {
   "file": "audio/vo/acid2_m_lemon.mp3",
   "who": "robik",
   "id": "acid2_m_lemon",
   "fx": "robotC"
  },
  "промойте меня а теперь в чай с содой какой он темный": {
   "file": "audio/vo/acid2_c_soda.mp3",
   "who": "robik",
   "id": "acid2_c_soda",
   "fx": "robotC"
  },
  "запомнил с содой": {
   "file": "audio/vo/acid2_m_soda.mp3",
   "who": "robik",
   "id": "acid2_m_soda",
   "fx": "robotC"
  },
  "снова промойте и последний чай с сахаром": {
   "file": "audio/vo/acid2_c_sugar.mp3",
   "who": "robik",
   "id": "acid2_c_sugar",
   "fx": "robotC"
  },
  "запомнил с сахаром": {
   "file": "audio/vo/acid2_m_sugar.mp3",
   "who": "robik",
   "id": "acid2_m_sugar",
   "fx": "robotC"
  },
  "спокойно почти как вода": {
   "file": "audio/vo/acid2_r_mid.mp3",
   "who": "robik",
   "id": "acid2_r_mid",
   "fx": "robotC"
  },
  "кислее всего чай с лимоном права алиса лимон добавил кислинки": {
   "file": "audio/vo/acid2_win_lemon.mp3",
   "who": "robik",
   "id": "acid2_win_lemon",
   "fx": "robotC"
  },
  "кислее всего чай с содой прав тим вот это да": {
   "file": "audio/vo/acid2_win_soda.mp3",
   "who": "robik",
   "id": "acid2_win_soda",
   "fx": "robotC"
  },
  "кислее всего чай с сахаром вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/acid2_win_sugar.mp3",
   "who": "robik",
   "id": "acid2_win_sugar",
   "fx": "robotC"
  },
  "почти одинаково все стаканчики чая почти одинаково кислые": {
   "file": "audio/vo/acid2_tie.mp3",
   "who": "robik",
   "id": "acid2_tie",
   "fx": "robotC"
  },
  "я загадаю чай а вы найдите стаканчик подскажите куда меня опустить": {
   "file": "audio/vo/acid2_game.mp3",
   "who": "robik",
   "id": "acid2_game",
   "fx": "robotC"
  },
  "все загадки отгаданы чай хамелеон больше не прячется": {
   "file": "audio/vo/acid2_g_done.mp3",
   "who": "robik",
   "id": "acid2_g_done",
   "fx": "robotC"
  },
  "найдите самый кислый чай": {
   "file": "audio/vo/acid2_z0.mp3",
   "who": "robik",
   "id": "acid2_z0",
   "fx": "robotC"
  },
  "кисленько это чай с лимоном": {
   "file": "audio/vo/acid2_zok0.mp3",
   "who": "robik",
   "id": "acid2_zok0",
   "fx": "robotC"
  },
  "а теперь простой чай почти как вода": {
   "file": "audio/vo/acid2_z1.mp3",
   "who": "robik",
   "id": "acid2_z1",
   "fx": "robotC"
  },
  "нашли простой чай": {
   "file": "audio/vo/acid2_zok1.mp3",
   "who": "robik",
   "id": "acid2_zok1",
   "fx": "robotC"
  },
  "и последняя загадка найдите темный мыльный чай": {
   "file": "audio/vo/acid2_z2.mp3",
   "who": "robik",
   "id": "acid2_z2",
   "fx": "robotC"
  },
  "ура это чай с содой": {
   "file": "audio/vo/acid2_zok2.mp3",
   "who": "robik",
   "id": "acid2_zok2",
   "fx": "robotC"
  },
  "мы узнали лимон делает чай кислее и светлее а сода мыльным и темным наклейка чайничек в альбом группы": {
   "file": "audio/vo/acid2_sticker.mp3",
   "who": "robik",
   "id": "acid2_sticker",
   "fx": "robotC"
  },
  "теплица робик оставил молоко на окне а утром оно стало густым и кисленьким робик удивился молоко превратилось": {
   "file": "audio/vo/acid3_narr.mp3",
   "who": "narrator",
   "id": "acid3_narr"
  },
  "кефир йогурт и ряженка тоже сделаны из молока какой из них кислее всех давайте проверим": {
   "file": "audio/vo/acid3_intro.mp3",
   "who": "robik",
   "id": "acid3_intro",
   "fx": "robotC"
  },
  "что окажется кислее всего": {
   "file": "audio/vo/acid3_guess.mp3",
   "who": "robik",
   "id": "acid3_guess",
   "fx": "robotC"
  },
  "йогурт он густой в нем кислинки больше всего": {
   "file": "audio/vo/acid3_opt_yogurt.mp3",
   "who": "asya",
   "id": "acid3_opt_yogurt"
  },
  "кефир он пахнет кисленько": {
   "file": "audio/vo/acid3_opt_kefir.mp3",
   "who": "tim",
   "id": "acid3_opt_kefir"
  },
  "а может ряженка": {
   "file": "audio/vo/acid3_opt_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_opt_ryazhenka",
   "fx": "robotC"
  },
  "сначала опустите меня в молоко": {
   "file": "audio/vo/acid3_c_milk.mp3",
   "who": "robik",
   "id": "acid3_c_milk",
   "fx": "robotC"
  },
  "запомнил молоко": {
   "file": "audio/vo/acid3_m_milk.mp3",
   "who": "robik",
   "id": "acid3_m_milk",
   "fx": "robotC"
  },
  "промойте меня теперь в кефир": {
   "file": "audio/vo/acid3_c_kefir.mp3",
   "who": "robik",
   "id": "acid3_c_kefir",
   "fx": "robotC"
  },
  "запомнил кефир": {
   "file": "audio/vo/acid3_m_kefir.mp3",
   "who": "robik",
   "id": "acid3_m_kefir",
   "fx": "robotC"
  },
  "снова промойте а теперь в йогурт": {
   "file": "audio/vo/acid3_c_yogurt.mp3",
   "who": "robik",
   "id": "acid3_c_yogurt",
   "fx": "robotC"
  },
  "запомнил йогурт": {
   "file": "audio/vo/acid3_m_yogurt.mp3",
   "who": "robik",
   "id": "acid3_m_yogurt",
   "fx": "robotC"
  },
  "и последняя ряженка": {
   "file": "audio/vo/acid3_c_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_c_ryazhenka",
   "fx": "robotC"
  },
  "запомнил ряженка": {
   "file": "audio/vo/acid3_m_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_m_ryazhenka",
   "fx": "robotC"
  },
  "кисленько": {
   "file": "audio/vo/acid3_r_quiet.mp3",
   "who": "robik",
   "id": "acid3_r_quiet",
   "fx": "robotC"
  },
  "кислее всего кефир прав тим нос не обманул": {
   "file": "audio/vo/acid3_win_kefir.mp3",
   "who": "robik",
   "id": "acid3_win_kefir",
   "fx": "robotC"
  },
  "кислее всего йогурт права алиса вот это да": {
   "file": "audio/vo/acid3_win_yogurt.mp3",
   "who": "robik",
   "id": "acid3_win_yogurt",
   "fx": "robotC"
  },
  "кислее всего ряженка вот это открытие": {
   "file": "audio/vo/acid3_win_ryazhenka.mp3",
   "who": "robik",
   "id": "acid3_win_ryazhenka",
   "fx": "robotC"
  },
  "почти одинаково кефир йогурт и ряженка почти одинаково кислые": {
   "file": "audio/vo/acid3_tie.mp3",
   "who": "robik",
   "id": "acid3_tie",
   "fx": "robotC"
  },
  "ой я перепутал стаканчики помогите найти нужный по кислинке": {
   "file": "audio/vo/acid3_game.mp3",
   "who": "robik",
   "id": "acid3_game",
   "fx": "robotC"
  },
  "кисловато попробуйте другой стаканчик": {
   "file": "audio/vo/acid3_g_low.mp3",
   "who": "robik",
   "id": "acid3_g_low",
   "fx": "robotC"
  },
  "не такой кислый попробуйте другой": {
   "file": "audio/vo/acid3_g_high.mp3",
   "who": "robik",
   "id": "acid3_g_high",
   "fx": "robotC"
  },
  "все стаканчики нашлись молочная загадка разгадана": {
   "file": "audio/vo/acid3_g_done.mp3",
   "who": "robik",
   "id": "acid3_g_done",
   "fx": "robotC"
  },
  "найдите самый кислый стаканчик": {
   "file": "audio/vo/acid3_z0.mp3",
   "who": "robik",
   "id": "acid3_z0",
   "fx": "robotC"
  },
  "нашли здесь кислее всех": {
   "file": "audio/vo/acid3_zok0.mp3",
   "who": "robik",
   "id": "acid3_zok0",
   "fx": "robotC"
  },
  "а теперь найдите молоко оно почти как вода": {
   "file": "audio/vo/acid3_z1.mp3",
   "who": "robik",
   "id": "acid3_z1",
   "fx": "robotC"
  },
  "точно это молоко": {
   "file": "audio/vo/acid3_zok1.mp3",
   "who": "robik",
   "id": "acid3_zok1",
   "fx": "robotC"
  },
  "и последняя загадка где ряженка": {
   "file": "audio/vo/acid3_z2.mp3",
   "who": "robik",
   "id": "acid3_z2",
   "fx": "robotC"
  },
  "ура вот она ряженка": {
   "file": "audio/vo/acid3_zok2.mp3",
   "who": "robik",
   "id": "acid3_zok2",
   "fx": "robotC"
  },
  "мы узнали из молока получаются кефир йогурт и ряженка и они кислее молока наклейка молочко в альбом группы": {
   "file": "audio/vo/acid3_sticker.mp3",
   "who": "robik",
   "id": "acid3_sticker",
   "fx": "robotC"
  },
  "дом здоровья алиса приложила ладошку к груди и услышала тук тук тук тук кто там стучит": {
   "file": "audio/vo/body1_narr.mp3",
   "who": "narrator",
   "id": "body1_narr"
  },
  "это стучит сердечко оно работает все время давайте узнаем когда оно стучит быстрее": {
   "file": "audio/vo/body1_intro.mp3",
   "who": "robik",
   "id": "body1_intro",
   "fx": "robotC"
  },
  "когда сердечко застучит быстрее всего": {
   "file": "audio/vo/body1_guess.mp3",
   "who": "robik",
   "id": "body1_guess",
   "fx": "robotC"
  },
  "после прыжков когда я бегаю сердечко прямо прыгает": {
   "file": "audio/vo/body1_opt_jumps.mp3",
   "who": "asya",
   "id": "body1_opt_jumps"
  },
  "всегда одинаково сердечко как часики тикает ровно": {
   "file": "audio/vo/body1_opt_same.mp3",
   "who": "tim",
   "id": "body1_opt_same"
  },
  "а может после отдыха": {
   "file": "audio/vo/body1_opt_after.mp3",
   "who": "robik",
   "id": "body1_opt_after",
   "fx": "robotC"
  },
  "сначала посидим спокойно наденьте меня на пальчик и не шевелитесь": {
   "file": "audio/vo/body1_c_rest.mp3",
   "who": "robik",
   "id": "body1_c_rest",
   "fx": "robotC"
  },
  "запомнил покой": {
   "file": "audio/vo/body1_m_rest.mp3",
   "who": "robik",
   "id": "body1_m_rest",
   "fx": "robotC"
  },
  "теперь снимите клипсу и сделайте десять прыжков считаем вместе потом сразу садитесь и надевайте меня": {
   "file": "audio/vo/body1_c_jumps.mp3",
   "who": "robik",
   "id": "body1_c_jumps",
   "fx": "robotC"
  },
  "запомнил после прыжков": {
   "file": "audio/vo/body1_m_jumps.mp3",
   "who": "robik",
   "id": "body1_m_jumps",
   "fx": "robotC"
  },
  "а теперь отдохнем целую минутку сидим тихо и дышим медленно": {
   "file": "audio/vo/body1_c_after.mp3",
   "who": "robik",
   "id": "body1_c_after",
   "fx": "robotC"
  },
  "запомнил после отдыха": {
   "file": "audio/vo/body1_m_after.mp3",
   "who": "robik",
   "id": "body1_m_after",
   "fx": "robotC"
  },
  "ого как быстро стучит": {
   "file": "audio/vo/body1_r_loud.mp3",
   "who": "robik",
   "id": "body1_r_loud",
   "fx": "robotC"
  },
  "стучит бодренько": {
   "file": "audio/vo/body1_r_mid.mp3",
   "who": "robik",
   "id": "body1_r_mid",
   "fx": "robotC"
  },
  "тук тук спокойно": {
   "file": "audio/vo/body1_r_quiet.mp3",
   "who": "robik",
   "id": "body1_r_quiet",
   "fx": "robotC"
  },
  "быстрее всего сердечко стучит после прыжков права алиса": {
   "file": "audio/vo/body1_win_jumps.mp3",
   "who": "robik",
   "id": "body1_win_jumps",
   "fx": "robotC"
  },
  "быстрее всего стучит после отдыха вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/body1_win_after.mp3",
   "who": "robik",
   "id": "body1_win_after",
   "fx": "robotC"
  },
  "почти одинаково прав тим сердечко стучало почти ровно": {
   "file": "audio/vo/body1_tie.mp3",
   "who": "robik",
   "id": "body1_tie",
   "fx": "robotC"
  },
  "робик тоже хочет делать зарядку помогите то разгоним сердечко то успокоим": {
   "file": "audio/vo/body1_game.mp3",
   "who": "robik",
   "id": "body1_game",
   "fx": "robotC"
  },
  "совсем спокойно можно чуть подвигаться": {
   "file": "audio/vo/body1_g_low.mp3",
   "who": "robik",
   "id": "body1_g_low",
   "fx": "robotC"
  },
  "быстро стучит посидим и подышим": {
   "file": "audio/vo/body1_g_high.mp3",
   "who": "robik",
   "id": "body1_g_high",
   "fx": "robotC"
  },
  "зарядка окончена сердечко сильное и отдохнувшее": {
   "file": "audio/vo/body1_g_done.mp3",
   "who": "robik",
   "id": "body1_g_done",
   "fx": "robotC"
  },
  "сначала посидим спокойно дышим медленно": {
   "file": "audio/vo/body1_z0.mp3",
   "who": "robik",
   "id": "body1_z0",
   "fx": "robotC"
  },
  "спокойно сердечко отдыхает": {
   "file": "audio/vo/body1_zok0.mp3",
   "who": "robik",
   "id": "body1_zok0",
   "fx": "robotC"
  },
  "а теперь зарядка немножко попрыгайте и сразу садитесь": {
   "file": "audio/vo/body1_z1.mp3",
   "who": "robik",
   "id": "body1_z1",
   "fx": "robotC"
  },
  "бодро сердечко разогналось": {
   "file": "audio/vo/body1_zok1.mp3",
   "who": "robik",
   "id": "body1_zok1",
   "fx": "robotC"
  },
  "а теперь успокоим сердечко сидим тихо и дышим медленно медленно": {
   "file": "audio/vo/body1_z2.mp3",
   "who": "robik",
   "id": "body1_z2",
   "fx": "robotC"
  },
  "успокоилось молодцы": {
   "file": "audio/vo/body1_zok2.mp3",
   "who": "robik",
   "id": "body1_zok2",
   "fx": "robotC"
  },
  "мы узнали когда мы двигаемся сердечко стучит быстрее а когда отдыхаем успокаивается наклейка сердечко в альбом группы": {
   "file": "audio/vo/body1_sticker.mp3",
   "who": "robik",
   "id": "body1_sticker",
   "fx": "robotC"
  },
  "дом здоровья тим пришел с прогулки и у него замерзли ручки алиса говорит потри ладошки и станет тепло": {
   "file": "audio/vo/body2_narr.mp3",
   "who": "narrator",
   "id": "body2_narr"
  },
  "правда ли ладошки греются если их потереть давайте проверим я буду мерить": {
   "file": "audio/vo/body2_intro.mp3",
   "who": "robik",
   "id": "body2_intro",
   "fx": "robotC"
  },
  "когда ладошки окажутся теплее всего": {
   "file": "audio/vo/body2_guess.mp3",
   "who": "robik",
   "id": "body2_guess",
   "fx": "robotC"
  },
  "после растирания я тер и ручки согрелись": {
   "file": "audio/vo/body2_opt_rubbed.mp3",
   "who": "tim",
   "id": "body2_opt_rubbed"
  },
  "как есть ладошки всегда теплые тереть не нужно": {
   "file": "audio/vo/body2_opt_palm.mp3",
   "who": "asya",
   "id": "body2_opt_palm"
  },
  "а может после холодного стаканчика": {
   "file": "audio/vo/body2_opt_cold.mp3",
   "who": "robik",
   "id": "body2_opt_cold",
   "fx": "robotC"
  },
  "сначала послушаем воздух в комнате меня пока никто не держит": {
   "file": "audio/vo/body2_c_air.mp3",
   "who": "robik",
   "id": "body2_c_air",
   "fx": "robotC"
  },
  "теперь зажмите меня в ладошках ничего не делаем просто держим": {
   "file": "audio/vo/body2_c_palm.mp3",
   "who": "robik",
   "id": "body2_c_palm",
   "fx": "robotC"
  },
  "положите меня на стол потрите ладошки десять раз и снова зажмите меня": {
   "file": "audio/vo/body2_c_rubbed.mp3",
   "who": "robik",
   "id": "body2_c_rubbed",
   "fx": "robotC"
  },
  "запомнил растерли": {
   "file": "audio/vo/body2_m_rubbed.mp3",
   "who": "robik",
   "id": "body2_m_rubbed",
   "fx": "robotC"
  },
  "а теперь коснитесь холодного стаканчика чуть чуть и сразу зажмите меня": {
   "file": "audio/vo/body2_c_cold.mp3",
   "who": "robik",
   "id": "body2_c_cold",
   "fx": "robotC"
  },
  "запомнил после льда": {
   "file": "audio/vo/body2_m_cold.mp3",
   "who": "robik",
   "id": "body2_m_cold",
   "fx": "robotC"
  },
  "ой теплеет": {
   "file": "audio/vo/body2_r_rising.mp3",
   "who": "robik",
   "id": "body2_r_rising",
   "fx": "robotC"
  },
  "теплее всего ладошки после растирания прав тим": {
   "file": "audio/vo/body2_win_rubbed.mp3",
   "who": "robik",
   "id": "body2_win_rubbed",
   "fx": "robotC"
  },
  "теплее всего ладошки как есть права алиса вот это да": {
   "file": "audio/vo/body2_win_palm.mp3",
   "who": "robik",
   "id": "body2_win_palm",
   "fx": "robotC"
  },
  "теплее всего после холодного стаканчика вот это открытие давайте подумаем что случилось": {
   "file": "audio/vo/body2_win_cold.mp3",
   "who": "robik",
   "id": "body2_win_cold",
   "fx": "robotC"
  },
  "почти одинаково ладошки были почти одной температуры": {
   "file": "audio/vo/body2_tie.mp3",
   "who": "robik",
   "id": "body2_tie",
   "fx": "robotC"
  },
  "робик замерз согрейте меня ладошками а потом попробуем остудить": {
   "file": "audio/vo/body2_game.mp3",
   "who": "robik",
   "id": "body2_game",
   "fx": "robotC"
  },
  "холодно подержите меня в ладошках": {
   "file": "audio/vo/body2_g_low.mp3",
   "who": "robik",
   "id": "body2_g_low",
   "fx": "robotC"
  },
  "теплее чем нужно положите меня на стол": {
   "file": "audio/vo/body2_g_high.mp3",
   "who": "robik",
   "id": "body2_g_high",
   "fx": "robotC"
  },
  "робик согрелся и остыл ладошки отлично работают": {
   "file": "audio/vo/body2_g_done.mp3",
   "who": "robik",
   "id": "body2_g_done",
   "fx": "robotC"
  },
  "потрите ладошки и крепко зажмите меня согрейте": {
   "file": "audio/vo/body2_z0.mp3",
   "who": "robik",
   "id": "body2_z0",
   "fx": "robotC"
  },
  "тепло спасибо ладошки грелки": {
   "file": "audio/vo/body2_zok0.mp3",
   "who": "robik",
   "id": "body2_zok0",
   "fx": "robotC"
  },
  "ой жарковато положите меня на стол и подождите": {
   "file": "audio/vo/body2_z1.mp3",
   "who": "robik",
   "id": "body2_z1",
   "fx": "robotC"
  },
  "остыл как в комнате": {
   "file": "audio/vo/body2_zok1.mp3",
   "who": "robik",
   "id": "body2_zok1",
   "fx": "robotC"
  },
  "а теперь снова согрейте меня просто подержите в ладошках": {
   "file": "audio/vo/body2_z2.mp3",
   "who": "robik",
   "id": "body2_z2",
   "fx": "robotC"
  },
  "ура мне тепло и уютно": {
   "file": "audio/vo/body2_zok2.mp3",
   "who": "robik",
   "id": "body2_zok2",
   "fx": "robotC"
  },
  "мы узнали ладошки теплые а если их потереть становятся еще теплее наклейка ладошка в альбом группы": {
   "file": "audio/vo/body2_sticker.mp3",
   "who": "robik",
   "id": "body2_sticker",
   "fx": "robotC"
  },
  "дом здоровья вечером мама поет тиму колыбельную и он засыпает а на празднике все пляшут под веселую музыку": {
   "file": "audio/vo/body3_narr.mp3",
   "who": "narrator",
   "id": "body3_narr"
  },
  "интересно а сердечко слышит музыку давайте проверим как оно стучит под разные песенки": {
   "file": "audio/vo/body3_intro.mp3",
   "who": "robik",
   "id": "body3_intro",
   "fx": "robotC"
  },
  "под какую песенку сердечко застучит медленнее всего": {
   "file": "audio/vo/body3_guess.mp3",
   "who": "robik",
   "id": "body3_guess",
   "fx": "robotC"
  },
  "под колыбельную под нее даже сердечко засыпает": {
   "file": "audio/vo/body3_opt_lullaby.mp3",
   "who": "asya",
   "id": "body3_opt_lullaby"
  },
  "одинаково сердечко внутри оно музыку не слышит": {
   "file": "audio/vo/body3_opt_same.mp3",
   "who": "tim",
   "id": "body3_opt_same"
  },
  "а может под веселый танец": {
   "file": "audio/vo/body3_opt_dance.mp3",
   "who": "robik",
   "id": "body3_opt_dance",
   "fx": "robotC"
  },
  "сначала просто посидим тихо наденьте меня на пальчик": {
   "file": "audio/vo/body3_c_sit.mp3",
   "who": "robik",
   "id": "body3_c_sit",
   "fx": "robotC"
  },
  "запомнил сидим": {
   "file": "audio/vo/body3_m_sit.mp3",
   "who": "robik",
   "id": "body3_m_sit",
   "fx": "robotC"
  },
  "включите колыбельную медленно покачиваемся и дышим тихо тихо": {
   "file": "audio/vo/body3_c_lullaby.mp3",
   "who": "robik",
   "id": "body3_c_lullaby",
   "fx": "robotC"
  },
  "запомнил колыбельная": {
   "file": "audio/vo/body3_m_lullaby.mp3",
   "who": "robik",
   "id": "body3_m_lullaby",
   "fx": "robotC"
  },
  "а теперь снимите клипсу и потанцуйте под веселую песенку потом сразу садитесь и надевайте меня": {
   "file": "audio/vo/body3_c_dance.mp3",
   "who": "robik",
   "id": "body3_c_dance",
   "fx": "robotC"
  },
  "запомнил танец": {
   "file": "audio/vo/body3_m_dance.mp3",
   "who": "robik",
   "id": "body3_m_dance",
   "fx": "robotC"
  },
  "тук тук тихонько": {
   "file": "audio/vo/body3_r_quiet.mp3",
   "who": "robik",
   "id": "body3_r_quiet",
   "fx": "robotC"
  },
  "медленнее всего сердечко стучит под колыбельную права алиса": {
   "file": "audio/vo/body3_win_lullaby.mp3",
   "who": "robik",
   "id": "body3_win_lullaby",
   "fx": "robotC"
  },
  "медленнее всего стучит после танца вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/body3_win_dance.mp3",
   "who": "robik",
   "id": "body3_win_dance",
   "fx": "robotC"
  },
  "почти одинаково прав тим под обе песенки сердечко стучало почти ровно": {
   "file": "audio/vo/body3_tie.mp3",
   "who": "robik",
   "id": "body3_tie",
   "fx": "robotC"
  },
  "робик будет заказывать как стучать сердечку а вы помогайте музыкой и движениями": {
   "file": "audio/vo/body3_game.mp3",
   "who": "robik",
   "id": "body3_game",
   "fx": "robotC"
  },
  "совсем медленно можно чуть подвигаться": {
   "file": "audio/vo/body3_g_low.mp3",
   "who": "robik",
   "id": "body3_g_low",
   "fx": "robotC"
  },
  "быстро стучит посидим и подышим под колыбельную": {
   "file": "audio/vo/body3_g_high.mp3",
   "who": "robik",
   "id": "body3_g_high",
   "fx": "robotC"
  },
  "все заказы выполнены теперь вы умеете помогать своему сердечку": {
   "file": "audio/vo/body3_g_done.mp3",
   "who": "robik",
   "id": "body3_g_done",
   "fx": "robotC"
  },
  "первый заказ быстро немножко потанцуйте и сразу садитесь": {
   "file": "audio/vo/body3_z0.mp3",
   "who": "robik",
   "id": "body3_z0",
   "fx": "robotC"
  },
  "быстро вот это танец": {
   "file": "audio/vo/body3_zok0.mp3",
   "who": "robik",
   "id": "body3_zok0",
   "fx": "robotC"
  },
  "второй заказ медленно включаем колыбельную и покачиваемся": {
   "file": "audio/vo/body3_z1.mp3",
   "who": "robik",
   "id": "body3_z1",
   "fx": "robotC"
  },
  "медленно сердечко отдыхает": {
   "file": "audio/vo/body3_zok1.mp3",
   "who": "robik",
   "id": "body3_zok1",
   "fx": "robotC"
  },
  "и последний заказ как обычно просто посидите и послушайте тишину": {
   "file": "audio/vo/body3_z2.mp3",
   "who": "robik",
   "id": "body3_z2",
   "fx": "robotC"
  },
  "как обычно ура все заказы готовы": {
   "file": "audio/vo/body3_zok2.mp3",
   "who": "robik",
   "id": "body3_zok2",
   "fx": "robotC"
  },
  "мы узнали под тихую песенку сердечко отдыхает а в веселом танце стучит быстрее наклейка нотка в альбом группы": {
   "file": "audio/vo/body3_sticker.mp3",
   "who": "robik",
   "id": "body3_sticker",
   "fx": "robotC"
  },
  "зал силы алиса и тим собирают рюкзак в поход рюкзак становится все тяжелее лямки тянут плечи вниз": {
   "file": "audio/vo/force1_narr.mp3",
   "who": "narrator",
   "id": "force1_narr"
  },
  "что тянет вниз сильнее всего повесьте вещи на мой крючок и я почувствую": {
   "file": "audio/vo/force1_intro.mp3",
   "who": "robik",
   "id": "force1_intro",
   "fx": "robotC"
  },
  "что сильнее всего потянет мой крючок вниз": {
   "file": "audio/vo/force1_guess.mp3",
   "who": "robik",
   "id": "force1_guess",
   "fx": "robotC"
  },
  "яблоко оно круглое и сочное внутри много сока": {
   "file": "audio/vo/force1_opt_apple.mp3",
   "who": "asya",
   "id": "force1_opt_apple"
  },
  "книжка в ней столько страниц": {
   "file": "audio/vo/force1_opt_book.mp3",
   "who": "tim",
   "id": "force1_opt_book"
  },
  "а может машинка она же железная": {
   "file": "audio/vo/force1_opt_car.mp3",
   "who": "robik",
   "id": "force1_opt_car",
   "fx": "robotC"
  },
  "сначала повесьте на мой крючок пустой мешочек": {
   "file": "audio/vo/force1_c_empty.mp3",
   "who": "robik",
   "id": "force1_c_empty",
   "fx": "robotC"
  },
  "запомнил пустой мешочек": {
   "file": "audio/vo/force1_m_empty.mp3",
   "who": "robik",
   "id": "force1_m_empty",
   "fx": "robotC"
  },
  "теперь положите в мешочек машинку": {
   "file": "audio/vo/force1_c_car.mp3",
   "who": "robik",
   "id": "force1_c_car",
   "fx": "robotC"
  },
  "запомнил машинка": {
   "file": "audio/vo/force1_m_car.mp3",
   "who": "robik",
   "id": "force1_m_car",
   "fx": "robotC"
  },
  "достаньте машинку и положите яблоко": {
   "file": "audio/vo/force1_c_apple.mp3",
   "who": "robik",
   "id": "force1_c_apple",
   "fx": "robotC"
  },
  "запомнил яблоко": {
   "file": "audio/vo/force1_m_apple.mp3",
   "who": "robik",
   "id": "force1_m_apple",
   "fx": "robotC"
  },
  "а теперь вместо яблока книжку": {
   "file": "audio/vo/force1_c_book.mp3",
   "who": "robik",
   "id": "force1_c_book",
   "fx": "robotC"
  },
  "запомнил книжка": {
   "file": "audio/vo/force1_m_book.mp3",
   "who": "robik",
   "id": "force1_m_book",
   "fx": "robotC"
  },
  "ух как тянет": {
   "file": "audio/vo/force1_r_loud.mp3",
   "who": "robik",
   "id": "force1_r_loud",
   "fx": "robotC"
  },
  "тянет понемножку": {
   "file": "audio/vo/force1_r_mid.mp3",
   "who": "robik",
   "id": "force1_r_mid",
   "fx": "robotC"
  },
  "легко легко": {
   "file": "audio/vo/force1_r_quiet.mp3",
   "who": "robik",
   "id": "force1_r_quiet",
   "fx": "robotC"
  },
  "сильнее всего тянет книжка прав тим вот какая тяжелая": {
   "file": "audio/vo/force1_win_book.mp3",
   "who": "robik",
   "id": "force1_win_book",
   "fx": "robotC"
  },
  "сильнее всего тянет яблоко права алиса вот это да": {
   "file": "audio/vo/force1_win_apple.mp3",
   "who": "robik",
   "id": "force1_win_apple",
   "fx": "robotC"
  },
  "сильнее всего тянет машинка вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force1_win_car.mp3",
   "who": "robik",
   "id": "force1_win_car",
   "fx": "robotC"
  },
  "почти одинаково все вещи тянут крючок почти одинаково": {
   "file": "audio/vo/force1_tie.mp3",
   "who": "robik",
   "id": "force1_tie",
   "fx": "robotC"
  },
  "я буду подъемным краном соберите в мешочек груз какой я попрошу и повесьте на мой крючок": {
   "file": "audio/vo/force1_game.mp3",
   "who": "robik",
   "id": "force1_game",
   "fx": "robotC"
  },
  "легковато добавьте что нибудь в мешочек": {
   "file": "audio/vo/force1_g_low.mp3",
   "who": "robik",
   "id": "force1_g_low",
   "fx": "robotC"
  },
  "тяжеловато выньте что нибудь из мешочка": {
   "file": "audio/vo/force1_g_high.mp3",
   "who": "robik",
   "id": "force1_g_high",
   "fx": "robotC"
  },
  "все грузы подняты отличная работа строители": {
   "file": "audio/vo/force1_g_done.mp3",
   "who": "robik",
   "id": "force1_g_done",
   "fx": "robotC"
  },
  "первый груз легкий положите в мешочек что нибудь легкое": {
   "file": "audio/vo/force1_z0.mp3",
   "who": "robik",
   "id": "force1_z0",
   "fx": "robotC"
  },
  "легкий груз поднят": {
   "file": "audio/vo/force1_zok0.mp3",
   "who": "robik",
   "id": "force1_zok0",
   "fx": "robotC"
  },
  "второй груз средний не легкий и не тяжелый": {
   "file": "audio/vo/force1_z1.mp3",
   "who": "robik",
   "id": "force1_z1",
   "fx": "robotC"
  },
  "средний груз поехал": {
   "file": "audio/vo/force1_zok1.mp3",
   "who": "robik",
   "id": "force1_zok1",
   "fx": "robotC"
  },
  "а теперь тяжелый груз добавьте что нибудь потяжелее": {
   "file": "audio/vo/force1_z2.mp3",
   "who": "robik",
   "id": "force1_z2",
   "fx": "robotC"
  },
  "ух тяжелый груз поднят": {
   "file": "audio/vo/force1_zok2.mp3",
   "who": "robik",
   "id": "force1_zok2",
   "fx": "robotC"
  },
  "мы узнали тяжелые вещи тянут вниз сильнее чем легкие наклейка рюкзачок в альбом группы": {
   "file": "audio/vo/force1_sticker.mp3",
   "who": "robik",
   "id": "force1_sticker",
   "fx": "robotC"
  },
  "зал силы алиса растягивает резиночку для волос а резиночка тянет пальцы обратно тим удивляется она что сильная": {
   "file": "audio/vo/force2_narr.mp3",
   "who": "narrator",
   "id": "force2_narr"
  },
  "давайте проверим как сильно тянет резиночка привяжите ее к моему крючку": {
   "file": "audio/vo/force2_intro.mp3",
   "who": "robik",
   "id": "force2_intro",
   "fx": "robotC"
  },
  "когда резинка потянет мой крючок сильнее всего": {
   "file": "audio/vo/force2_guess.mp3",
   "who": "robik",
   "id": "force2_guess",
   "fx": "robotC"
  },
  "когда растянем на две ладошки резинке тогда тяжело": {
   "file": "audio/vo/force2_opt_twopalm.mp3",
   "who": "asya",
   "id": "force2_opt_twopalm"
  },
  "всегда одинаково резинка то одна и та же": {
   "file": "audio/vo/force2_opt_same.mp3",
   "who": "tim",
   "id": "force2_opt_same"
  },
  "а может когда растянем чуть чуть": {
   "file": "audio/vo/force2_opt_little.mp3",
   "who": "robik",
   "id": "force2_opt_little",
   "fx": "robotC"
  },
  "сначала не тяните резинка просто лежит": {
   "file": "audio/vo/force2_c_loose.mp3",
   "who": "robik",
   "id": "force2_c_loose",
   "fx": "robotC"
  },
  "запомнил не растянута": {
   "file": "audio/vo/force2_m_loose.mp3",
   "who": "robik",
   "id": "force2_m_loose",
   "fx": "robotC"
  },
  "теперь растяните резинку чуть чуть на пальчик": {
   "file": "audio/vo/force2_c_little.mp3",
   "who": "robik",
   "id": "force2_c_little",
   "fx": "robotC"
  },
  "запомнил чуть чуть": {
   "file": "audio/vo/force2_m_little.mp3",
   "who": "robik",
   "id": "force2_m_little",
   "fx": "robotC"
  },
  "а теперь растяните на одну ладошку": {
   "file": "audio/vo/force2_c_palm.mp3",
   "who": "robik",
   "id": "force2_c_palm",
   "fx": "robotC"
  },
  "запомнил на ладошку": {
   "file": "audio/vo/force2_m_palm.mp3",
   "who": "robik",
   "id": "force2_m_palm",
   "fx": "robotC"
  },
  "и последний раз на две ладошки держите крепко": {
   "file": "audio/vo/force2_c_twopalm.mp3",
   "who": "robik",
   "id": "force2_c_twopalm",
   "fx": "robotC"
  },
  "запомнил на две ладошки": {
   "file": "audio/vo/force2_m_twopalm.mp3",
   "who": "robik",
   "id": "force2_m_twopalm",
   "fx": "robotC"
  },
  "ух как сильно тянет": {
   "file": "audio/vo/force2_r_loud.mp3",
   "who": "robik",
   "id": "force2_r_loud",
   "fx": "robotC"
  },
  "тянет все сильнее": {
   "file": "audio/vo/force2_r_mid.mp3",
   "who": "robik",
   "id": "force2_r_mid",
   "fx": "robotC"
  },
  "тянет слабенько": {
   "file": "audio/vo/force2_r_quiet.mp3",
   "who": "robik",
   "id": "force2_r_quiet",
   "fx": "robotC"
  },
  "сильнее всего резинка тянет когда ее растянули на две ладошки права алиса": {
   "file": "audio/vo/force2_win_twopalm.mp3",
   "who": "robik",
   "id": "force2_win_twopalm",
   "fx": "robotC"
  },
  "сильнее всего резинка тянет на одной ладошке вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force2_win_palm.mp3",
   "who": "robik",
   "id": "force2_win_palm",
   "fx": "robotC"
  },
  "сильнее всего резинка тянет чуть чуть растянутая вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force2_win_little.mp3",
   "who": "robik",
   "id": "force2_win_little",
   "fx": "robotC"
  },
  "почти одинаково прав тим резинка тянет почти одинаково как ни растягивай": {
   "file": "audio/vo/force2_tie.mp3",
   "who": "robik",
   "id": "force2_tie",
   "fx": "robotC"
  },
  "теперь растяните резиночку как раз так как я попрошу и подержите": {
   "file": "audio/vo/force2_game.mp3",
   "who": "robik",
   "id": "force2_game",
   "fx": "robotC"
  },
  "слабовато растяните чуть дальше": {
   "file": "audio/vo/force2_g_low.mp3",
   "who": "robik",
   "id": "force2_g_low",
   "fx": "robotC"
  },
  "слишком сильно отпустите чуть чуть назад": {
   "file": "audio/vo/force2_g_high.mp3",
   "who": "robik",
   "id": "force2_g_high",
   "fx": "robotC"
  },
  "все задания выполнены вы отлично чувствуете резиночку": {
   "file": "audio/vo/force2_g_done.mp3",
   "who": "robik",
   "id": "force2_g_done",
   "fx": "robotC"
  },
  "сначала растяните резинку совсем чуть чуть": {
   "file": "audio/vo/force2_z0.mp3",
   "who": "robik",
   "id": "force2_z0",
   "fx": "robotC"
  },
  "чуть чуть как раз": {
   "file": "audio/vo/force2_zok0.mp3",
   "who": "robik",
   "id": "force2_zok0",
   "fx": "robotC"
  },
  "а теперь посильнее примерно на ладошку": {
   "file": "audio/vo/force2_z1.mp3",
   "who": "robik",
   "id": "force2_z1",
   "fx": "robotC"
  },
  "как раз посередине": {
   "file": "audio/vo/force2_zok1.mp3",
   "who": "robik",
   "id": "force2_zok1",
   "fx": "robotC"
  },
  "а теперь сильно растяните подальше и держите": {
   "file": "audio/vo/force2_z2.mp3",
   "who": "robik",
   "id": "force2_z2",
   "fx": "robotC"
  },
  "ух сильно ура": {
   "file": "audio/vo/force2_zok2.mp3",
   "who": "robik",
   "id": "force2_zok2",
   "fx": "robotC"
  },
  "мы узнали чем сильнее растянешь резинку тем сильнее она тянет назад наклейка резиночка в альбом группы": {
   "file": "audio/vo/force2_sticker.mp3",
   "who": "robik",
   "id": "force2_sticker",
   "fx": "robotC"
  },
  "зал силы тим катает кубики в коробочке как на санках по полу коробочка едет легко а на ковре будто застревает": {
   "file": "audio/vo/force3_narr.mp3",
   "who": "narrator",
   "id": "force3_narr"
  },
  "где тянуть коробочку легче а где труднее прицепите ее к моему крючку и я почувствую": {
   "file": "audio/vo/force3_intro.mp3",
   "who": "robik",
   "id": "force3_intro",
   "fx": "robotC"
  },
  "где мне придется тянуть коробочку сильнее всего": {
   "file": "audio/vo/force3_guess.mp3",
   "who": "robik",
   "id": "force3_guess",
   "fx": "robotC"
  },
  "по ковру он мохнатый коробочка цепляется": {
   "file": "audio/vo/force3_opt_carpet.mp3",
   "who": "tim",
   "id": "force3_opt_carpet"
  },
  "по столу он твердый и большой": {
   "file": "audio/vo/force3_opt_table.mp3",
   "who": "asya",
   "id": "force3_opt_table"
  },
  "а может по подносу": {
   "file": "audio/vo/force3_opt_tray.mp3",
   "who": "robik",
   "id": "force3_opt_tray",
   "fx": "robotC"
  },
  "сначала прицепите коробочку и не тяните пусть постоит": {
   "file": "audio/vo/force3_c_still.mp3",
   "who": "robik",
   "id": "force3_c_still",
   "fx": "robotC"
  },
  "запомнил стоит на месте": {
   "file": "audio/vo/force3_m_still.mp3",
   "who": "robik",
   "id": "force3_m_still",
   "fx": "robotC"
  },
  "теперь медленно тяните коробочку по подносу": {
   "file": "audio/vo/force3_c_tray.mp3",
   "who": "robik",
   "id": "force3_c_tray",
   "fx": "robotC"
  },
  "запомнил поднос": {
   "file": "audio/vo/force3_m_tray.mp3",
   "who": "robik",
   "id": "force3_m_tray",
   "fx": "robotC"
  },
  "а теперь по столу так же медленно": {
   "file": "audio/vo/force3_c_table.mp3",
   "who": "robik",
   "id": "force3_c_table",
   "fx": "robotC"
  },
  "и последний раз по ковру": {
   "file": "audio/vo/force3_c_carpet.mp3",
   "who": "robik",
   "id": "force3_c_carpet",
   "fx": "robotC"
  },
  "запомнил ковер": {
   "file": "audio/vo/force3_m_carpet.mp3",
   "who": "robik",
   "id": "force3_m_carpet",
   "fx": "robotC"
  },
  "ух тяжело тянуть": {
   "file": "audio/vo/force3_r_loud.mp3",
   "who": "robik",
   "id": "force3_r_loud",
   "fx": "robotC"
  },
  "едет но с трудом": {
   "file": "audio/vo/force3_r_mid.mp3",
   "who": "robik",
   "id": "force3_r_mid",
   "fx": "robotC"
  },
  "легко скользит": {
   "file": "audio/vo/force3_r_quiet.mp3",
   "who": "robik",
   "id": "force3_r_quiet",
   "fx": "robotC"
  },
  "труднее всего тянуть по ковру прав тим ворсинки цепляются": {
   "file": "audio/vo/force3_win_carpet.mp3",
   "who": "robik",
   "id": "force3_win_carpet",
   "fx": "robotC"
  },
  "труднее всего тянуть по столу права алиса вот это да": {
   "file": "audio/vo/force3_win_table.mp3",
   "who": "robik",
   "id": "force3_win_table",
   "fx": "robotC"
  },
  "труднее всего тянуть по подносу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/force3_win_tray.mp3",
   "who": "robik",
   "id": "force3_win_tray",
   "fx": "robotC"
  },
  "почти одинаково везде тянуть почти одинаково трудно": {
   "file": "audio/vo/force3_tie.mp3",
   "who": "robik",
   "id": "force3_tie",
   "fx": "robotC"
  },
  "коробочка поедет по трем дорожкам тяните ее так ровно чтобы стрелка не убегала из зеленой полосы": {
   "file": "audio/vo/force3_game.mp3",
   "who": "robik",
   "id": "force3_game",
   "fx": "robotC"
  },
  "слабовато тяните чуть сильнее": {
   "file": "audio/vo/force3_g_low.mp3",
   "who": "robik",
   "id": "force3_g_low",
   "fx": "robotC"
  },
  "слишком сильно тяните помягче": {
   "file": "audio/vo/force3_g_high.mp3",
   "who": "robik",
   "id": "force3_g_high",
   "fx": "robotC"
  },
  "все дорожки пройдены коробочка санки довольна": {
   "file": "audio/vo/force3_g_done.mp3",
   "who": "robik",
   "id": "force3_g_done",
   "fx": "robotC"
  },
  "первая дорожка гладкий поднос тяните тихонько и ровно": {
   "file": "audio/vo/force3_z0.mp3",
   "who": "robik",
   "id": "force3_z0",
   "fx": "robotC"
  },
  "ровненько коробочка доехала": {
   "file": "audio/vo/force3_zok0.mp3",
   "who": "robik",
   "id": "force3_zok0",
   "fx": "robotC"
  },
  "вторая дорожка по столу": {
   "file": "audio/vo/force3_z1.mp3",
   "who": "robik",
   "id": "force3_z1",
   "fx": "robotC"
  },
  "отлично ровная езда": {
   "file": "audio/vo/force3_zok1.mp3",
   "who": "robik",
   "id": "force3_zok1",
   "fx": "robotC"
  },
  "и последняя по ковру тут придется потянуть сильнее": {
   "file": "audio/vo/force3_z2.mp3",
   "who": "robik",
   "id": "force3_z2",
   "fx": "robotC"
  },
  "ура даже по ковру доехали": {
   "file": "audio/vo/force3_zok2.mp3",
   "who": "robik",
   "id": "force3_zok2",
   "fx": "robotC"
  },
  "мы узнали по гладкому тянуть легко а по шершавому трудно наклейка санки в альбом группы": {
   "file": "audio/vo/force3_sticker.mp3",
   "who": "robik",
   "id": "force3_sticker",
   "fx": "robotC"
  },
  "площадка робик строит гоночную трассу горку он сделал из доски и книжек а машинка уже ждет старта": {
   "file": "audio/vo/move1_narr.mp3",
   "who": "narrator",
   "id": "move1_narr"
  },
  "я хочу чтобы машинка укатилась как можно дальше какую горку построить давайте проверим": {
   "file": "audio/vo/move1_intro.mp3",
   "who": "robik",
   "id": "move1_intro",
   "fx": "robotC"
  },
  "с какой горки машинка укатится дальше всего": {
   "file": "audio/vo/move1_guess.mp3",
   "who": "robik",
   "id": "move1_guess",
   "fx": "robotC"
  },
  "с высокой она разгонится как ракета": {
   "file": "audio/vo/move1_opt_high.mp3",
   "who": "tim",
   "id": "move1_opt_high"
  },
  "одинаково машинка то одна и та же": {
   "file": "audio/vo/move1_opt_same.mp3",
   "who": "asya",
   "id": "move1_opt_same"
  },
  "а может с низкой": {
   "file": "audio/vo/move1_opt_low.mp3",
   "who": "robik",
   "id": "move1_opt_low",
   "fx": "robotC"
  },
  "сначала поставьте машинку прямо передо мной у самой горки": {
   "file": "audio/vo/move1_c_start.mp3",
   "who": "robik",
   "id": "move1_c_start",
   "fx": "robotC"
  },
  "запомнил у робика": {
   "file": "audio/vo/move1_m_start.mp3",
   "who": "robik",
   "id": "move1_m_start",
   "fx": "robotC"
  },
  "положите под горку одну книжку отпустите машинку и подождите пока она остановится": {
   "file": "audio/vo/move1_c_low.mp3",
   "who": "robik",
   "id": "move1_c_low",
   "fx": "robotC"
  },
  "запомнил одна книжка": {
   "file": "audio/vo/move1_m_low.mp3",
   "who": "robik",
   "id": "move1_m_low",
   "fx": "robotC"
  },
  "теперь горка повыше на двух книжках отпускайте": {
   "file": "audio/vo/move1_c_mid.mp3",
   "who": "robik",
   "id": "move1_c_mid",
   "fx": "robotC"
  },
  "запомнил две книжки": {
   "file": "audio/vo/move1_m_mid.mp3",
   "who": "robik",
   "id": "move1_m_mid",
   "fx": "robotC"
  },
  "а теперь самая высокая горка на трех книжках поехали": {
   "file": "audio/vo/move1_c_high.mp3",
   "who": "robik",
   "id": "move1_c_high",
   "fx": "robotC"
  },
  "запомнил три книжки": {
   "file": "audio/vo/move1_m_high.mp3",
   "who": "robik",
   "id": "move1_m_high",
   "fx": "robotC"
  },
  "ого как далеко укатилась": {
   "file": "audio/vo/move1_r_loud.mp3",
   "who": "robik",
   "id": "move1_r_loud",
   "fx": "robotC"
  },
  "укатилась подальше": {
   "file": "audio/vo/move1_r_mid.mp3",
   "who": "robik",
   "id": "move1_r_mid",
   "fx": "robotC"
  },
  "близко близко": {
   "file": "audio/vo/move1_r_quiet.mp3",
   "who": "robik",
   "id": "move1_r_quiet",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась с высокой горки прав тим": {
   "file": "audio/vo/move1_win_high.mp3",
   "who": "robik",
   "id": "move1_win_high",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась со средней горки вот это открытие давайте прокатим еще раз": {
   "file": "audio/vo/move1_win_mid.mp3",
   "who": "robik",
   "id": "move1_win_mid",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась с низкой горки вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/move1_win_low.mp3",
   "who": "robik",
   "id": "move1_win_low",
   "fx": "robotC"
  },
  "почти одинаково права алиса машинка укатилась почти одинаково с любой горки": {
   "file": "audio/vo/move1_tie.mp3",
   "who": "robik",
   "id": "move1_tie",
   "fx": "robotC"
  },
  "на моей трассе есть три парковки близко посередине и далеко поставьте машинку на нужную парковку": {
   "file": "audio/vo/move1_game.mp3",
   "who": "robik",
   "id": "move1_game",
   "fx": "robotC"
  },
  "слишком близко отвезите машинку подальше": {
   "file": "audio/vo/move1_g_low.mp3",
   "who": "robik",
   "id": "move1_g_low",
   "fx": "robotC"
  },
  "далековато подвезите машинку ближе ко мне": {
   "file": "audio/vo/move1_g_high.mp3",
   "who": "robik",
   "id": "move1_g_high",
   "fx": "robotC"
  },
  "все машинки на парковках трасса готова к гонкам": {
   "file": "audio/vo/move1_g_done.mp3",
   "who": "robik",
   "id": "move1_g_done",
   "fx": "robotC"
  },
  "первая парковка совсем рядом со мной": {
   "file": "audio/vo/move1_z0.mp3",
   "who": "robik",
   "id": "move1_z0",
   "fx": "robotC"
  },
  "припарковались близко": {
   "file": "audio/vo/move1_zok0.mp3",
   "who": "robik",
   "id": "move1_zok0",
   "fx": "robotC"
  },
  "а теперь парковка посередине дорожки": {
   "file": "audio/vo/move1_z1.mp3",
   "who": "robik",
   "id": "move1_z1",
   "fx": "robotC"
  },
  "и последняя парковка далеко далеко у финиша": {
   "file": "audio/vo/move1_z2.mp3",
   "who": "robik",
   "id": "move1_z2",
   "fx": "robotC"
  },
  "ура доехали до финиша": {
   "file": "audio/vo/move1_zok2.mp3",
   "who": "robik",
   "id": "move1_zok2",
   "fx": "robotC"
  },
  "мы узнали чем выше горка тем сильнее машинка разгоняется и тем дальше катится наклейка машинка в альбом группы": {
   "file": "audio/vo/move1_sticker.mp3",
   "who": "robik",
   "id": "move1_sticker",
   "fx": "robotC"
  },
  "площадка на коврике нарисовано болото с кочками робик объявляет соревнование лягушат кто как умеет прыгать": {
   "file": "audio/vo/move2_narr.mp3",
   "who": "narrator",
   "id": "move2_narr"
  },
  "ква сегодня вы лягушата давайте узнаем как прыгнуть дальше всего я буду мерить": {
   "file": "audio/vo/move2_intro.mp3",
   "who": "robik",
   "id": "move2_intro",
   "fx": "robotC"
  },
  "как лягушонок прыгнет дальше всего": {
   "file": "audio/vo/move2_guess.mp3",
   "who": "robik",
   "id": "move2_guess",
   "fx": "robotC"
  },
  "со взмахом рук руки тянут меня вперед": {
   "file": "audio/vo/move2_opt_swing.mp3",
   "who": "asya",
   "id": "move2_opt_swing"
  },
  "на одной ножке вся сила в одну ногу как у кузнечика": {
   "file": "audio/vo/move2_opt_oneleg.mp3",
   "who": "tim",
   "id": "move2_opt_oneleg"
  },
  "а может все равно одинаково": {
   "file": "audio/vo/move2_opt_same.mp3",
   "who": "robik",
   "id": "move2_opt_same",
   "fx": "robotC"
  },
  "сначала просто встаньте у черты носочками к ней не прыгаем": {
   "file": "audio/vo/move2_c_line.mp3",
   "who": "robik",
   "id": "move2_c_line",
   "fx": "robotC"
  },
  "запомнил у черты": {
   "file": "audio/vo/move2_m_line.mp3",
   "who": "robik",
   "id": "move2_m_line",
   "fx": "robotC"
  },
  "спрячьте руки за спину прыгайте двумя ногами вперед и замрите": {
   "file": "audio/vo/move2_c_hands.mp3",
   "who": "robik",
   "id": "move2_c_hands",
   "fx": "robotC"
  },
  "запомнил руки за спиной": {
   "file": "audio/vo/move2_m_hands.mp3",
   "who": "robik",
   "id": "move2_m_hands",
   "fx": "robotC"
  },
  "вернитесь к черте теперь махните руками вперед и прыгайте двумя ногами": {
   "file": "audio/vo/move2_c_swing.mp3",
   "who": "robik",
   "id": "move2_c_swing",
   "fx": "robotC"
  },
  "запомнил взмах рук": {
   "file": "audio/vo/move2_m_swing.mp3",
   "who": "robik",
   "id": "move2_m_swing",
   "fx": "robotC"
  },
  "и последний прыжок на одной ножке приземляйтесь на обе ноги и замрите": {
   "file": "audio/vo/move2_c_oneleg.mp3",
   "who": "robik",
   "id": "move2_c_oneleg",
   "fx": "robotC"
  },
  "запомнил одна ножка": {
   "file": "audio/vo/move2_m_oneleg.mp3",
   "who": "robik",
   "id": "move2_m_oneleg",
   "fx": "robotC"
  },
  "ква вот это прыжок": {
   "file": "audio/vo/move2_r_loud.mp3",
   "who": "robik",
   "id": "move2_r_loud",
   "fx": "robotC"
  },
  "хороший прыжок": {
   "file": "audio/vo/move2_r_mid.mp3",
   "who": "robik",
   "id": "move2_r_mid",
   "fx": "robotC"
  },
  "совсем рядом": {
   "file": "audio/vo/move2_r_quiet.mp3",
   "who": "robik",
   "id": "move2_r_quiet",
   "fx": "robotC"
  },
  "дальше всего прыжок со взмахом рук права алиса": {
   "file": "audio/vo/move2_win_swing.mp3",
   "who": "robik",
   "id": "move2_win_swing",
   "fx": "robotC"
  },
  "дальше всего прыжок на одной ножке прав тим вот это да": {
   "file": "audio/vo/move2_win_oneleg.mp3",
   "who": "robik",
   "id": "move2_win_oneleg",
   "fx": "robotC"
  },
  "дальше всего прыжок с руками за спиной вот это открытие давайте попрыгаем еще раз": {
   "file": "audio/vo/move2_win_hands.mp3",
   "who": "robik",
   "id": "move2_win_hands",
   "fx": "robotC"
  },
  "почти одинаково все прыжки получились почти одной длины": {
   "file": "audio/vo/move2_tie.mp3",
   "who": "robik",
   "id": "move2_tie",
   "fx": "robotC"
  },
  "на болоте три кочки у берега посередине и далеко лягушонок встань на нужную кочку и замри можно просто шагать": {
   "file": "audio/vo/move2_game.mp3",
   "who": "robik",
   "id": "move2_game",
   "fx": "robotC"
  },
  "слишком близко отойдите подальше": {
   "file": "audio/vo/move2_g_low.mp3",
   "who": "robik",
   "id": "move2_g_low",
   "fx": "robotC"
  },
  "далековато подойдите ближе ко мне": {
   "file": "audio/vo/move2_g_high.mp3",
   "who": "robik",
   "id": "move2_g_high",
   "fx": "robotC"
  },
  "все кочки найдены вы настоящие лягушата": {
   "file": "audio/vo/move2_g_done.mp3",
   "who": "robik",
   "id": "move2_g_done",
   "fx": "robotC"
  },
  "первая кочка у самого берега рядом со мной": {
   "file": "audio/vo/move2_z0.mp3",
   "who": "robik",
   "id": "move2_z0",
   "fx": "robotC"
  },
  "ква лягушонок на кочке у берега": {
   "file": "audio/vo/move2_zok0.mp3",
   "who": "robik",
   "id": "move2_zok0",
   "fx": "robotC"
  },
  "теперь перебирайтесь на кочку посередине": {
   "file": "audio/vo/move2_z1.mp3",
   "who": "robik",
   "id": "move2_z1",
   "fx": "robotC"
  },
  "есть кочка посередине": {
   "file": "audio/vo/move2_zok1.mp3",
   "who": "robik",
   "id": "move2_zok1",
   "fx": "robotC"
  },
  "и последняя кочка далеко далеко на том краю болота": {
   "file": "audio/vo/move2_z2.mp3",
   "who": "robik",
   "id": "move2_z2",
   "fx": "robotC"
  },
  "ура лягушонок перебрался через болото": {
   "file": "audio/vo/move2_zok2.mp3",
   "who": "robik",
   "id": "move2_zok2",
   "fx": "robotC"
  },
  "мы узнали если махнуть руками прыжок получается дальше наклейка лягушонок в альбом группы": {
   "file": "audio/vo/move2_sticker.mp3",
   "who": "robik",
   "id": "move2_sticker",
   "fx": "robotC"
  },
  "площадка робик хочет проложить для машинки новую дорожку есть гладкий пол пушистый ковер и мягкое полотенце": {
   "file": "audio/vo/move3_narr.mp3",
   "who": "narrator",
   "id": "move3_narr"
  },
  "по какой дорожке машинка уедет дальше всего горка будет одна и та же давайте проверим": {
   "file": "audio/vo/move3_intro.mp3",
   "who": "robik",
   "id": "move3_intro",
   "fx": "robotC"
  },
  "по какой дорожке машинка укатится дальше всего": {
   "file": "audio/vo/move3_guess.mp3",
   "who": "robik",
   "id": "move3_guess",
   "fx": "robotC"
  },
  "по гладкому полу там скользко как на льду": {
   "file": "audio/vo/move3_opt_floor.mp3",
   "who": "tim",
   "id": "move3_opt_floor"
  },
  "по ковру он мягкий машинке по нему удобно ехать": {
   "file": "audio/vo/move3_opt_carpet.mp3",
   "who": "asya",
   "id": "move3_opt_carpet"
  },
  "а может по полотенцу": {
   "file": "audio/vo/move3_opt_towel.mp3",
   "who": "robik",
   "id": "move3_opt_towel",
   "fx": "robotC"
  },
  "первая дорожка гладкий пол отпустите машинку с горки": {
   "file": "audio/vo/move3_c_floor.mp3",
   "who": "robik",
   "id": "move3_c_floor",
   "fx": "robotC"
  },
  "запомнил гладкий пол": {
   "file": "audio/vo/move3_m_floor.mp3",
   "who": "robik",
   "id": "move3_m_floor",
   "fx": "robotC"
  },
  "теперь постелите ковер у горки отпускайте машинку": {
   "file": "audio/vo/move3_c_carpet.mp3",
   "who": "robik",
   "id": "move3_c_carpet",
   "fx": "robotC"
  },
  "а теперь мягкое полотенце поехали": {
   "file": "audio/vo/move3_c_towel.mp3",
   "who": "robik",
   "id": "move3_c_towel",
   "fx": "robotC"
  },
  "проехала немножко": {
   "file": "audio/vo/move3_r_mid.mp3",
   "who": "robik",
   "id": "move3_r_mid",
   "fx": "robotC"
  },
  "застряла совсем близко": {
   "file": "audio/vo/move3_r_quiet.mp3",
   "who": "robik",
   "id": "move3_r_quiet",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась по гладкому полу прав тим": {
   "file": "audio/vo/move3_win_floor.mp3",
   "who": "robik",
   "id": "move3_win_floor",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась по ковру права алиса вот это да": {
   "file": "audio/vo/move3_win_carpet.mp3",
   "who": "robik",
   "id": "move3_win_carpet",
   "fx": "robotC"
  },
  "дальше всего машинка укатилась по полотенцу вот это открытие давайте проверим еще раз": {
   "file": "audio/vo/move3_win_towel.mp3",
   "who": "robik",
   "id": "move3_win_towel",
   "fx": "robotC"
  },
  "почти одинаково по всем дорожкам машинка проехала почти одинаково": {
   "file": "audio/vo/move3_tie.mp3",
   "who": "robik",
   "id": "move3_tie",
   "fx": "robotC"
  },
  "я хочу увидеть друга подходите ко мне и отходите пока не встанете как раз там где нужно": {
   "file": "audio/vo/move3_game.mp3",
   "who": "robik",
   "id": "move3_game",
   "fx": "robotC"
  },
  "слишком близко сделай шаг назад": {
   "file": "audio/vo/move3_g_low.mp3",
   "who": "robik",
   "id": "move3_g_low",
   "fx": "robotC"
  },
  "далековато подойди ко мне поближе": {
   "file": "audio/vo/move3_g_high.mp3",
   "who": "robik",
   "id": "move3_g_high",
   "fx": "robotC"
  },
  "я увидел всех друзей спасибо за прогулку": {
   "file": "audio/vo/move3_g_done.mp3",
   "who": "robik",
   "id": "move3_g_done",
   "fx": "robotC"
  },
  "подойди ко мне близко чтобы можно было обняться": {
   "file": "audio/vo/move3_z0.mp3",
   "who": "robik",
   "id": "move3_z0",
   "fx": "robotC"
  },
  "привет друг ты совсем рядом": {
   "file": "audio/vo/move3_zok0.mp3",
   "who": "robik",
   "id": "move3_zok0",
   "fx": "robotC"
  },
  "а теперь отойди подальше и помаши мне рукой": {
   "file": "audio/vo/move3_z1.mp3",
   "who": "robik",
   "id": "move3_z1",
   "fx": "robotC"
  },
  "вижу тебя издалека": {
   "file": "audio/vo/move3_zok1.mp3",
   "who": "robik",
   "id": "move3_zok1",
   "fx": "robotC"
  },
  "и последнее встань не близко и не далеко посередине": {
   "file": "audio/vo/move3_z2.mp3",
   "who": "robik",
   "id": "move3_z2",
   "fx": "robotC"
  },
  "как раз посередине ура": {
   "file": "audio/vo/move3_zok2.mp3",
   "who": "robik",
   "id": "move3_zok2",
   "fx": "robotC"
  },
  "мы узнали по гладкой дорожке машинка катится далеко а мягкая и пушистая ее тормозит наклейка дорожка в альбом группы": {
   "file": "audio/vo/move3_sticker.mp3",
   "who": "robik",
   "id": "move3_sticker",
   "fx": "robotC"
  },
  "сначала измерим потом сравним": {
   "file": "audio/vo/cmp_none.mp3",
   "who": "robik",
   "id": "cmp_none",
   "fx": "robotC"
  },
  "игры с наклоном выбирай лабиринт снежный шар или тихоня": {
   "file": "audio/vo/arc_menu.mp3",
   "who": "robik",
   "id": "arc_menu",
   "fx": "robotC"
  },
  "наклоняй и шарик покатится докати его до домика": {
   "file": "audio/vo/arc_maze0.mp3",
   "who": "robik",
   "id": "arc_maze0",
   "fx": "robotC"
  },
  "новый лабиринт ищи дорожку к домику": {
   "file": "audio/vo/arc_maze1.mp3",
   "who": "robik",
   "id": "arc_maze1",
   "fx": "robotC"
  },
  "самый хитрый лабиринт змейкой не торопись": {
   "file": "audio/vo/arc_maze2.mp3",
   "who": "robik",
   "id": "arc_maze2",
   "fx": "robotC"
  },
  "ура все лабиринты пройдены начнем сначала": {
   "file": "audio/vo/arc_mazeall.mp3",
   "who": "robik",
   "id": "arc_mazeall",
   "fx": "robotC"
  },
  "ура все лабиринты пройдены и звездочки собраны начнем сначала": {
   "file": "audio/vo/arc_mazeallst.mp3",
   "who": "robik",
   "id": "arc_mazeallst",
   "fx": "robotC"
  },
  "шарик дома и звездочка с ним дальше новый лабиринт": {
   "file": "audio/vo/arc_mazest.mp3",
   "who": "robik",
   "id": "arc_mazest",
   "fx": "robotC"
  },
  "шарик дома дальше новый лабиринт": {
   "file": "audio/vo/arc_mazewin.mp3",
   "who": "robik",
   "id": "arc_mazewin",
   "fx": "robotC"
  },
  "это волшебный снежный шар встряхни его и пойдет снег": {
   "file": "audio/vo/arc_globe.mp3",
   "who": "robik",
   "id": "arc_globe",
   "fx": "robotC"
  },
  "ух какая метель а теперь не двигай шар смотри как снег ложится": {
   "file": "audio/vo/arc_storm1.mp3",
   "who": "robik",
   "id": "arc_storm1",
   "fx": "robotC"
  },
  "опять метель тише тише пусть снег уляжется": {
   "file": "audio/vo/arc_storm2.mp3",
   "who": "robik",
   "id": "arc_storm2",
   "fx": "robotC"
  },
  "снег улегся красиво встряхни еще раз": {
   "file": "audio/vo/arc_calm.mp3",
   "who": "robik",
   "id": "arc_calm",
   "fx": "robotC"
  },
  "совенок уснул отнеси его в гнездышко только плавно плавно чтобы не разбудить": {
   "file": "audio/vo/arc_quiet0.mp3",
   "who": "robik",
   "id": "arc_quiet0",
   "fx": "robotC"
  },
  "еще один соня теперь будь еще аккуратнее": {
   "file": "audio/vo/arc_quiet1.mp3",
   "who": "robik",
   "id": "arc_quiet1",
   "fx": "robotC"
  },
  "ой совенок проснулся покачаем его и снова в путь еще тише": {
   "file": "audio/vo/arc_awake.mp3",
   "who": "robik",
   "id": "arc_awake",
   "fx": "robotC"
  },
  "тише тише совенок шевельнулся": {
   "file": "audio/vo/arc_wake1.mp3",
   "who": "robik",
   "id": "arc_wake1",
   "fx": "robotC"
  },
  "осторожно еще рывок и проснется": {
   "file": "audio/vo/arc_wake2.mp3",
   "who": "robik",
   "id": "arc_wake2",
   "fx": "robotC"
  },
  "все совята спят в гнездышке вот это тишина": {
   "file": "audio/vo/arc_qall.mp3",
   "who": "robik",
   "id": "arc_qall",
   "fx": "robotC"
  },
  "совенок спит в гнездышке тихо тихо": {
   "file": "audio/vo/arc_qwin.mp3",
   "who": "robik",
   "id": "arc_qwin",
   "fx": "robotC"
  },
  "игры с робиком выбирай лабиринт снежный шар тихоня светлячок или птичка": {
   "file": "audio/vo/arc_menu2.mp3",
   "who": "robik",
   "id": "arc_menu2",
   "fx": "robotC"
  },
  "помоги светлячку зажечь фонарики закроешь робика ладошкой светлячок спустится посветишь фонариком взлетит": {
   "file": "audio/vo/ff_intro.mp3",
   "who": "robik",
   "id": "ff_intro",
   "fx": "robotC"
  },
  "еще раз фонарики теперь в другом порядке": {
   "file": "audio/vo/ff_again.mp3",
   "who": "robik",
   "id": "ff_again",
   "fx": "robotC"
  },
  "светлячок вниз к нижнему фонарику закрой робика ладошкой": {
   "file": "audio/vo/ff_low.mp3",
   "who": "robik",
   "id": "ff_low",
   "fx": "robotC"
  },
  "теперь серединка чуть чуть прикрой робика ладошкой": {
   "file": "audio/vo/ff_mid.mp3",
   "who": "robik",
   "id": "ff_mid",
   "fx": "robotC"
  },
  "а теперь высоко посвети на робика фонариком": {
   "file": "audio/vo/ff_high.mp3",
   "who": "robik",
   "id": "ff_high",
   "fx": "robotC"
  },
  "весь сад светится спасибо светлячок": {
   "file": "audio/vo/ff_done.mp3",
   "who": "robik",
   "id": "ff_done",
   "fx": "robotC"
  },
  "птичка летит за нотками говори тише она летит низко громче взлетает выше спой ей песенку": {
   "file": "audio/vo/bird_intro.mp3",
   "who": "robik",
   "id": "bird_intro",
   "fx": "robotC"
  },
  "новая песенка нотки прячутся то выше то ниже": {
   "file": "audio/vo/bird_again.mp3",
   "who": "robik",
   "id": "bird_again",
   "fx": "robotC"
  },
  "вот какая песенка получилась послушай": {
   "file": "audio/vo/bird_done.mp3",
   "who": "robik",
   "id": "bird_done",
   "fx": "robotC"
  },
  "алиса и тим спорят а вы как думаете": {
   "file": "audio/vo/heat1_guess.mp3",
   "who": "robik",
   "id": "heat1_guess",
   "fx": "robotC"
  },
  "права алиса ладошки теплее а тим молодец что предложил проверить": {
   "file": "audio/vo/heat1_win_hand.mp3",
   "who": "robik",
   "id": "heat1_win_hand",
   "fx": "robotC"
  },
  "больше всего света пропускает стекло права алиса а тим молодец что спорил": {
   "file": "audio/vo/light1_win_glass.mp3",
   "who": "robik",
   "id": "light1_win_glass",
   "fx": "robotC"
  },
  "тише всего с шарфом прав тим а алиса молодец что спорила так и узнали": {
   "file": "audio/vo/sound1_win_scarf.mp3",
   "who": "robik",
   "id": "sound1_win_scarf",
   "fx": "robotC"
  },
  "тише всего с пленкой права алиса вот это открытие": {
   "file": "audio/vo/sound1_win_bubble.mp3",
   "who": "robik",
   "id": "sound1_win_bubble",
   "fx": "robotC"
  },
  "больше всего воды в дыхании прав тим а алиса молодец что спорила": {
   "file": "audio/vo/weather1_win_breath.mp3",
   "who": "robik",
   "id": "weather1_win_breath",
   "fx": "robotC"
  },
  "больше всего воды у мокрой губки права алиса вот это открытие": {
   "file": "audio/vo/weather1_win_sponge.mp3",
   "who": "robik",
   "id": "weather1_win_sponge",
   "fx": "robotC"
  },
  "как вы думаете почему так вышло расскажите мне я запишу ваши мысли": {
   "file": "audio/vo/exp_ask.mp3",
   "who": "robik",
   "id": "exp_ask",
   "fx": "robotC"
  },
  "меняем только одно а все остальное не трогаем тогда опыт честный": {
   "file": "audio/vo/exp_fair.mp3",
   "who": "robik",
   "id": "exp_fair",
   "fx": "robotC"
  },
  "проверим еще раз настоящие ученые всегда повторяют опыт": {
   "file": "audio/vo/exp_again.mp3",
   "who": "robik",
   "id": "exp_again",
   "fx": "robotC"
  },
  "а теперь придумайте свой опыт в лаборатории можно мерить что угодно": {
   "file": "audio/vo/exp_invent.mp3",
   "who": "robik",
   "id": "exp_invent",
   "fx": "robotC"
  },
  "гимнастика для глаз закройте глаза и сосчитайте до пяти посмотрите вверх и вниз влево и вправо а теперь далеко далеко в окно": {
   "file": "audio/vo/eye_gym.mp3",
   "who": "robik",
   "id": "eye_gym",
   "fx": "robotC"
  },
  "тихо тихо послушаю как шумит комната": {
   "file": "audio/vo/arc_bird_calib.mp3",
   "who": "robik",
   "id": "arc_bird_calib",
   "fx": "robotC"
  },
  "ой тише птичка пугается и прячется в облако": {
   "file": "audio/vo/arc_bird_loud.mp3",
   "who": "robik",
   "id": "arc_bird_loud",
   "fx": "robotC"
  },
  "спой птичке песенку тоненьким голоском птичка взлетит низким голосом опустится": {
   "file": "audio/vo/arc_bird_pitch.mp3",
   "who": "robik",
   "id": "arc_bird_pitch",
   "fx": "robotC"
  }
 }
};
