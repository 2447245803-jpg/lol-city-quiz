// script.js - 13 城邦, 30 题完整版本

// =================================================================
// 1. 数据定义：城邦结果 (13 个)
// =================================================================
const resultsMap = {
    // 政治中心/主要城邦 (5)
    'Dema': { name: '德玛西亚 (Demacia)', description: '你的内心充满对秩序、荣誉和正义的渴望，坚守原则，是光明的守护者。' },
    'Noxus': { name: '诺克萨斯 (Noxus)', description: '你崇尚力量、野心和扩张。你果敢、坚决，相信只有强者才能决定命运。' },
    'Pilt': { name: '皮尔特沃夫 (Piltover)', description: '你拥有卓越的智慧和对进步的追求。你着迷于科技与艺术的完美结合。' },
    'Ionia': { name: '艾欧尼亚 (Ionia)', description: '你寻求和谐、平衡和精神上的宁静。你尊重自然，追求内心的平和。' },
    'Zaun': { name: '祖安 (Zaun)', description: '你身处混乱但充满韧性。你适应力强，敢于在规则之外进行大胆的实验。' },
    
    // 部落/地理地区 (5)
    'Frel': { name: '弗雷尔卓德 (Freljord)', description: '你拥有坚韧的意志和不屈的生存能力。你重视部落、传统和血脉的羁绊。' },
    'Bilge': { name: '比尔吉沃特 (Bilgewater)', description: '你自由奔放，充满冒险精神，喜欢追逐财富和刺激。你是一个充满变数和潜力的亡命之徒。' },
    'Targon': { name: '巨神峰 (Targon)', description: '你相信宿命和超越凡人的力量。你追求至高无上的目标，渴望证明自己的价值。' },
    'Shurima': { name: '恕瑞玛 (Shurima)', description: '你有着复兴和荣耀的梦想。你拥有领导者的气质，渴望恢复往日的辉煌。' },
    'Voi': { name: '虚空 (The Void)', description: '你拥抱变化、混沌和未知的力量。你是一个颠覆者，不惧破坏已有的世界秩序。' },
    
    // 新增地区 (3)
    'Bandle': { name: '班德尔城 (Bandle City)', description: '你充满好奇心和纯真的魔法。你重视想象力、友谊和那些被忽视的奇妙事物。' },
    'Ixtal': { name: '以绪塔尔 (Ixtal)', description: '你相信元素魔法和原始的平衡。你注重天赋和与自然力量的融合，是隐秘的守护者。' },
    'SI': { name: '暗影岛 (Shadow Isles)', description: '你与过去有着深刻的联系，可能被强大的悲伤或执念所驱动。你渴望永恒或被困于永恒。' }
};

// =================================================================
// 2. 数据定义：30 个问题
// =================================================================
const questions = [
    // 1. 核心价值观与道德观 (Q1-Q6)
    {
        question: "在你心中，什么品质是最重要的？",
        options: [
            { text: "荣誉和公正的原则。", scores: { Dema: 3, Ionia: 1 } },
            { text: "强大的意志和野心。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "智慧和对未来的创新。", scores: { Pilt: 3, Zaun: 1 } },
            { text: "与自然的平衡和和谐。", scores: { Ionia: 3, Ixtal: 1 } }
        ]
    },
    {
        question: "你如何看待规则和法律？",
        options: [
            { text: "规则是社会的基石，必须严格遵守。", scores: { Dema: 3, Pilt: 1 } },
            { text: "规则可以被修改甚至打破，以实现进步和自由。", scores: { Zaun: 3, Bilge: 1 } },
            { text: "规则是限制弱者的，强者应超越规则。", scores: { Noxus: 3 } },
            { text: "我只服从自然界和元素力量的规律。", scores: { Ixtal: 3, Frel: 1 } }
        ]
    },
    {
        question: "面对失败时，你的反应是？",
        options: [
            { text: "立即分析原因，寻找技术上的解决方案。", scores: { Pilt: 3, Zaun: 1 } },
            { text: "将失败视为对意志的考验，重整旗鼓争取胜利。", scores: { Noxus: 2, Frel: 2 } },
            { text: "反思自身的行为，寻求心灵的觉悟和平衡。", scores: { Ionia: 3 } },
            { text: "利用一切可用的资源，以非传统的方式扭转局面。", scores: { Bilge: 3, Zaun: 1 } }
        ]
    },
    {
        question: "你如何看待过去和历史？",
        options: [
            { text: "历史是荣耀的重现，我们应该恢复往日的辉煌。", scores: { Shurima: 3, Targon: 1 } },
            { text: "历史是沉重的负担，最好被遗忘或埋葬。", scores: { SI: 3 } },
            { text: "历史是对我们所处环境的教训和记录。", scores: { Ionia: 2, Dema: 1 } },
            { text: "历史是起点，现在才是发明和创造的时刻。", scores: { Pilt: 2, Zaun: 1 } }
        ]
    },
    {
        question: "你认为什么是最强大的力量？",
        options: [
            { text: "信仰、荣耀和坚定的原则。", scores: { Dema: 3 } },
            { text: "科技、知识和创新能力。", scores: { Pilt: 3, Ixtal: 1 } },
            { text: "坚韧、生存意志和部落的团结。", scores: { Frel: 3, Noxus: 1 } },
            { text: "冒险、机遇和不确定的运气。", scores: { Bilge: 3, Zaun: 1 } }
        ]
    },
    {
        question: "当遇到一个需要牺牲才能保全多数的局面，你会？",
        options: [
            { text: "严格遵守现有的道德和法律，寻找无损的解决方法。", scores: { Dema: 3 } },
            { text: "果断做出牺牲的决定，以确保大多数人的生存。", scores: { Noxus: 3, Frel: 1 } },
            { text: "寻求更高层次的智慧指引，相信命运的安排。", scores: { Targon: 3 } },
            { text: "寻找一个能满足每个人、充满创造力的“第三”方案。", scores: { Bandle: 3, Pilt: 1 } }
        ]
    },

    // 2. 环境与生活方式 (Q7-Q12)
    {
        question: "你最向往的生活环境是？",
        options: [
            { text: "充满机械蒸汽和化学气味，但充满活力和机会的城市。", scores: { Zaun: 3, Pilt: 1 } },
            { text: "广阔无垠的沙漠，拥有古老遗迹和沉睡的力量。", scores: { Shurima: 3, Targon: 1 } },
            { text: "被冰雪覆盖的荒原，只有坚韧者才能生存。", scores: { Frel: 3, Noxus: 1 } },
            { text: "宁静的森林，自然魔法和精神力量无处不在。", scores: { Ionia: 3, Ixtal: 1 } }
        ]
    },
    {
        question: "你更喜欢的工作方式是？",
        options: [
            { text: "在高度组织化、有明确目标和期限的团队中工作。", scores: { Dema: 2, Pilt: 1 } },
            { text: "独立冒险，赚一笔快钱然后享受生活。", scores: { Bilge: 3 } },
            { text: "在私人实验室中，进行大胆且未经授权的实验。", scores: { Zaun: 3 } },
            { text: "在隐秘的丛林神殿中，练习元素魔法和冥想。", scores: { Ixtal: 3, Ionia: 1 } }
        ]
    },
    {
        question: "你如何看待财富？",
        options: [
            { text: "是权力扩张和巩固统治的基础。", scores: { Noxus: 2, Shurima: 1 } },
            { text: "是研究、发明和建设未来城市的必要资源。", scores: { Pilt: 3 } },
            { text: "是冒险的奖励，应该及时挥霍享受。", scores: { Bilge: 3 } },
            { text: "财富是虚幻的，真正的宝藏是内心的平和。", scores: { Ionia: 2, Targon: 1 } }
        ]
    },
    {
        question: "你对未知生物的本能反应是？",
        options: [
            { text: "充满好奇地靠近，并尝试与它们交朋友。", scores: { Bandle: 3, Ionia: 1 } },
            { text: "以军事纪律和武器应对，确保安全和秩序。", scores: { Dema: 3 } },
            { text: "将其视为潜在的威胁或资源，尝试征服或利用。", scores: { Noxus: 3, Voi: 1 } },
            { text: "研究其结构，试图理解其科学或生物学原理。", scores: { Pilt: 2, Zaun: 1 } }
        ]
    },
    {
        question: "你的休闲活动通常是？",
        options: [
            { text: "在安静的房间里阅读古籍或进行细致的机械组装。", scores: { Pilt: 3 } },
            { text: "在野外进行极限生存挑战和狩猎。", scores: { Frel: 3, Bilge: 1 } },
            { text: "探索那些被魔法掩盖的隐藏空间和奇妙的小世界。", scores: { Bandle: 3 } },
            { text: "沉浸在对过去的回忆中，思考失去的意义。", scores: { SI: 3 } }
        ]
    },
    {
        question: "当你在旅行时，你最喜欢什么？",
        options: [
            { text: "感受到冰冷凛冽的风和土地的荒凉。", scores: { Frel: 3 } },
            { text: "看到宏伟的纪念碑和曾经的帝国荣光。", scores: { Shurima: 3, Targon: 1 } },
            { text: "看到各种新技术和发明改善人们的生活。", scores: { Pilt: 3, Dema: 1 } },
            { text: "感受到充满不确定性和混沌的冒险气氛。", scores: { Voi: 3, Bilge: 1 } }
        ]
    },

    // 3. 冲突与目标 (Q13-Q18)
    {
        question: "如果你的家园被入侵，你会选择？",
        options: [
            { text: "采取游击战和隐秘的魔法抵抗。", scores: { Ionia: 3, Ixtal: 1 } },
            { text: "进行光荣的正面决战，至死不退。", scores: { Dema: 3, Noxus: 1 } },
            { text: "利用先进的陷阱和高科技武器进行防御。", scores: { Pilt: 3, Zaun: 1 } },
            { text: "撤退到最艰难的生存环境中，等待时机。", scores: { Frel: 3, Bilge: 1 } }
        ]
    },
    {
        question: "你如何看待牺牲？",
        options: [
            { text: "是为了更高、更伟大的目标而必须付出的代价。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "是悲剧性的，但有时是维持秩序的必要恶。", scores: { Dema: 2, SI: 1 } },
            { text: "可以通过巧妙的工程学设计来避免。", scores: { Pilt: 3 } },
            { text: "是灵魂回归自然的循环，是生命的一部分。", scores: { Ionia: 3, Ixtal: 1 } }
        ]
    },
    {
        question: "你最有可能被哪种情绪驱动？",
        options: [
            { text: "深沉的悲伤、遗憾或未完成的使命。", scores: { SI: 3 } },
            { text: "纯粹的好奇心和对发现的渴望。", scores: { Bandle: 3, Pilt: 1 } },
            { text: "对力量、权力或扩张的渴望。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "对秩序、责任和正确的坚持。", scores: { Dema: 3 } }
        ]
    },
    {
        question: "你认为什么才能带来真正的进步？",
        options: [
            { text: "技术爆炸式的创新，即使有风险。", scores: { Pilt: 3, Zaun: 2 } },
            { text: "坚守传统，遵循古老而稳定的力量。", scores: { Ixtal: 3, Frel: 1 } },
            { text: "彻底的颠覆和混沌，打破现有的一切束缚。", scores: { Voi: 3 } },
            { text: "一个强大的领导者，用铁腕推动文明前进。", scores: { Shurima: 3, Noxus: 1 } }
        ]
    },
    {
        question: "你更愿意与以下哪种人合作？",
        options: [
            { text: "一个拥有强大元素天赋和原始智慧的施法者。", scores: { Ixtal: 3, Ionia: 1 } },
            { text: "一个不择手段但能帮你实现野心的亡命徒。", scores: { Bilge: 3, Zaun: 1 } },
            { text: "一个拥有崇高目标和坚定信念的理想主义者。", scores: { Dema: 3, Targon: 1 } },
            { text: "一个能带来无尽欢笑和魔法小道具的伙伴。", scores: { Bandle: 3 } }
        ]
    },
    {
        question: "在团队中，你的角色倾向于？",
        options: [
            { text: "发号施令的指挥官，负责战略和部署。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "技术专家，负责提供创新的解决方案。", scores: { Pilt: 3, Zaun: 1 } },
            { text: "精神领袖，提供道德指南和内心的平静。", scores: { Ionia: 3, Dema: 1 } },
            { text: "自由的探路者，负责寻找未知的机遇和风险。", scores: { Bilge: 3, Frel: 1 } }
        ]
    },

    // 4. 魔法与哲学 (Q19-Q24)
    {
        question: "你如何看待魔法的力量？",
        options: [
            { text: "魔法应被严格控制和禁止，以维护和平。", scores: { Dema: 3 } },
            { text: "魔法是工具，应该被科学地研究和应用。", scores: { Pilt: 3 } },
            { text: "魔法是生命的自然流动，应该被尊重和引导。", scores: { Ionia: 3, Ixtal: 1 } },
            { text: "魔法是通往混沌和无限可能性的通道。", scores: { Voi: 3, Zaun: 1 } }
        ]
    },
    {
        question: "你的天赋或特长最有可能与哪一方面有关？",
        options: [
            { text: "在恶劣环境下生存的坚韧和狩猎本能。", scores: { Frel: 3 } },
            { text: "对微小、隐藏事物的好奇心和发现它们的能力。", scores: { Bandle: 3 } },
            { text: "领导力、煽动性和统治他人的能力。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "机械、化学工程和不受限制的实验。", scores: { Zaun: 3, Pilt: 1 } }
        ]
    },
    {
        question: "面对一个古老的誓言或契约，你的态度是？",
        options: [
            { text: "契约是力量的体现，必须用鲜血和荣耀来维护。", scores: { Dema: 3, Frel: 1 } },
            { text: "如果它不再有利可图，就应该被抛弃。", scores: { Noxus: 3, Bilge: 1 } },
            { text: "如果契约能带来更伟大的进步，就应该研究其原理。", scores: { Pilt: 2, Shurima: 1 } },
            { text: "契约的力量超越时间，它影响着你存在的本质。", scores: { SI: 3, Targon: 1 } }
        ]
    },
    {
        question: "你如何看待神祇和超越凡人的存在？",
        options: [
            { text: "他们是需要被攀登和超越的挑战。", scores: { Targon: 3, Noxus: 1 } },
            { text: "他们是过去的象征，如今已沉睡，等待复兴。", scores: { Shurima: 3, SI: 1 } },
            { text: "他们是自然界元素和魔法的具象化，与生命息息相关。", scores: { Ixtal: 3, Ionia: 1 } },
            { text: "他们可能是外来的、有待研究的生物体。", scores: { Pilt: 2, Voi: 1 } }
        ]
    },
    {
        question: "你更愿意用什么武器战斗？",
        options: [
            { text: "一把经过严格训练和仪式加持的精良剑盾。", scores: { Dema: 3 } },
            { text: "充满高压蒸汽或腐蚀性毒液的改装工具。", scores: { Zaun: 3, Bilge: 1 } },
            { text: "原始的冰斧或石器，经过多年的磨练。", scores: { Frel: 3 } },
            { text: "一把能射出精准光束或高爆弹药的未来枪械。", scores: { Pilt: 3 } }
        ]
    },
    {
        question: "你对旅行的看法是？",
        options: [
            { text: "旅行是为了寻找更多可以征服或掠夺的地方。", scores: { Noxus: 3, Bilge: 1 } },
            { text: "旅行是为了寻找那些未被发现的奇妙之地。", scores: { Bandle: 3 } },
            { text: "旅行是为了寻找内心的平静和精神上的修行。", scores: { Ionia: 3, Targon: 1 } },
            { text: "旅行是为了将昔日的荣耀散布到世界的每一个角落。", scores: { Shurima: 3, Dema: 1 } }
        ]
    },

    // 5. 个人倾向与世界观 (Q25-Q30)
    {
        question: "当你身处险境时，你会选择？",
        options: [
            { text: "用华丽的魔法引爆周围的元素，制造混乱。", scores: { Ixtal: 3, Zaun: 1 } },
            { text: "利用周围的黑暗和恐惧隐藏并攻击。", scores: { SI: 3, Voi: 1 } },
            { text: "依靠你的部落兄弟姐妹，集体对抗敌人。", scores: { Frel: 3, Dema: 1 } },
            { text: "依靠你精心准备的高科技装备逃脱。", scores: { Pilt: 3, Bandle: 1 } }
        ]
    },
    {
        question: "你对“变化”的态度是？",
        options: [
            { text: "变化是必然的，我拥抱它，并享受它带来的混沌。", scores: { Voi: 3, Zaun: 1 } },
            { text: "变化是危险的，应该尽力抵制，维持现状的纯洁。", scores: { Dema: 3, Ixtal: 1 } },
            { text: "变化是机会，能让我找到新的财富和冒险。", scores: { Bilge: 3, Noxus: 1 } },
            { text: "变化是生命的常态，只有适应和学习才能生存。", scores: { Ionia: 3, Shurima: 1 } }
        ]
    },
    {
        question: "你的朋友形容你是一个什么样的人？",
        options: [
            { text: "总是按时完成任务，值得信赖，但有点严肃。", scores: { Dema: 2, Pilt: 1 } },
            { text: "想法奇特，喜欢捣乱，但总能带来小小的惊喜。", scores: { Bandle: 3, Zaun: 1 } },
            { text: "目标明确，不轻易动摇，且有些霸道。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "冷静平和，但你内心的执着和悲伤很深。", scores: { Ionia: 1, SI: 2 } }
        ]
    },
    {
        question: "当你看到一个需要帮助的人时，你会？",
        options: [
            { text: "评估风险和收益，如果有利可图就伸出援手。", scores: { Bilge: 3, Noxus: 1 } },
            { text: "无私地伸出援手，这是你的责任和荣耀。", scores: { Dema: 3, Frel: 1 } },
            { text: "通过教导他们技能或提供工具，让他们自力更生。", scores: { Pilt: 3, Zaun: 1 } },
            { text: "相信这是他们的命运和修行，不轻易干预。", scores: { Targon: 3, Ionia: 1 } }
        ]
    },
    {
        question: "你更愿意生活在一个怎样的社会中？",
        options: [
            { text: "一个每个人都用元素魔法和谐共处的原始社会。", scores: { Ixtal: 3, Ionia: 1 } },
            { text: "一个拥有明确的阶级和统治者，高效运转的帝国。", scores: { Noxus: 3, Shurima: 1 } },
            { text: "一个充满微小魔法，远离凡间烦恼的快乐之地。", scores: { Bandle: 3 } },
            { text: "一个科技高度发达，但充满混乱和底层反抗的城市。", scores: { Zaun: 3, Voi: 1 } }
        ]
    },
    {
        question: "你最想获得哪种超凡能力？",
        options: [
            { text: "控制时间和空间，超越凡人的感知。", scores: { Targon: 3 } },
            { text: "不朽的生命，能亲眼见证并恢复古代荣光。", scores: { Shurima: 3, SI: 1 } },
            { text: "能够腐蚀、虚化万物的混沌力量。", scores: { Voi: 3 } },
            { text: "能够与万物沟通，并引导自然力量的能力。", scores: { Ionia: 2, Ixtal: 1 } }
        ]
    }
];


// =================================================================
// 3. 核心逻辑和函数
// =================================================================

let currentQuestionIndex = 0;
// 初始分数变量 (包含全部 13 个地区，全部设为 0)
let scores = {
    'Dema': 0, 'Noxus': 0, 'Pilt': 0, 'Ionia': 0, 'Zaun': 0,
    'Frel': 0, 'Bilge': 0, 'Targon': 0, 'Shurima': 0, 'Voi': 0,
    'Bandle': 0, 'Ixtal': 0, 'SI': 0 
};

// 获取 DOM 元素
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const questionNumberEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');

// 准备并显示下一道题目
function loadQuestion() {
    if (currentQuestionIndex < questions.length) {
        const q = questions[currentQuestionIndex];
        
        // 更新问题编号和文本
        questionNumberEl.textContent = `问题 ${currentQuestionIndex + 1} / ${questions.length}`;
        questionTextEl.textContent = q.question;
        
        // 清空旧选项
        optionsContainer.innerHTML = ''; 

        // 动态创建选项按钮
        q.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            // 点击时，调用 answerQuestion 并传入对应的分数对象
            button.onclick = () => answerQuestion(option.scores);
            optionsContainer.appendChild(button);
        });

    } else {
        // 题目全部答完，显示结果
        showResult();
    }
}

// 处理用户的答案
function answerQuestion(optionScores) {
    // 累加分数
    for (const city in optionScores) {
        // 确保分数不会加到不存在的城邦上（尽管我们已经全面定义了）
        if (scores.hasOwnProperty(city)) {
             scores[city] += optionScores[city];
        }
    }
    
    // 移动到下一题并加载
    currentQuestionIndex++;
    loadQuestion();
}

// 计算并显示最终结果
function showResult() {
    // 1. 切换显示区域
    quizArea.classList.add('hidden');
    resultArea.classList.remove('hidden');

    let highestScore = -1;
    let finalCityKey = '';
    const scoreDetailsEl = document.getElementById('score-details');
    scoreDetailsEl.innerHTML = ''; // 清空旧的属性列表
    
    // 2. 遍历分数，找出最高分，并生成属性列表 HTML
    for (const cityKey in scores) {
        if (scores[cityKey] > highestScore) {
            highestScore = scores[cityKey];
            finalCityKey = cityKey;
        }

        // 创建一个分数显示的行
        const cityName = resultsMap[cityKey].name.split(' ')[0]; // 只取中文名
        const scoreItem = document.createElement('p');
        
        // 假设最高分可能达到 90 分左右 (30题 * 3分)
        const maxExpectedScore = 90; 
        const percentage = (scores[cityKey] / maxExpectedScore) * 100;
        
        scoreItem.innerHTML = `
            <strong>${cityName}:</strong> 
            <span class="score-value">${scores[cityKey]} 分</span>
            <div class="score-bar-container">
                <div class="score-bar" style="width: ${percentage}%;"></div>
            </div>
        `;
        scoreDetailsEl.appendChild(scoreItem);
    }
    
    // 3. 显示最终结果
    const finalResult = resultsMap[finalCityKey];
    document.getElementById('final-city-name').textContent = finalResult.name;
    document.getElementById('city-description').textContent = finalResult.description;
}

// 重新开始测试
function resetQuiz() {
    // 重置变量
    currentQuestionIndex = 0;
    // 重置分数
    scores = {
        'Dema': 0, 'Noxus': 0, 'Pilt': 0, 'Ionia': 0, 'Zaun': 0,
        'Frel': 0, 'Bilge': 0, 'Targon': 0, 'Shurima': 0, 'Voi': 0,
        'Bandle': 0, 'Ixtal': 0, 'SI': 0 
    };

    // 切换显示区域
    resultArea.classList.add('hidden');
    quizArea.classList.remove('hidden');
    
    // 重置首页显示状态
    startButton.classList.remove('hidden');
    questionTextEl.style.display = 'none';
    optionsContainer.style.display = 'none';
    questionNumberEl.textContent = '点击下方按钮开始测试';
}

// 4. 事件监听器和初始化

// 点击“开始测试”按钮
startButton.addEventListener('click', () => {
    // 隐藏开始按钮，显示问题文本和选项
    startButton.classList.add('hidden');
    questionTextEl.style.display = 'block'; 
    optionsContainer.style.display = 'block'; 
    loadQuestion();
});

// 点击“重新测试”按钮
restartButton.addEventListener('click', resetQuiz);

// 首次加载时，初始化页面状态
window.onload = function() {
    questionTextEl.style.display = 'none';
    optionsContainer.style.display = 'none';
};