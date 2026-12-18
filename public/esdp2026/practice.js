
'use strict';
const material={"bank":[{"id":1,"q":"Is it better to study by oneself than to study with classmates?","cn":"一个人学习比和同学一起学习更好吗？","group":"opinion"},{"id":2,"q":"Describe your worst experience.","cn":"说说你最糟糕的一次经历。","group":"story"},{"id":3,"q":"Describe the most memorable event in your life.","cn":"说说你生活中最难忘的一件事。","group":"story"},{"id":4,"q":"Please describe to us the boy or girl who sits next to you.","cn":"请描述一下坐在你旁边的男孩或女孩。","group":"describe"},{"id":5,"q":"How do you learn English?","cn":"你是怎么学英语的？","group":"how"},{"id":6,"q":"How much time do you spend on doing homework?","cn":"你花多少时间做家庭作业？","group":"routine"},{"id":7,"q":"If the teacher gave you an A on a test by mistake, what would you do?","cn":"如果老师不小心在一次考试中给了你一个 A，你会怎么做？","group":"problem"},{"id":8,"q":"Do you like English? Why?","cn":"你喜欢英语吗？为什么？","group":"personal"},{"id":9,"q":"What do you think about cheating in exams?","cn":"你怎么看待考试作弊？","group":"opinion"},{"id":10,"q":"What can you get from books?","cn":"你能从书中得到什么？","group":"personal"},{"id":11,"q":"How did you prepare for this competition?","cn":"你是怎么准备这次比赛的？","group":"story"},{"id":12,"q":"How can you protect your eyes when you are reading?","cn":"看书时，你怎样保护眼睛？","group":"how"},{"id":13,"q":"Who is your best teacher?","cn":"你觉得哪位老师最好？","group":"person"},{"id":14,"q":"What makes you a happy kid?","cn":"什么让你成为一个快乐的孩子？","group":"feeling"},{"id":15,"q":"Do you have friends?","cn":"你有朋友吗？","group":"personal"},{"id":16,"q":"Do you like wild animals or pets?","cn":"你喜欢野生动物还是宠物？","group":"choice"},{"id":17,"q":"What are your hobbies?","cn":"你有什么爱好？","group":"personal"},{"id":18,"q":"Do you think you have a good imagination?","cn":"你觉得自己的想象力丰富吗？","group":"personal"},{"id":19,"q":"Which day is your most unforgettable day?","cn":"你最难忘的是哪一天？","group":"story"},{"id":20,"q":"What is your best Christmas present?","cn":"你收到过最棒的圣诞礼物是什么？","group":"personal"},{"id":21,"q":"If you were a teacher, how will you teach the students to be good students?","cn":"如果你是老师，你会怎样教学生成为好学生？","group":"imagine"},{"id":22,"q":"What do you want to be in the future?","cn":"你长大后想做什么？","group":"future"},{"id":23,"q":"What can you do to protect nature?","cn":"你能做些什么来保护大自然？","group":"how"},{"id":24,"q":"What can you do to save time in your daily life?","cn":"日常生活中，你能怎样节省时间？","group":"how"},{"id":25,"q":"Do you like writing in a diary every day?","cn":"你喜欢每天写日记吗？","group":"personal"},{"id":26,"q":"Which animal do you like better, dogs or cats? Why?","cn":"你更喜欢狗还是猫？为什么？","group":"choice"},{"id":27,"q":"What subject do you like best?","cn":"你最喜欢哪门课？","group":"favorite"},{"id":28,"q":"Do you believe in yourself? Why?","cn":"你相信自己吗？为什么？","group":"opinion"},{"id":29,"q":"Do you want to be a teacher?","cn":"你想当老师吗？","group":"personal"},{"id":30,"q":"If you were a millionaire, how would you spend your money?","cn":"如果你是百万富翁，你会怎么花钱？","group":"imagine"},{"id":31,"q":"What is your favorite book?","cn":"你最喜欢哪本书？","group":"favorite"},{"id":32,"q":"What would you do if your parents don’t come to pick you up from school?","cn":"放学后，如果爸爸妈妈没有来接你，你会怎么做？","group":"safety"},{"id":33,"q":"Who is the most important person in your life?","cn":"你生命中最重要的人是谁？","group":"person"},{"id":34,"q":"Do you wish you had been born in another country? Why?","cn":"你希望自己出生在另一个国家吗？为什么？","group":"opinion"},{"id":35,"q":"Please tell me how you spend your pocket money.","cn":"请说说你怎么花零花钱。","group":"personal"},{"id":36,"q":"How would you describe your personality?","cn":"你会怎样描述自己的性格？","group":"describe"},{"id":37,"q":"What famous people do you wish you could meet, and why?","cn":"你希望见到哪些名人？为什么？","group":"person"},{"id":38,"q":"Do you have a dream? How do you prepare for your dream?","cn":"你有梦想吗？你怎样为实现梦想做准备？","group":"future"},{"id":39,"q":"How old are you? Describe your best birthday present.","cn":"你几岁了？描述一下你收到过最棒的生日礼物。","group":"personal"},{"id":40,"q":"Do you have brother or sister? Or do you wish you can have another brother or sister? Why?","cn":"你有兄弟姐妹吗？你希望再有一个兄弟或姐妹吗？为什么？","group":"personal"},{"id":41,"q":"Do you like helping others?","cn":"你喜欢帮助别人吗？","group":"personal"},{"id":42,"q":"If you are rich, what will you do to help poor children?","cn":"如果你很有钱，你会做些什么来帮助贫困的孩子？","group":"imagine"},{"id":43,"q":"Do you love your hometown?","cn":"你爱自己的家乡吗？","group":"personal"},{"id":44,"q":"Do you think watching TV too long is harmful?","cn":"你觉得看电视看得太久有害吗？","group":"opinion"},{"id":45,"q":"Do you help your mum do housework at home?","cn":"你在家帮妈妈做家务吗？","group":"routine"},{"id":46,"q":"How do you go to school?","cn":"你怎么去上学？","group":"routine"},{"id":47,"q":"Is watching TV a waste of time?","cn":"看电视是在浪费时间吗？","group":"opinion"},{"id":48,"q":"What is your best birthday present?","cn":"你收到过最棒的生日礼物是什么？","group":"personal"},{"id":49,"q":"What is your favorite food?","cn":"你最喜欢什么食物？","group":"favorite"},{"id":50,"q":"What did you do in your last summer holiday?","cn":"上个暑假你做了什么？","group":"story"},{"id":51,"q":"What do you usually do in the Spring Festival?","cn":"春节时你通常做些什么？","group":"routine"},{"id":52,"q":"What TV programs do you like?","cn":"你喜欢看什么电视节目？","group":"personal"},{"id":53,"q":"Do you think your parents still love you even if you do something wrong?","cn":"就算你做错了事，你觉得爸爸妈妈还爱你吗？","group":"opinion"},{"id":54,"q":"Think of three ways to save water.","cn":"想出三种节约用水的办法。","group":"list"},{"id":55,"q":"Do your parents support your hobbies?","cn":"爸爸妈妈支持你的爱好吗？","group":"personal"},{"id":56,"q":"Do you think playing computer games too long is harmful?","cn":"你觉得玩电脑游戏玩得太久有害吗？","group":"opinion"},{"id":57,"q":"Which do you prefer, town, countryside or seaside?","cn":"你更喜欢城镇、乡村还是海边？","group":"choice"},{"id":58,"q":"Do you spend enough time with your parents?","cn":"你和爸爸妈妈在一起的时间够吗？","group":"opinion"},{"id":59,"q":"Do you think you get enough exercise?","cn":"你觉得自己的运动量够吗？","group":"opinion"},{"id":60,"q":"Do you have to wear school uniforms in school?","cn":"你们在学校必须穿校服吗？","group":"routine"},{"id":61,"q":"Do you often eat in McDonald’s or KFC?","cn":"你经常去麦当劳或肯德基吃东西吗？","group":"routine"},{"id":62,"q":"Do you like making friends?","cn":"你喜欢交朋友吗？","group":"personal"},{"id":63,"q":"If you have a chance to travel, which city in China would you like to visit?","cn":"如果有机会旅行，你想去中国的哪座城市？","group":"place"},{"id":64,"q":"Do you want to be an English teacher?","cn":"你想当英语老师吗？","group":"personal"},{"id":65,"q":"How many hours do you sleep every day?","cn":"你每天睡多少小时？","group":"routine"},{"id":66,"q":"If your mother doesn’t understand you, what shall you do?","cn":"如果妈妈不理解你，你会怎么办？","group":"problem"},{"id":67,"q":"Is keeping on smiling good for our health?","cn":"经常微笑对健康有好处吗？","group":"opinion"},{"id":68,"q":"What do you think are the three keys to a happy life?","tips":["Count your three points on your fingers.","Give each point a tiny example.","Bring all three together in one last line."],"zh":"这里的“钥匙”指重要的事情。你认为，哪三件事能让人过得快乐？","ideas":["Choose one idea each from home, school and play.","Count down from number three to number one.","Use three moments from a single happy day."],"cn":"你觉得幸福生活的三把钥匙是什么？","coach":["用手指数出三个要点。","每一点举个小例子。","最后把三点连起来。","从家庭、学校和游戏各想一点。","从第三名倒数到第一名。","用快乐的一天里的三个片段来讲。"]},{"id":69,"q":"How would you punish your pet if it is not behaving?","cn":"如果宠物不听话，你会怎样管教它？","group":"problem"},{"id":70,"q":"If you meet some problems, who would you turn to for help? Parents or friends?","cn":"遇到困难时，你会向谁求助？父母还是朋友？","group":"choice"},{"id":71,"q":"Do you think communication is important? Why?","cn":"你觉得沟通重要吗？为什么？","group":"opinion"},{"id":72,"q":"What do you think of smoking?","cn":"你怎么看待吸烟？","group":"opinion"},{"id":73,"q":"When you see two people fighting on the street, should you break it up or just walk away?","cn":"看到两个人在街上打架，你应该劝阻他们还是走开？","group":"safety"},{"id":74,"q":"What’s your understanding of happiness?","tips":["Give your own answer in a few words.","Tell one small story that shows it.","Bring back your first words at the end."],"zh":"你觉得幸福是什么？可以讲一件小事来说明你的想法。","ideas":["Start with “Happiness is…” and finish the line.","Describe a happy moment using your senses.","Compare two very different kinds of happiness."],"cn":"你怎么理解幸福？","coach":["用自己的话简短回答。","讲一件能说明想法的小事。","结尾呼应开头。","以“幸福就是……”开头。","说说快乐时看到、听到和感受到的事。","比较两种不同的幸福。"]},{"id":75,"q":"Describe your worst experience.","cn":"说说你最糟糕的一次经历。","group":"story"},{"id":76,"q":"Do you want to be a teacher?","cn":"你想当老师吗？","group":"personal"},{"id":77,"q":"If your mother doesn’t understand you, what shall you do?","cn":"如果妈妈不理解你，你会怎么办？","group":"problem"},{"id":78,"q":"Do you think you have a good imagination?","cn":"你觉得自己的想象力丰富吗？","group":"personal"},{"id":79,"q":"Do your parents support your hobbies?","cn":"爸爸妈妈支持你的爱好吗？","group":"personal"},{"id":80,"q":"Do you like English? Why?","cn":"你喜欢英语吗？为什么？","group":"personal"},{"id":81,"q":"Do you think your parents still love you even if you do something wrong?","cn":"就算你做错了事，你觉得爸爸妈妈还爱你吗？","group":"opinion"},{"id":82,"q":"Think of three ways to save water.","cn":"想出三种节约用水的办法。","group":"list"},{"id":83,"q":"What do you think about cheating in exams?","cn":"你怎么看待考试作弊？","group":"opinion"},{"id":84,"q":"“If I Were a School Principal..” Tell us.","cn":"请以“假如我是校长”为题说一说。","group":"imagine"},{"id":85,"q":"“Hi, Dad, I Would Like to Tell You..” Tell us.","cn":"请以“嗨，爸爸，我想告诉你……”为题说一说。","group":"role"},{"id":86,"q":"“Win or Lose, Games Are Fun” Do you agree?","tips":["Decide what you think first.","Take us to one moment in a game.","Use that moment to explain your answer."],"zh":"“不管赢还是输，游戏都有乐趣。”你同意吗？","ideas":["Describe a game from the losing side.","Compare a fun game with a boring one.","Give two reasons for your opinion."],"cn":"“不管输赢，游戏都很有趣。”你同意吗？","coach":["先想清楚自己的观点。","带大家回到一场游戏中。","用那个时刻解释你的答案。","从输掉比赛的一方来讲。","比较好玩和无聊的两场游戏。","给出两个支持你看法的理由。"]},{"id":87,"q":"“Discover by Myself” What did you discover?","tips":["Choose one real experience.","Save the most exciting detail for later.","End with the moment everything changed."],"zh":"讲一件你靠自己发现或弄明白的事。","ideas":["Start with something that puzzled you.","Tell us about one try that did not work.","Reveal the answer at the end like a mystery."],"cn":"“我自己发现的事。”你发现了什么？","coach":["选一次真实经历。","先把最精彩的细节留着。","最后说出发生变化的那一刻。","从让你疑惑的事说起。","讲一次没成功的尝试。","像揭开谜底一样说出答案。"]},{"id":88,"q":"“The important person in my life.” Who/Why?","cn":"“我生命中重要的人。”这个人是谁？为什么？","group":"person"},{"id":89,"q":"If a house catches fire, what is the right way to get out of it?","cn":"如果房子着火了，怎样逃离才是正确的？","group":"safety"},{"id":90,"q":"Which subject do you like most? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":91,"q":"If you fail to finish your homework, but you must submit to your teacher in the class, what are you going to do?","cn":"如果你没写完作业，可上课时就要交给老师了，你会怎么做？","group":"problem"},{"id":92,"q":"If your best friend will move to another city soon, and you don’t want them to go, what would you want to say to them?","cn":"如果你最好的朋友快要搬到别的城市，而你不想让朋友离开，你想说什么？","group":"role"},{"id":93,"q":"Do you keep diary? If your parents read it, what will you do?","cn":"你写日记吗？如果爸爸妈妈看了你的日记，你会怎么办？","group":"problem"},{"id":94,"q":"Can you tell us the most interesting story in your childhood?","cn":"能讲讲你小时候最有趣的一个故事吗？","group":"story"},{"id":95,"q":"What is the most expected Christmas gift from your parents?","cn":"圣诞节时，你最期待爸爸妈妈送你什么礼物？","group":"personal"},{"id":96,"q":"What job do you want to do in the future?","cn":"你将来想做什么工作？","group":"future"},{"id":97,"q":"Which famous person do you like most? Why do you like him/her?","cn":"你最喜欢哪位名人？为什么喜欢这位名人？","group":"person"},{"id":98,"q":"If you had lots of money, what gift would you give your mother on the mother’s day?","cn":"如果你有很多钱，你会在母亲节给妈妈买什么礼物？","group":"gift"},{"id":99,"q":"If you could teach your grandmother one thing, what would you teach her?","cn":"如果你能教奶奶或外婆一件事，你会教什么？","group":"personal"},{"id":100,"q":"Your parents work hard and get tired every day. How do you help them?","cn":"爸爸妈妈每天辛苦工作，很累。你会怎样帮他们？","group":"how"},{"id":101,"q":"Which writer do you like the most? Why do you like him/her?","cn":"你最喜欢哪位作家？为什么？","group":"person"},{"id":102,"q":"If you can be Superman for one day, what would you do?","cn":"如果你能当一天超人，你会做什么？","group":"imagine"},{"id":103,"q":"What is your favorite sport? Why do you like it?","cn":"你最喜欢什么运动？为什么？","group":"favorite"},{"id":104,"q":"Which is the most beautiful place for you? Why is it beautiful?","cn":"你觉得哪里最美？它为什么美？","group":"place"},{"id":105,"q":"Please tell us something about one of your good friends. What can you learn from him/her?","cn":"介绍一下你的一位好朋友。你可以向这位朋友学习什么？","group":"person"},{"id":106,"q":"Which season do you like the best? Why?","cn":"你最喜欢哪个季节？为什么？","group":"favorite"},{"id":107,"q":"Do you think there should be different classes for boys and girls?","cn":"你觉得男生和女生应该分班上课吗？","group":"opinion"},{"id":108,"q":"How much time do you spend on doing homework? Do you study on weekends?","cn":"你花多少时间做作业？周末也学习吗？","group":"routine"},{"id":109,"q":"What makes you a happy kid?","cn":"什么让你成为一个快乐的孩子？","group":"feeling"},{"id":110,"q":"What can you do to save time in your daily life?","cn":"日常生活中，你能怎样节省时间？","group":"how"},{"id":111,"q":"Which subject do you like best? Which one do you dislike most?","cn":"你最喜欢哪门课？最不喜欢哪门课？","group":"favorite"},{"id":112,"q":"Do you have brother or sister? Or do you wish you can have another brother or sister? Why?","cn":"你有兄弟姐妹吗？你希望再有一个兄弟或姐妹吗？为什么？","group":"personal"},{"id":113,"q":"Do you love your hometown?","cn":"你爱自己的家乡吗？","group":"personal"},{"id":114,"q":"What did you do in your last October holiday?","cn":"上个国庆假期你做了什么？","group":"story"},{"id":115,"q":"Do you like making friends?","cn":"你喜欢交朋友吗？","group":"personal"},{"id":116,"q":"What do you think of smoking?","cn":"你怎么看待吸烟？","group":"opinion"},{"id":117,"q":"Are you a student who always does things as teachers and parents require?","cn":"你总是按老师和父母的要求做事吗？","group":"opinion"},{"id":118,"q":"It’s never too late to dream. What is your dream?","tips":["Give your answer in one sentence.","Describe one scene we can picture.","Tell us why you chose it."],"zh":"什么时候开始有梦想都不晚。这里的梦想指你将来希望实现的事情。","ideas":["Tell us how your dream began.","Describe a day when your dream comes true.","Share the first step you can take this week."],"cn":"有梦想永远不嫌晚。你的梦想是什么？","coach":["用一句话回答。","描述一个具体的画面。","说说选择它的原因。","讲梦想是怎么开始的。","描绘梦想成真后的一天。","说说这周就能迈出的第一步。"]},{"id":119,"q":"According to your understanding, what do you think a perfect person should be like?","tips":["Choose two things to talk about.","Show each one in a short scene.","Which one matters more to you? Why?"],"zh":"在你心中，完美的人是什么样的？可以想想这样的人有哪些好品质。","ideas":["Create a character with two important qualities.","Tell about someone you admire and why.","Ask whether a perfect person can make mistakes."],"cn":"在你看来，一个完美的人应该是什么样的？","coach":["选两个要点。","每一点用一个小场景来表现。","哪一点更重要？为什么？","创造一个有两种重要品质的人物。","讲一个你欣赏的人和原因。","想想完美的人会不会犯错。"]},{"id":120,"q":"What gift, meaningful but inexpensive, can you give to your parents on their birthday?","tips":["Choose just one idea.","Describe it so we can picture it.","Check both parts of the question."],"zh":"你可以送给爸爸或妈妈什么生日礼物，既不用花很多钱，又能表达心意？","ideas":["Think of something you could make.","Describe a shared memory behind your gift.","Show the moment your parent opens it."],"cn":"爸爸妈妈过生日时，你能送什么既有意义又不贵的礼物？","coach":["只选一个想法。","描述得让大家能想象出来。","检查题目里的两个要求。","想一件能亲手做的东西。","讲礼物背后一起度过的时光。","描述父母打开礼物的瞬间。"]},{"id":121,"q":"Which makes a better pet, a dog or a cat?","cn":"狗和猫，哪一种更适合当宠物？","group":"choice"},{"id":122,"q":"In your opinion, what makes a good friend?","cn":"你认为怎样才算是好朋友？","group":"opinion"},{"id":123,"q":"What bad habits do you have? How do you think you can “cure” your bad habits?","tips":["Pick one example from your day.","Use “first,” “next,” and “finally.”","Check that you answered both questions."],"zh":"这里的“治好”是指改掉坏习惯。你想改掉什么习惯？打算怎么做？","ideas":["Tell us when the habit usually happens.","Describe a new habit you could try instead.","Plan how you will check your progress."],"cn":"你有哪些坏习惯？你觉得怎样才能“治好”这些坏习惯？","coach":["从日常生活选一个例子。","用“首先、接着、最后”。","检查两个问题都答到了吗。","说说坏习惯常在什么时候出现。","想一个可以替代它的新习惯。","计划怎样检查进步。"]},{"id":124,"q":"What are numbers you like and dislike most?","cn":"你最喜欢和最不喜欢的数字各是什么？","group":"favorite"},{"id":125,"q":"Tell us about your favorite food and drinks.","cn":"请说说你最喜欢的食物和饮料。","group":"favorite"},{"id":126,"q":"How do you usually spend children’s day?","cn":"你通常怎样过儿童节？","group":"routine"},{"id":127,"q":"What do you want to do in the future?","cn":"你将来想做什么？","group":"future"},{"id":128,"q":"When you don’t agree with the others, do you like to express your own opinion? Why or why not?","cn":"当你不同意别人的看法时，你喜欢说出自己的想法吗？为什么？","group":"opinion"},{"id":129,"q":"There are many things we should appreciate in our life. Tell us one thing or person you are grateful to.","cn":"生活中有很多值得我们感恩的人和事。说说一个你感谢的人或一件让你感恩的事。","group":"personal"},{"id":130,"q":"Which color do you like most? Why is it?","cn":"你最喜欢什么颜色？为什么？","group":"favorite"},{"id":131,"q":"What kind of flower do you like most? Why?","cn":"你最喜欢哪种花？为什么？","group":"favorite"},{"id":132,"q":"What do you usually do when you are in a bad mood?","cn":"心情不好时，你通常做什么？","group":"routine"},{"id":133,"q":"What kind of movie do you like most?","cn":"你最喜欢哪类电影？","group":"favorite"},{"id":134,"q":"Why do you think it is important for students to learn English?","cn":"你觉得学生学英语为什么重要？","group":"opinion"},{"id":135,"q":"Do you think homework is necessary for school students? Why or why not?","cn":"你认为学生有必要做家庭作业吗？为什么？","group":"opinion"},{"id":136,"q":"When your teacher makes a mistake in class, will you point it out right away or tell the teacher after class?","cn":"如果老师上课时犯了一个错误，你会马上指出来，还是下课后告诉老师？","group":"problem"},{"id":137,"q":"Please make up a story with the phrases: a dog, cry, in the evening, on the road, help.","tips":["Picture all five clues in one place.","Give your main character a problem.","Solve it and check all five clues."],"zh":"用“小狗、哭、傍晚、在路上、帮助”这五个线索编一个完整的故事。","ideas":["Start with a sound and reveal who made it.","Tell the adventure from the dog’s point of view.","Work backward from a surprising rescue."],"cn":"请用“小狗、哭、傍晚、在路上、帮助”这五个词语编一个故事。","coach":["想象五个线索出现在同一个地方。","让主角遇到难题。","解决难题，检查五个线索。","从一个声音开始，再揭晓是谁。","从小狗的角度来讲。","从意外的救助结局往前想。"]},{"id":138,"q":"What animal do you want to be? And why?","cn":"你想变成什么动物？为什么？","group":"imagine"},{"id":139,"q":"Do you want to be the headmaster of your school? What would you do?","cn":"你想当学校的校长吗？你会做什么？","group":"imagine"},{"id":140,"q":"Which would you do if you found you woke up very late for school in the morning; go to school or stay at home? How will you explain to your teacher?","cn":"如果你早上醒来，发现上学已经迟到很久，你会去学校还是待在家里？你会怎样向老师解释？","group":"problem"},{"id":141,"q":"How would you protect yourself if your classmates made fun of you?","cn":"如果同学取笑你，你会怎样保护自己？","group":"problem"},{"id":142,"q":"What will you do if you are lost on a street? How will you find your home?","cn":"如果你在街上迷路了，你会怎么办？怎样找到回家的路？","group":"safety"},{"id":143,"q":"What will you do to make your parents stop quarreling with each other?","cn":"如果爸爸妈妈吵架了，你会怎么做，希望他们停下来？","group":"problem"},{"id":144,"q":"Where do you like to study, at home or at school? Why?","cn":"你更喜欢在家学习还是在学校学习？为什么？","group":"choice"},{"id":145,"q":"Do you want to have a robot like “Doraemon”? What would you want it to do for you?","cn":"你想要一个像哆啦A梦一样的机器人吗？你想让它帮你做什么？","group":"imagine"},{"id":146,"q":"Do you keep a diary? Would you share it with others?","cn":"你写日记吗？你愿意和别人分享吗？","group":"personal"},{"id":147,"q":"Do you like Chinese food or western food? Why?","cn":"你喜欢中餐还是西餐？为什么？","group":"choice"},{"id":148,"q":"You go to school from Monday to Friday. Do you have other classes on weekends? What do you think of them?","cn":"你周一到周五去上学。周末还上别的课吗？你觉得这些课怎么样？","group":"routine"},{"id":149,"q":"What’s your mother like? Tell us something about her.","cn":"你的妈妈是个怎样的人？请介绍一下她。","group":"person"},{"id":150,"q":"Who is your best friend? What do you like most about that friend?","cn":"谁是你最好的朋友？你最喜欢这位朋友的哪一点？","group":"person"},{"id":151,"q":"What is your favorite class? Why do you like it?","cn":"你最喜欢上什么课？为什么？","group":"favorite"},{"id":152,"q":"Which is your favorite season? Why do you like it best?","cn":"你最喜欢哪个季节？为什么？","group":"favorite"},{"id":153,"q":"Can you tell us one of your strange dreams? What did you do in the dream?","cn":"能说说你做过的一个奇怪的梦吗？你在梦里做了什么？","group":"story"},{"id":154,"q":"What’s your favorite sport? Why do you like it?","cn":"你最喜欢什么运动？为什么？","group":"favorite"},{"id":155,"q":"What animal do you think is human’s best friend? Why?","cn":"你觉得哪种动物是人类最好的朋友？为什么？","group":"personal"},{"id":156,"q":"Can you tell us your most exciting and meaningful birthday?","cn":"请说说你过得最有趣、最有意义的一次生日。","group":"story"},{"id":157,"q":"What do you usually do in your spare time? What is your favorite after-class activity?","cn":"你有空时通常做什么？你最喜欢哪种课外活动？","group":"routine"},{"id":158,"q":"What do you want to give to your mother on Mother’s Day? And why?","cn":"母亲节你想送给妈妈什么？为什么？","group":"gift"},{"id":159,"q":"Who is the hero in your heart? Why did you choose them?","cn":"你心目中的英雄是谁？为什么选这个人？","group":"person"},{"id":160,"q":"Can you list three animals living in the zoo? Describe each by one sentence.","cn":"请列举动物园里的三种动物，每种动物用一句话描述。","group":"list"},{"id":161,"q":"New Year is coming. What is your New Year wish? Why do you wish that?","cn":"新年快到了。你的新年愿望是什么？为什么有这个愿望？","group":"personal"},{"id":162,"q":"What good habits do you have? And how do you keep them?","cn":"你有哪些好习惯？你怎样保持这些习惯？","group":"how"},{"id":163,"q":"Do you love taking photos? Tell us something about your favorite picture.","cn":"你喜欢拍照吗？请说说你最喜欢的一张照片。","group":"story"},{"id":164,"q":"Lots of signs tell us a season is beginning. Tell us one sign for each season.","cn":"很多迹象告诉我们新季节开始了。请说出每个季节开始时的一种迹象。","group":"list"},{"id":165,"q":"Have you ever traveled to some other place? What is it like?","cn":"你去别的地方旅行过吗？那里是什么样的？","group":"place"},{"id":166,"q":"In your opinion, how should we protect pandas?","cn":"你觉得我们应该怎样保护大熊猫？","group":"how"},{"id":167,"q":"Do you wear glasses? How do you protect your eyes?","cn":"你戴眼镜吗？你怎样保护眼睛？","group":"how"},{"id":168,"q":"Some students like to play games alone at home. Others love to play games outside with friends. Which one do you prefer? And why?","cn":"有些学生喜欢独自在家玩，有些喜欢和朋友在外面玩。你更喜欢哪种方式？为什么？","group":"choice"},{"id":169,"q":"What is your favorite festival? And what will you do on that day?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":170,"q":"Who is your favorite movie/sport star? Why do you like him/her?","cn":"你最喜欢哪位电影明星或体育明星？为什么？","group":"person"},{"id":171,"q":"Tell us one thing about your school that you would like to change to make it a better place.","cn":"说说你想改变学校里的哪一件事，让学校变得更好。","group":"personal"},{"id":172,"q":"Do you want to have magic power? What will you do with your magic power?","cn":"你想拥有魔法吗？你会用魔法做什么？","group":"imagine"},{"id":173,"q":"Please tell us something about your hometown. What do you like most about your hometown?","cn":"请介绍一下你的家乡。你最喜欢家乡的哪一点？","group":"describe"},{"id":174,"q":"What kind of animal do you like most? How will you raise it?","cn":"你最喜欢哪种动物？你会怎么养它？","group":"how"},{"id":175,"q":"Would you give your students homework if you became a teacher in the future? Why?","cn":"如果你将来当了老师，你会给学生布置家庭作业吗？为什么？","group":"personal"},{"id":176,"q":"Now you have the magic power to go anywhere you want. Where will you go? Why do you want to go there?","cn":"现在你有魔法，可以去任何地方。你会去哪里？为什么想去那里？","group":"imagine"},{"id":177,"q":"Do you believe that there are ETs? If so, what do they look like?","cn":"你相信有外星人吗？如果相信，你觉得他们长什么样？","group":"imagine"},{"id":178,"q":"Do your parents and grandparents give you money as a New Year gift? How do you spend the money?","cn":"爸爸妈妈或爷爷奶奶、外公外婆会给你压岁钱吗？你怎么花这些钱？","group":"routine"},{"id":179,"q":"You borrow a book from one of your friends, but then lose it. What will you do, tell your friend the truth or buy a new one for him?","cn":"你把从朋友那里借来的书弄丢了。你会告诉朋友实情，还是买一本新的给他？","group":"problem"},{"id":180,"q":"What do you like to eat on cold winter days? And why?","cn":"寒冷的冬天你喜欢吃什么？为什么？","group":"personal"},{"id":181,"q":"Have you ever lied to your parents or friends? Would you be brave enough to tell us the truth?","cn":"你对父母或朋友说过谎吗？你有勇气告诉我们实情吗？","group":"privacy"},{"id":182,"q":"Do you want to take home-schooling instead of going to school every day? Why or why not?","cn":"你想在家上学，不用每天去学校吗？为什么？","group":"opinion"},{"id":183,"q":"Some teachers punish students when the students make mistakes. Do you agree? What should the teachers do?","cn":"有的老师会在学生犯错时惩罚他们。你同意吗？你觉得老师应该怎么做？","group":"opinion"},{"id":184,"q":"Do you think it is nice to give nicknames to your classmates? Why?","cn":"你觉得给同学起外号好吗？为什么？","group":"opinion"},{"id":185,"q":"Some people say pupils should have handwriting classes at school. Do you think it is necessary? Why?","cn":"有人说小学生应该在学校上写字课。你认为有必要吗？为什么？","group":"opinion"},{"id":186,"q":"There are many teachers in your school, such as English teachers, Chinese teachers etc. Who do you like the most? Why?","cn":"学校里有英语老师、语文老师等很多老师。你最喜欢哪一位？为什么？","group":"person"},{"id":187,"q":"Some students feel very stressed before taking exams. How do you deal with the stress? Share your idea.","cn":"有些同学考试前很紧张。你怎样缓解压力？分享一下你的办法。","group":"problem"},{"id":188,"q":"Do you think money makes people happy? Why?","cn":"你觉得金钱能让人快乐吗？为什么？","group":"opinion"},{"id":189,"q":"In America every school has a symbol, which is often named after an animal. If you choose a symbol for your school, what would it be? Why did you pick it?","cn":"题目中说美国学校常用动物作为学校的象征。如果让你为自己的学校选一个标志，你会选什么？为什么？","group":"imagine"},{"id":190,"q":"If a foreigner want to learn one simple but useful Chinese word, what word will you teach and why?","cn":"如果一位外国朋友想学一个简单又实用的中文词语，你会教什么？为什么？","group":"personal"},{"id":191,"q":"Please describe yourself for us, such as your looks, character and hobby.","cn":"请从外貌、性格和爱好等方面介绍一下自己。","group":"describe"},{"id":192,"q":"Can you cook? What’s your best dish? How do you make it?","cn":"你会做饭吗？你最拿手的菜是什么？怎么做？","group":"how"},{"id":193,"q":"Do you have a pen-pal or an online friend? Give a brief introduction to them for us.","cn":"你有笔友或网友吗？请简单介绍一下。","group":"personal"},{"id":194,"q":"What do you want to be in the future? A doctor, scientist, teacher or others? Why?","cn":"你长大后想当医生、科学家、老师，还是做别的工作？为什么？","group":"future"},{"id":195,"q":"Do you love taking photos? What is your favorite picture? And why do you like it most?","cn":"你喜欢拍照吗？你最喜欢哪张照片？为什么？","group":"favorite"},{"id":196,"q":"Most people keep their secrets. Do you have your own secrets? Who would you tell your secrets?","cn":"大多数人都有秘密。你有自己的秘密吗？你愿意告诉谁？","group":"privacy"},{"id":197,"q":"Who is the hero in your heart? Why did you choose them?","cn":"你心目中的英雄是谁？为什么选这个人？","group":"person"},{"id":198,"q":"Have you ever done some naughty things? Could you tell us what it was?","cn":"你做过调皮的事吗？能告诉我们是什么事吗？","group":"story"},{"id":199,"q":"Do you have any lucky numbers? Why do you think so?","cn":"你有幸运数字吗？为什么觉得它幸运？","group":"personal"},{"id":200,"q":"If your friend tells your secret to others, what would you do? Would you still treat them as a friend?","cn":"如果朋友把你的秘密告诉了别人，你会怎么办？还会把对方当朋友吗？","group":"problem"},{"id":201,"q":"Tell us about the most difficult thing you have ever done.","cn":"你做过的最难的事是什么？","group":"story"},{"id":202,"q":"Do you have a happy family? Please describe your family.","cn":"你有一个幸福的家庭吗？请介绍一下你的家庭。","group":"personal"},{"id":203,"q":"Did you give your Mum or Dad a gift? What was it? Why did you choose that gift?","cn":"你送过爸爸或妈妈礼物吗？送的是什么？为什么选这件礼物？","group":"gift"},{"id":204,"q":"Could you tell us an unforgettable experience in your kindergarten? Why is it unforgettable?","cn":"能讲讲你在幼儿园里的一次难忘经历吗？为什么难忘？","group":"story"},{"id":205,"q":"Suppose that your family had recently bought a new house. Your parents asked you to design your room. How will you make it beautiful?","cn":"假设你家刚买了新房，爸爸妈妈让你设计自己的房间。你会怎样把它布置得漂亮？","group":"imagine"},{"id":206,"q":"If you were the teacher of your class, how would you make the English lesson interesting?","cn":"假如你是班里的老师，你会怎样让英语课变得有趣？","group":"imagine"},{"id":207,"q":"Your best friend is moving to another city. You want to give them a gift. What will you give them? Why?","cn":"你最好的朋友要搬到别的城市。你想送一件什么礼物？为什么？","group":"gift"},{"id":208,"q":"Which subjects do you like the most at school? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":209,"q":"If you could take a holiday with your parents in a foreign country, which country would you go to? Why?","cn":"如果能和爸爸妈妈去国外度假，你想去哪个国家？为什么？","group":"place"},{"id":210,"q":"If you are going to invite a foreign friend to lunch, will you take him to KFC, or McDonald’s, or a Chinese restaurant? Why?","cn":"如果请外国朋友吃午饭，你会带他去肯德基、麦当劳还是中餐馆？为什么？","group":"choice"},{"id":211,"q":"If you could become an animal for a single day, what animal would you become? Why?","cn":"如果能变成一种动物一天，你会变成什么？为什么？","group":"imagine"},{"id":212,"q":"Which season do you like best and why?","cn":"你最喜欢哪个季节？为什么？","group":"favorite"},{"id":213,"q":"If you could become your grandma/grandpa for a week. What would you say to your parents?","tips":["Choose one grandparent.","Speak in that person’s voice.","Imagine the reply and answer it."],"zh":"假如你能当一个星期的爷爷、奶奶、外公或外婆，你会对自己的爸爸妈妈说些什么？","ideas":["Give your parents advice in a grandparent’s voice.","Imagine a funny family dinner.","Ask a parent about a childhood memory."],"cn":"如果你能当一个星期的爷爷、奶奶、外公或外婆，你会对爸爸妈妈说些什么？","coach":["选一位长辈。","模仿这位长辈说话。","想象对方的回答再回应。","用长辈的口吻给爸爸妈妈建议。","想象一顿有趣的家庭晚餐。","问父母一件他们小时候的事。"]},{"id":214,"q":"What do you think people who live in the outer space look like? Can you describe them to us?","cn":"你觉得住在外太空的人长什么样？能描述一下吗？","group":"imagine"},{"id":215,"q":"If you see some big boy asking for money from younger kids on your way home, what will you do?","cn":"放学路上，如果你看见大孩子向小孩子要钱，你会怎么做？","group":"safety"},{"id":216,"q":"You borrowed a bike from a friend, and you lost it. You do not dare to tell your parents. What will you do?","cn":"你把向朋友借的自行车弄丢了，又不敢告诉爸爸妈妈，你会怎么办？","group":"problem"},{"id":217,"q":"If you could change one thing about your family, what would it be?","cn":"如果可以改变家里的一件事，你会改变什么？","group":"personal"},{"id":218,"q":"You are a pet dog. Convince your owner that he should set you free.","cn":"你是一只宠物狗。请说服主人还你自由。","group":"role"},{"id":219,"q":"If you could make a pen pal from any country, which country would you like them to come from? Why?","cn":"如果能和世界上任何一个国家的人交笔友，你希望笔友来自哪里？为什么？","group":"personal"},{"id":220,"q":"Could you describe to us the funniest thing in your memory?","cn":"能讲讲你记忆中最好笑的一件事吗？","group":"story"},{"id":221,"q":"Your best friend broke the thing you like most. What will you say to him/her?","cn":"你最好的朋友弄坏了你最喜欢的东西。你会对这位朋友说什么？","group":"role"},{"id":222,"q":"You are a rat. Convince the cat not to eat you.","tips":["Talk directly to the cat.","Give two reasons and save the best for last.","Finish with one clear request."],"zh":"你是一只老鼠。想办法说服猫，让它别吃你。","ideas":["Offer the cat a deal.","Describe a problem only you can solve.","Act out the cat’s objection and your reply."],"cn":"你是一只老鼠。请说服猫不要吃你。","coach":["直接对猫说话。","给两个理由，最好的留到最后。","用一个明确的请求结尾。","向猫提出一个交换条件。","描述一个只有你能解决的问题。","演出猫的反对和你的回应。"]},{"id":223,"q":"What is your biggest trouble? How will you deal with it?","cn":"你最大的烦恼是什么？你打算怎样解决？","group":"problem"},{"id":224,"q":"When cows listen to music, they make more milk. What music would you play to cows?","cn":"题目中说奶牛听音乐时会产更多的奶。你会放什么音乐给奶牛听？","group":"imagine"},{"id":225,"q":"You get into a time machine. Which year do you want to visit? Why?","cn":"你坐上了时光机。你想去哪一年？为什么？","group":"imagine"},{"id":226,"q":"You are a zebra in the zoo. Who do you want to be your neighbor? Why? What will you say to them?","cn":"你是动物园里的一匹斑马。你想和谁做邻居？为什么？你会对邻居说什么？","group":"imagine"},{"id":227,"q":"You told a secret to your best friend, and they told other people by mistake. What will you do?","cn":"你把一个秘密告诉了最好的朋友，朋友不小心说了出去。你会怎么办？","group":"problem"},{"id":228,"q":"If you could fly like Superman, where would you like to go? Why?","cn":"如果你能像超人一样飞，你想飞去哪里？为什么？","group":"place"},{"id":229,"q":"Your friend Jack likes snacks very much. Convince him too many snacks will be bad for his health.","cn":"你的朋友杰克很爱吃零食。请说服他，吃太多零食对身体不好。","group":"role"},{"id":230,"q":"How can you make your school more beautiful?","cn":"你能怎样让学校更美丽？","group":"how"},{"id":231,"q":"You are going to make a gift to children who don’t have parents. What will you make? Why?","cn":"你要为失去父母的孩子做一件礼物。你会做什么？为什么？","group":"gift"},{"id":232,"q":"You were hungry, and ate a dish at a restaurant. But then you find that you didn’t bring money. What will you do?","cn":"你饿了，在餐厅吃了一道菜，才发现没带钱。你会怎么办？","group":"problem"},{"id":233,"q":"What is your favorite after-school activity? Why do you like it?","cn":"你最喜欢什么课外活动？为什么？","group":"favorite"},{"id":234,"q":"If everything in the world will turn into one color, what color would you like? Why?","cn":"如果世界上的一切都变成同一种颜色，你希望是什么颜色？为什么？","group":"imagine"},{"id":235,"q":"Your mum wants you to help her with the housework. What will you do? And why?","cn":"妈妈想让你帮忙做家务。你会做什么？为什么？","group":"how"},{"id":236,"q":"Your dad wants you to teach him something. What will you teach him? How will you teach him?","cn":"爸爸想让你教他一样东西。你会教什么？怎么教？","group":"how"},{"id":237,"q":"If you could spend your weekend as you like, how would you spend it? Study or play?","cn":"如果周末可以自由安排，你会怎么过？学习还是玩？","group":"routine"},{"id":238,"q":"Which subject do you like most? Chinese? Math? English? Why?","cn":"你最喜欢哪门课？语文、数学还是英语？为什么？","group":"favorite"},{"id":239,"q":"How many people are there in your family? Say something about your family.","cn":"你家有几口人？请介绍一下你的家庭。","group":"personal"},{"id":240,"q":"What do you usually do with your friends?","cn":"你通常和朋友一起做什么？","group":"routine"},{"id":241,"q":"What can you do to make your school more beautiful?","cn":"你能怎样让学校更美丽？","group":"how"},{"id":242,"q":"What would you do if your friend was not happy?","cn":"如果朋友不开心，你会怎么做？","group":"problem"},{"id":243,"q":"Do you like watching TV? What do you like to watch?","cn":"你喜欢看电视吗？喜欢看什么？","group":"personal"},{"id":244,"q":"In the classroom, do you like to sit with a boy or a girl? Why?","cn":"在教室里，你喜欢和男生坐还是和女生坐？为什么？","group":"choice"},{"id":245,"q":"What’s your favorite color? Red? Blue? Yellow? Another color? Why do you like it?","cn":"你最喜欢红色、蓝色、黄色还是别的颜色？为什么？","group":"favorite"},{"id":246,"q":"What job do you think is best? Doctor? Scientist? Teacher? Something else?","cn":"你觉得什么工作最好？医生、科学家、老师还是别的工作？","group":"personal"},{"id":247,"q":"What does your father look like? Tell us something about him.","cn":"你爸爸长什么样？请介绍一下他。","group":"describe"},{"id":248,"q":"Whom do you love most? Why do you like him/her?","cn":"你最爱谁？为什么喜欢这个人？","group":"person"},{"id":249,"q":"Tell us what do you want to do during holiday?","cn":"说说你假期想做什么。","group":"personal"},{"id":250,"q":"Say something about the Spring Festival?","cn":"请说说春节。","group":"personal"},{"id":251,"q":"Do you want to have a brother or sister? Why or why not?","cn":"你想有兄弟姐妹吗？为什么？","group":"opinion"},{"id":252,"q":"If your parents are not happy, what can you do to make them happy?","cn":"如果爸爸妈妈不开心，你能做些什么让他们开心？","group":"problem"},{"id":253,"q":"Who is your Chinese teacher? Say something about them.","cn":"谁是你的语文老师？请介绍一下这位老师。","group":"person"},{"id":254,"q":"What’s your favorite sport? Why do you like it?","cn":"你最喜欢什么运动？为什么？","group":"favorite"},{"id":255,"q":"Have you seen a panda? Say something about this lovely animal.","cn":"你见过大熊猫吗？说说这种可爱的动物。","group":"personal"},{"id":256,"q":"What do you like to eat for breakfast?","cn":"你早餐喜欢吃什么？","group":"personal"},{"id":257,"q":"Tell us one of your happy stories.","cn":"请讲一件让你开心的事。","group":"story"},{"id":258,"q":"If tomorrow was Mother’s Day, what kind of gift would you choose for your mother and why?","cn":"如果明天是母亲节，你会给妈妈选什么礼物？为什么？","group":"gift"},{"id":259,"q":"Who do you like better, your father or mother? Why?","cn":"你更喜欢爸爸还是妈妈？为什么？","group":"opinion"},{"id":260,"q":"If your desk-mate doesn’t like you, what would you do to get along well with them?","cn":"如果同桌不喜欢你，你会怎样和同桌好好相处？","group":"problem"},{"id":261,"q":"Do you like to collect things such as stamps, cartoon books or something else? Why or why not?","cn":"你喜欢收集邮票、漫画书或其他东西吗？为什么？","group":"personal"},{"id":262,"q":"When did you last cry? Why did you cry?","cn":"你上次哭是什么时候？为什么哭？","group":"story"},{"id":263,"q":"What would make you happy or laugh loudly? Can you give some examples?","cn":"什么会让你开心或哈哈大笑？能举几个例子吗？","group":"feeling"},{"id":264,"q":"Have you ever grown a plant? How did you look after the plant?","cn":"你种过植物吗？你是怎样照顾它的？","group":"story"},{"id":265,"q":"If your mom asks you to eat something good for your health but you do not like. What will you do?","cn":"妈妈让你吃一样有益健康、但你不喜欢的食物。你会怎么办？","group":"problem"},{"id":266,"q":"Do you like sunny days or rainy days better? Why?","cn":"你更喜欢晴天还是雨天？","group":"choice"},{"id":267,"q":"Which course do you like best in your school? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":268,"q":"Your mom is going to buy you a pet. What animal will you choose? Why?","cn":"妈妈要给你买一只宠物。你会选什么动物？为什么？","group":"personal"},{"id":269,"q":"Do you like to play with your classmates or play by yourself? Why?","cn":"你喜欢和同学一起玩还是自己玩？为什么？","group":"choice"},{"id":270,"q":"What will do you in your winter vacation?","cn":"寒假你会做什么？","group":"personal"},{"id":271,"q":"Do you want a twin sister/brother? Why?","cn":"你想有一个双胞胎兄弟或姐妹吗？为什么？","group":"personal"},{"id":272,"q":"What place would you like to visit most? Why?","cn":"你最想去哪里？为什么？","group":"place"},{"id":273,"q":"Can you tell us some interesting things about your class?","cn":"能讲几件班里的趣事吗？","group":"story"},{"id":274,"q":"What is your favorite game you play with your best friend?","cn":"你最喜欢和好朋友玩什么游戏？","group":"favorite"},{"id":275,"q":"What kind of person is a good person in your mind?","cn":"你觉得什么样的人是好人？","group":"opinion"},{"id":276,"q":"What gift do you want most on your birthday?","cn":"你最想收到什么生日礼物？","group":"personal"},{"id":277,"q":"How do you spend your weekend?","cn":"你怎么过周末？","group":"routine"},{"id":278,"q":"What do you want to be in the future? Why?","cn":"你长大后想做什么？为什么？","group":"future"},{"id":279,"q":"If you were given one magic power, what would that be?","cn":"如果能拥有一种魔法，你会选什么？","group":"imagine"},{"id":280,"q":"How do you make friends in your daily life?","cn":"在日常生活中，你是怎样交朋友的？","group":"how"},{"id":281,"q":"If you were asked to design a new toy, what would it be?","cn":"如果请你设计一件新玩具，你会设计什么？","group":"imagine"},{"id":282,"q":"Could you give your English teacher some advice?","cn":"你能给英语老师提些建议吗？","group":"how"},{"id":283,"q":"Some of your classmates are too shy to speak in public. How can you help them?","cn":"有些同学很害羞，不敢当众讲话。你能怎样帮助他们？","group":"how"},{"id":284,"q":"Do you like holidays? What kind of holiday do you like most? Why?","cn":"你喜欢假期吗？你最喜欢哪种假期？为什么？","group":"favorite"},{"id":285,"q":"Do you want to be a desk-mate of a boy or a girl? Why?","cn":"你想和男生还是女生做同桌？为什么？","group":"choice"},{"id":286,"q":"Should parents buy a cell phone for their child? Why?","cn":"父母应该给孩子买手机吗？为什么？","group":"opinion"},{"id":287,"q":"If you were given 100 yuan, how would you spend it?","cn":"如果给你一百元，你会怎么花？","group":"personal"},{"id":288,"q":"How do you get to school? Why do you use that transportation?","cn":"你怎样去学校？为什么选择这种交通方式？","group":"routine"},{"id":289,"q":"What color would you like to paint your room?","cn":"你想把房间刷成什么颜色？","group":"personal"},{"id":290,"q":"Do you like to travel alone or with your parents? Why?","cn":"你喜欢独自旅行还是和爸爸妈妈一起旅行？为什么？","group":"choice"},{"id":291,"q":"If you could grow up in another place, not your hometown, where would you choose? Why?","cn":"如果能在家乡以外的地方长大，你会选哪里？为什么？","group":"place"},{"id":292,"q":"If you had to live in the desert for one day and could take only one thing with you, what would you take?","cn":"如果你要在沙漠里生活一天，只能带一样东西，你会带什么？","group":"imagine"},{"id":293,"q":"What kind of person do you want as a friend? Why?","cn":"你希望和什么样的人交朋友？为什么？","group":"person"},{"id":294,"q":"Which day of the week do you like best? Why?","cn":"你最喜欢星期几？为什么？","group":"favorite"},{"id":295,"q":"Tell us three things your family always does to celebrate the spring festival.","cn":"请说出你家每年庆祝春节都会做的三件事。","group":"list"},{"id":296,"q":"What will you do if you see a homeless dog on the street?","cn":"如果你在街上看到一只流浪狗，你会怎么做？","group":"safety"},{"id":297,"q":"Do you prefer to be a child or an adult? Why?","cn":"你更想当小孩还是大人？为什么？","group":"opinion"},{"id":298,"q":"If you were late for school, what would your teacher do?","cn":"如果你上学迟到，老师会怎么做？","group":"personal"},{"id":299,"q":"If you could invent one thing, what would you want most to invent? Why?","cn":"如果你能发明一样东西，你最想发明什么？为什么？","group":"imagine"},{"id":300,"q":"Your friend invites you to his/her birthday party, but you have a lot of homework to do. What will you say to them?","cn":"朋友邀请你去参加生日聚会，可你有很多作业要做。你会怎么对朋友说？","group":"role"},{"id":301,"q":"If you were your teacher, who would be your favorite student in your class?","cn":"假如你是自己的老师，班里你最喜欢的学生会是谁？","group":"imagine"},{"id":302,"q":"What do you want to say to your mom or dad most?","cn":"你最想对爸爸或妈妈说什么？","group":"role"},{"id":303,"q":"What will you do to make your mom or dad happy?","cn":"你会做什么让爸爸妈妈开心？","group":"how"},{"id":304,"q":"If you had a secret, who would you share it with?","cn":"如果你有一个秘密，你会和谁分享？","group":"privacy"},{"id":305,"q":"Please introduce your family members to us.","cn":"请介绍你的家人。","group":"describe"},{"id":306,"q":"What is inside your schoolbag?","cn":"你的书包里有什么？","group":"describe"},{"id":307,"q":"Who is your favorite teacher at school? What is it that you like about her or him?","cn":"你最喜欢学校里的哪位老师？你喜欢这位老师的哪一点？","group":"person"},{"id":308,"q":"Which animal do you like best? Please describe it to us.","cn":"你最喜欢哪种动物？请描述一下。","group":"describe"},{"id":309,"q":"What is your favorite season? Why?","cn":"你最喜欢哪个季节？为什么？","group":"favorite"},{"id":310,"q":"Do you like summer holidays? Why?","cn":"你喜欢暑假吗？为什么？","group":"personal"},{"id":311,"q":"What is your favorite book? What is it about?","cn":"你最喜欢哪本书？它讲了什么？","group":"favorite"},{"id":312,"q":"When do you feel most happy?","cn":"你什么时候最开心？","group":"feeling"},{"id":313,"q":"Are you afraid of the hospital? Why?","cn":"你害怕去医院吗？为什么？","group":"personal"},{"id":314,"q":"What is your favorite sport? Why?","cn":"你最喜欢什么运动？为什么？","group":"favorite"},{"id":315,"q":"What do you see every day on the way to school?","cn":"你每天在上学路上看到什么？","group":"routine"},{"id":316,"q":"What is your favorite birthday gift?","cn":"你最喜欢的生日礼物是什么？","group":"favorite"},{"id":317,"q":"If you have a garden, what do you plant in it?","cn":"如果你有一个花园，你会种什么？","group":"personal"},{"id":318,"q":"What are your hobbies?","cn":"你有什么爱好？","group":"personal"},{"id":319,"q":"Where do you want to travel most? Why?","cn":"你最想去哪里？为什么？","group":"place"},{"id":320,"q":"Do you have a dream? What is it?","cn":"你有梦想吗？是什么？","group":"future"},{"id":321,"q":"Would you like living by the sea? Why?","cn":"你愿意住在海边吗？为什么？","group":"personal"},{"id":322,"q":"Do you like insects? Why?","cn":"你喜欢昆虫吗？为什么？","group":"personal"},{"id":323,"q":"What do you like to do on rainy days?","cn":"下雨天你喜欢做什么？","group":"personal"},{"id":324,"q":"When is the last time you cried? Why?","cn":"你上次哭是什么时候？为什么哭？","group":"story"},{"id":325,"q":"When is the last time you grew angry? Why?","cn":"你上次生气是什么时候？为什么？","group":"story"},{"id":326,"q":"Which weekday do you like best? Why?","cn":"周一到周五，你最喜欢哪一天？为什么？","group":"favorite"},{"id":327,"q":"Do you have an English name? If so, how did you get it? If not, what would you like yours be?","cn":"你有英文名吗？如果有，是怎么取的？如果没有，你想叫什么？","group":"personal"},{"id":328,"q":"Do your parents tell you bedtime stories? Which is your favorite one?","cn":"爸爸妈妈给你讲睡前故事吗？你最喜欢哪个故事？","group":"favorite"},{"id":329,"q":"Do you have a favorite toy? What is it?","cn":"你有最喜欢的玩具吗？是什么？","group":"favorite"},{"id":330,"q":"Have you ever saved money for something? What were you saving for?","cn":"你有没有为买一样东西存过钱？你当时想买什么？","group":"story"},{"id":331,"q":"How do you feel when you catch a cold?","cn":"感冒时你有什么感觉？","group":"feeling"},{"id":332,"q":"If you owned a shop, what would you sell? Why?","cn":"如果你有一家商店，你会卖什么？为什么？","group":"imagine"},{"id":333,"q":"What makes your mom smile?","cn":"什么事会让妈妈微笑？","group":"feeling"},{"id":334,"q":"What makes your dad angry?","cn":"什么事会让爸爸生气？","group":"feeling"},{"id":335,"q":"Do you think your teachers give you too much homework? Why?","cn":"你觉得老师布置的作业太多了吗？为什么？","group":"opinion"},{"id":336,"q":"What is your favorite food? Why do you like it?","cn":"你最喜欢什么食物？为什么？","group":"favorite"},{"id":337,"q":"Who is your best friend? Why?","cn":"谁是你最好的朋友？为什么？","group":"person"},{"id":338,"q":"What is your favorite class? Why?","cn":"你最喜欢上什么课？为什么？","group":"favorite"},{"id":339,"q":"What is your favorite book? Why?","cn":"你最喜欢哪本书？为什么？","group":"favorite"},{"id":340,"q":"Do you have a hobby? What is it? Why do you like it?","cn":"你有爱好吗？是什么？为什么喜欢？","group":"personal"},{"id":341,"q":"New Year is coming. What is your New Year wish?","cn":"新年快到了。你的新年愿望是什么？","group":"personal"},{"id":342,"q":"What do you like about yourself and why?","cn":"你喜欢自己的哪一点？为什么？","group":"personal"},{"id":343,"q":"Can you list three animals living in the zoo? Describe them by using one sentence for each animal.","cn":"请列举动物园里的三种动物，每种动物用一句话描述。","group":"list"},{"id":344,"q":"What do you like to eat on cold winter days? Why?","cn":"寒冷的冬天你喜欢吃什么？为什么？","group":"personal"},{"id":345,"q":"What’s your mother like? Tell us about her.","cn":"你的妈妈是个怎样的人？请介绍一下她。","group":"person"},{"id":346,"q":"What is your favorite festival? What will you do on that day?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":347,"q":"What is the most difficult thing you have ever done?","cn":"你做过的最难的事是什么？","group":"story"},{"id":348,"q":"What’s your favorite color? Why?","cn":"你最喜欢什么颜色？为什么？","group":"favorite"},{"id":349,"q":"Do you have a happy family? Tell us about your family.","cn":"你有一个幸福的家庭吗？请介绍一下你的家庭。","group":"personal"},{"id":350,"q":"What’s your favorite day of the year? Why?","cn":"一年里你最喜欢哪一天？为什么？","group":"favorite"},{"id":351,"q":"Do you like pets? Why?","cn":"你喜欢宠物吗？为什么？","group":"personal"},{"id":352,"q":"Do you help your mother with housework? What housework can you do? What’s your father like? Tell us about him.","cn":"你帮妈妈做家务吗？你能做什么家务？爸爸是个怎样的人？请介绍一下他。","group":"routine"},{"id":353,"q":"Who do you love most: your father, mother, yourself or someone else? Why?","cn":"你最爱谁？爸爸、妈妈、自己还是别人？为什么？","group":"person"},{"id":354,"q":"What animal is our best friend? Why?","cn":"你觉得哪种动物是人类最好的朋友？为什么？","group":"personal"},{"id":355,"q":"What do you do on winter vacations?","cn":"你寒假通常做什么？","group":"routine"},{"id":356,"q":"What will you give to your mother on Mother’s Day? Why?","cn":"母亲节你会送妈妈什么？为什么？","group":"gift"},{"id":357,"q":"Do you like Chinese food? Why?","cn":"你喜欢中餐吗？为什么？","group":"personal"},{"id":358,"q":"Do you like dogs or cats? Why?","cn":"你喜欢狗还是猫？为什么？","group":"personal"},{"id":359,"q":"What do you have for breakfast? Who cooks breakfast for you?","cn":"你早餐吃什么？谁给你做早餐？","group":"routine"},{"id":360,"q":"What is the best thing in winter? Why?","cn":"冬天最棒的事情是什么？为什么？","group":"personal"},{"id":361,"q":"Where do you like to visit? Why?","cn":"你喜欢去哪里玩？为什么？","group":"place"},{"id":362,"q":"What is the best thing about school?","cn":"学校里最棒的事情是什么？","group":"personal"},{"id":363,"q":"What do you like to do with your family? Why?","cn":"你喜欢和家人一起做什么？为什么？","group":"personal"},{"id":364,"q":"What do you like best about your class?","cn":"你最喜欢班里的哪一点？","group":"favorite"},{"id":365,"q":"What makes you feel sad?","cn":"什么事让你难过？","group":"feeling"},{"id":366,"q":"What makes you and your friends unhappy?","cn":"什么会让你和朋友们不开心？","group":"feeling"},{"id":367,"q":"Are there any rules in your family? What are they?","cn":"你家有家规吗？有哪些？","group":"personal"},{"id":368,"q":"What can you learn from your mom or dad?","cn":"你能从爸爸或妈妈那里学到什么？","group":"personal"},{"id":369,"q":"What is your funniest memory?","cn":"你记忆中最好笑的事是什么？","group":"story"},{"id":370,"q":"What birthday gift do you want to have? Why?","cn":"你想要什么生日礼物？为什么？","group":"personal"},{"id":371,"q":"Do you have any bad habits?","cn":"你有坏习惯吗？","group":"personal"},{"id":372,"q":"What is your favorite subject? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":373,"q":"Who cooks dinner for your family? What is your favorite dish?","cn":"你家谁做晚饭？你最喜欢哪道菜？","group":"favorite"},{"id":374,"q":"Do pets need to wear clothes? Why?","cn":"宠物需要穿衣服吗？为什么？","group":"opinion"},{"id":375,"q":"What do you want to be in the future? Why?","cn":"你长大后想做什么？为什么？","group":"future"},{"id":376,"q":"What do you like about your hometown?","cn":"你喜欢家乡的什么地方？","group":"personal"},{"id":377,"q":"What animals do you dislike?","cn":"你不喜欢哪些动物？","group":"personal"},{"id":378,"q":"What is your favorite class? Why?","cn":"你最喜欢上什么课？为什么？","group":"favorite"},{"id":379,"q":"What do you like to eat on cold winter days? Why?","cn":"寒冷的冬天你喜欢吃什么？为什么？","group":"personal"},{"id":380,"q":"What is your favorite festival? What do you do on that day?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":381,"q":"What’s your favorite color? Why?","cn":"你最喜欢什么颜色？为什么？","group":"favorite"},{"id":382,"q":"Who is your best friend? Why?","cn":"谁是你最好的朋友？为什么？","group":"person"},{"id":383,"q":"Do you have a hobby? What is it? Why do you like it?","cn":"你有爱好吗？是什么？为什么喜欢？","group":"personal"},{"id":384,"q":"What do you like about yourself and why?","cn":"你喜欢自己的哪一点？为什么？","group":"personal"},{"id":385,"q":"What’s your mother like? Tell us about her.","cn":"你的妈妈是个怎样的人？请介绍一下她。","group":"person"},{"id":386,"q":"Do you help your mother with housework? What housework can you do? What’s your father like? Tell us about him.","cn":"你帮妈妈做家务吗？你能做什么家务？爸爸是个怎样的人？请介绍一下他。","group":"routine"},{"id":387,"q":"Do you like pets? Why?","cn":"你喜欢宠物吗？为什么？","group":"personal"},{"id":388,"q":"What animal is our best friend? Why?","cn":"你觉得哪种动物是人类最好的朋友？为什么？","group":"personal"},{"id":389,"q":"What do you do on winter vacations?","cn":"你寒假通常做什么？","group":"routine"},{"id":390,"q":"What will you give to your mother on Mother’s Day? Why?","cn":"母亲节你会送妈妈什么？为什么？","group":"gift"},{"id":391,"q":"What is your favorite Chinese food? Why?","cn":"你最喜欢什么中国食物？为什么？","group":"favorite"},{"id":392,"q":"Where is your hometown? Do you like it?","cn":"你的家乡在哪里？你喜欢那里吗？","group":"personal"},{"id":393,"q":"Do you like watching cartoons? Why?","cn":"你喜欢看动画片吗？为什么？","group":"personal"},{"id":394,"q":"What do you have for breakfast? Who cooks breakfast for you?","cn":"你早餐吃什么？谁给你做早餐？","group":"routine"},{"id":395,"q":"What is the best thing in winter? Why?","cn":"冬天最棒的事情是什么？为什么？","group":"personal"},{"id":396,"q":"Where do you like to visit? Why?","cn":"你喜欢去哪里玩？为什么？","group":"place"},{"id":397,"q":"What do you like best about your class?","cn":"你最喜欢班里的哪一点？","group":"favorite"},{"id":398,"q":"What makes you feel sad?","cn":"什么事让你难过？","group":"feeling"},{"id":399,"q":"What makes you and your friends unhappy?","cn":"什么会让你和朋友们不开心？","group":"feeling"},{"id":400,"q":"What can you learn from your mom or dad?","cn":"你能从爸爸或妈妈那里学到什么？","group":"personal"},{"id":401,"q":"What birthday gift do you want to have? Why?","cn":"你想要什么生日礼物？为什么？","group":"personal"},{"id":402,"q":"Do you have any bad habits?","cn":"你有坏习惯吗？","group":"personal"},{"id":403,"q":"What is your favorite subject? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":404,"q":"What you can learn from your friends?","cn":"你能向朋友学到什么？","group":"personal"},{"id":405,"q":"What do you want to be in the future? Why?","cn":"你长大后想做什么？为什么？","group":"future"},{"id":406,"q":"Do you often have dreams? Can you tell us an interesting dream?","cn":"你经常做梦吗？能讲一个有趣的梦吗？","group":"story"},{"id":407,"q":"Do you like reading books? What’s your favorite book? And why do you like it?","cn":"你喜欢读书吗？你最喜欢哪本书？为什么？","group":"favorite"},{"id":408,"q":"What's the best gift you've received? Who gave it to you?","cn":"你收到过最棒的礼物是什么？是谁送的？","group":"story"},{"id":409,"q":"What do you usually do at weekends?","cn":"你周末通常做什么？","group":"routine"},{"id":410,"q":"What’s your favorite place? Why?","cn":"你最喜欢哪个地方？为什么？","group":"place"},{"id":411,"q":"Do you often play games with your family? What games do you play?","cn":"你经常和家人一起玩游戏吗？你们玩什么游戏？","group":"routine"},{"id":412,"q":"Do you think cars will fly someday? Why or why not?","cn":"你觉得将来汽车会飞吗？为什么？","group":"opinion"},{"id":413,"q":"What is your favorite animal? Why do you like it?","cn":"你最喜欢什么动物？为什么？","group":"favorite"},{"id":414,"q":"Do you like your English teacher? Why or why not?","cn":"你喜欢你的英语老师吗？为什么？","group":"opinion"},{"id":415,"q":"What would you like for dinner? Why?","cn":"你晚饭想吃什么？为什么？","group":"personal"},{"id":416,"q":"Who would you like to have lunch with? Why?","cn":"你想和谁一起吃午饭？为什么？","group":"personal"},{"id":417,"q":"What do you want most right now? Why?","cn":"你现在最想要什么？为什么？","group":"personal"},{"id":418,"q":"What makes you sad? Why?","cn":"什么事让你难过？为什么？","group":"feeling"},{"id":419,"q":"What's something you're good at?","cn":"你擅长做什么？","group":"personal"},{"id":420,"q":"What’s your favorite festival of the year? Why?","cn":"一年里你最喜欢哪个节日？为什么？","group":"favorite"},{"id":421,"q":"How many people are there in your family? Tell us about your family.","cn":"你家有几口人？请介绍一下你的家庭。","group":"personal"},{"id":422,"q":"Would you like your mother to be a teacher at your school? What would be she like if she was your classroom teacher?","cn":"你愿意让妈妈来你的学校当老师吗？如果妈妈成为你的任课老师，她会是什么样的？","group":"opinion"},{"id":423,"q":"Can you remember the happiest day in your life? Why was it so good?","cn":"你记得自己最开心的一天吗？那天为什么那么美好？","group":"story"},{"id":424,"q":"What color do you think the earth is? Why?","cn":"你觉得地球是什么颜色的？为什么？","group":"personal"},{"id":425,"q":"Have you ever said “no” to your mom? Why?","cn":"你有没有对妈妈说过“不”？为什么？","group":"story"},{"id":426,"q":"Are zoos good places for animals? Why or why not?","cn":"动物园适合动物生活吗？为什么？","group":"opinion"},{"id":427,"q":"What can you do to improve your health? How often do you do these things?","cn":"你能做些什么让自己更健康？你多久做一次这些事？","group":"routine"},{"id":428,"q":"What animal makes a great pet and why?","cn":"什么动物适合当宠物？为什么？","group":"personal"},{"id":429,"q":"What's something you're proud of? Why does it make you proud?","cn":"什么事让你感到自豪？为什么？","group":"story"},{"id":430,"q":"What does your mom (dad) look like? What does she (he) do? What’s she (he) like?","tips":["Choose one parent for all three parts.","Hold up one finger for each question.","Add one detail you remember clearly."],"zh":"三个问题分别问爸爸或妈妈的长相、平时做什么工作，以及性格怎么样。","ideas":["Give one detail about each of the three parts.","Walk us through a day with your parent.","Use a tiny story to show their personality."],"cn":"爸爸或妈妈长什么样？做什么工作？性格怎么样？","coach":["三个问题都讲同一位家长。","用手指数着回答三个问题。","加一个你记得很清楚的细节。","每个方面各说一个细节。","讲你和家长一起度过的一天。","用一件小事表现性格。"]},{"id":431,"q":"What's your favorite place you've ever traveled to? Why do you like going there?","cn":"你去过的地方中，最喜欢哪里？为什么喜欢去那里？","group":"place"},{"id":432,"q":"Is there anything you want to try? How will you plan it?","cn":"有什么事情是你想尝试的吗？你会怎样计划？","group":"how"},{"id":433,"q":"Do you have a pet? What pet do you have?/What pet would you like to have?","cn":"你有宠物吗？你养了什么宠物？或者你想养什么宠物？","group":"personal"},{"id":434,"q":"What do you want to do when you grow up?","cn":"你长大后想做什么？","group":"future"},{"id":435,"q":"What is your favorite food? And why?","cn":"你最喜欢什么食物？为什么？","group":"favorite"},{"id":436,"q":"Who is your best friend? What do you like about him/her?","cn":"谁是你最好的朋友？你最喜欢这位朋友的哪一点？","group":"person"},{"id":437,"q":"What's something you're good at?","cn":"你擅长做什么？","group":"personal"},{"id":438,"q":"What do you usually do at the weekend?","cn":"你周末通常做什么？","group":"personal"},{"id":439,"q":"Who is your favorite cartoon character? Why?","cn":"你最喜欢哪个动画角色？为什么？","group":"favorite"},{"id":440,"q":"What's your home like?","cn":"你的家是什么样的？","group":"describe"},{"id":441,"q":"What animals are you afraid of? And why?","cn":"你害怕哪些动物？为什么？","group":"personal"},{"id":442,"q":"What food do you hate? Why don’t you like it?","cn":"你最讨厌什么食物？为什么不喜欢它？","group":"personal"},{"id":443,"q":"What's your favorite thing to collect?","cn":"你最喜欢收集什么？","group":"favorite"},{"id":444,"q":"Which subject is your favorite? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":445,"q":"Do you like reading? Tell us about your favorite book.","cn":"你喜欢读书吗？请说说你最喜欢的书。","group":"favorite"},{"id":446,"q":"Do you have any worries? What are they?","cn":"你有烦恼吗？是什么？","group":"privacy"},{"id":447,"q":"What's your favorite kind of weather?","cn":"你最喜欢什么天气？","group":"favorite"},{"id":448,"q":"What do you do in spring/summer/autumn/winter?","cn":"春天、夏天、秋天或冬天，你会做什么？","group":"routine"},{"id":449,"q":"What do you like doing in your free time?","cn":"你空闲时喜欢做什么？","group":"routine"},{"id":450,"q":"What does your mom/dad look like? What is she/he like?","cn":"爸爸或妈妈长什么样？性格怎么样？","group":"describe"},{"id":451,"q":"What is your favorite day of the week? Why?","cn":"你最喜欢星期几？为什么？","group":"favorite"},{"id":452,"q":"What is your favorite sport?","cn":"你最喜欢什么运动？","group":"favorite"},{"id":453,"q":"Who cooks at your home? What is your favorite meal?","cn":"你家谁做饭？你最喜欢吃哪一餐？","group":"favorite"},{"id":454,"q":"Do you help with housework? What do you do?","cn":"你帮忙做家务吗？你会做些什么？","group":"routine"},{"id":455,"q":"Would you like to design your own home? What will it look like?","cn":"你想自己设计家吗？它会是什么样子的？","group":"imagine"},{"id":456,"q":"What is your favorite hobby? Why do you love doing it?","cn":"你最喜欢的爱好是什么？为什么喜欢？","group":"favorite"},{"id":457,"q":"When is your birthday? How do you celebrate it each year?","cn":"你的生日是哪天？每年怎么庆祝？","group":"routine"},{"id":458,"q":"Do you have homework every day? How long do you usually spend on homework?","cn":"你每天都有作业吗？通常花多长时间做作业？","group":"routine"},{"id":459,"q":"Do you often go to the zoo? Can you tell us three animals living in the zoo? Describe them by using one sentence for each animal.","cn":"你经常去动物园吗？请说出动物园里的三种动物，每种用一句话来描述。","group":"list"},{"id":460,"q":"What is your favorite subject at school? Why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":461,"q":"Do you like to go to the zoo? What animals do you like?","cn":"你喜欢去动物园吗？你喜欢什么动物？","group":"personal"},{"id":462,"q":"What are your hobbies?","cn":"你有什么爱好？","group":"personal"},{"id":463,"q":"Where do you want to travel most? Why?","cn":"你最想去哪里？为什么？","group":"place"},{"id":464,"q":"Do you have a dream? What is it?","cn":"你有梦想吗？是什么？","group":"future"},{"id":465,"q":"Which day of the week do you like best? Why?","cn":"你最喜欢星期几？为什么？","group":"favorite"},{"id":466,"q":"Do you have a favorite toy? What is it?","cn":"你有最喜欢的玩具吗？是什么？","group":"favorite"},{"id":467,"q":"What makes your dad happy?","cn":"什么事让爸爸开心？","group":"feeling"},{"id":468,"q":"What do you want to be in the future? Why?","cn":"你长大后想做什么？","group":"future"},{"id":469,"q":"What’s your favorite place? Why?","cn":"你最喜欢哪个地方？为什么？","group":"place"},{"id":470,"q":"What animal are you afraid of? And why?","cn":"你害怕哪种动物？为什么？","group":"personal"},{"id":471,"q":"What food do you hate? Why don’t you like it?","cn":"你最讨厌什么食物？为什么不喜欢它？","group":"personal"},{"id":472,"q":"What is your favorite holiday? Why do you love it?","cn":"你最喜欢哪个假日？为什么喜欢？","group":"favorite"},{"id":473,"q":"What makes you the happiest? Why?","cn":"什么事最让你开心？为什么？","group":"feeling"},{"id":474,"q":"What's your favorite sport? Who do you love to play it with?","cn":"你最喜欢什么运动？喜欢和谁一起玩？","group":"favorite"},{"id":475,"q":"Do you have friends? Why do you like them?","cn":"你有朋友吗？为什么喜欢他们？","group":"personal"},{"id":476,"q":"What animal would make a great pet and why?","cn":"什么动物适合当宠物？为什么？","group":"personal"},{"id":477,"q":"What's something you're good at?","cn":"你擅长做什么？","group":"personal"},{"id":478,"q":"What do you usually do at weekends?","cn":"你周末通常做什么？","group":"routine"},{"id":479,"q":"Do you help with housework every day? What do you do?","cn":"你每天都帮忙做家务吗？你做些什么？","group":"routine"},{"id":480,"q":"What does your best friend look like?","cn":"你最好的朋友长什么样子？","group":"describe"},{"id":481,"q":"Who's your favorite teacher at school? Can you describe him or her?","cn":"你在学校最喜欢哪位老师？能描述一下这位老师吗？","group":"person"},{"id":482,"q":"What's your favorite festival?","cn":"你最喜欢哪个节日？","group":"favorite"},{"id":483,"q":"What's a new subject you want to learn at school?","cn":"你想在学校学一门什么新课？","group":"personal"},{"id":484,"q":"What food do you dislike the most? Why?","cn":"你最不喜欢什么食物？为什么？","group":"favorite"},{"id":485,"q":"Do you want to have a robot friend? What would you want him or her to do for you?","cn":"你想有一个机器人朋友吗？你想让它为你做什么？","group":"imagine"},{"id":486,"q":"Who do you want to be friends with in the world the most?","cn":"世界上你最想和谁做朋友？为什么？","group":"person"},{"id":487,"q":"What housework do you like the most? Why?","cn":"你最喜欢做哪种家务？为什么？","group":"favorite"},{"id":488,"q":"Do you like summer or winter the best? Why?","cn":"夏天和冬天，你更喜欢哪一个？为什么？","group":"choice"},{"id":489,"q":"What color do you want to use to paint your room? Why?","cn":"你想用什么颜色刷房间？为什么？","group":"personal"},{"id":490,"q":"Do you like the day or the night? Why?","cn":"你喜欢白天还是夜晚？为什么？","group":"choice"},{"id":491,"q":"We have winter holiday and summer holiday. Which one do you like better? Why?","cn":"寒假和暑假，你更喜欢哪一个？为什么？","group":"choice"},{"id":492,"q":"What's your favorite birthday gift?","cn":"你最喜欢的生日礼物是什么？","group":"favorite"},{"id":493,"q":"What does your family often do on New Year's Eve?","cn":"你家在新年前夜通常做什么？","group":"routine"},{"id":494,"q":"Tell us more about your home city. Which place there is your favorite?","cn":"请多介绍一下你的家乡。你最喜欢家乡的哪个地方？为什么？","group":"describe"},{"id":495,"q":"What's your dream school? It can be a middle school or university.","cn":"你梦想中的学校是哪一所？可以是中学，也可以是大学。","group":"future"},{"id":496,"q":"When did you last argue with someone? What made you feel angry?","cn":"你上次和别人争吵是什么时候？什么事让你生气？","group":"story"},{"id":497,"q":"What is your favorite class? Why?","cn":"你最喜欢上什么课？为什么？","group":"favorite"},{"id":498,"q":"What is your favorite book? Why?","cn":"你最喜欢哪本书？为什么？","group":"favorite"},{"id":499,"q":"What do you like to eat on cold winter days? Why?","cn":"寒冷的冬天你喜欢吃什么？为什么？","group":"personal"},{"id":500,"q":"What is your favorite festival? What do you do on that day?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":501,"q":"What’s your favorite color? Why?","cn":"你最喜欢什么颜色？为什么？","group":"favorite"},{"id":502,"q":"Who is your best friend? Why?","cn":"谁是你最好的朋友？为什么？","group":"person"},{"id":503,"q":"Do you have a hobby? What is it? Why do you like it?","cn":"你有爱好吗？是什么？为什么喜欢？","group":"personal"},{"id":504,"q":"What do you like about yourself and why?","cn":"你喜欢自己的哪一点？为什么？","group":"personal"},{"id":505,"q":"Who is your hero? Why?","cn":"你的英雄是谁？为什么？","group":"person"},{"id":506,"q":"How did you spend your summer holidays?","cn":"你是怎么过暑假的？","group":"story"},{"id":507,"q":"How does your family celebrate the Spring Festival?","cn":"你家怎样庆祝春节？","group":"routine"},{"id":508,"q":"Which holiday throughout the year is your favorite? Why?","cn":"你最喜欢哪个假日？为什么喜欢？","group":"favorite"},{"id":509,"q":"Please share with us one of your happiest moments.","cn":"请分享一个你最开心的时刻。","group":"story"},{"id":510,"q":"Please share with us one of your saddest moments.","cn":"请分享一个你最难过的时刻。","group":"story"},{"id":511,"q":"Please share with us one of the most touching moments in your life.","tips":["Take us to one place and time.","Tell us the exact words someone said.","End with how you felt afterward."],"zh":"讲一件让你特别感动的事。这里的 touching 是“令人感动的”。","ideas":["Start with the words that stayed with you.","Tell us about a kind act you saw.","Explain why you still remember this moment."],"cn":"请分享一个你最感动的时刻。","coach":["说清时间和地点。","说出当时听到的原话。","用自己的感受结尾。","以一句你一直记得的话开头。","讲你看到的一个善举。","说说为什么至今难忘。"]},{"id":512,"q":"Have you ever given someone a birthday present? How did you decide what to give them?","cn":"你给别人送过生日礼物吗？你是怎样决定送什么的？","group":"story"},{"id":513,"q":"Have you ever quarreled with someone? What was the reason?","cn":"你和别人吵过架吗？是什么原因？","group":"story"},{"id":514,"q":"Please share with us a dream you had recently.","cn":"请分享一个你最近做过的梦。","group":"story"},{"id":515,"q":"If you wrote a letter to your parents, what would you write about?","cn":"如果给爸爸妈妈写一封信，你会写什么？","group":"role"},{"id":516,"q":"Do you think driving a car is a good mode of transport in the city? Why?","cn":"你觉得开车是在城市里出行的好方式吗？为什么？","group":"opinion"},{"id":517,"q":"If you were a teacher, which subject would you like to teach and why?","cn":"如果你是老师，你想教哪门课？为什么？","group":"future"},{"id":518,"q":"Which place would you recommend for winter holidays? Why?","cn":"寒假你会推荐大家去哪里？为什么？","group":"place"},{"id":519,"q":"What kind of “superpower” do you want to have? Why?","cn":"你想拥有什么样的超能力？为什么？","group":"imagine"},{"id":520,"q":"Do you think secrets should be kept or can they be shared with others?","cn":"你觉得秘密应该保守，还是可以和别人分享？","group":"opinion"},{"id":521,"q":"Dogs are said to be man’s best friend. Do you agree? Why?","tips":["Say whether you agree.","Give a reason and a short story.","Connect the story to your opinion."],"zh":"人们常说狗是人类最好的朋友。你同意吗？为什么？","ideas":["Use a story about a dog you know or saw.","Compare a dog with another animal.","Explain what makes a good friend, then decide."],"cn":"人们说狗是人类最好的朋友。你同意吗？为什么？","coach":["先说你同不同意。","给一个理由和一个短故事。","把故事和观点连起来。","讲一只你见过的狗的故事。","把狗和另一种动物作比较。","先讲好朋友的标准，再作判断。"]},{"id":522,"q":"Do you think everyday homework is necessary? Why?","cn":"你觉得每天都做家庭作业有必要吗？为什么？","group":"opinion"},{"id":523,"q":"Do you have group discussion in your classes? What do you think of it?","cn":"你们上课时有小组讨论吗？你觉得怎么样？","group":"opinion"},{"id":524,"q":"What's the best advice you've received?","cn":"你听过的最好的建议是什么？","group":"personal"},{"id":525,"q":"What item best represents your childhood?","tips":["Choose one item you can picture.","Describe one memory in detail.","Connect that memory to your choice."],"zh":"哪件物品最能代表你的童年？找一件让你想起成长故事的东西。","ideas":["Hold up an imaginary object and describe it.","Tell the story of the first time you used it.","Connect the object to someone you remember."],"cn":"哪件物品最能代表你的童年？","coach":["选一件你能想象出来的物品。","细讲一段回忆。","把回忆和选择连起来。","假装手拿物品，描述它的样子。","讲第一次使用它的故事。","说说它让你想起了谁。"]},{"id":526,"q":"If you could have one magical power, what would it be?","cn":"如果能拥有一种魔法，你会选什么？","group":"imagine"},{"id":527,"q":"What’s at the top of your to-do list right now?","tips":["Give one clear answer.","Describe a moment from today.","Tell us why you chose that answer."],"zh":"待办清单上排在最前面的是你眼下最想先做或最需要先做的事。","ideas":["Say why this task matters today.","Compare it with a task that can wait.","Imagine how you’ll feel when it’s finished."],"cn":"眼下，排在你待办清单第一位的是什么？","coach":["给出一个明确的回答。","描述今天的一个时刻。","解释你为什么选它。","说说这件事为什么今天很重要。","和一件可以等一等的事对比。","想象做完后的心情。"]},{"id":528,"q":"Do you have your own mobile phone? Do you think mobile phones are helpful?","cn":"你有自己的手机吗？你觉得手机有用吗？","group":"opinion"},{"id":529,"q":"Do you love your hometown? And Why?","cn":"你爱自己的家乡吗？为什么？","group":"personal"},{"id":530,"q":"Do you save money? Why or why not? What are some things that students save money for?","cn":"你会存钱吗？为什么？学生会为了买什么东西而存钱？","group":"personal"},{"id":531,"q":"If you could go anywhere you wanted, where would you go? Why?","cn":"如果可以去任何地方，你会去哪里？为什么？","group":"place"},{"id":532,"q":"There are four seasons: spring, summer, fall and winter. Which is your favorite season? Why do you like it?","cn":"春夏秋冬四个季节中，你最喜欢哪一个？为什么？","group":"favorite"},{"id":533,"q":"You borrow a bike from your friend. But you lose it. What will you do? Tell your friend the truth, or buy a new one for him?","cn":"你把从朋友那里借来的自行车弄丢了。你会怎么做？告诉朋友实情，还是买一辆新的给他？","group":"personal"},{"id":534,"q":"What do you usually do in your spare time? What is your favorite activity? Why?","cn":"你空闲时通常做什么？你最喜欢的活动是什么？","group":"routine"},{"id":535,"q":"Please describe yourself to us by explaining your appearance, character and interests.","cn":"请从外貌、性格和兴趣三个方面介绍自己。","group":"describe"},{"id":536,"q":"What habits do you have? Which one do you think is a good habit? Which one do you think is a bad habit?","cn":"你有哪些习惯？你觉得哪个是好习惯，哪个是坏习惯？","group":"personal"},{"id":537,"q":"You must have read or heard about Harry Potter. Do you like him? Why do you think he is so popular?","cn":"你一定读过或听过哈利·波特的故事。你喜欢他吗？你觉得他为什么这么受欢迎？","group":"opinion"},{"id":538,"q":"Can you cook? What’s your best dish? How do you make it?","cn":"你会做饭吗？你最拿手的菜是什么？怎么做？","group":"how"},{"id":539,"q":"Make a story with these phrases: a dog, cry, in the evening, on the road, help. Tell us your story.","cn":"请用“小狗、哭、傍晚、在路上、帮助”这五个词语编一个故事。","group":"personal"},{"id":540,"q":"If you had an invisible coat, how would you use it? Why?","cn":"如果你有一件隐身衣，你会怎样使用它？为什么？","group":"imagine"},{"id":541,"q":"Do you believe that there are aliens? If so, what do you think they look like?","cn":"你相信有外星人吗？如果相信，你觉得他们长什么样？","group":"imagine"},{"id":542,"q":"What’s your worst subject at school? How are you going to improve it?","cn":"你在学校哪门课学得最不好？你打算怎样提高？","group":"how"},{"id":543,"q":"You are in a house now. But the house is on fire! What will you do?","cn":"假设你现在在一间房子里，房子着火了！你会怎么做？","group":"safety"},{"id":544,"q":"Please tell us the most exciting and meaningful birthday for you.","cn":"请说说你过得最有趣、最有意义的一次生日。","group":"story"},{"id":545,"q":"What do you think will be your lifelong hobby? Why?","cn":"你觉得什么爱好会陪伴你一生？为什么？","group":"personal"},{"id":546,"q":"What is your favorite subject and why?","cn":"你最喜欢哪门课？为什么？","group":"favorite"},{"id":547,"q":"Who is your favorite teacher and why?","cn":"你最喜欢哪位老师？为什么？","group":"person"},{"id":548,"q":"Have you ever traveled to any other place? What was it like? If not, where would you like to go the most?","cn":"你去别的地方旅行过吗？那里怎么样？如果没去过，你最想去哪里？","group":"story"},{"id":549,"q":"Who is your best friend? What do you like most about that friend?","cn":"谁是你最好的朋友？你最喜欢这位朋友的哪一点？","group":"person"},{"id":550,"q":"Some students feel very stressed before exams. What will you do before exams?","cn":"有些同学考前很紧张。你会在考试前做些什么？","group":"problem"},{"id":551,"q":"What do you want to be in the future? A doctor, scientist, teacher, or something else? Why?","cn":"你长大后想当医生、科学家、老师，还是做别的工作？为什么？","group":"future"},{"id":552,"q":"What’s your favorite sport? Why do you like it?","cn":"你最喜欢什么运动？为什么？","group":"favorite"},{"id":553,"q":"If you got lost in a forest or on a mountain, what would you do to help yourself?","cn":"如果你在森林里或山上迷路了，你会怎样帮助自己？","group":"safety"},{"id":554,"q":"What is your favorite festival? What do you usually do on that festival?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":555,"q":"Which animal do you think is the best friend for human beings? Why?","cn":"你觉得哪种动物是人类最好的朋友？为什么？","group":"personal"},{"id":556,"q":"If you were a school headmaster, what would you do?","cn":"如果你是校长，你会做什么？","group":"imagine"},{"id":557,"q":"Do you like to study alone, or with a group of students? Why?","cn":"你喜欢独自学习还是和同学一起学习？为什么？","group":"opinion"},{"id":558,"q":"How do you usually spend your summer and winter vacations?","cn":"你通常怎样过寒暑假？","group":"routine"},{"id":559,"q":"Do you love taking photos? What is your favorite picture and why do you like it the most?","cn":"你喜欢拍照吗？你最喜欢哪张照片？为什么？","group":"favorite"},{"id":560,"q":"You sleep in and are late for school. Will you still go to school, or stay at home? What will you say to your teacher?","cn":"你睡过头，上学迟到了。你还会去学校还是待在家？你会对老师说什么？","group":"problem"},{"id":561,"q":"If you could change one thing in your school, what would you change? And why?","cn":"如果能改变学校里的一件事，你会改变什么？为什么？","group":"personal"},{"id":562,"q":"There are lots of signs telling us when a season begins. Please describe one of those signs.","cn":"有很多迹象能告诉我们一个季节开始了。请描述其中一种。","group":"personal"},{"id":563,"q":"If you were a teacher, would you give your students homework? Why?","cn":"如果你是老师，你会给学生布置家庭作业吗？为什么？","group":"opinion"},{"id":564,"q":"What would you do if you got lost in the city? How would you find your way home?","cn":"如果你在城市里迷路了，你会怎么办？你会怎样找到回家的路？","group":"safety"},{"id":565,"q":"If a foreigner wanted to learn one simple but useful Chinese word, what word would you choose and why?","cn":"如果一位外国朋友想学一个简单又实用的中文词语，你会教什么？为什么？","group":"personal"},{"id":566,"q":"Most people keep secrets. Do you have your own secrets? Who do you tell your secrets to?","cn":"大多数人都有秘密。你有自己的秘密吗？你愿意告诉谁？","group":"privacy"},{"id":567,"q":"If you could change one thing about your life, what would you change?","cn":"如果你可以改变自己生活中的一件事，你会改变什么？","group":"personal"},{"id":568,"q":"Do you think it is nice to give nicknames to your classmates? Why?","cn":"你觉得给同学起外号好吗？为什么？","group":"opinion"},{"id":569,"q":"People invent many things. What invention do you think is the most important for people? Why?","cn":"人们发明了很多东西。你觉得哪项发明对人类最重要？为什么？","group":"opinion"},{"id":570,"q":"Are you afraid of failure? What usually happens when you fail to do something?","cn":"你害怕失败吗？当你没能做好一件事时，通常会发生什么？","group":"personal"},{"id":571,"q":"If you wanted to stay at home on your birthday, what would you say to your school headmaster?","cn":"如果你想在生日当天待在家里，你会怎样对校长说？","group":"role"},{"id":572,"q":"Please give us some advice on how to protect your eyes.","cn":"请给我们一些保护眼睛的建议。","group":"how"},{"id":573,"q":"If everything in the world had to be one color, what color would you choose? Why?","cn":"如果世界上的一切都变成同一种颜色，你希望是什么颜色？为什么？","group":"imagine"},{"id":574,"q":"If you can’t speak English, what is a good way to communicate with an English person?","cn":"如果你不会说英语，可以用什么好办法和英国人交流？","group":"how"},{"id":575,"q":"Have you ever done something naughty? Can you tell us what it was?","cn":"你做过调皮的事吗？能告诉我们是什么事吗？","group":"story"},{"id":576,"q":"New Year is coming. What is your New Year wish? Why do you wish for that?","cn":"新年快到了。你的新年愿望是什么？为什么有这个愿望？","group":"personal"},{"id":577,"q":"If you were a scientist, what would you invent for people? Why?","cn":"如果你是科学家，你会为人们发明什么？为什么？","group":"imagine"},{"id":578,"q":"If your teacher made a mistake in class, what would you do? Would you tell your teacher about it in the class, or after class?","cn":"如果老师在课堂上犯了一个错误，你会怎么办？你会在课堂上告诉老师，还是下课后再说？","group":"problem"},{"id":579,"q":"If you were a zookeeper, what kind of animal would you like to take care of? And how would you do that?","cn":"如果你是动物园饲养员，你想照顾哪种动物？你会怎么照顾它？","group":"imagine"},{"id":580,"q":"Have you ever given your Mom or Dad a gift? What was it? Why did you choose that gift?","cn":"你送过爸爸或妈妈礼物吗？送的是什么？为什么选这件礼物？","group":"gift"},{"id":581,"q":"If you could study at home instead of at school, would you do it? Why?","cn":"如果可以在家学习而不用去学校，你愿意吗？为什么？","group":"opinion"},{"id":582,"q":"How do you usually spend New Year’s Eve? What did you do last year?","cn":"你通常怎样过新年前夜？去年你做了什么？","group":"story"},{"id":583,"q":"Do you want magic powers? What would you do with them?","cn":"你想拥有魔法吗？你会用魔法做什么？","group":"imagine"},{"id":584,"q":"Do you help your mother with housework? What housework do you do?","cn":"你帮妈妈做家务吗？你做哪些家务？","group":"routine"},{"id":585,"q":"If you were a chicken and a man was going to eat you, what would you say to the man?","cn":"如果你是一只鸡，有个人正准备吃你，你会对那个人说什么？","group":"role"},{"id":586,"q":"What will you do when you are right but your parents think you are wrong?","cn":"当你是对的，父母却认为你错了，你会怎么做？","group":"problem"},{"id":587,"q":"You have a best friend. You like him or her very much. But your parents don’t like him/her. What will you do?","cn":"你很喜欢自己最好的朋友，但是父母不喜欢这位朋友。你会怎么办？","group":"problem"},{"id":588,"q":"What did you have for breakfast today? Do you think breakfast is important for us? Why?","cn":"你今天早餐吃了什么？你觉得早餐对我们重要吗？为什么？","group":"opinion"},{"id":589,"q":"Please tell us something about your hometown. What do you like most about your hometown?","cn":"请介绍一下你的家乡。你最喜欢家乡的哪一点？","group":"favorite"},{"id":590,"q":"Have you ever done something naughty? Can you tell us what it was?","cn":"你做过调皮的事吗？能告诉我们是什么事吗？","group":"story"},{"id":591,"q":"Have you ever given someone a birthday present? How did you decide what to give them?","cn":"你给别人送过生日礼物吗？你是怎样决定送什么的？","group":"story"},{"id":592,"q":"Have you ever quarreled with someone? What was the reason?","cn":"你和别人吵过架吗？是什么原因？","group":"story"},{"id":593,"q":"Have you ever traveled to any other place? What was it like? If not, where would you like to go the most?","cn":"你去别的地方旅行过吗？那里怎么样？如果没去过，你最想去哪里？","group":"story"},{"id":594,"q":"Have you ever written a letter to someone? What did you write about?","cn":"你给别人写过信吗？你写了什么？","group":"story"},{"id":595,"q":"How did you spend your summer holidays?","cn":"你是怎么过暑假的？","group":"story"},{"id":596,"q":"How do you usually help with housework at your home?","cn":"你平时怎样在家里帮忙做家务？","group":"routine"},{"id":597,"q":"How do you usually spend New Year’s Eve? What did you do last year?","cn":"你通常怎样过新年前夜？去年你做了什么？","group":"story"},{"id":598,"q":"How does a sunny day make you feel?","cn":"晴天让你有什么感觉？","group":"feeling"},{"id":599,"q":"How does your family celebrate the Spring Festival?","cn":"你家怎样庆祝春节？","group":"routine"},{"id":600,"q":"If a foreigner wanted to learn one simple but useful Chinese word, what word would you choose and why?","cn":"如果一位外国朋友想学一个简单又实用的中文词语，你会教什么？为什么？","group":"personal"},{"id":601,"q":"If everything in the world had to be one color, what color would you choose? Why?","cn":"如果世界上的一切都变成同一种颜色，你希望是什么颜色？为什么？","group":"imagine"},{"id":602,"q":"If you can’t speak English, what is a good way to communicate with an English person?","cn":"如果你不会说英语，可以用什么好办法和英国人交流？","group":"how"},{"id":603,"q":"If you could be a spokesperson for any product, what would you choose?","tips":["Choose one thing you know well.","Think about who will hear you.","Finish with a line they can repeat."],"zh":"代言人会向大家介绍一种产品。如果你能当代言人，你会选什么产品？","ideas":["Describe a problem your product could solve.","Pretend you are showing how it works.","Give a short speech to a person who might use it."],"cn":"如果可以为任意一种产品代言，你会选什么？","coach":["选一样你很熟悉的东西。","想想听你说话的人是谁。","用一句好记的话结尾。","说说产品能解决的一个问题。","假装正在示范怎样使用。","直接对可能用到它的人介绍。"]},{"id":604,"q":"If you could change one thing in your school, what would you change? And why?","cn":"如果能改变学校里的一件事，你会改变什么？为什么？","group":"personal"},{"id":605,"q":"If you could do your homework with the help of a robot, would you use one? Why?","cn":"如果机器人可以帮你做作业，你会用它吗？为什么？","group":"opinion"},{"id":606,"q":"If you could go anywhere you wanted, where would you go? Why?","cn":"如果可以去任何地方，你会去哪里？为什么？","group":"place"},{"id":607,"q":"If you could have one magical power, what would it be?","cn":"如果能拥有一种魔法，你会选什么？","group":"imagine"},{"id":608,"q":"If you could study at home instead of at school, would you do it? Why?","cn":"如果可以在家学习而不用去学校，你愿意吗？为什么？","group":"opinion"},{"id":609,"q":"If you got lost in a forest or on a mountain, what would you do to help yourself?","cn":"如果你在森林里或山上迷路了，你会怎样帮助自己？","group":"safety"},{"id":610,"q":"If you were a chicken and a man was going to eat you, what would you say to the man?","cn":"如果你是一只鸡，有个人正准备吃你，你会对那个人说什么？","group":"role"},{"id":611,"q":"If you were a teacher, would you give your students homework? Why?","cn":"如果你是老师，你会给学生布置家庭作业吗？为什么？","group":"opinion"},{"id":612,"q":"If you wrote a letter to your parents, what would you write about?","cn":"如果给爸爸妈妈写一封信，你会写什么？","group":"role"},{"id":613,"q":"If your teacher made a mistake in class, what would you do? Would you tell your teacher about it in the class, or after class?","cn":"如果老师在课堂上犯了一个错误，你会怎么办？你会在课堂上告诉老师，还是下课后再说？","group":"problem"},{"id":614,"q":"Please describe the most impressive classmate you ever met.","cn":"请描述一位给你留下最深印象的同学。","group":"describe"},{"id":615,"q":"Please describe the scenery during your favorite season.","cn":"请描述你最喜欢的季节里的景色。","group":"describe"},{"id":616,"q":"Please describe to us the beauty of your hometown.","cn":"请描述你家乡的美。","group":"describe"},{"id":617,"q":"Please describe yourself to us by explaining your appearance, character and interests.","cn":"请从外貌、性格和兴趣三个方面介绍自己。","group":"describe"},{"id":618,"q":"Please give us some advice on how to protect your eyes.","cn":"请给我们一些保护眼睛的建议。","group":"how"},{"id":619,"q":"Please list at least five Chinese Zodiacs. What’s your Zodiac? Do you like it?","cn":"请说出至少五种生肖动物。你属什么？你喜欢自己的生肖吗？","group":"list"},{"id":620,"q":"Please share with us a dream you had recently.","cn":"请分享一个你最近做过的梦。","group":"story"},{"id":621,"q":"Please share with us a story about yourself and your neighbor.","cn":"请讲一个你和邻居之间的故事。","group":"story"},{"id":622,"q":"Please share with us one of your happiest moments.","cn":"请分享一个你最开心的时刻。","group":"story"},{"id":623,"q":"Should schools have more playtime in the schedule?","cn":"学校应该安排更多玩耍时间吗？","group":"opinion"},{"id":624,"q":"Can you describe to us what you think your life will be like in 10 years?","cn":"你能描述一下自己十年后的生活会是什么样吗？","group":"future"},{"id":625,"q":"Do you believe that there are aliens? If so, what do you think they look like?","cn":"你相信有外星人吗？如果相信，你觉得他们长什么样？","group":"imagine"},{"id":626,"q":"Do you have a pet? If yes, how do you take care of it? If no, what do you want to have and why?","cn":"你有宠物吗？如果有，你怎样照顾它？如果没有，你想养什么？为什么？","group":"personal"},{"id":627,"q":"Do you have bad habits? How do you stop your bad habits?","cn":"你有坏习惯吗？你怎样改掉坏习惯？","group":"how"},{"id":628,"q":"Do you help your mother with housework? What housework do you do?","cn":"你帮妈妈做家务吗？你做哪些家务？","group":"routine"},{"id":629,"q":"Do you think being an adult is good? Do you want to be an adult? Why?","cn":"你觉得当大人好吗？你想当大人吗？为什么？","group":"opinion"},{"id":630,"q":"Do you think it is nice to give nicknames to your classmates? Why?","cn":"你觉得给同学起外号好吗？为什么？","group":"opinion"},{"id":631,"q":"Do you think parents are the best teachers?","cn":"你觉得父母是最好的老师吗？","group":"opinion"},{"id":632,"q":"Have you ever given your Mom or Dad a gift? What was it? Why did you choose that gift?","cn":"你送过爸爸或妈妈礼物吗？送的是什么？为什么选这件礼物？","group":"gift"},{"id":633,"q":"How do you usually spend your summer and winter vacations?","cn":"你通常怎样过寒暑假？","group":"routine"},{"id":634,"q":"If you could add one hour to your day, what would you do with it?","cn":"如果你每天能多出一个小时，你会用来做什么？","group":"imagine"},{"id":635,"q":"If you could interview anyone, who would you choose?","cn":"如果你可以采访任何人，你会选谁？","group":"person"},{"id":636,"q":"If you got three wishes, what would they be?","cn":"如果你能许三个愿望，你会许什么愿？","group":"list"},{"id":637,"q":"If you had an invisible coat, how would you use it? Why?","cn":"如果你有一件隐身衣，你会怎样使用它？为什么？","group":"imagine"},{"id":638,"q":"If you wanted to stay at home on your birthday, what would you say to your teacher?","cn":"如果你想在生日当天待在家里，你会怎样对老师说？","group":"role"},{"id":639,"q":"If you were a school headmaster, what would you do?","cn":"如果你是校长，你会做什么？","group":"imagine"},{"id":640,"q":"If you were a scientist, what would you invent for people? Why?","cn":"如果你是科学家，你会为人们发明什么？为什么？","group":"imagine"},{"id":641,"q":"If you were a zookeeper, what kind of animal would you like to take care of? And how would you do that?","cn":"如果你是动物园饲养员，你想照顾哪种动物？你会怎么照顾它？","group":"imagine"},{"id":642,"q":"Make a story with these phrases: a dog, cry, in the evening, on the road, help. Tell us your story.","cn":"请用“小狗、哭、傍晚、在路上、帮助”这五个词语编一个故事。","group":"personal"},{"id":643,"q":"Most people keep secrets. Do you have your own secrets? Who do you tell your secrets to?","cn":"大多数人都有秘密。你有自己的秘密吗？你愿意告诉谁？","group":"privacy"},{"id":644,"q":"New Year is coming. What is your New Year wish? Why do you wish for that?","cn":"新年快到了。你的新年愿望是什么？为什么有这个愿望？","group":"personal"},{"id":645,"q":"People invent many things. What invention do you think is the most important for people? Why?","cn":"人们发明了很多东西。你觉得哪项发明对人类最重要？为什么？","group":"opinion"},{"id":646,"q":"Please share with us one of the most touching moments in your life.","cn":"请分享一个你最感动的时刻。","group":"personal"},{"id":647,"q":"Please share with us one of your saddest moments.","cn":"请分享一个你最难过的时刻。","group":"story"},{"id":648,"q":"Please tell us something about your hometown. What do you like most about your hometown?","cn":"请介绍一下你的家乡。你最喜欢家乡的哪一点？","group":"describe"},{"id":649,"q":"Please tell us the most exciting and meaningful birthday for you.","cn":"请说说你过得最有趣、最有意义的一次生日。","group":"story"},{"id":650,"q":"Some students feel very stressed before exams. What will you do before exams?","cn":"有些同学考前很紧张。你会在考试前做些什么？","group":"problem"},{"id":651,"q":"What are the benefits of having pets at home?","cn":"在家里养宠物有哪些好处？","group":"opinion"},{"id":652,"q":"What do you want to be in the future? A doctor, scientist, teacher, or something else? Why?","cn":"你长大后想当医生、科学家、老师，还是做别的工作？为什么？","group":"future"},{"id":653,"q":"What is your favorite festival? What do you usually do on that festival?","cn":"你最喜欢哪个节日？那天你会做什么？","group":"favorite"},{"id":654,"q":"What kind of “superpower” do you want to have? Why?","cn":"你想拥有什么样的超能力？为什么？","group":"imagine"},{"id":655,"q":"What makes you feel confident? Why?","cn":"什么让你感到自信？为什么？","group":"feeling"},{"id":656,"q":"What's at the top of your to-do list right now?","cn":"眼下，排在你待办清单第一位的是什么？","group":"personal"},{"id":657,"q":"What's the best advice you've received?","cn":"你听过的最好的建议是什么？","group":"personal"},{"id":658,"q":"What's the best thing that's happened to you recently?","cn":"最近发生在你身上最棒的事情是什么？","group":"story"},{"id":659,"q":"Which animal do you think is the best friend for human beings? Why?","cn":"你觉得哪种动物是人类最好的朋友？为什么？","group":"personal"},{"id":660,"q":"Who is your best friend? What do you like most about that friend?","cn":"谁是你最好的朋友？你最喜欢这位朋友的哪一点？","group":"person"},{"id":661,"q":"Who would you like to share your secrets with? Why?","cn":"你想和谁分享自己的秘密？为什么？","group":"privacy"},{"id":662,"q":"Are you a stay-at-home person or a going-out person?","cn":"你喜欢待在家里，还是喜欢出门？","group":"choice"},{"id":663,"q":"Are zoos good places? Why or why not?","cn":"你觉得动物园是个好地方吗？为什么？","group":"opinion"},{"id":664,"q":"Do you have group discussion in your classes? What do you think of it?","cn":"你们上课时有小组讨论吗？你觉得怎么样？","group":"opinion"},{"id":665,"q":"Do you like to study alone, or with a group of students? Why?","cn":"你喜欢独自学习还是和同学一起学习？为什么？","group":"opinion"},{"id":666,"q":"Do you love your hometown? And Why?","cn":"你爱自己的家乡吗？","group":"personal"},{"id":667,"q":"Do you think everyday homework is necessary? Why?","cn":"你觉得每天都做家庭作业有必要吗？为什么？","group":"opinion"},{"id":668,"q":"Do you want magic powers? What would you do with them?","cn":"你想拥有魔法吗？你会用魔法做什么？","group":"imagine"},{"id":669,"q":"Do you want to be a host/hostess on the stage? Why?","cn":"你想在舞台上当主持人吗？为什么？","group":"opinion"},{"id":670,"q":"Do you want to be a leader? Why or why not?","cn":"你想当带头人吗？为什么？","group":"opinion"},{"id":671,"q":"Dogs are said to be man’s best friend. Do you agree? Why?","cn":"人们说狗是人类最好的朋友。你同意吗？为什么？","group":"personal"},{"id":672,"q":"Do you have a sister or brother? If you do, what do you often do with them? If not, would you like to have one?","cn":"你有兄弟姐妹吗？如果有，你们常一起做什么？如果没有，你想要一个吗？","group":"routine"},{"id":673,"q":"If you were a parent, what would you say to your child if they failed a test?","cn":"如果你是一位家长，孩子考试没及格，你会对孩子说什么？","group":"role"},{"id":674,"q":"What's your favorite festival? Could you describe it?","cn":"你最喜欢哪个节日？能描述一下吗？","group":"favorite"},{"id":675,"q":"Tell us three reasons that we should pay a visit to your hometown.","cn":"请说出三个值得我们去你家乡看看的理由。","group":"list"},{"id":676,"q":"If you opened a store, what would you sell?","cn":"如果你开一家商店，你会卖什么？","group":"personal"},{"id":677,"q":"If you had 100 yuan to help other people, who would you help and how?","cn":"如果给你一百元去帮助别人，你会帮谁？怎么帮？","group":"personal"},{"id":678,"q":"Share with us your favorite story. Who told you the story and what did you learn from it?","cn":"请分享你最喜欢的故事。谁给你讲的？你从中学到了什么？","group":"story"},{"id":679,"q":"If you could ask a wild animal any question, what would you ask? How would you think it would answer?","cn":"如果你可以问一只野生动物一个问题，你会问什么？你觉得它会怎么回答？","group":"imagine"},{"id":680,"q":"If you were a photographer for one day, what would you take pictures of?","cn":"如果你当一天摄影师，你会拍些什么？","group":"imagine"},{"id":681,"q":"What are three things you want to do this summer?","cn":"今年夏天你想做哪三件事？","group":"list"},{"id":682,"q":"If your pet could talk, what would it say?","cn":"如果你的宠物会说话，它会说什么？","group":"imagine"},{"id":683,"q":"What's the best thing about being a kid?","cn":"当小孩最棒的地方是什么？","group":"personal"},{"id":684,"q":"If you could grow up to be famous, what would you want to be famous for?","cn":"如果你长大后能成名，你希望因为什么而出名？","group":"future"},{"id":685,"q":"What is the hardest thing about being a kid?","cn":"当小孩最难的地方是什么？","group":"personal"},{"id":686,"q":"If you were a teacher and the kids in your class did not listen to you, what would you do?","cn":"假如你是老师，班里的孩子不听你的话，你会怎么办？","group":"imagine"},{"id":687,"q":"If you could give one gift to every single child in the world, what gift would you give?","cn":"如果能给世界上每个孩子送一件礼物，你会送什么？","group":"imagine"},{"id":688,"q":"Do you think children should say \"no\" to their parents? Why?","tips":["Start with your opinion.","Give one example and consider the other side.","End with words you would actually say."],"zh":"你觉得孩子该不该对父母说“不”？为什么？","ideas":["Give a situation where you would say no.","Compare a rude reply with a polite one.","Tell the story from both sides."],"cn":"你认为孩子应该对父母说“不”吗？为什么？","coach":["先说你的看法。","举一个例子，也想想对方。","用你真会说的话结尾。","讲一个你会拒绝的场景。","比较不礼貌和有礼貌的回答。","从孩子和家长两边讲同一件事。"]},{"id":689,"q":"How would you introduce China to someone who has never heard of it?","cn":"你会怎样向一个从没听说过中国的人介绍中国？","group":"describe"},{"id":690,"q":"Which Chinese snack do you think foreigners should try?","cn":"你觉得外国朋友应该尝一尝哪种中国小吃？","group":"personal"},{"id":691,"q":"What would you do if your cousin were addicted to video games?","cn":"如果你的堂兄弟姐妹或表兄弟姐妹沉迷于电子游戏，你会怎么做？","group":"problem"},{"id":692,"q":"Should students spend their holidays traveling around, or staying at home reading books?","cn":"学生应该在假期出去旅行，还是留在家里读书？","group":"opinion"},{"id":693,"q":"What would you do if your friend were being bullied at school?","cn":"如果你的朋友在学校受到欺负，你会怎么做？","group":"safety"},{"id":694,"q":"If you could travel back in time three years and visit your younger self, what advice would you give yourself?","tips":["Picture the person you are talking to.","Use “you” as you speak.","Share one story to support your advice."],"zh":"如果能回到三年前见到那时的自己，你会给自己什么建议？","ideas":["Talk to your younger self by name.","Share a mistake you wish you could have avoided.","Offer encouragement before a difficult day."],"cn":"假如你能回到三年前，见到小时候的自己，你会给自己什么建议？","coach":["想象听你说话的人。","说话时用“你”。","用一个故事支持你的建议。","叫出小时候自己的名字。","讲一个希望当时能避免的错误。","在困难的一天前鼓励自己。"]},{"id":695,"q":"If you could make one rule that everyone in the world had to follow, what rule would you make? Why?","tips":["Say your rule in one short sentence.","Show a day before and after the rule.","Explain why the difference matters."],"zh":"如果能定一条全世界的人都得遵守的规则，你会定什么？为什么？","ideas":["Start with a problem that many people face.","Show one day in a world with your rule.","Answer someone who thinks your rule is unfair."],"cn":"如果你能制定一条全世界的人都必须遵守的规则，你会定什么规则？为什么？","coach":["用一句简短的话说出规则。","对比有规则前后的一天。","说说这种变化为什么重要。","从许多人都会遇到的问题开始。","想象大家遵守这条规则的一天。","回应觉得规则不公平的人。"]},{"id":696,"q":"If you had to give all of your toys away, who would you give them to?","cn":"如果必须把所有玩具都送出去，你会送给谁？为什么？","group":"personal"},{"id":697,"q":"If you had to leave home in an emergency, what three things would you take?","cn":"如果遇到紧急情况必须离开家，你会带哪三样东西？","group":"safety"},{"id":698,"q":"Do you have bad habits? How can you stop your bad habits?","cn":"你有坏习惯吗？你怎样改掉坏习惯？","group":"how"},{"id":699,"q":"If you had magic, what would you like to do?","cn":"如果你有魔法，你想做什么？","group":"imagine"},{"id":700,"q":"If you had a time travel machine, would you want to go to the past or the future? Why?","cn":"如果你有时光机，你想去过去还是未来？为什么？","group":"choice"},{"id":701,"q":"If you had a time machine, which time period would you want to go to?","cn":"如果你有一台时光机，你想去哪个时代？","group":"personal"},{"id":702,"q":"If you could be friends with anyone in the world, who would it be?","cn":"如果可以和世界上任何一个人做朋友，你会选谁？","group":"personal"},{"id":703,"q":"If you were the headmaster of your school, what new subject would you add for the students?","cn":"假如你是校长，你会给学生增加哪门新课？","group":"imagine"},{"id":704,"q":"If all the clothes are in one color, what color will that be?","cn":"如果所有衣服都只有一种颜色，那会是什么颜色？","group":"imagine"},{"id":705,"q":"What do you do today for your dream?","cn":"为了梦想，你今天做了什么？","group":"how"},{"id":706,"q":"My dream school","cn":"我梦想中的学校。","group":"personal"},{"id":707,"q":"My story of helping others","cn":"我帮助别人的故事。","group":"story"},{"id":708,"q":"A new skill I have learned","cn":"我学会的一项新本领。","group":"story"},{"id":709,"q":"If I am an inventor","cn":"假如我是一名发明家。","group":"imagine"},{"id":710,"q":"If I am a golden fish in the tank","cn":"假如我是鱼缸里的一条金鱼。","group":"imagine"},{"id":711,"q":"If you don’t have to sleep at night, what will you do?","cn":"如果晚上不用睡觉，你会做什么？","group":"imagine"},{"id":712,"q":"If humans are shorter than chickens, what will happen?","tips":["Choose one ordinary part of your day.","Imagine two things that happen in order.","Save the funniest detail for the end."],"zh":"如果人比鸡还矮，生活会发生什么变化？","ideas":["Imagine getting ready for school at that size.","Describe one ordinary object that now looks huge.","Make a funny chain of three events."],"cn":"如果人比鸡还矮，会发生什么事？","coach":["选一天里的一个普通场景。","想象接连发生的两件事。","把最好笑的细节留到最后。","想象变小后怎样准备上学。","描述一件突然显得很大的日用品。","编出三件接连发生的趣事。"]},{"id":713,"q":"Protect the Earth by doing small things","cn":"从小事做起，保护地球。","group":"how"},{"id":714,"q":"If you can read only one book this year, what book will that be?","cn":"如果今年只能读一本书，你会读哪一本？","group":"personal"},{"id":715,"q":"If foreign kids come to Shanghai, what would you recommend them to eat and why?","cn":"如果外国小朋友来上海，你会推荐他们吃什么？为什么？","group":"personal"},{"id":716,"q":"Describe one skill that you want to learn and haven’t started to learn.","cn":"请描述一项你想学、但还没开始学的本领。","group":"personal"},{"id":717,"q":"Yesterday, today, or tomorrow, which do you prefer?","tips":["Make your choice in the first sentence.","Describe one scene that shows why.","Compare it with one other choice."],"zh":"昨天、今天、明天，你更喜欢哪一个？可以从回忆、眼前的生活或期待来想。","ideas":["Give each day a voice and let one win.","Choose one day and describe its best moment.","Compare something you miss with a future wish."],"cn":"昨天、今天和明天，你更喜欢哪一个？","coach":["第一句话就作出选择。","用一个场景说明原因。","再和另一个选项比较。","让三天分别发言，再选出最喜欢的。","选一天，讲最棒的时刻。","比较一件怀念的事和一个期待。"]},{"id":718,"q":"Your foreign little friend is about to go back to his/her country. Your parents want you to choose a souvenir with Chinese characteristics for him/her. what you would choose and the reason(s).","cn":"你的外国小朋友就要回国了。父母让你选一件有中国特色的纪念品送给朋友。你会选什么？为什么？","group":"gift"},{"id":719,"q":"Many people like to share their secrets with a “tree hole”. If there was one, what would you say to it?","tips":["You can make up the whole story.","Speak directly to your listener.","End with how you feel as you walk away."],"zh":"“树洞”就像一个会听你说话、替你保密的地方。你想对它说什么？可以编一个小秘密。","ideas":["Pretend a storybook character found the tree.","Tell the tree a funny made-up secret.","Imagine how the tree might answer you."],"cn":"许多人喜欢把秘密告诉“树洞”。如果有这样一个树洞，你会对它说什么？","coach":["整个故事都可以是想象的。","直接对听你说话的人讲。","结尾说说离开时的感受。","想象一位童话人物发现了树洞。","向树洞讲一个编出来的有趣秘密。","想象树洞会怎样回答。"]},{"id":720,"q":"If you could add one animal to the Chinese zodiac, which one would you choose?","cn":"如果可以给十二生肖加一种动物，你会选哪一种？","group":"imagine"},{"id":721,"q":"What makes you angry?","cn":"什么事让你生气？","group":"feeling"},{"id":722,"q":"Please create a festival.","cn":"请创造一个节日。","group":"imagine"},{"id":723,"q":"If foreign kids come to Shanghai, where would you recommend them to visit?","cn":"如果外国小朋友来上海，你会推荐他们去哪里玩？","group":"place"},{"id":724,"q":"Design your bedroom.","cn":"设计一下你的卧室。","group":"imagine"},{"id":725,"q":"If I can be invisible.","cn":"假如我能隐身。","group":"imagine"},{"id":726,"q":"If I can fly.","cn":"假如我会飞。","group":"imagine"},{"id":727,"q":"If you could be an adult, what do you want to do most?","cn":"如果你能变成大人，你最想做什么？","group":"imagine"},{"id":728,"q":"If you could have a superpower, what do you want to do most?","cn":"如果你能拥有超能力，你最想做什么？","group":"imagine"},{"id":729,"q":"What toy do you like most?","cn":"你最喜欢什么玩具？","group":"favorite"},{"id":730,"q":"What pet do you want to keep?","cn":"你想养什么宠物？","group":"personal"},{"id":731,"q":"What do you like to do most?","cn":"你最喜欢做什么？","group":"personal"},{"id":732,"q":"What would happen if you don’t brush your teeth?","cn":"如果你不刷牙，会发生什么？","group":"personal"},{"id":733,"q":"What secret can you share with us?","cn":"你愿意和大家分享什么秘密？","group":"privacy"},{"id":734,"q":"Whom do you like to make a phone call to?","cn":"你喜欢给谁打电话？","group":"personal"},{"id":735,"q":"What do you want to draw about?","cn":"你想画些什么？","group":"personal"},{"id":736,"q":"If you had a supermarket, what would you sell?","cn":"如果你有一家超市，你会卖什么？","group":"imagine"},{"id":737,"q":"If you can go to bed an hour later than usual, what do you want to do?","cn":"如果可以比平时晚一小时睡觉，你想做什么？","group":"imagine"},{"id":738,"q":"Use three words to describe yourself.","cn":"用三个词描述自己。","group":"list"},{"id":739,"q":"If you could change the sky into some color, what color would that be?","cn":"如果可以改变天空的颜色，你会把它变成什么颜色？","group":"imagine"},{"id":740,"q":"If you could fly to anywhere like a bird, where do you want to go?","cn":"如果能像小鸟一样飞到任何地方，你最想去哪里？","group":"imagine"},{"id":741,"q":"If you could turn into an animal, what animal do you want to be?","cn":"如果你能变成一种动物，你想变成什么？","group":"imagine"},{"id":742,"q":"What taste do you think you like most?","cn":"你觉得自己最喜欢哪种味道？","group":"favorite"},{"id":743,"q":"In times of fear, how can you be brave?","cn":"感到害怕时，你怎样才能勇敢起来？","group":"opinion"},{"id":744,"q":"If you can go out for fun with your classmates, where do you want to go most?","cn":"如果可以和同学一起出去玩，你最想去哪里？","group":"place"},{"id":745,"q":"Among the rules that your parents set for your study or life, which one do you think is not ok?","cn":"在父母给你的学习或生活定下的规则中，你觉得哪一条不太合适？","group":"opinion"},{"id":746,"q":"If you can name yourself, what name do you want to have most?","cn":"如果能自己取名字，你最想叫什么？","group":"imagine"},{"id":747,"q":"If you could eat only one kind of food for a year, what food would that be?","cn":"如果一整年只能吃一种食物，你会选什么？","group":"imagine"},{"id":748,"q":"What is your favorite sport?","cn":"你最喜欢什么运动？","group":"favorite"},{"id":749,"q":"What do you think is the best merit you have?","tips":["Choose one answer.","Tell a story that shows it in action.","Finish by explaining your choice."],"zh":"你觉得自己最好的优点是什么？讲一件能表现这个优点的事。","ideas":["Recall a compliment and tell the story behind it.","Describe a time this quality helped someone.","Tell us how you got better at it."],"cn":"你觉得自己最大的优点是什么？","coach":["选一个答案。","用一件事来表现它。","最后解释为什么选它。","回想别人夸你的话，讲背后的故事。","说说这个优点怎样帮助了别人。","讲你是怎样越来越擅长的。"]},{"id":750,"q":"Do you want to be a child or an adult?","cn":"你想当小孩还是大人？","group":"choice"},{"id":751,"q":"What benefits does being an adult have?","cn":"当大人有什么好处？","group":"opinion"},{"id":752,"q":"If there is only one color for all your clothes, shoes, and schoolbags, what color would that be?","cn":"如果衣服、鞋子和书包只能用一种颜色，你会选什么颜色？","group":"imagine"},{"id":753,"q":"If you could design a garment, what would you draw on it?","cn":"如果可以设计一件衣服，你会在上面画什么？","group":"imagine"},{"id":754,"q":"Which part of your school do you like most?","cn":"你最喜欢学校的哪个地方？","group":"place"},{"id":755,"q":"Which part of your home do you like most?","cn":"你最喜欢家里的哪个地方？","group":"place"},{"id":756,"q":"What’s your favorite thing to do with your family?","cn":"你最喜欢和家人一起做什么？","group":"favorite"},{"id":757,"q":"If you could decide on the food for tomorrow’s lunch, what would that food be?","cn":"如果由你决定明天的午饭，你想吃什么？","group":"personal"},{"id":758,"q":"Use three words to describe yourself.","cn":"用三个词描述自己。","group":"list"},{"id":759,"q":"What special thing do you want to do during the oncoming Spring Festival?","cn":"即将到来的春节，你想做一件什么特别的事？","group":"personal"},{"id":760,"q":"If you don’t have to go to school on Monday, what do you want to do?","cn":"如果星期一不用上学，你想做什么？","group":"personal"},{"id":761,"q":"What gift do you want to give to your father most?","cn":"你最想送爸爸什么礼物？","group":"gift"},{"id":762,"q":"What gift do you want to give to your mother most?","cn":"你最想送妈妈什么礼物？","group":"gift"},{"id":763,"q":"Who is your favorite teacher at school?","cn":"你最喜欢哪位老师？","group":"person"},{"id":764,"q":"What do you want to do most with your favorite teacher?","cn":"你最想和最喜欢的老师一起做什么？","group":"favorite"},{"id":765,"q":"Who is your favorite classmate?","cn":"你最喜欢哪位同学？","group":"person"},{"id":766,"q":"What do you want to do most with your favorite classmate?","cn":"你最想和最喜欢的同学一起做什么？","group":"favorite"},{"id":767,"q":"If you could fly, where do you want to fly to first?","cn":"如果你会飞，你最想先飞到哪里？","group":"imagine"},{"id":768,"q":"What is your favorite place you have ever been to?","cn":"你去过的地方中，最喜欢哪里？","group":"place"},{"id":769,"q":"Do not do evil because it is small, and do not neglect good because it is small.","tips":["Read both halves slowly.","Pick one school day that fits the saying.","End by connecting your story to both halves."],"zh":"小坏事也不能做，小好事也值得做。想一想，你坚持做过哪件小事，让身边变得更好？","ideas":["Tell how one tiny choice changed someone’s day.","Compare two endings to the same school story.","Show how a little habit grew over a week."],"cn":"勿以恶小而为之，勿以善小而不为。","coach":["慢慢读前后两句。","想想在学校的一天。","结尾照应前后两句。","讲一个小选择怎样改变了别人的一天。","给同一个故事安排两个不同的结局。","讲一周里一个小习惯的变化。"]},{"id":770,"q":"I will learn from people’s good qualities and avoid their bad ones.","tips":["Choose a person you know well.","Tell two short moments about that person.","Finish with a choice you made."],"zh":"学习别人身上的优点，看到别人的缺点时，也想想自己有没有，有就改正。","ideas":["Tell how a classmate became your example.","Describe something you noticed about yourself.","Compare how you acted before and after."],"cn":"择其善者而从之，其不善者而改之。","coach":["选一个熟悉的人。","讲两个和这个人有关的片段。","用自己的选择结尾。","讲一位同学怎样成了你的榜样。","说说你在自己身上发现的问题。","比较自己前后的做法。"]},{"id":771,"q":"When three people walk together, there must be one who can be my teacher.","tips":["Picture yourself with two other people.","Zoom in on one thing someone did.","Go back to the saying in your last line."],"zh":"身边的人都有值得我学的地方。想想你从同学身上学到了什么。","ideas":["Tell us about a classmate who surprised you.","Teach us the skill that someone taught you.","Describe how you used the new skill later."],"cn":"三人行，必有我师焉。","coach":["想象你和另外两个人在一起。","说清一个人做了什么。","最后回到这句名言。","讲一位让你意外的同学。","把别人教你的本领教给大家。","说说后来你怎样用上了新本领。"]},{"id":772,"q":"In friendship, one should be honest and keep promises.","tips":["Choose one moment with a friend.","Tell us what you said and what you did.","Show us how your friend reacted."],"zh":"和朋友相处，要说真话，也要做到自己答应的事。","ideas":["Act out a difficult talk with a friend.","Tell how you kept a promise on a busy day.","Show what happened to the friendship afterward."],"cn":"与朋友相处，要诚实守信。","coach":["选一个和朋友在一起的时刻。","讲你说了什么、做了什么。","描述朋友的反应。","演一段不容易开口的对话。","讲很忙时你是怎么守约的。","说说后来你们的友谊有什么变化。"]},{"id":773,"q":"When you speak to friends, be true to your word.","tips":["Begin with a story of your own.","Let us hear two people speak.","End with what happened the next day."],"zh":"跟朋友交往，说过的话要算数，要做一个让朋友信得过的人。","ideas":["Start with “I promise…” and tell what happened.","Tell the story through your friend’s eyes.","Compare two ways the same promise could end."],"cn":"与朋友交，言而有信。","coach":["从自己的故事说起。","让大家听到两个人的对话。","用第二天的事结尾。","以“我保证……”开头。","从朋友的角度讲故事。","同一个承诺可以有怎样不同的结果？"]},{"id":774,"q":"What you do not wish for yourself, do not do to others.","tips":["Picture two people in the same scene.","Tell the story from both sides.","Finish with one sentence about the saying."],"zh":"自己不喜欢别人对你做的事，也不要对别人做。","ideas":["Tell about a time someone upset you.","Switch roles and describe how each person felt.","Share a rule you now use with friends."],"cn":"己所不欲，勿施于人。","coach":["想象同一件事里的两个人。","从双方的角度来讲。","最后用一句话回应名言。","讲一次别人让你不高兴的经历。","交换角色，说说各自的感受。","分享一条你和朋友相处的原则。"]},{"id":775,"q":"The greatest virtue is to know one’s mistakes and to amend them.","tips":["Start in the middle of a real event.","Tell us what happened next, step by step.","Compare the beginning with the ending."],"zh":"能发现自己的错误并改正，是很可贵的。讲讲你怎样把一件错事改过来。","ideas":["Start with the moment you noticed the mistake.","Show how you fixed the problem step by step.","Tell what you did differently the next time."],"cn":"知错能改，善莫大焉。","coach":["从一件真事的中间讲起。","按顺序说后来发生的事。","比较开始和结尾。","从发现错误那一刻说起。","一步步讲你是怎样补救的。","讲下次遇到同样的事，你做了什么改变。"]},{"id":776,"q":"Look before you leap.","tips":["Choose a moment with a big decision.","Slow down just before the decision.","End with what you would do next time."],"zh":"做事前要先想一想可能的结果，也就是“三思而后行”。","ideas":["Tell about a time you acted too fast.","Pause your story and ask, “What could happen?”","Imagine doing the same thing a second time."],"cn":"三思而后行。","coach":["想想一个重要的决定。","讲到做决定前，放慢速度。","说说下次你会怎么做。","讲一次做事太急的经历。","在故事里停一停，问“接下来会怎样？”","想象同一件事再来一次。"]},{"id":777,"q":"Constant dripping wears away the stone.","tips":["Picture a first day and a last day.","Show one moment from the middle.","Return to the picture in the saying."],"zh":"水滴一直落在石头上，时间久了也能把石头滴穿。每天坚持一点点，就能有进步。","ideas":["Compare your first try with your latest try.","Tell about a day you nearly gave up.","Show how one little step became a habit."],"cn":"水滴石穿。","coach":["想象第一天和最后一天。","挑中间的一个时刻细讲。","最后回到这句话里的画面。","比较第一次和最近一次的尝试。","讲差点放弃的那一天。","讲一件小事怎样变成了习惯。"]},{"id":778,"q":"Keep your word to friends.","tips":["Start with the exact words you said.","Add a moment when things got tricky.","Finish with your friend’s reaction."],"zh":"对朋友要说到做到。讲一件你守信用的小事。","ideas":["Open with the words of a promise.","Describe what made it hard to keep.","Tell how you earned a friend’s trust."],"cn":"对朋友言而有信。","coach":["用自己说过的原话开头。","加一个遇到麻烦的时刻。","用朋友的反应结尾。","以许下的承诺开头。","讲守约时遇到的困难。","讲你如何赢得朋友的信任。"]},{"id":779,"q":"If the Earth could speak","tips":["Decide who is listening.","Stay in character and use “I.”","End with one line you want us to remember."],"zh":"假如地球会说话，它想告诉人类什么？可以把地球当成一个有感情的朋友。","ideas":["Speak as Earth and describe a day in your life.","Write a short message from Earth to children.","Imagine an interview between you and Earth."],"cn":"假如地球会说话。","coach":["先决定谁在听。","进入角色，用“我”来说。","用让人记得住的一句话结尾。","用地球的口吻讲一天的生活。","以地球的身份给小朋友留言。","想象你在采访地球。"]},{"id":780,"q":"Ask more, know more.","tips":["Choose one scene at school or at home.","Let us hear a short conversation.","Show what changed by the end."],"zh":"遇到不懂的事就大胆问。问得越多，学到的也越多。","ideas":["Tell about a question you were shy to ask.","Show how one question led to another.","Explain how an answer helped you later."],"cn":"好问，多识。","coach":["选学校或家里的一个场景。","加一小段对话。","说说最后有什么变化。","讲一个你不好意思问的问题。","说说一个问题怎样引出另一个。","讲一次得到的答案后来怎样帮了你。"]},{"id":781,"q":"Sometimes I wish…","cn":"有时候我希望……","group":"personal"},{"id":782,"q":"I wonder why…","cn":"我想知道为什么……","group":"personal"},{"id":783,"q":"Build Your Own Fairy Tale World","cn":"请你创造一个自己的童话王国。","group":"imagine"},{"id":784,"q":"An interesting dream","cn":"一个有趣的梦。","group":"story"},{"id":785,"q":"My imagined animal friend","cn":"我想象中的动物朋友。","group":"imagine"}],"hard":[769,770,771,772,773,774,775,776,777,778,779,780,68,86,87,118,120,123,430,511,521,527,603,719,74,119,137,213,222,525,688,694,695,712,717,749],"extra":[{"id":"extra1","q":"“Actions speak louder than words.” Do you agree?","tips":["Pick a side.","Describe a scene with two people.","Use the last line to explain your choice."],"zh":"“行动比语言更有说服力。”一个人做了什么，往往比说了什么更能说明问题。你同意吗？","ideas":["Compare a promise with what happened later.","Tell a story where no one had to say a word.","Think of a time words really mattered too."],"cn":"“行动胜于言语。”你同意吗？","coach":["选一个立场。","讲两个人之间的一个场景。","最后解释自己的选择。","比较承诺和后来的结果。","讲一个没人开口的故事。","想一想话语也很重要的时候。"]},{"id":"extra2","q":"“A journey of a thousand miles begins with a single step.” Tell a story that fits this saying.","tips":["Choose a story with a clear beginning.","Show us one hard moment in the middle.","Link the ending to the saying."],"zh":"“千里之行，始于足下。”再大的目标，也要从迈出第一步开始。","ideas":["Describe a big goal you once had.","Zoom in on the very first thing you tried.","Compare the first step with where you are now."],"cn":"“千里之行，始于足下。”讲一个符合这句话的故事。","coach":["选一个开头清楚的故事。","讲中间遇到的一个困难。","把结尾和名言连起来。","说出一个大目标。","细讲最初的一次尝试。","比较起点和现在。"]},{"id":"extra3","q":"“Many hands make light work.” When have you seen this happen?","tips":["Picture a place you know well.","Say who was there and what each person did.","Finish with the result."],"zh":"“人多力量大。”大家一起分担，难做的事也会变得轻松。你遇到过这样的事吗？","ideas":["Describe the job before anyone helped.","Give each helper a different part in the story.","Compare the time it took alone and together."],"cn":"“众人拾柴火焰高。”你什么时候见过这样的事？","coach":["想象一个熟悉的地方。","说清谁在场，各做了什么。","用结果结尾。","描述没人帮忙时的任务。","讲每个人负责的部分。","比较一个人和大家一起花的时间。"]},{"id":"extra4","q":"“Every cloud has a silver lining.” Tell us about a time this felt true.","tips":["Start with a day you remember.","Pause just before the story changes.","Use the saying in your closing line."],"zh":"“乌云也有银边。”不顺心的事里，也可能藏着让人高兴的地方。","ideas":["Tell about a plan that went wrong.","Save a pleasant surprise for the last scene.","Compare how you felt at first and later."],"cn":"“乌云也有银边。”说一说你什么时候觉得这句话很有道理。","coach":["从难忘的一天说起。","故事转折前停一停。","结尾再说一次名言。","讲一个出错的计划。","把惊喜留到最后。","比较开始和后来的心情。"]},{"id":"extra5","q":"“Don’t judge a book by its cover.” What story comes to mind?","tips":["Start with what you noticed first.","Save one detail for a surprise.","End with what you think now."],"zh":"“不能只看封面来判断一本书。”也就是说，不要只凭外表判断人或事。","ideas":["Tell about a first impression that changed.","Hide an important detail until the end.","Describe what you learned by looking closer."],"cn":"“不要只看封面来判断一本书。”这句话让你想起了什么故事？","coach":["先说第一眼看到的。","留一个意外的细节。","用现在的想法结尾。","讲一次第一印象的变化。","最后才揭开关键细节。","说说仔细了解后的发现。"]},{"id":"extra6","q":"“Two heads are better than one.” Is that always true?","tips":["Start with your opinion.","Tell us about one time you tried it.","Think about a time it might be different."],"zh":"“两个人一起想办法，比一个人想更好。”每次都是这样吗？","ideas":["Tell about solving a puzzle with a friend.","Think of a job you would rather do alone.","Give one example for each side, then decide."],"cn":"“两个人想办法比一个人好。”总是这样吗？","coach":["先说看法。","讲一次亲身尝试。","想想另一种情况。","讲和朋友一起解谜的经历。","想一件更想自己做的事。","正反各举一例，再做选择。"]},{"id":"extra7","q":"“Where there’s a will, there’s a way.” Tell us about a time you felt this way.","tips":["Name the place and the people.","Describe the hardest moment slowly.","Connect the last scene to the saying."],"zh":"“有志者，事竟成。”有决心，遇到困难也能努力想出办法。","ideas":["Choose a time you really wanted something.","Tell us about two different things you tried.","Share what kept you going."],"cn":"“有志者，事竟成。”说说你什么时候有过这样的感受。","coach":["介绍地点和人物。","慢慢讲最难的时刻。","把结尾和名言连起来。","讲你很想做到的一件事。","说说你试过的两种办法。","分享坚持下去的原因。"]},{"id":"extra8","q":"“Better late than never.” Do you agree?","tips":["Answer in one sentence.","Choose a story from home or school.","Explain how the story supports your answer."],"zh":"“迟做总比不做好。”即使已经晚了，做这件事还有用吗？","ideas":["Tell about something you finally finished.","Imagine what would happen if you never tried.","Think of a time when being late really mattered."],"cn":"“迟做总比不做好。”你同意吗？","coach":["一句话回答。","选家里或学校的故事。","用故事支持答案。","讲一件你终于做完的事。","想象从来没试过的结果。","想想迟到影响很大的一次经历。"]},{"id":"extra9","q":"“The early bird catches the worm.” Does this saying fit your life?","tips":["Choose a day you can picture.","Tell us what happened in order.","Finish by answering the question again."],"zh":"“早起的鸟儿有虫吃。”早一点行动，可能就会得到机会。这句话适合你吗？","ideas":["Describe a morning when you got an early start.","Compare two people who started at different times.","Tell us if the saying works for you and why."],"cn":"“早起的鸟儿有虫吃。”这句话符合你的生活吗？","coach":["选一个记得清楚的日子。","按顺序讲。","最后再次回答问题。","描述一次早早行动的经历。","比较开始时间不同的两个人。","说说这句话是否适合你。"]},{"id":"extra10","q":"“Practice makes perfect.” Can you think of a time you disagreed with this saying?","tips":["Say what you think.","Describe something you have tried.","Use a detail from your story as a reason."],"zh":"“熟能生巧。”多练习会让人进步。你有没有觉得只靠练习还不够的时候？","ideas":["Describe a skill you practiced many times.","Tell us what happened when you tried a new way.","Think about whether anything can be perfect."],"cn":"“熟能生巧。”你有没有不太同意这句话的时候？","coach":["说出想法。","描述一次尝试。","用故事细节作理由。","想一项练过许多次的本领。","讲改变方法后发生了什么。","想想有没有完全完美的事。"]},{"id":"extra11","q":"“One kind word can warm three winter months.” What story would you tell about this saying?","tips":["Choose two people for your story.","Let us hear one line of dialogue.","Describe the last scene in a few words."],"zh":"“良言一句三冬暖。”一句温暖的话，能让人开心很久。","ideas":["Repeat a kind sentence you still remember.","Describe a person before and after hearing it.","Tell us who you would say those words to now."],"cn":"“良言一句三冬暖。”你会用什么故事来讲这句话？","coach":["选两个人物。","说一句当时的对话。","简短描述最后的场景。","说一句你还记得的暖心话。","描述听到这句话前后的变化。","说说你现在想对谁说这句话。"]},{"id":"extra12","q":"“A picture is worth a thousand words.” Do you agree?","tips":["Choose one example.","Describe two details we can imagine.","Use those details to support your opinion."],"zh":"“一图胜千言。”有时一张图比说很多话更能让人明白。你同意吗？","ideas":["Describe a photo without showing it.","Compare a drawing with written directions.","Share something a picture cannot explain."],"cn":"“一图胜千言。”你同意吗？","coach":["选一个例子。","描述两个能让人想象出来的细节。","用细节支持观点。","不展示照片，试着描述它。","比较图画和文字说明。","说说图片解释不了的事。"]},{"id":"extra13","q":"“Small seeds grow into big trees.” How could this saying fit a story about school?","tips":["Pick one main character.","Tell the story in three short scenes.","Echo the saying in your final line."],"zh":"“小种子能长成大树。”小小的开始也可能有很大的变化。学校里发生过这样的故事吗？","ideas":["Tell about a school project that grew.","Compare the first and last days of school.","Imagine a tiny idea spreading through your class."],"cn":"“小种子长成大树。”你能用学校里的一个故事来讲这句话吗？","coach":["选一位主角。","分三个小场景讲。","结尾呼应名言。","讲越办越大的学校活动。","比较开学第一天和最后一天。","想象一个小点子传遍全班。"]},{"id":"extra14","q":"“A friend in need is a friend indeed.” Tell a story that fits.","tips":["Set the scene in one sentence.","Let the audience hear both voices.","Connect the ending to the saying."],"zh":"“患难见真情。”在你有困难时愿意帮忙的人，是真正的朋友。","ideas":["Begin at the moment a problem appeared.","Tell the story from the helper’s side.","End with something you would say to your friend."],"cn":"“患难见真情。”请讲一个符合这句话的故事。","coach":["用一句话交代背景。","让大家听到两个人的声音。","用名言回应结局。","从遇到困难的时刻开始。","从帮助别人的一方来讲。","用一句想对朋友说的话结尾。"]},{"id":"extra15","q":"When was the last time you had butterflies in your stomach?","tips":["Decide where to start your story.","Describe what you heard and saw.","Tell us how the moment ended."],"zh":"这里的“肚子里有蝴蝶”是形容心里紧张、忐忑。你上次有这种感觉是什么时候？","ideas":["Start just before a big event.","Describe how your body felt.","Tell how your feelings changed afterward."],"cn":"你上一次紧张得心里七上八下是什么时候？","coach":["选好故事的起点。","描述你听到和看到的事。","讲事情怎样结束。","从大事发生前讲起。","描述身体的感觉。","讲后来心情的变化。"]},{"id":"extra16","q":"Tell us about a time someone went the extra mile for you.","tips":["Choose one person and one day.","Describe what happened in detail.","Finish with what you would say to them."],"zh":"“多走一英里”指有人为你多做了一些本来不用做的事。讲讲那一次。","ideas":["Describe what you expected to happen.","Tell us what the person did that surprised you.","Imagine how you could thank them."],"cn":"请说说别人曾经为你多做了一份努力的经历。","coach":["选一个人和一天。","详细讲事情的经过。","最后说说想对那个人说的话。","说说原先的期待。","说出对方让你意外的举动。","想想怎样感谢对方。"]},{"id":"extra17","q":"Have you ever had a change of heart? Tell us what happened.","tips":["Start with your first thought.","Share one important moment.","Compare the beginning and the end."],"zh":"“改变了心意”指原来的想法或决定变了。你有过这样的经历吗？","ideas":["Open with your first decision.","Tell us what made you think again.","Compare your reasons before and after."],"cn":"你改变过心意吗？说说发生了什么。","coach":["从最初的想法开始。","分享一个重要时刻。","比较开始和结尾。","说出最初的决定。","讲什么让你重新考虑。","比较前后两次的理由。"]},{"id":"extra18","q":"What is something you can do in the blink of an eye?","tips":["Choose one answer.","Take us through a real example.","End with a reason you chose it."],"zh":"“一眨眼的工夫”指非常短的时间。什么事你一下子就能做好？","ideas":["Describe how you learned to do it.","Slow the action down and name each tiny step.","Compare how long it took then and now."],"cn":"你能在一眨眼的工夫做成什么事？","coach":["选一个答案。","带大家看一个真实例子。","用选择的原因收尾。","描述你怎样学会它。","把动作放慢，分成小步骤。","比较以前和现在花的时间。"]},{"id":"extra19","q":"Who brings out the best in you? How do they do it?","tips":["Name one person.","Tell us what they said or did.","Make sure you answer both parts."],"zh":"谁能让你表现出自己最好的一面？这个人是怎么做到的？","ideas":["Describe what you do together.","Repeat the words this person often says.","Show how you act when they are nearby."],"cn":"谁能让你表现出自己最好的一面？对方是怎么做到的？","coach":["说出一个人。","讲对方说过或做过的事。","两个问题都要回答。","介绍你们一起做的事。","说一句对方常说的话。","讲这个人在场时你的表现。"]},{"id":"extra20","q":"When did you last step out of your comfort zone?","tips":["Choose a moment from your own life.","Describe one detail about how you felt.","Finish with what you would do next time."],"zh":"“走出舒适区”指尝试一件不熟悉、让你有点紧张的事。你上次是什么时候这样做的？","ideas":["Tell why you decided to try.","Show the moment you almost changed your mind.","Say whether you would try it again."],"cn":"你上一次走出舒适区是什么时候？","coach":["选一次亲身经历。","描述一个感受上的细节。","说说下次会怎么做。","解释为什么想尝试。","讲差点改变主意的时刻。","说说还愿不愿意再试。"]},{"id":"extra21","q":"What is one thing you take for granted?","tips":["Choose just one answer.","Show us a normal day in a few words.","Explain why you picked this example."],"zh":"什么东西你平时觉得理所当然，很少想到它有多重要？","ideas":["Imagine a day without it.","Describe who makes it possible for you.","Tell us when you first noticed its value."],"cn":"有什么事是你平时觉得理所当然的？","coach":["只选一件事。","简短描绘普通的一天。","解释选择的原因。","想象没有它的一天。","说说是谁让你拥有它。","讲第一次发现它的价值。"]},{"id":"extra22","q":"If you could turn back the clock for one day, which day would you choose? Why?","tips":["Name one day.","Choose one moment to describe closely.","Explain what makes your choice special."],"zh":"如果时间能倒流一天，你最想回到哪一天？为什么？","ideas":["Choose a moment you want to enjoy again.","Tell us one thing you would do differently.","Describe someone you would like to see again."],"cn":"如果时光可以倒流一天，你想回到哪一天？为什么？","coach":["选一天。","细讲其中一个时刻。","解释这天的特别之处。","选一个想重温的时刻。","说一件你会换种做法的事。","描述想再见一次的人。"]},{"id":"extra23","q":"Who has a heart of gold? Tell us about that person.","tips":["Choose someone you know.","Tell a story about something they did.","Return to the words in the question."],"zh":"“有一颗金子般的心”指一个人心地特别善良。你想介绍谁？","ideas":["Tell about a quiet act of kindness.","Describe what this person does when no one sees.","Share how you felt after they helped you."],"cn":"谁有一颗金子般的心？请介绍一下这个人。","coach":["选一个认识的人。","讲对方做过的一件事。","回到题目中的说法。","讲一件默默做的好事。","描述没人在看时这个人的做法。","讲受到帮助后的感觉。"]},{"id":"extra24","q":"Tell us about a time you had to think on your feet.","tips":["Start right in the action.","Tell us what you were thinking.","Show us what happened next."],"zh":"“临场想办法”指突然遇到事情时，马上想出怎样应对。讲讲那一次。","ideas":["Begin with a surprise or a sudden problem.","Let us hear your thoughts in that moment.","Describe what happened after your quick decision."],"cn":"请讲讲一次你需要随机应变的经历。","coach":["直接从动作开始。","讲当时你在想什么。","展示接下来的结果。","从突发的麻烦讲起。","说出当时心里的声音。","描述迅速决定后发生的事。"]},{"id":"extra25","q":"If your class needed someone to break the ice, what would you do?","tips":["Imagine who is in the room.","Say your first line out loud.","Describe what you think happens next."],"zh":"“打破冷场”指让原本拘谨、安静的大家放松下来，开始交流。你会怎么做？","ideas":["Show us how the room feels at first.","Try out your opening words on the audience.","Describe how you would include a quiet classmate."],"cn":"如果班里需要有人打破冷场，你会怎么做？","coach":["想象谁在场。","大声说出你的第一句话。","描述接下来可能发生的事。","先描绘教室里的气氛。","把开场白说给大家听。","想想怎样邀请安静的同学参加。"]},{"id":"extra26","q":"What is a little thing that makes a big difference in your day?","tips":["Choose one detail.","Describe a day with it and a day without it.","Finish with your reason."],"zh":"哪件小事能给你的一天带来很大的变化？","ideas":["Begin with a tiny detail from your morning.","Tell how it changed the next two things you did.","Compare two days with different beginnings."],"cn":"哪一件小事会让你的一天大不一样？","coach":["选一个细节。","分别描述有它和没它的一天。","最后给出理由。","从早上的小细节开始。","说说对接下来两件事的影响。","比较开头不同的两天。"]},{"id":"extra27","q":"You are the last leaf on a tree. What would you say to the wind?","tips":["Choose a voice for your character.","Speak directly to the wind.","End with one line the wind might say back."],"zh":"你是树上最后一片叶子。你想对风说什么？","ideas":["Ask the wind for a favor.","Explain what you can see from the tree.","Give the wind a voice and act out a conversation."],"cn":"你是树上最后一片叶子。你会对风说什么？","coach":["给角色选一种声音。","直接对风说话。","用风可能说的话结尾。","请风帮一个忙。","描述从树上看到的东西。","演一段和风的对话。"]},{"id":"extra28","q":"Your school bell has lost its voice. How will you help it?","tips":["Start with the moment you find out.","Describe two things you try.","Tell us what happens at the end of the day."],"zh":"学校的铃铛突然“失声”了，响不起来。你会怎么帮它？","ideas":["Tell how the class discovers the problem.","Invent a different way to tell everyone the time.","Let the bell explain what happened."],"cn":"学校的铃铛失声了。你会怎样帮助它？","coach":["从发现问题时讲起。","说说你试过的两个办法。","讲一天结束时的结果。","讲同学们如何发现问题。","发明一种报时的新方法。","让铃铛自己解释发生了什么。"]},{"id":"extra29","q":"Imagine your shadow gets a day off. What does it do without you?","tips":["Pick a place for the adventure.","Give your character a surprise.","Bring the story back to you at the end."],"zh":"如果你的影子放一天假，不跟着你了，它会去做什么？","ideas":["Follow your shadow on a secret trip.","Compare your day with your shadow’s day.","Tell what it says when it comes home."],"cn":"假如你的影子放一天假，离开你以后，它会去做什么？","coach":["选一个冒险地点。","让主角遇到意外。","结尾回到自己身上。","跟随影子去秘密旅行。","比较你和影子的一天。","讲影子回家时说的话。"]},{"id":"extra30","q":"You are a pencil. Convince a child to pick you instead of a tablet.","tips":["Speak directly to the child.","Give two reasons with examples.","End with a short request."],"zh":"你是一支铅笔。说服一个孩子选你，而不选平板电脑。","ideas":["Speak as a pencil in a shop.","Show one thing you can do especially well.","Answer a reason the child might prefer a tablet."],"cn":"你是一支铅笔。说服一个孩子选你，不选平板电脑。","coach":["直接对孩子说话。","给两个理由并举例。","用一个简短请求结尾。","扮演商店里的一支铅笔。","展示一件你特别擅长的事。","回应孩子选择平板电脑的理由。"]},{"id":"extra31","q":"If the moon sent you a letter, what would it say? How would you reply?","tips":["Choose a reason for the letter.","Give each speaker a different voice.","Finish with the last line of your reply."],"zh":"如果月亮给你写了一封信，信里会说什么？你会怎样回信？","ideas":["Give the moon a question about Earth.","Describe the same night from two places.","Read both letters in different voices."],"cn":"如果月亮给你写信，信上会说什么？你会怎样回信？","coach":["给来信想一个原因。","让两个角色声音不同。","用回信的最后一句话收尾。","让月亮问一个关于地球的问题。","从两个地方描述同一个夜晚。","用两种声音读出两封信。"]},{"id":"extra32","q":"You are the smallest player on a team. Convince the coach to put you in the game.","tips":["Choose the game first.","Show one moment that supports your case.","Ask the coach for a decision."],"zh":"你是队里个子最小的队员。怎样说服教练让你上场？","ideas":["Start by asking the coach for a chance.","Tell about one moment from practice.","Explain how your skills could help the team."],"cn":"你是队里个子最小的队员。说服教练让你上场。","coach":["先选一项运动。","用一个片段证明你的能力。","请教练作决定。","先向教练争取一次机会。","讲一次练习中的表现。","解释自己的本领怎样帮助全队。"]},{"id":"extra33","q":"If laughter had a color and a shape, what would it look like? Why?","tips":["Close your eyes and picture it.","Describe two details slowly.","Use a memory to explain your choices."],"zh":"如果笑声有颜色和形状，你觉得它会是什么样子？为什么？","ideas":["Picture the laugh of someone you know.","Compare two different kinds of laughter.","Describe how your shape moves as the laugh grows."],"cn":"如果笑声有颜色和形状，它会是什么样？为什么？","coach":["闭眼想象。","慢慢说出两个细节。","用一段回忆解释选择。","想象一位熟人的笑声。","比较两种笑声。","描述大笑时形状怎样变化。"]},{"id":"extra34","q":"Make up a story using all five clues: a red mitten, a bridge, a whisper, a key, and midnight.","tips":["Choose the main character.","Put the clues in an order that works.","Check all five before you finish."],"zh":"用红手套、桥、低语声、钥匙和午夜这五个线索编故事。","ideas":["Open with a mysterious sound.","Make one clue help solve a problem.","Start at midnight and explain how you got there."],"cn":"请用红手套、桥、低语声、钥匙和午夜这五个线索编故事。","coach":["选一位主角。","把线索按顺序排好。","结尾前检查五个线索。","从神秘的声音开头。","用一个线索解决问题。","从午夜开始倒着讲。"]},{"id":"extra35","q":"A visitor from another planet asks, “What is a birthday?” What would you say?","tips":["Talk to your visitor directly.","Take them through one example.","Imagine and answer one more question."],"zh":"外星人问你“生日是什么”，你怎样解释，才能让它听懂？","ideas":["Explain it with a simple story from your life.","Take the visitor to an imaginary party.","Let the visitor ask you one more question."],"cn":"一位外星访客问你：“生日是什么？”你会怎样回答？","coach":["直接对访客说。","一步步讲一个例子。","再想一个问题并回答。","用自己的小故事说明。","带访客参加想象中的派对。","让访客再问一个问题。"]},{"id":"extra36","q":"Your backpack can keep only one memory from this school year. Which one should it keep?","tips":["Choose one scene.","Tell us what you saw and heard.","End with why this scene matters."],"zh":"书包只能留住这学年的一段回忆。你想让它留下哪一段？","ideas":["Tell the memory from your backpack’s view.","Describe a school day you never want to forget.","Explain why you chose this memory over another."],"cn":"你的书包只能留住这学年的一段回忆。应该留下哪一段？","coach":["选一个场景。","说说看到和听到的事。","讲为什么这个场景重要。","从书包的角度讲。","讲一个不想忘记的上学日。","说说为什么留下这段回忆。"]},{"id":"extra37","q":"If you could put one feeling in a bottle, which feeling would you choose? When would you open it?","tips":["Make one clear choice.","Describe the moment in a short story.","Check both questions before you finish."],"zh":"如果能把一种感受装进瓶子里，你会选哪一种？什么时候打开瓶子？","ideas":["Describe the moment you fill the bottle.","Tell why you save it for a special day.","Show what changes when you open it."],"cn":"如果你能把一种感受装进瓶子，你会选哪一种？什么时候打开？","coach":["作一个明确的选择。","用一个小故事描绘它。","检查两个问题都答了吗。","描述装满瓶子的时刻。","解释为什么要留到特别的日子。","讲打开瓶子后的变化。"]},{"id":"extra38","q":"Tomorrow, everyone in your class will wake up the size of a thumb. How will you get through the school day?","tips":["Choose one part of the school day.","Make one thing go wrong.","Show how your story ends."],"zh":"明天全班同学醒来都变得只有拇指那么大。你们怎么度过这一天？","ideas":["Describe the classroom from down low.","Invent a way to use one giant school supply.","Show how classmates help each other."],"cn":"明天全班同学醒来都变得和拇指一样大。你们怎么度过这一天？","coach":["选学校生活的一个片段。","让一件事出点问题。","说说故事的结局。","从低处描述教室。","想办法使用巨大的学习用品。","表现同学怎样互相帮助。"]},{"id":"extra39","q":"Can a person be brave and scared at the same time?","tips":["Tell us what you think.","Use one scene with a clear choice.","Explain how it answers the question."],"zh":"一个人能不能一边害怕，一边很勇敢？","ideas":["Describe what someone feels and what they do.","Tell us about a moment when you had a choice.","Compare two people facing the same fear."],"cn":"一个人能同时感到勇敢和害怕吗？","coach":["说出你的观点。","讲一个需要选择的场景。","解释它怎样回答题目。","描述心里的感觉和做出的行动。","讲一次你需要作决定的经历。","比较面对同一种恐惧的两个人。"]},{"id":"extra40","q":"Is it more important to finish first or to finish together?","tips":["Choose one side.","Describe a situation where it matters.","Give the other side one sentence too."],"zh":"第一个完成和大家一起完成，哪一个更重要？","ideas":["Imagine a race or a team project.","Explain how your choice affects someone else.","Show when your answer might change."],"cn":"第一个完成和一起完成，哪个更重要？","coach":["选择一方。","描述一个重要的场景。","也为另一方说一句话。","想象一场比赛或小组任务。","说说选择会怎样影响别人。","想想什么情况下你会改变答案。"]},{"id":"extra41","q":"Should the person who makes a rule have to follow it too? Why?","tips":["Choose a rule you know.","Give an example with two people.","End with your reason."],"zh":"定规则的人也应该遵守自己定的规则吗？为什么？","ideas":["Use a rule from your home or classroom.","Imagine what happens if one person gets a special pass.","Explain how you would keep things fair."],"cn":"定规则的人也应该遵守这条规则吗？为什么？","coach":["选一条熟悉的规则。","举一个和两个人有关的例子。","用理由结尾。","选家里或教室里的规则。","想象一人可以例外时的情景。","解释怎样才能公平。"]},{"id":"extra42","q":"If two friends both want to be the leader, how should they decide?","tips":["Give each friend a voice.","Explain your plan in order.","Tell us how each friend might react."],"zh":"两个朋友都想当队长，他们该怎么决定由谁来当？","ideas":["Let each friend explain why they want the job.","Describe one way to make a fair choice.","Imagine how the friends will work together later."],"cn":"如果两个朋友都想当队长，他们该怎么决定？","coach":["让两个朋友都开口。","按顺序说出办法。","想象两个人会怎样回应。","让两人各自说想当队长的原因。","介绍一种公平的选择方法。","想象两人以后怎样合作。"]},{"id":"extra43","q":"Can losing a game ever feel like winning? Why or why not?","tips":["Say what you think.","Choose one game and one moment.","Link the moment to your opinion."],"zh":"输了一场比赛，有没有可能心里却觉得自己赢了？为什么？","ideas":["Describe what the scoreboard showed.","Tell us what mattered to you during the game.","Compare how you felt before and after."],"cn":"输掉一场比赛，也可能觉得自己赢了吗？为什么？","coach":["说出你的想法。","选一场比赛里的一个时刻。","把这个时刻和观点连起来。","描述记分牌上的比分。","说说比赛中最重要的事情。","比较赛前赛后的感受。"]},{"id":"extra44","q":"Which is harder, saying “I’m sorry” or saying “I forgive you”? Why?","tips":["Pick one answer.","Tell one story from two points of view.","Compare the two choices at the end."],"zh":"说“对不起”和说“我原谅你”，哪一句更难说出口？为什么？","ideas":["Tell the same story from both sides.","Act out the moment before each person speaks.","Choose the harder line and explain why."],"cn":"说“对不起”和说“我原谅你”，哪一句更难？为什么？","coach":["选一个答案。","用两个角度讲同一件事。","最后比较两个选择。","从双方的角度讲故事。","演出两个人开口前的那一刻。","选更难的一句，说明理由。"]},{"id":"extra45","q":"Should everyone get the same prize on sports day?","tips":["Start with your choice.","Give one reason and one example.","Imagine what someone else might say."],"zh":"运动会上，大家都应该得到一样的奖品吗？","ideas":["Speak as someone who trained for weeks.","Speak as someone trying a sport for the first time.","Design a prize rule and explain your choice."],"cn":"运动会上，每个人都应该拿到一样的奖品吗？","coach":["先作选择。","给一个理由和一个例子。","想象别人的意见。","从练习了好几周的人的角度讲。","从第一次参加的人的角度讲。","设计自己的发奖规则并说明原因。"]},{"id":"extra46","q":"If you could give your future self one question to answer, what would you ask?","tips":["Picture yourself at a certain age.","Say the exact question out loud.","Explain why you chose it."],"zh":"如果能问未来的自己一个问题，你会问什么？","ideas":["Choose how old your future self is.","Ask about something you wonder about today.","Imagine how the answer might change your plans."],"cn":"如果你能让未来的自己回答一个问题，你会问什么？","coach":["想象某个年龄的自己。","完整说出你的问题。","解释为什么想问它。","选定未来的年龄。","问一件今天很好奇的事。","想一想答案可能怎样改变计划。"]},{"id":"extra47","q":"What can a child teach an adult that a book cannot?","tips":["Choose one idea.","Tell us about a child and an adult.","Compare the two ways of learning."],"zh":"有什么是孩子能教给大人，而书本教不了的？","ideas":["Tell about a time an adult learned from a child.","Show how you would teach it in person.","Explain what a page in a book would miss."],"cn":"有什么是孩子能教给大人，而书本教不了的？","coach":["选一个想法。","讲一个孩子和一个大人的事。","比较两种学习方式。","讲一次大人向孩子学习的故事。","演示当面怎么教。","说说书本里少了什么。"]},{"id":"extra48","q":"Would you rather be the first to try something or the last to give up? Why?","tips":["Choose one side first.","Show us a time when you made a choice.","Use your story to explain your reason."],"zh":"你更想成为第一个去尝试的人，还是最能坚持到最后的人？为什么？","ideas":["Describe how it feels to go first.","Tell about a time you kept trying.","Put both people in one story and choose a role."],"cn":"你想当第一个尝试的人，还是最后一个放弃的人？为什么？","coach":["先选一方。","讲一次亲身选择。","用故事解释原因。","描述第一个尝试的感受。","讲一次你一直坚持的经历。","把两人放进同一个故事，再选角色。"]},{"id":"extra49","q":"If a new student could take home just one story about your class, which story would you choose?","tips":["Set the scene quickly.","Choose a detail that stands out.","Say why you want that story remembered."],"zh":"如果新同学只能带回家一个关于你们班的故事，你会选哪一个？","ideas":["Choose a story that shows what your class is like.","Tell it as if the new student were listening.","Explain what you want their family to remember."],"cn":"如果新同学只能带回家一个关于你们班的故事，你会选哪一个？","coach":["简短交代背景。","选一个特别的细节。","说明为什么想让人记住这个故事。","用故事表现班级的特点。","假装新同学就在听。","解释希望新同学的家人记住什么。"]},{"id":"extra50","q":"What would you like people to remember about you after you leave a room?","tips":["Choose one thing.","Describe a moment that shows it.","End with what someone might say."],"zh":"你离开房间后，希望别人记住你哪一点？","ideas":["Imagine what someone says after you leave.","Tell about a small action that shows who you are.","Explain why that memory matters to you."],"cn":"你离开房间后，希望别人记住你什么？","coach":["选一件事。","描述能表现它的一个时刻。","用别人可能说的话结尾。","想象你走后有人说的话。","讲一个能表现你的小举动。","解释这份回忆为什么重要。"]}],"groups":{"personal":{"tips":["Answer in one clear sentence.","Choose one detail we can picture.","Add a reason or a short story."],"ideas":["Start with an everyday example.","Use one sentence someone said.","Tell us what makes your answer special."],"coach":["先用一句话回答。","挑一个有画面感的细节。","加一个理由或小故事。","从一个生活中的例子开始。","引用一个人说过的话。","解释自己的答案特别在哪里。"]},"opinion":{"tips":["Decide what you think.","Choose your strongest reason.","Give a real example."],"ideas":["Tell a story that supports your view.","Compare two different opinions.","Imagine what would change if everyone agreed."],"coach":["先想清自己的观点。","选一个最有说服力的理由。","举一个真实的例子。","用一件事支持你的想法。","比较两种不同的意见。","想象大家都同意时会有什么变化。"]},"choice":{"tips":["Name your choice first.","Give a reason that matters to you.","Compare it with another choice."],"ideas":["Tell about a time you chose between two things.","Describe one thing you like about each option.","Imagine spending a day with your choice."],"coach":["先说出你的选择。","给出一个对你重要的理由。","和另一种选择比较。","讲一次你在两者间做选择的经历。","说说每个选项各有什么好处。","想象按自己的选择度过一天。"]},"favorite":{"tips":["Say which one you like.","Describe one special detail.","Explain why it matters to you."],"ideas":["Tell how you first found it.","Share your favorite memory of it.","Describe it to someone who knows nothing about it."],"coach":["先说最喜欢哪一个。","描述一个特别的细节。","解释为什么它对你重要。","讲最初是怎么接触到它的。","分享最喜欢的一段回忆。","把它介绍给从来不了解它的人。"]},"person":{"tips":["Introduce one person.","Share something they do or say.","Explain what you think of them."],"ideas":["Tell a story you remember about them.","Describe a moment you spent together.","Show what makes this person different."],"coach":["先介绍一个人。","分享这个人常说的话或做的事。","说说你怎么看这个人。","讲一件你记得的事。","描述一起度过的一个时刻。","说说这个人和别人有什么不同。"]},"story":{"tips":["Set the scene in a few words.","Tell the events in order.","End with a thought or feeling."],"ideas":["Begin with a surprising line of dialogue.","Describe one moment in slow motion.","Compare how you felt at the start and end."],"coach":["简单交代故事背景。","按顺序讲事情的经过。","用一个想法或感受结尾。","用一句出人意料的对话开头。","像慢动作一样细说一个时刻。","比较开始和结束时的心情。"]},"imagine":{"tips":["Picture yourself in the scene.","Say what you would do first.","Imagine what would happen next."],"ideas":["Start with “Imagine waking up…”","Describe one amazing change in an ordinary day.","Let someone in your story ask you a question."],"coach":["想象自己就在场景里。","说说你会先做什么。","想象接下来会发生什么。","用“想象一下，一觉醒来……”开头。","讲平凡一天里出现的惊奇变化。","让故事里的人问你一个问题。"]},"problem":{"tips":["Describe the problem briefly.","Say what you could do first.","Explain what you hope happens."],"ideas":["Explain the choices you see.","Show what you would say to someone who can help.","Compare two possible endings."],"coach":["简短描述问题。","说说你可以先做什么。","解释你希望得到的结果。","讲讲有哪些办法可选。","说出你会怎样向能帮忙的人开口。","比较两种可能的结果。"]},"safety":{"tips":["Imagine the scene from a safe place.","Think of a trusted adult.","Explain your first safe choice."],"ideas":["Name someone you could ask for help.","Explain which danger you would avoid.","Practice the words you would use to ask for help."],"coach":["从安全的地方想象这个场景。","想想可以信任的大人。","说出你首先会做的安全选择。","说出你可以向谁求助。","解释你会避开什么危险。","练习怎样开口求助。"]},"how":{"tips":["Say what you want to do.","Plan the steps in order.","Explain why the steps help."],"ideas":["Talk us through one real example.","Use “first,” “next,” and “finally.”","Describe how you would know it worked."],"coach":["说出你想做的事。","按顺序安排步骤。","解释这样做有什么帮助。","用一个真实例子讲解。","用“首先、接着、最后”来讲。","说说怎样知道这个方法有效。"]},"routine":{"tips":["Tell us when and where.","Describe what you usually do.","Add a detail from one day."],"ideas":["Walk us through a typical day.","Compare a normal day with a special one.","Describe who joins you and what happens."],"coach":["交代时间和地点。","讲你通常怎样做。","加上某天的一个细节。","带大家了解你平常的一天。","比较平常和特别的一天。","描述谁和你一起，发生了什么。"]},"list":{"tips":["Count how many parts you need.","Give each part a clear sentence.","Check that you covered every part."],"ideas":["Use your fingers to keep track.","Connect the parts with a short story.","Use a different example for each part."],"coach":["数一数要回答几个部分。","每个部分用一句清楚的话来说。","检查各部分有没有遗漏。","用手指记住顺序。","用一段小故事串起各部分。","每个部分举不同的例子。"]},"describe":{"tips":["Start with the big picture.","Pick two details you notice.","Tell us what you find special."],"ideas":["Imagine giving a short tour.","Describe what you can see or hear.","Compare it with something we know."],"coach":["先说整体印象。","挑两个你注意到的细节。","说说你觉得特别的地方。","想象自己在带大家参观。","讲你看到或听到的东西。","和大家熟悉的事物比较。"]},"future":{"tips":["Describe what you hope for.","Give your reason.","Say how you might get there."],"ideas":["Imagine one day in your future.","Tell us who inspired your idea.","Share a small first step."],"coach":["描述你期待的事。","说出原因。","说说你打算怎样做到。","想象未来的一天。","说说谁给了你启发。","分享迈出的第一小步。"]},"role":{"tips":["Decide who is speaking.","Picture your listener.","Say the words directly to them."],"ideas":["Try two different voices.","Give the listener a reason to agree.","Imagine what the listener might say back."],"coach":["先想好是谁在说话。","想象听你说的人。","直接对这个人说。","试试两种不同的声音。","给对方一个同意的理由。","想一想对方会怎么回答。"]},"privacy":{"tips":["Choose a detail you feel comfortable sharing.","You can invent a character.","Keep private details to yourself."],"ideas":["Tell a made-up story.","Describe a feeling without naming anyone.","Tell us who a character could ask for help."],"coach":["选一个你愿意分享的细节。","可以虚构一个角色。","不需要说出自己的隐私。","讲一个编出来的小故事。","不提姓名，只描述感受。","说说故事中的人物可以找谁帮忙。"]},"feeling":{"tips":["Name the feeling.","Choose a moment that shows it.","Say what happened afterward."],"ideas":["Describe a time your feelings changed.","Tell us what someone said to you.","Use a sound or action to show the feeling."],"coach":["说出感受。","选一个表现这种感受的时刻。","讲后来发生了什么。","描述一次心情的变化。","讲当时别人对你说的话。","用声音或动作表现感受。"]},"place":{"tips":["Name one place.","Describe a detail you can picture.","Give a reason for your choice."],"ideas":["Take us on a short imaginary trip.","Describe the first thing a visitor would notice.","Tell a story that could happen there."],"coach":["说出一个地点。","描述一个有画面感的细节。","解释选择的原因。","带大家想象一次短途旅行。","描述游客最先会注意到的事物。","讲一个可能在那里发生的故事。"]},"gift":{"tips":["Choose one gift.","Say who it is for.","Explain why it fits that person."],"ideas":["Describe how you chose it.","Share a memory about the person.","Picture the moment the gift is opened."],"coach":["选一件礼物。","说明礼物送给谁。","解释为什么适合这个人。","描述挑选礼物的过程。","分享有关这个人的一段回忆。","想象拆礼物的那一刻。"]}}};
const $=id=>document.getElementById(id);
const icon=(el,name)=>{el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-'+name+'"/></svg>'};
document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
const offline=location.protocol==='file:';
const modes = {
  all:     ['allLink',    'All Questions',           '全部题目',   '785 packet questions',      '原题 785 道',            'All',     '全部'],
  hardest: ['hardLink',   'Hardest Questions',       '高难度题目', '36 selected + 50 extra',    '精选 36 道 + 加练 50 道','Hardest', '高难度'],
  words:   ['wordsLink',  'Single Words / Phrases', '单词与短语', '1,000 prompts',             '1,000 道题',             'Words',   '单词'],
  quotes:  ['quotesLink', 'Quotes / Analogies',     '名言与类比', '1,000 prompts',             '1,000 道题',             'Quotes',  '名言']
};
const part = offline ? location.hash.slice(1) :
  location.pathname.replace(/index\.html$/, '').split('/').filter(Boolean).pop();
const menu = !Object.hasOwn(modes, part);
const expanded = part === 'words' || part === 'quotes';
const durations = {prep:300000, cue:5000, speak:90000, change:5000};
const memory = 'speakKai-esdp-26-v4-' + part;
const previousMemory = 'speakKai-esdp-26-v3-' + part;
const languages = ['en','zh','bi'];
const groupNames = {
  bookmarks: ['Bookmarks','收藏'],
  skipped: ['Skipped','跳过的题目'],
  misunderstood: ['Misunderstood','理解有误的题目']
};
const fromStorage = key => {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
};
let lang = new URL(location.href).searchParams.get('lang');
if (!languages.includes(lang)) {
  try { lang=localStorage.getItem('esdp26-language'); } catch {}
}
if (!languages.includes(lang)) lang='en';
const tr=(en,zh)=>lang==='zh'?zh:lang==='bi'?en+' '+zh:en;
const duo=(el,en,zh)=>{
  el.replaceChildren();
  for(const [l,t] of [['en',en],['zh',zh]]){
    if(lang!==l&&lang!=='bi')continue;
    const span=document.createElement('span');span.lang=l==='zh'?'zh-Hans':'en';span.textContent=t;el.append(span);
  }
};
function urlFor(which) {
  return offline ? '#' + which : '/esdp2026/' + (which ? which+'/' : '') + '?lang='+lang;
}
function setLang(l) {
  if(!languages.includes(l)) return;
  lang=l;
  try { localStorage.setItem('esdp26-language',lang); } catch {}
  if (!offline && location.search) {
    const url = new URL(location.href);
    url.searchParams.set('lang',lang);
    history.replaceState(null,'',url);
  }
  translate();
  draw();
}
function title(el,text) {
  el.title=text;
  el.setAttribute('aria-label',text);
}
function translate() {
  document.body.dataset.lang=lang;
  document.documentElement.lang=lang==='zh'?'zh-Hans':'en';
  for(const b of document.querySelectorAll('#languages button')) b.setAttribute('aria-pressed',String(lang===b.dataset.lang));
  $('pickTitle').textContent=tr('Choose your practice','选择练习题库');
  $('pickTimes').textContent=tr('5:00 prep   ·   1:30 speak','准备 5 分钟 · 演讲 1 分 30 秒');
  for(const [mode,[id,en,zh,c1,c2]] of Object.entries(modes)) {
    const a=$(id);
    a.href=urlFor(mode);
    duo(a.querySelector('strong'),en,zh);
    duo(a.querySelector(':scope > span'),c1,c2);
  }
  document.title='ESDP 2026 · '+(menu?tr('Impromptu Practice','即兴演讲练习'):tr(...modes[part].slice(1,3)))+' | SpeakKai';
  if(menu) return;
  title($('homeLink'),tr('Choose a set','选择题库'));
  $('goPrep').textContent=$('prepLabel').textContent=tr('Prep','准备');
  $('goSpeak').textContent=$('speakLabel').textContent=tr('Speak','演讲');
  $('planLabel').textContent=tr('Strategy Hint','思路提示');
  $('explain').firstElementChild.textContent=$('explainTitle').textContent=tr('Full Explanation','详细解释');
  $('backHint').lastElementChild.textContent=tr('Strategies','返回思路');
  title($('backHint'),tr('Back to strategies','返回思路提示'));
  for(const id of ['readSteps','readDetail']) title($(id),tr('Read more','向下阅读'));
  $('showHelp').title=tr('Show or hide hint','显示或收起提示')+' (H)';
  $('reset').lastElementChild.textContent=tr('Reset','重置');
  $('stop').lastElementChild.textContent=tr('Stop','停止');
  $('stop').title=tr('Stop and hold for feedback','停止计时，等待点评')+' (T)';
  $('reset').title=tr('Reset this question','重置本题')+' (R)';
  $('pause').title=tr('Start or pause','开始或暂停')+' (Space)';
  $('browse').title=tr('Choose a question','选择题目')+' (Q)';
  $('chooseTitle').textContent=tr('Choose a question','选择题目');
  title($('close'),tr('Close','关闭'));
  $('welcomeSkip').firstChild.nodeValue=tr('Skip','跳过');
  $('options').lastElementChild.textContent=tr('Options','设置');
  $('settingsTitle').textContent=tr('Practice options','练习设置');
  title($('options'),$('settingsTitle').textContent);
  title($('closeSettings'),tr('Close','关闭'));
  $('orderLabel').textContent=tr('Order','出题顺序');
  $('order').firstElementChild.textContent=tr('In order','按顺序');
  $('order').lastElementChild.textContent=tr('Shuffle','随机不重复');
  $('levelLabel').textContent=tr('Difficulty','难度等级');
  $('subLabel').textContent=tr('Topics','题目分类');
  $('reviewLabel').textContent=tr('Review','复习');
  $('restart').lastElementChild.textContent=tr('Restart bank','重练本题库');
  $('cancelRestart').textContent=tr('Cancel','取消');
  $('doRestart').textContent=tr('Restart','重新开始');
  $('confirmText').textContent=tr('Reset progress and skipped questions for this bank? Bookmarks and misunderstandings stay saved.',
    '重置本题库的进度和跳过记录吗？收藏和理解有误的标记将保留。');
  $('returnMain').lastElementChild.textContent=tr('Back to practice','返回练习');
  $('retry').textContent=tr('Try again','重试');
  $('loadingStatus').textContent=loadError?tr('This set could not load. Please try again.','题库加载失败，请重试。'):tr('Loading practice…','正在加载题库…');
  updateTools();
}

// Only the small index and strategy library are needed to start. Detail shards
// are requested exclusively by the Full Explanation action.
const dataRequests = new Map();
async function getData(name) {
  const embedded=window.ESDP_DATA?.[name];
  if(embedded!==undefined) return embedded;
  if(!dataRequests.has(name)) {
    const folder=name.startsWith('coaching/')?'':'data/';
    dataRequests.set(name,fetch('/esdp2026/'+folder+name+'?v=f4ce5b619fe8').then(response=>{
      if(!response.ok) throw Error('Unavailable data: '+name);
      return response.json();
    }).catch(error=>{dataRequests.delete(name);throw error;}));
  }
  return dataRequests.get(name);
}
let banks=[], library, ready=false, loadError=false, storageWarning=false;
let deck=0, index=0, state='ready', running=false, remaining=0, deadline=0, started=false;
let muted=false, fullTried=!!document.fullscreenElement, tickId, audio, tones=[], toastId, lock, lockPending=false;
let helpStage=0, detailToken=0, spoken=0;
let checkSignal=false, firstToneTime=0, audioResting=false;
let selected=[], nextIndex=-1;
const bank=()=>banks[deck];
const active=()=>bank().review || bank();
const current=()=>selected[index];
const isEnd=()=>['break','done','reviewEnd'].includes(state);
const isTimed=()=>Object.hasOwn(durations,state)||state==='stopped';
const transition=()=>state==='cue'||state==='change';
const last=()=>nextIndex<0;
const canHint=()=>['prep','speak','stopped'].includes(state);
const bankLabel=()=>deck?tr('Extra practice','加练题目'):tr(...modes[part].slice(1,3));
const setLabel=()=>bank().review?tr('Review','复习')+' · '+tr(...groupNames[bank().review.kind]):bankLabel();

// Stable IDs anchor the cursor, progress and review lists even after filtering.
// A saved shuffle is a whole permutation, never a fresh random pick on Next.
function shuffle(ids) {
  const result=[...ids];
  for(let i=result.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
const unique=(values,valid)=>[...new Set(Array.isArray(values)?values.filter(id=>valid.has(id)):[])];
function loadRun(data,valid) {
  const completed=new Set(unique(data?.completed,valid));
  const skipped=new Set(unique(data?.skipped,valid).filter(id=>!completed.has(id)));
  return {completed,skipped,cursor:valid.has(data?.cursor)?data.cursor:null};
}
function makeBank(items,data) {
  const lookup=new Map(items.map(item=>[item.id,item]));
  const subs=new Set(items.map(item=>item.sub).filter(Boolean));
  const levels=new Set(items.map(item=>item.level).filter(Boolean));
  const order=data?.order==='shuffle'?'shuffle':'sequential';
  const shuffled=unique(data?.shuffled,lookup);
  const b={
    ...loadRun(data,lookup),items,lookup,order,
    levels:unique(data?.levels,levels),subs:unique(data?.subs,subs),
    shuffled:shuffled.length===items.length?shuffled:(order==='shuffle'?shuffle(lookup.keys()):[]),
    bookmarks:new Set(unique(data?.bookmarks,lookup)),
    misunderstood:new Set(unique(data?.misunderstood,lookup)),
    review:null
  };
  const review=data?.review;
  if(review && Object.hasOwn(groupNames,review.kind)) {
    const ids=unique(review.ids,lookup);
    if(ids.length) b.review={...loadRun(review,new Set(ids)),ids,kind:review.kind};
  }
  if(!matched(b,b).length) { b.levels=[]; b.subs=[]; }
  return b;
}
function matched(b,prefs) {
  return b.items.filter(item=>
    (!prefs.levels.length || prefs.levels.includes(item.level)) &&
    (!prefs.subs.length || prefs.subs.includes(item.sub))
  );
}
function selection(b) {
  if(b.review) return b.review.ids.map(id=>b.lookup.get(id));
  const items=matched(b,b);
  if(b.order==='sequential') return items;
  const ids=new Set(items.map(item=>item.id));
  return b.shuffled.filter(id=>ids.has(id)).map(id=>b.lookup.get(id));
}
function runData(run) {
  return {completed:[...run.completed],skipped:[...run.skipped],cursor:run.cursor};
}
function packBank(b) {
  return {
    ...runData(b),order:b.order,levels:b.levels,subs:b.subs,shuffled:b.shuffled,
    bookmarks:[...b.bookmarks],misunderstood:[...b.misunderstood],
    review:b.review && {...runData(b.review),ids:b.review.ids,kind:b.review.kind}
  };
}
function save() {
  if(menu || !ready) return;
  try {
    localStorage.setItem(memory,JSON.stringify({
      deck,muted,banks:banks.map(packBank),
      // The speech is already over in the sit-down phase. A reload must
      // advance once, even if this very short phase was interrupted.
      change:state==='change'?current().id:null
    }));
  } catch {
    if(!storageWarning) flash(tr('Progress can only be saved in this tab.','本次进度只能保存在当前页面。'));
    storageWarning=true;
  }
}
const visited=(run,id)=>run.completed.has(id)||run.skipped.has(id);
function findNext() {
  nextIndex=-1;
  for(let n=1;n<selected.length;n++) {
    const i=(index+n)%selected.length;
    if(!visited(active(),selected[i].id)) { nextIndex=i; break; }
  }
}
function choose(i) {
  index=i;
  active().cursor=current().id;
  findNext();
}
function endState() {
  return bank().review?'reviewEnd':(!expanded && !deck)?'break':'done';
}
function loadSelection() {
  selected=selection(bank());
  const run=active();
  const i=selected.findIndex(item=>item.id===run.cursor);
  const first=selected.findIndex(item=>!visited(run,item.id));
  state=first<0?endState():'ready';
  choose(i>=0 && !visited(run,run.cursor)?i:first>=0?first:selected.length-1);
}
function advance(outcome) {
  const id=current().id, run=active();
  function record(target) {
    if(outcome==='completed') { target.skipped.delete(id);target.completed.add(id); }
    else if(!target.completed.has(id)) target.skipped.add(id);
  }
  record(run);
  // Completing skipped prompts in review moves them into the main completed
  // count. Reviews keep a separate order and cursor, so a detour is resumable.
  if(bank().review) record(bank());
  if(last()) { run.cursor=null; return false; }
  choose(nextIndex);
  return true;
}
function restore(lists) {
  const saved=fromStorage(memory);
  banks=lists.map((items,i)=>makeBank(items,saved?.banks?.[i]));
  if(Array.isArray(saved?.banks) && Number.isInteger(saved.deck) && banks[saved.deck]) {
    deck=saved.deck;
    muted=saved.muted===true;
  } else if(!expanded) {
    // v3 tracked only the position. Retain it as the starting point without
    // calling earlier numbers completed merely because someone jumped ahead.
    const legacy=fromStorage(previousMemory);
    const old=Number.isInteger(legacy?.deck) && banks[legacy.deck];
    if(old && Number.isInteger(legacy.index) && old.items[legacy.index]) {
      deck=legacy.deck;
      old.cursor=old.items[legacy.index].id;
      muted=legacy.muted===true;
      if(legacy.finished && legacy.index===old.items.length-1) old.completed=new Set(old.lookup.keys());
    }
  }
  loadSelection();
  if(saved?.change===current().id && !isEnd()) {
    if(!advance('completed')) state=endState();
  }
}
function counts(run,items) {
  let completed=0, skipped=0;
  for(const item of items) {
    if(run.completed.has(item.id)) completed++;
    else if(run.skipped.has(item.id)) skipped++;
  }
  return {completed,skipped,remaining:items.length-completed-skipped};
}
function showCounts(el,c) {
  const num=n=>n.toLocaleString('en-US');
  duo(el,num(c.completed)+' completed · '+num(c.remaining)+' remaining'+(c.skipped?' · '+num(c.skipped)+' skipped':''),
    '已完成 '+num(c.completed)+' · 剩余 '+num(c.remaining)+(c.skipped?' · 跳过 '+num(c.skipped):''));
}
function flash(message){
  clearTimeout(toastId); $('toast').textContent=message; $('toast').hidden=false;
  toastId=setTimeout(()=>$('toast').hidden=true,3200);
}
function label(el,name,title){
  icon(el,name); el.title=title; el.setAttribute('aria-label',title);
}
function updateTools(){
  label($('sound'), muted?'silent':'volume', muted?tr('Turn sound on','开启声音')+' (M)':tr('Mute sound','静音')+' (M)');
  label($('screen'), document.fullscreenElement?'shrink':'expand', document.fullscreenElement?tr('Exit full screen','退出全屏')+' (F)':tr('Full screen','全屏')+' (F)');
}
function fullscreen(){
  fullTried=true;
  try{
    const p=document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    p.catch(()=>flash(tr('Use your browser’s full-screen button or F11.','请使用浏览器的全屏功能或按 F11。')));
  }catch{flash(tr('Use your browser’s full-screen button or F11.','请使用浏览器的全屏功能或按 F11。'))}
}
function activate(){
  unlockAudio();
  if(!fullTried && document.fullscreenEnabled) fullscreen();
}
async function wake(){
  if(!navigator.wakeLock) return;
  if(!running || document.hidden){const old=lock;lock=null;if(old)old.release().catch(()=>{});return}
  if(lock||lockPending) return;
  lockPending=true;
  try{
    const item=await navigator.wakeLock.request('screen');
    if(!running || document.hidden) await item.release();
    else {lock=item;item.addEventListener('release',()=>{if(lock===item)lock=null})}
  }catch{}finally{lockPending=false}
}
function wakeAudio(){
  if(!audio||muted)return;
  if(audioResting||audio.state!=='running'){
    audioResting=false;
    audio.resume().catch(()=>flash(tr('Sound is blocked. Check your browser settings.','声音已被阻止，请检查浏览器设置。')));
  }
}
function unlockAudio(){
  if(muted) return;
  try{
    if(!audio||audio.state==='closed') audio=new (window.AudioContext||window.webkitAudioContext)();
    wakeAudio();
  }catch{flash(tr('Sound unavailable. Watch for the countdown.','声音不可用，请留意倒计时。'))}
}
function silence(){
  checkSignal=false;
  for(const t of tones){try{t.stop();t.disconnect()}catch{}}
  tones=[];
}
function beep(at,hz){
  const osc=audio.createOscillator(),amp=audio.createGain();
  osc.type='sine';osc.frequency.value=hz;
  amp.gain.setValueAtTime(0,at);
  amp.gain.linearRampToValueAtTime(.28,at+.012);
  amp.gain.setValueAtTime(.28,at+.155);
  amp.gain.exponentialRampToValueAtTime(.0001,at+.235);
  osc.connect(amp);amp.connect(audio.destination);osc.start(at);osc.stop(at+.25);
  osc.onended=()=>{osc.disconnect();amp.disconnect()};
  tones.push(osc);
}
// Schedule on the audio clock so the five notes stay evenly spaced.
function signal(){
  silence();
  if(muted||!audio||!running||(state==='speak'&&last()))return;
  const until=deadline-performance.now()-(transition()?durations[state]:0);
  // Release the sound device during the long silent preparation period.
  // Restart it a few seconds early, then schedule against the live audio clock.
  if(until>6000 && audio.suspend){
    audioResting=true;
    audio.suspend().catch(()=>{});
    return;
  }
  if(audioResting)wakeAudio();
  const base=audio.currentTime;
  firstToneTime=base+until/1000;
  checkSignal=!transition() && until>1500;
  for(let n=0;n<5;n++){
    const delay=until+1000*n;
    if(delay>=-60)beep(base+Math.max(0,delay)/1000,n===4?1046.5:784);
  }
}
function toggleSound(){
  muted=!muted; updateTools(); save();unlockAudio();signal();
  if(!muted && audio && !running)beep(audio.currentTime+.02,784);
  if(isTimed()) renderHint();
}

function renderHint(){
  $('hint').textContent=({
    prep:muted?tr('Sound off · Watch the countdown','已静音，请看倒计时'):tr('Five beeps, then speak','五声提示音后开始演讲'),
    speak:last()?tr('Last question in this set','本组最后一题'):tr('Next starts a 5-second countdown','按下一题，倒计时 5 秒'),
    cue:tr('Stand up and get ready to speak','请起立，准备演讲'),
    change:tr('Take your seat for the next question','请坐下，准备下一题'),
    stopped:tr('Speaking time used','本次演讲用时')
  })[state];
}

function showHint() {
  if(!canHint()) helpStage=0;
  const item=current();
  $('showHelp').hidden=!canHint();
  $('showHelp').setAttribute('aria-expanded',String(helpStage>0));
  $('showHelp').lastElementChild.textContent=helpStage?tr('Hide hint','收起'):tr('Hint','提示');
  $('tips').hidden=helpStage!==1;
  $('help').hidden=helpStage!==2;
  $('practice').classList.toggle('with-help',helpStage===2);
  $('practice').classList.toggle('with-strategy',helpStage===1);
  $('explain').setAttribute('aria-expanded',String(helpStage===2));
  [...$('steps').children].forEach((li,i)=>{
    if(helpStage!==1) { li.replaceChildren();return; }
    if(expanded) {
      const prompt=library.strategies[item.strategies[i]];
      duo(li,prompt.en,prompt.zh);
    } else duo(li,item.tips[i],item.coach[i]);
  });
  ++detailToken;
  if(helpStage===2) renderExplanation(item,detailToken);
  else $('detail').replaceChildren();
}
function hintTo(stage) {
  if(!canHint() || (stage===2 && helpStage!==1)) return;
  helpStage=stage;
  $('steps').scrollTop=0;
  showHint();
  fitQuestion();
  if(stage===2) $('detail').focus({preventScroll:true});
  else if(stage===1 && document.body.classList.contains('tabbing')) $('explain').focus({preventScroll:true});
}
function flipHint() {
  hintTo(helpStage?0:1);
}
function detailField(name,value,id) {
  if(!value || (!value.en && !value.zh)) return;
  const block=document.createElement('section');
  const label=document.createElement('h3');
  const p=document.createElement('p');
  if(id) p.id=id;
  label.textContent=tr(...name);
  if(value.zh && !value.en) {
    p.lang='zh-Hans';
    p.textContent=value.zh;
  } else if(!value.zh) {
    p.lang='en';
    p.textContent=value.en;
  } else duo(p,value.en,value.zh);
  block.append(label,p);
  $('detail').append(block);
}
async function renderExplanation(item,token) {
  const container=$('detail');
  const key=expanded ? part+'/'+item.chunk+'.json' :
    'coaching/'+(String(item.id).startsWith('extra')?'extra':'packet-'+Math.floor((Number(item.id)-1)/100))+'.json';
  const position=container.dataset.id===String(item.id)?container.scrollTop:0;
  container.dataset.id=String(item.id);
  let notes,packetUnavailable=false;
  if(expanded) {
    if(!container.hasChildNodes()) container.textContent=tr('Loading explanation…','正在加载解释…');
    try {
      notes=(await getData(key))[item.id];
      if(!notes?.meaning || notes.directions?.length!==3 || !notes.pitfall) throw Error('Incomplete notes');
    } catch {
      if(token!==detailToken) return;
      dataRequests.delete(key);
      container.replaceChildren();
      const retry=document.createElement('button');
      retry.className='plain';
      retry.textContent=tr('Explanation unavailable. Try again.','暂时无法加载解释，点击重试。');
      retry.onclick=()=>{container.replaceChildren();renderExplanation(item,++detailToken);};
      container.append(retry);
      return;
    }
  } else {
    // The original tips and three directions are embedded and remain usable
    // even if a connection drops during the request for supplemental coaching.
    if(!container.hasChildNodes()) container.textContent=tr('Loading explanation…','正在加载解释…');
    let supplement;
    try {
      supplement=(await getData(key))[item.id];
      if(!supplement?.task || !supplement?.experience || !supplement?.pitfall) throw Error('Missing packet help');
    } catch {
      if(token!==detailToken) return;
      dataRequests.delete(key);
      packetUnavailable=true;
      supplement={};
    }
    notes={...supplement,
      meaning:{zh:item.zh},
      directions:item.ideas.map((en,i)=>({en,zh:item.coach[i+3]}))
    };
  }
  if(token!==detailToken || helpStage!==2 || item.id!==current().id) return;
  container.replaceChildren();
  detailField(['What the question asks','题目在问什么'],notes.task,'task');
  detailField(expanded?['Meaning','意思']:['Chinese meaning','中文意思'],notes.meaning,'meaning');
  if(!expanded && lang==='en') {
    // Keep the prior Chinese help within reach without forcing a translation
    // into an English-only lesson.
    const section=$('meaning').parentElement;
    const toggle=document.createElement('details');
    const summary=document.createElement('summary');
    summary.textContent='Chinese meaning';
    toggle.append(summary,$('meaning'));
    toggle.ontoggle=()=>updateReader(container,$('readDetail'));
    section.replaceChildren(toggle);
  }
  detailField(['Literal translation','字面翻译'],notes.literal,'literal');
  detailField(['Source','出处'],notes.credit,'credit');
  detailField(['Background','背景'],notes.background,'background');
  const heading=document.createElement('h3');
  heading.id='ideaTitle';
  heading.textContent=tr('Three ways to answer','三种答题思路');
  const list=document.createElement('ol');
  list.id='ideas';
  for(const idea of notes.directions) {
    const li=document.createElement('li');
    duo(li,idea.en,idea.zh);
    list.append(li);
  }
  container.append(heading,list);
  detailField(['A moment to recall','回想一个瞬间'],notes.experience,'experience');
  detailField(['Common misunderstanding','常见误解'],notes.pitfall,'pitfall');
  detailField(['Another way to see it','另一种理解'],notes.alternative,'alternative');
  if(packetUnavailable) {
    const retry=document.createElement('button');
    retry.className='plain';
    retry.textContent=tr('Load more help','重新加载详细提示');
    retry.onclick=()=>{container.replaceChildren();renderExplanation(item,++detailToken);};
    container.append(retry);
  }
  fitQuestion();
  container.scrollTop=position;
  updateReader($('detail'),$('readDetail'));
}

function marks() {
  for(const [id,key,en,zh] of [
    ['bookmark','bookmarks','Bookmark this topic','收藏本题'],
    ['misunderstood','misunderstood','Mark as misunderstood','标记为理解有误']
  ]) {
    const button=$(id), marked=bank()[key].has(current().id);
    button.hidden=!canHint();
    button.setAttribute('aria-pressed',String(marked));
    title(button,tr(en,zh));
  }
}
function mark(key) {
  if(!canHint()) return;
  const flags=bank()[key], id=current().id;
  const add=!flags.has(id);
  if(add) flags.add(id);
  else flags.delete(id);
  marks();
  save();
  flash(key==='bookmarks' ?
    (add?tr('Bookmarked','已收藏'):tr('Bookmark removed','已取消收藏')):
    (add?tr('Marked as misunderstood','已标记为理解有误'):tr('Mark removed','已取消标记')));
}
function switchSet() {
  if(expanded) return;
  finishChangeOnExit();
  cancel();
  deck=1-deck;
  started=false;
  helpStage=0;
  loadSelection();
  draw();
}
function fitWidth() {
  const q=$('question');
  q.style.removeProperty('font-size');
  const en=q.querySelector('[lang="en"]');
  if(!en || !expanded) return;
  // Keep each short word whole even on narrow phones. Long prompts can wrap
  // naturally. CSS provides the base sizes and an emergency wrapping fallback.
  q.classList.add('measuring');
  const size=parseFloat(getComputedStyle(q).fontSize);
  if(q.scrollWidth>q.clientWidth && q.clientWidth) {
    q.style.fontSize=Math.max(16,Math.floor(size*q.clientWidth/q.scrollWidth))+'px';
  }
  q.classList.remove('measuring');
}
function updateReader(content,button) {
  const scrollable=content.scrollHeight>content.clientHeight+1 && !!content.clientHeight;
  content.classList.toggle('scrollable',scrollable);
  content.tabIndex=scrollable?0:-1;
  button.hidden=!scrollable || content.scrollTop+content.clientHeight+2>=content.scrollHeight;
}
for(const [content,button] of [[$('steps'),$('readSteps')],[$('detail'),$('readDetail')]]) {
  content.onscroll=()=>updateReader(content,button);
  button.onclick=()=>content.scrollBy({top:Math.max(36,content.clientHeight-45),behavior:'auto'});
}
function fitQuestion() {
  if(!ready || !isTimed()) return;
  const reading=helpStage===2?$('detail'):$('steps');
  const button=helpStage===2?$('readDetail'):$('readSteps');
  document.body.classList.remove('compact');
  reading.style.removeProperty('max-height');
  reading.classList.remove('scrollable');
  fitWidth();
  const excess=()=>Math.ceil($('app').getBoundingClientRect().height-window.innerHeight);
  if(excess()>1) document.body.classList.add('compact');
  if(helpStage) {
    const over=excess();
    if(over>1) reading.style.maxHeight=Math.max(72,reading.clientHeight-over-2)+'px';
    updateReader(reading,button);
  }
}
function face(){
  const left=running?Math.max(0,deadline-performance.now()):remaining;
  const secs=state==='stopped'?Math.floor(spoken/1000):Math.ceil(left/1000);
  const value=transition()?String(Math.max(1,secs)):Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
  if($('time').textContent!==value)$('time').textContent=value;
  const fraction=state==='stopped'?spoken/durations.speak:left/durations[state];
  $('progress').style.strokeDashoffset=String(1-Math.max(0,Math.min(1,fraction)));
  $('timerBlock').classList.toggle('urgent',state==='speak' && secs<=10);
}

function draw() {
  if(menu || !ready) return;
  const timed=isTimed(),item=current(),done=isEnd();
  document.body.dataset.view=state;
  document.body.classList.toggle('paused',timed&&!running&&started);
  $('more').hidden=expanded;
  $('more').firstElementChild.textContent=deck?tr('Back','返回'):'+50';
  $('moreTip').textContent=deck?tr('Back to questions','返回原题'):tr('Additional 50 questions','加练 50 道题');
  $('more').setAttribute('aria-label',$('moreTip').textContent);
  $('more').classList.toggle('back',!!deck);
  if(!timed) helpStage=0;
  $('modeTitle').textContent=setLabel();
  $('deckName').textContent=bank().review?tr('Review','复习'):deck?tr('Extra','加练'):tr(...modes[part].slice(5));
  $('count').textContent=(index+1)+' / '+selected.length;
  $('practice').hidden=$('controls').hidden=!timed;
  $('welcome').hidden=$('keys').hidden=timed;
  const c=counts(active(),selected);
  showCounts($('welcomeProgress'),c);
  showCounts($('roundProgress'),c);
  $('options').classList.toggle('configured',!!bank().review || bank().order==='shuffle' || !!bank().levels.length || !!bank().subs.length);
  showHint();
  marks();
  if(!timed) {
    const ends=state==='break',reviewEnd=state==='reviewEnd';
    const en=ends?['Set','complete!']:done?['Well','done!']:['Ready to','speak?'];
    const zh=ends?['本组练习','完成！']:done?['做得','真棒！']:['准备好','演讲了吗？'];
    const t=lang==='zh'?zh:en;
    $('heroTitle').innerHTML=t[0]+'<br><span>'+t[1]+'<svg viewBox="0 0 360 34" preserveAspectRatio="none" aria-hidden="true"><path d="M4 29Q116 -12 345 11Q367 15 350 22Q157 10 8 34Q0 35 4 29" fill="#ffe92d"/></svg></span>'+(lang==='bi'?'<small>'+zh.join('')+'</small>':'');
    $('heroDesc').hidden=!done;
    $('heroDesc').textContent=ends?tr('50 extra questions. Same timers.','加练 50 道题，计时不变。'):
      reviewEnd?tr('Review complete.','复习完成。'):expanded?tr('You reached the end of this set.','本组练习已结束。'):
      tr('You finished the extra set. Try again?','加练完成。再练一次吗？');
    $('lengths').hidden=done;
    $('start').lastElementChild.textContent=ends?tr('Continue','继续'):reviewEnd?tr('Back to practice','返回练习'):
      done?tr('Start again','重新开始'):tr('Start','开始');
    icon($('start').firstElementChild,ends||reviewEnd?'arrow':done?'reset':'play');
    $('welcomeSkip').hidden=done;
    const labels=[done?$('start').lastElementChild.textContent:tr('Start / pause','开始或暂停'),tr('Reset','重置'),tr('Skip','跳过'),tr('Full screen','全屏')];
    [...$('keys').children].forEach((el,i)=>{el.hidden=done&&i===2;el.innerHTML='<kbd>'+['Space','R','S','F'][i]+'</kbd> '+labels[i]});
    $('announce').textContent=t.join(' ');
    $('question').replaceChildren();
  } else {
    const prefix=document.createElement('span');
    prefix.textContent=bank().review?tr('Review','复习')+' / ':deck?tr('Extra','加练')+' ':'ESDP 2026  /  ';
    $('source').replaceChildren(prefix,'#'+String(item.id).replace(/^extra/,''));
    $('topicLevel').hidden=!expanded;
    $('topicLevel').textContent=expanded?(lang==='bi'?'Level '+item.level+' 级':tr('Level '+item.level,item.level+' 级')):'';
    $('adapted').hidden=!expanded || item.adapted!==true;
    $('adapted').textContent=$('adapted').hidden?'':tr('Adapted','改写');
    duo($('question'),item.q,item.cn);
    $('question').dataset.size=item.q.length>130?'xl':item.q.length>94?'long':item.q.length>61?'medium':item.q.length>36?'regular':
      expanded && item.q.length<=16?'word':'short';
    $('phase').textContent=(!running && started)?tr('Paused','暂停'):({prep:tr('Prepare','准备'),cue:tr('Stand up','起立'),change:tr('Sit down','请坐'),speak:tr('Speak','演讲'),stopped:tr('Stopped','已停止')})[state];
    icon($('phaseIcon'),!running && started?'pause':state==='prep'?'pencil':transition()?'signal':state==='stopped'?'stop':'mic');
    for(const [id,phase] of [['goPrep','prep'],['goSpeak','speak']]){
      $(id).disabled=state===phase && running;
      $(id).setAttribute('aria-pressed',state===phase);
    }
    $('stop').hidden=state!=='speak'&&state!=='change';
    $('pause').hidden=state==='stopped';
    const next=state==='speak'||state==='stopped';
    $('skip').firstElementChild.textContent=next?(last()?tr('Finish','完成'):tr('Next','下一题')):tr('Skip','跳过');
    $('skip').className=next?'primary':'secondary';
    $('skip').title=(next?(last()?tr('Finish the set','结束本组'):tr('Start the 5-second changeover','开始 5 秒过渡')):tr('Skip','跳过'))+' (S)';
    icon($('skip').lastElementChild,next?'arrow':'skip');
    $('pause').className=next?'secondary':'primary';
    icon($('pause').firstElementChild,running?'pause':'play');
    $('pause').lastElementChild.textContent=running?tr('Pause','暂停'):started?tr('Resume','继续'):tr('Start','开始');
    renderHint();face();fitQuestion();
    $('announce').textContent=$('phase').textContent+'. '+$('question').innerText;
  }
  save();
  wake();
}
function cancel(){
  running=false;clearTimeout(tickId);silence();
}
function tick(){
  clearTimeout(tickId);
  if(!running)return;
  const now=performance.now();
  while(now>=deadline){
    helpStage=0;
    if(state==='prep'){
      state='cue';deadline+=durations.cue;
      if(audioResting)signal();
    }
    else if(state==='cue'){
      state='speak';deadline+=durations.speak;signal();
    }else if(state==='speak'){
      spoken=durations.speak;
      if(last()){advance('completed');finish();return}
      state='change';deadline+=durations.change;
      if(audioResting)signal();
    }else{
      if(!advance('completed')){finish();return}
      state='prep';deadline+=durations.prep;signal();
    }
    draw();
  }
  if(audioResting && !muted && !transition() && deadline-now<=6000)signal();
  // Audio may start late or pause while the screen is locked.
  // Recheck against the visible countdown before the first tone.
  if(checkSignal && !transition() && deadline-now<=1500){
    const offset=(firstToneTime-audio.currentTime)*1000-(deadline-now);
    if(Math.abs(offset)>40)signal();
    checkSignal=false;
  }
  face();
  tickId=setTimeout(tick,Math.min(document.hidden?500:80,Math.max(1,deadline-now)));
}
function resume(){
  if(!isTimed()||running||state==='stopped')return;
  activate();started=running=true;
  deadline=performance.now()+remaining;
  signal();draw();tick();
}
function prep(auto){beginPhase('prep',auto)}
function beginPhase(phase,auto){
  cancel();helpStage=0;started=false;state=phase;remaining=durations[phase];
  if(auto)resume();else draw();
}
function finish() {
  cancel();state=endState();started=false;draw();
}
function restartBank(selectedOnly=false) {
  const b=bank();
  if(selectedOnly) {
    for(const item of selected) { b.completed.delete(item.id);b.skipped.delete(item.id); }
  } else {
    b.completed.clear();b.skipped.clear();
  }
  b.cursor=null;b.review=null;
  if(b.order==='shuffle') b.shuffled=shuffle(b.lookup.keys());
  loadSelection();
}
function start() {
  if(state==='reviewEnd') { leaveReview();return; }
  if(state==='break') {
    deck=1;
    loadSelection();
    if(isEnd()) restartBank();
  } else if(state==='done') {
    if(!expanded) deck=0;
    // Start again repeats the chosen set. Only the confirmed Restart bank
    // action in Options should also clear progress outside the filters.
    restartBank(expanded);
  }
  prep(true);
}
function pause(){
  if(!running)return;
  tick(); if(!running)return;
  remaining=Math.max(0,deadline-performance.now());cancel();draw();
}
function toggle(){
  if(!isTimed())start();else if(state==='stopped')skip();else if(running)pause();else resume();
}
function reset(){
  if(state==='ready'){choose(0);draw();return}
  if(isEnd()){
    if(bank().review) { leaveReview();return; }
    restartBank(expanded);draw();return;
  }
  prep(false);
}
function stopRound(){
  if(state!=='speak'&&state!=='change')return;
  if(state==='speak')spoken=durations.speak-Math.max(0,running?deadline-performance.now():remaining);
  cancel();state='stopped';started=false;helpStage=0;draw();
}
function skip(){
  if(isEnd())return;
  const next=state==='speak'||state==='stopped';
  if(next&&!last()){
    if(state==='speak')spoken=durations.speak-Math.max(0,running?deadline-performance.now():remaining);
    cancel();state='change';remaining=durations.change;helpStage=0;resume();return;
  }
  if(!advance(next||state==='change'?'completed':'skipped')){finish();return}
  if(isTimed())prep(running);else draw();
}

// Both dialogs pause the clock temporarily. Closing without a change restores
// the same phase, including a manually paused or stopped lesson.
let tab=0, wasRunning=false, draft;
function finishChangeOnExit() {
  if(state==='change') advance('completed');
}
function openDialog(id) {
  wasRunning=running;
  if(running) pause();
  $(id).showModal();
  if(id==='settings') $('options').setAttribute('aria-expanded','true');
}
function closeDialog(id,restoreTimer=true) {
  if($(id).open) $(id).close();
  $('options').setAttribute('aria-expanded','false');
  if(restoreTimer && wasRunning) resume();
  wasRunning=false;
}
function backToReady() {
  closeDialog('settings',false);
  cancel();
  started=false;
  helpStage=0;
  loadSelection();
  draw();
  $('start').focus({preventScroll:true});
}
function grid(which,first) {
  tab=which;
  const b=banks[tab];
  const pack=selection(b);
  const selector=$('range');
  selector.hidden=pack.length<100;
  const start=first??(which===deck?Math.floor(index/48)*48:0);
  selector.replaceChildren();
  if(!selector.hidden) {
    for(let n=0;n<pack.length;n+=48) {
      selector.add(new Option(tr('Questions','题号')+' '+(n+1)+' – '+Math.min(n+48,pack.length),n,false,n===start));
    }
    selector.onchange=()=>grid(tab,Number(selector.value));
  }
  $('tabs').hidden=expanded;
  if(!expanded) {
    $('tabs').firstElementChild.textContent=tr(...modes[part].slice(5))+' · '+banks[0].items.length;
    $('tabs').lastElementChild.textContent=tr('Extra','加练')+' · '+banks[1].items.length;
    $('tabs').querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===tab)));
  }
  $('grid').replaceChildren();
  for(const [i,item] of pack.entries()) {
    if(!selector.hidden&&(i<start||i>=start+48))continue;
    const button=document.createElement('button');
    const number=tab?String(item.id).replace(/^extra/,''):item.id;
    button.textContent=tab||expanded?number:'#'+number;
    const run=b.review||b;
    const status=run.completed.has(item.id)?'completed':run.skipped.has(item.id)?'skipped':'';
    const statusText=status==='completed'?tr('completed','已完成'):status==='skipped'?tr('skipped','已跳过'):'';
    button.dataset.status=status;
    button.setAttribute('aria-label',(tab?tr('Extra','加练'):tr('Question','题号'))+' '+number+(status?' · '+statusText:''));
    if(deck===tab && index===i)button.setAttribute('aria-current','true');
    button.onclick=()=>{
      finishChangeOnExit();
      closeDialog('chooser',false);
      cancel();deck=which;selected=pack;choose(i);state='ready';started=false;
      draw();
      $('start').focus({preventScroll:true});
    };
    $('grid').append(button);
  }
  $('guide').textContent=tr('Pick a number, then press Start.','选择题号后按开始。');
  $('grid').scrollTop=0;
}
function browse() {
  if($('chooser').open) return;
  openDialog('chooser');
  grid(deck);
}
function renderFilter(id,key,values) {
  const group=$(id);
  const selectedOptions=draft[key];
  const all=!selectedOptions.length;
  group.replaceChildren();
  for(const value of [null,...values]) {
    const button=document.createElement('button');
    const active=value===null?all:selectedOptions.includes(value);
    button.setAttribute('aria-pressed',String(active));
    button.dataset.value=value??'all';
    if(value===null) button.textContent=tr('All','全部');
    else if(key==='levels') {
      button.textContent=value;
      button.setAttribute('aria-label',tr('Level '+value,value+' 级'));
    } else {
      const pair=library.subcategories[value];
      duo(button,pair.en,pair.zh);
    }
    button.onclick=()=>{
      if(value===null) draft[key]=[];
      else if(active) draft[key]=selectedOptions.filter(v=>v!==value);
      else draft[key]=[...selectedOptions,value];
      if(draft[key].length===values.length) draft[key]=[];
      renderFilter(id,key,values);
      group.children[values.indexOf(value)+1].focus({preventScroll:true});
      updateDraft();
    };
    group.append(button);
  }
}
function updateDraft() {
  for(const button of $('order').children) {
    button.setAttribute('aria-pressed',String(draft.order===button.dataset.order));
  }
  const items=matched(bank(),draft);
  const c=counts(bank(),items);
  const n=items.length.toLocaleString('en-US');
  if(!items.length) duo($('matches'),'No matches. Change filters.','没有匹配的题目，请调整筛选条件。');
  else duo($('matches'),n+(items.length===1?' topic':' topics')+' · '+c.remaining.toLocaleString('en-US')+' left',
      '共 '+n+' 题 · 剩余 '+c.remaining.toLocaleString('en-US')+' 题');
  $('apply').disabled=items.length===0;
}
function openSettings() {
  openDialog('settings');
  const b=bank();
  const c=counts(active(),selected);
  $('sessionTitle').textContent=setLabel();
  showCounts($('settingsProgress'),c);
  $('doneBar').style.width=c.completed/selected.length*100+'%';
  $('skipBar').style.width=c.skipped/selected.length*100+'%';
  $('mainOptions').hidden=!!b.review;
  $('filters').hidden=!expanded;
  $('returnMain').hidden=!b.review;
  $('confirmRestart').hidden=true;
  $('restart').hidden=!!b.review;
  $('apply').textContent=b.review?tr('Close','关闭'):tr('Apply','应用');
  if(!b.review) {
    draft={order:b.order,levels:[...b.levels],subs:[...b.subs]};
    if(expanded) {
      renderFilter('levels','levels',[1,2,3,4,5]);
      renderFilter('subcategories','subs',[...new Set(b.items.map(item=>item.sub))]);
    }
    updateDraft();
  } else {
    $('matches').textContent=tr('Review in progress','复习中');
    $('apply').disabled=false;
  }
  for(const button of $('reviews').querySelectorAll('button')) {
    const kind=button.dataset.review;
    const size=b[kind].size;
    button.setAttribute('aria-current',String(b.review?.kind===kind && !isEnd()));
    duo(button.querySelector('span'),...groupNames[kind]);
    button.querySelector('b').textContent=size.toLocaleString('en-US');
    button.disabled=size===0;
  }
  $('settingsBody').scrollTop=0;
}
function applyDraft() {
  const b=bank();
  const same=(list,other)=>list.length===other.length&&list.every(id=>other.includes(id));
  if(b.review || (b.order===draft.order && same(b.levels,draft.levels) && same(b.subs,draft.subs))) {
    closeDialog('settings');
    return;
  }
  if(!matched(b,draft).length) return;
  finishChangeOnExit();
  if(draft.order==='shuffle' && b.order!=='shuffle') b.shuffled=shuffle(b.lookup.keys());
  Object.assign(b,draft);
  b.cursor=null;
  backToReady();
}
function review(kind) {
  const b=bank();
  // The current review is already a saved snapshot. Reopening its shortcut
  // should resume the exact timer and cursor, without reshuffling or rebuilding.
  if(b.review?.kind===kind && !isEnd()) { closeDialog('settings');return; }
  if(!b[kind]?.size) return;
  finishChangeOnExit();
  const ids=b.order==='shuffle'?shuffle(b[kind]):[...b.lookup.keys()].filter(id=>b[kind].has(id));
  // A stable snapshot avoids shortening or repeating the list as flags change.
  b.review={...loadRun(null,b.lookup),ids,kind};
  backToReady();
}
function leaveReview() {
  finishChangeOnExit();
  bank().review=null;
  backToReady();
}
function restartConfirm(show) {
  $('restart').hidden=show;
  $('confirmRestart').hidden=!show;
  const target=show?$('cancelRestart'):$('restart');
  target.focus();
  target.scrollIntoView({block:'nearest'});
}
for(const id of ['chooser','settings']) {
  const dialog=$(id);
  dialog.oncancel=e=>{e.preventDefault();closeDialog(id);};
  dialog.onclick=e=>{if(e.target===dialog)closeDialog(id);};
}
$('close').onclick=()=>closeDialog('chooser');
$('closeSettings').onclick=()=>closeDialog('settings');
$('options').onclick=openSettings;
$('apply').onclick=applyDraft;
$('restart').onclick=()=>restartConfirm(true);
$('cancelRestart').onclick=()=>restartConfirm(false);
$('doRestart').onclick=()=>{restartBank();backToReady();};
$('returnMain').onclick=leaveReview;
for(const b of document.querySelectorAll('[data-order]')) b.onclick=()=>{draft.order=b.dataset.order;updateDraft();};
for(const b of document.querySelectorAll('[data-review]')) b.onclick=()=>review(b.dataset.review);
for(const b of document.querySelectorAll('#languages button')) b.onclick=()=>setLang(b.dataset.lang);
$('homeLink').onclick=()=>{if(running)pause();location.href=urlFor('');};
if(offline)window.addEventListener('hashchange',()=>location.reload());
window.addEventListener('pageshow',e=>{
  if(!e.persisted) return;
  if(menu) {
    try { setLang(localStorage.getItem('esdp26-language')||lang); } catch {}
  } else location.reload();
});
$('tabs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>grid(i));
$('browse').onclick=browse;
$('stop').onclick=stopRound;
$('more').onclick=switchSet;
$('showHelp').onclick=flipHint;
$('explain').onclick=()=>hintTo(2);
$('backHint').onclick=()=>hintTo(1);
$('bookmark').onclick=()=>mark('bookmarks');
$('misunderstood').onclick=()=>mark('misunderstood');
$('start').onclick=start;
$('startPrep').onclick=$('goPrep').onclick=()=>prep(true);
$('startSpeak').onclick=$('goSpeak').onclick=()=>beginPhase('speak',true);
$('pause').onclick=toggle;
$('reset').onclick=reset;
$('skip').onclick=$('welcomeSkip').onclick=skip;
$('screen').onclick=fullscreen;
$('sound').onclick=toggleSound;
$('retry').onclick=init;
document.addEventListener('fullscreenchange',updateTools);
document.addEventListener('visibilitychange',()=>{if(running)tick();wake();});
window.addEventListener('resize',fitQuestion);
document.addEventListener('keydown',e=>{
  if(menu||!ready||e.altKey||e.metaKey||e.ctrlKey||$('chooser').open||$('settings').open)return;
  const fn=({' ':toggle,r:reset,s:skip,n:skip,t:stopRound,h:flipHint,f:fullscreen,m:toggleSound,q:browse})[e.key.toLowerCase()];
  if(!fn)return;
  if(e.key===' ' && e.target.matches('button:focus-visible, #detail, #steps') && e.target!==$('pause') && e.target!==$('start') && document.body.classList.contains('tabbing'))return;
  e.preventDefault();if(!e.repeat)fn();
});
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('tabbing');});
document.addEventListener('pointerdown',()=>document.body.classList.remove('tabbing'));

async function init() {
  document.body.classList.toggle('menu',menu);
  document.body.classList.toggle('expanded',expanded);
  $('landing').hidden=!menu;
  document.querySelector('.tools').hidden=menu;
  loadError=false;
  translate();
  if(menu) return;
  document.body.classList.add('loading');
  $('loading').hidden=false;
  $('retry').hidden=true;
  try {
    if(expanded) {
      const [items,shared]=await Promise.all([getData(part+'/index.json'),getData('library.json')]);
      library=shared;
      if(!Array.isArray(items) || !items.length || !items.every(item=>
        item.q && item.cn && library.subcategories[item.sub] && item.strategies?.length===3 &&
        item.strategies.every(key=>library.strategies[key]))) throw Error('Invalid prompt index');
      restore([items]);
    } else {
      const pool=material.bank.map(item=>item.group?{...item,...material.groups[item.group],zh:item.cn}:item);
      restore([part==='all'?pool:material.hard.map(id=>pool[id-1]),material.extra]);
    }
  } catch {
    dataRequests.clear();
    loadError=true;
    $('retry').hidden=false;
    translate();
    return;
  }
  ready=true;
  document.body.classList.remove('loading');
  $('loading').hidden=true;
  updateTools();
  draw();
  document.fonts?.ready.then(fitQuestion);
}
init();
