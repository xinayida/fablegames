/**
 * FableGames - Games Data Repository & Schema Definition
 * Exported to window.GAMES_DATA
 * 
 * Inspired by CrazyGames, this data module provides rich metadata, 
 * localization (zh-CN & en), category indices, and lookup helpers.
 */

(function () {
  'use strict';

  /**
   * Category Definitions
   */
  const CATEGORIES = [
    { id: 'all', name: '全部', nameEn: 'All Games', icon: '🎮', color: '#7c3aed' },
    { id: 'hot', name: '热门推荐', nameEn: 'Hot & Trending', icon: '🔥', color: '#ef4444' },
    { id: 'adventure', name: '3A冒险', nameEn: '3A Adventure', icon: '🧭', color: '#f59e0b' },
    { id: 'action', name: '动作射击', nameEn: 'Action & Shooting', icon: '⚡', color: '#06b6d4' },
    { id: 'racing', name: '竞速漂移', nameEn: 'Racing & Speed', icon: '🏎️', color: '#3b82f6' },
    { id: 'rpg', name: '角色扮演', nameEn: 'RPG & MOBA', icon: '🛡️', color: '#8b5cf6' },
    { id: 'casual', name: '休闲治愈', nameEn: 'Casual & Relaxing', icon: '🧩', color: '#10b981' },
    { id: 'arcade', name: '经典街机', nameEn: 'Arcade Classics', icon: '👾', color: '#ec4899' }
  ];

  /**
   * Master Games List
   */
  const GAMES = [
    {
        "id": "saltline",
        "slug": "saltline-3a-fps",
        "title": "Saltline · 盐线 (3A第一人称射击)",
        "titleEn": "Saltline: 3A Web FPS",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "FPS",
            "3A大作",
            "第一人称",
            "Three.js",
            "光影画质"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "FPS",
            "3A Quality",
            "Shooter",
            "Three.js",
            "Raytracing"
        ],
        "rating": 4.9,
        "ratingCount": 28450,
        "plays": "235.8K",
        "playsNum": 235800,
        "featured": true,
        "hot": true,
        "isNew": false,
        "releaseDate": "2024-11-10",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://realcodebear.github.io/saltline-fable-5.2/",
        "originalUrl": "https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp",
        "githubUrl": "https://github.com/realcodebear/saltline-fable-5.2",
        "cover": "assets/covers/saltline.webp",
        "summary": "由 Claude Fable 5.2 全自动端到端编码生成的 3A 级写实光影码头第一人称射击游戏。",
        "summaryEn": "AAA photorealistic browser FPS set in an industrial container port, 100% crafted end-to-end by Claude Fable 5.2.",
        "description": "《Saltline》是 AI 游戏开发史上的标志性里程碑作品。由 Claude Fable 5.2 独立端到端编写生成，涵盖程序化写实集装箱码头、体积雾与柔和阴影、机械瞄具射击手感与动态音效合成。体验震撼的下一代网页端原生 3A 画面。",
        "descriptionEn": "Saltline is a landmark achievement in generative AI game development. Created end-to-end by Claude Fable 5.2, it independently renders procedural port containers, volumetric lighting, PCF soft shadows, realistic recoil kinematics, and synthesized WebAudio.",
        "features": [
            "100% 由 Claude Fable 5.2 独立编写的原生 WebGL / Three.js 3A 射击内核",
            "超写实工业集装箱码头微型关卡与动态昼夜天光",
            "真实的枪械后坐力扩散、机械瞄准 (ADS) 与换弹动画",
            "WebAudio 纯合成枪声与环境无线电通讯"
        ],
        "featuresEn": [
            "100% End-to-end coded by Claude Fable 5.2 with pure browser WebGL runtime",
            "Photorealistic container seaport arena with dynamic atmospheric lighting",
            "Physical weapon recoil, aim-down-sights (ADS) mechanics and reload cadence",
            "Pure procedural WebAudio sound design with tactical radio chatter"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "角色战术跑位移动",
                "actionEn": "Tactical Movement"
            },
            {
                "key": "鼠标移动",
                "action": "准星转动与精准瞄准",
                "actionEn": "Aim View / Reticle"
            },
            {
                "key": "鼠标左键",
                "action": "开火射击",
                "actionEn": "Fire Weapon"
            },
            {
                "key": "鼠标右键",
                "action": "机械瞄具瞄准 (ADS)",
                "actionEn": "Aim Down Sights"
            },
            {
                "key": "R 键",
                "action": "更换弹匣",
                "actionEn": "Reload Magazine"
            },
            {
                "key": "空格 Space",
                "action": "跳跃攀爬",
                "actionEn": "Jump"
            },
            {
                "key": "Shift 键",
                "action": "战术冲刺",
                "actionEn": "Tactical Sprint"
            },
            {
                "key": "C 键",
                "action": "下蹲避弹",
                "actionEn": "Crouch"
            },
            {
                "key": "E 键",
                "action": "切断中继器 / 目标交互",
                "actionEn": "Cut Relay / Interact"
            }
        ],
        "gif": "assets/gifs/saltline.gif"
    },
    {
        "id": "qq-speed-3d",
        "slug": "qq-speed-3d-racing",
        "title": "QQ飞车 3D · 极速漂移",
        "titleEn": "QQ Speed 3D: Drift Racing",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "竞速",
            "QQ飞车",
            "漂移",
            "3D",
            "秋名山",
            "道具赛",
            "氮气"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Racing",
            "QQ Speed",
            "Drifting",
            "3D Nitro",
            "Arcade",
            "Multi-Track"
        ],
        "rating": 4.9,
        "ratingCount": 36200,
        "plays": "312.4K",
        "playsNum": 312400,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-11",
        "developer": "Claude Fable 5.2 Studio",
        "developerEn": "Claude Fable 5.2 Studio",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/qq-speed-3d.html",
        "originalUrl": "https://lf3-static.bytednsdoc.com/obj/eden-cn/nulojnulwlo/qqfeiche3d/index.html",
        "githubUrl": "https://github.com/riba2534/claude-opus-5-5-demo",
        "cover": "assets/covers/qq-speed-3d.webp",
        "summary": "由 Claude Fable 5.2 制作的高保真 3D 竞速大作！纯 WebGL 还原 QQ飞车经典地图（11城、爱琴海、金字塔），支持漂移集气与双喷！",
        "summaryEn": "100% Crafted by Claude Fable 5.2: High-fidelity 3D browser drift racing homage to QQ Speed with iconic tracks and nitro combos.",
        "description": "浏览器里的 3D 竞速盛宴！深度复刻端游 QQ飞车的核心驾驶手感：贴墙漂移、双喷触发、大喷过弯，包含11城、情迷爱琴海、法老金字塔与雪地大冒险多张经典赛道，支持计时赛与道具赛！",
        "descriptionEn": "The definitive 3D browser drift racing homage. Recreates the high-speed thrill of QQ Speed: sharp corner drifts, double boost jets, nitro burst timing across classic maps including 11 City, Aegean Coast, and Pharaoh Pyramids.",
        "features": [
            "四张经典端游地图：11城、情迷爱琴海、金字塔与雪地",
            "真实赛车物理与漂移集气系统（小喷、双喷、CW/CWW 进阶喷）",
            "酷炫氮气残影光效与动感 BGM 伴奏"
        ],
        "featuresEn": [
            "Four classic tracks: 11 City, Aegean Romance, Pyramids and Snowland",
            "Authentic vehicle dynamics with drift gauge, mini-jet and double-boost combos",
            "Vibrant neon nitro exhaust trails and high-octane racing BGM"
        ],
        "controls": [
            {
                "key": "↑ 或 W",
                "action": "油门加速前进",
                "actionEn": "Accelerate"
            },
            {
                "key": "↓ 或 S",
                "action": "倒车 / 刹车减速",
                "actionEn": "Reverse / Brake"
            },
            {
                "key": "← → 或 A D",
                "action": "方向盘转向",
                "actionEn": "Steer Left / Right"
            },
            {
                "key": "Shift 键",
                "action": "入弯长按漂移集气",
                "actionEn": "Hold Shift to Drift"
            },
            {
                "key": "Ctrl 键 或 空格",
                "action": "释放超级氮气 / 小喷加速",
                "actionEn": "Nitro Boost / Mini-Jet"
            },
            {
                "key": "R 键",
                "action": "车辆脱困快速复位",
                "actionEn": "Reset Car Position"
            }
        ],
        "gif": "assets/gifs/qq-speed-3d.gif"
    },
    {
        "id": "cf-transport-ship",
        "slug": "cf-transport-ship-3d",
        "title": "穿越火线 · 运输船 3D",
        "titleEn": "CrossFire: Transport Ship 3D",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "CF",
            "穿越火线",
            "运输船",
            "FPS",
            "团队竞技",
            "保卫者",
            "对战"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "CrossFire",
            "FPS",
            "Transport Ship",
            "Team Deathmatch",
            "Classic Map",
            "Bots"
        ],
        "rating": 4.8,
        "ratingCount": 31800,
        "plays": "278.9K",
        "playsNum": 278900,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-11",
        "developer": "Claude Fable 5.2 Studio",
        "developerEn": "Claude Fable 5.2 Studio",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/cf-transport-ship.html",
        "originalUrl": "https://lf3-static.bytednsdoc.com/obj/eden-cn/nulojnulwlo/cf-transport-ship/transport-ship.html",
        "githubUrl": "https://github.com/riba2534/claude-opus-5-5-demo",
        "cover": "assets/covers/cf-transport-ship.webp",
        "summary": "由 Claude Fable 5.2 打造的经典穿越火线「运输船」3D 原生复刻：团队竞技对决，保卫者 vs 潜伏者！",
        "summaryEn": "Web 3D remake of the iconic CrossFire Transport Ship cargo map, 100% crafted & coded by Claude Fable 5.2.",
        "description": "亿万玩家青春记忆重现！穿越火线经典地图「运输船」网页 3D 复刻：红蓝集装箱掩体、中桥对狙、地道奇袭，支持团队竞技阵营选择、高智能 BOT 人机对抗与真实打击击杀反馈！",
        "descriptionEn": "The battle that defined an era. Transport Ship returns in full 3D right inside your browser: container cover shootouts, sniper alley, vent ducts, team deathmatch mechanics with aggressive AI bots.",
        "features": [
            "1:1 高保真还原运输船甲板集装箱与通风管道地图结构",
            "多武器随心切换：经典 M4A1、AK47、AWM 狙击枪与军用铁锹",
            "连杀语音播报 (Double Kill / Headshot / Multi Kill)"
        ],
        "featuresEn": [
            "Accurate 1:1 scale reproduction of the cargo ship deck and ventilation tunnels",
            "Arsenal of iconic arms: M4A1, AK-47, AWM Sniper rifle and combat knife",
            "Authentic killstreak announcer sound bites (Headshot, Double Kill, Ace)"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "战术跑位移动",
                "actionEn": "Tactical Movement"
            },
            {
                "key": "鼠标移动",
                "action": "准星瞄准视角",
                "actionEn": "Aim View / Crosshair"
            },
            {
                "key": "鼠标左键",
                "action": "开火点射 / 扫射",
                "actionEn": "Fire Weapon"
            },
            {
                "key": "鼠标右键",
                "action": "狙击枪开镜 / 重击",
                "actionEn": "Sniper Scope / Knife Heavy Attack"
            },
            {
                "key": "R 键",
                "action": "快速换弹匣",
                "actionEn": "Reload"
            },
            {
                "key": "空格 Space",
                "action": "跳跃上集装箱箱顶",
                "actionEn": "Jump onto Containers"
            },
            {
                "key": "Shift 键",
                "action": "静步走 (隐蔽脚步)",
                "actionEn": "Silent Walk"
            },
            {
                "key": "1 2 3 4",
                "action": "主武器 / 手枪 / 近战 / 投掷",
                "actionEn": "Primary / Sidearm / Melee / Grenade"
            }
        ],
        "gif": "assets/gifs/cf-transport-ship.gif"
    },
    {
        "id": "black-myth-wukong",
        "slug": "black-myth-destined-one",
        "title": "黑神话 · 悟空 (天命人)",
        "titleEn": "Black Myth: Wukong (Destined One)",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "黑神话",
            "悟空",
            "天命人",
            "金箍棒",
            "西游",
            "定身术",
            "3D"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Black Myth Wukong",
            "Monkey King",
            "Destined One",
            "Action RPG",
            "Soulslike",
            "Staff Combos"
        ],
        "rating": 4.9,
        "ratingCount": 58900,
        "plays": "526.1K",
        "playsNum": 526100,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-11",
        "developer": "Claude Fable 5.2 Studio",
        "developerEn": "Claude Fable 5.2 Studio",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://wukong.cnmwx.com/",
        "originalUrl": "https://wukong.cnmwx.com/",
        "githubUrl": "https://github.com/oneoyn",
        "cover": "assets/covers/black-myth-wukong.webp",
        "summary": "由 Claude Fable 5.2 打造的三维西游动作 RPG，扮演天命人，重温六卷西行路。劈棍连击与神通法术！",
        "summaryEn": "3D Journey to the West action RPG crafted by Claude Fable 5.2. Play as the Destined One with fluid staff arts and spells.",
        "description": "重走西行路，踏碎凌霄！《黑神话 · 悟空 (天命人)》网页高精版还原端游硬核战斗体验：棍法连段行云流水，识破化解强敌招式，施展奇术定身、聚形散气残影与铜头铁臂抵挡万千攻击！",
        "descriptionEn": "Embark on the perilous journey westward. A browser-native soulslike homage to Black Myth: Wukong. Master stance transitions, fluid staff combinations, precision counter-attacks, and mythical Daoist spells.",
        "features": [
            "次世代写实中式神话风格场景与雪地、松林材质表现",
            "劈棍法、立棍法与戳棍法自由连段与气力槽管理",
            "经典奇术神通：定身法定怪、聚形散气隐身与安身法阵"
        ],
        "featuresEn": [
            "Photorealistic Chinese mythical environments with snow, mud and pine bark shaders",
            "Smash, Pillar, and Thrust staff combat stances with stamina discipline",
            "Signature spells: Immobilize, Cloud Step decoy, and Rock Solid parry"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "身形奔跑跑位",
                "actionEn": "Move & Sprint"
            },
            {
                "key": "鼠标移动",
                "action": "视角转动与锁定目标",
                "actionEn": "Camera & Target Lock"
            },
            {
                "key": "鼠标左键",
                "action": "金箍棒轻击连续技",
                "actionEn": "Light Attack Combo"
            },
            {
                "key": "鼠标右键",
                "action": "蓄力重击劈棍 / 识破",
                "actionEn": "Heavy Stance / See Through"
            },
            {
                "key": "空格 Space",
                "action": "灵巧残影完美闪避",
                "actionEn": "Perfect Dodge"
            },
            {
                "key": "1 2 3 4",
                "action": "定身术 / 聚形散气 / 铜头铁臂",
                "actionEn": "Cast Mythic Spells"
            }
        ],
        "gif": "assets/gifs/black-myth-wukong.gif"
    },
    {
        "id": "pelican-bike",
        "slug": "pelican-bike-cruise",
        "title": "鹈鹕骑单车 · 沿海追鱼",
        "titleEn": "Pelican on a Bike: Coastline Cruise",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "鹈鹕",
            "骑行",
            "单车",
            "治愈",
            "海浪",
            "追鱼",
            "3D独立"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Pelican",
            "Bicycle",
            "Casual",
            "Ocean Waves",
            "Sunset",
            "Procedural 3D"
        ],
        "rating": 4.9,
        "ratingCount": 18200,
        "plays": "154.2K",
        "playsNum": 154200,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-11",
        "developer": "Claude Fable 5.2 Studio",
        "developerEn": "Claude Fable 5.2 Studio",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/pelican-bike.html",
        "originalUrl": "https://lf3-static.bytednsdoc.com/obj/eden-cn/nulojnulwlo/pelican-bike/index.html",
        "githubUrl": "https://github.com/riba2534/claude-opus-5-5-demo",
        "cover": "assets/covers/pelican-bike.webp",
        "summary": "Claude Fable 5.2 打造的治愈系 3D 漫游作品！可爱白鹈鹕骑着复古单车在落日海岸线追逐鱼群！",
        "summaryEn": "Pure zen 3D coastline cruising 100% crafted & coded by Claude Fable 5.2.",
        "description": "极富艺术美感的治愈系 3D 休闲漫游作品。戴着飞行头盔与飘逸红围巾的白鹈鹕，骑着复古老式脚踏车，沿海岸公路慢节奏骑行。欣赏实时渲染的 Gerstner 海浪波动、落日晚霞与昼夜流转，享受轻松悠扬的合成音乐。",
        "descriptionEn": "A soul-soothing, visually crafted 3D leisure journey. Guide a charming pelican donned with a retro helmet and flowing wool scarf cycling down the shoreline. Enjoy procedural wave crests, dynamic sunsets, and lofi synthesizers.",
        "features": [
            "实时 3D 程序化动画：真实踩踏板 IK 骨骼与围巾布料动态",
            "动态物理海浪、日升日落昼夜光影与跃水飞鱼",
            "治愈减压的合成器氛围音乐与清脆车铃音效"
        ],
        "featuresEn": [
            "Procedural IK bicycling motion with wind-reactive fabric scarf physics",
            "Gerstner ocean wave simulation, day-night sun cycle, and leaping fish",
            "Relaxing ambient synthesizer score and interactive bell chime"
        ],
        "controls": [
            {
                "key": "W 或 ↑ 键",
                "action": "踩脚踏板加速骑行",
                "actionEn": "Pedal Forward"
            },
            {
                "key": "A D 或 ← →",
                "action": "左右转向沿海漫游",
                "actionEn": "Steer Left / Right"
            },
            {
                "key": "空格 Space",
                "action": "叮咚按响自行车铃铛",
                "actionEn": "Ring Bicycle Bell"
            },
            {
                "key": "鼠标拖拽",
                "action": "360° 自由旋转观景镜头",
                "actionEn": "Orbit Camera"
            }
        ],
        "gif": "assets/gifs/pelican-bike.gif"
    },
    {
        "id": "elemental-mage",
        "slug": "elemental-mage-battle",
        "title": "元素法师 · 火球与闪电",
        "titleEn": "Elemental Mage: Fire & Lightning",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "法术",
            "射击",
            "连击",
            "火球",
            "闪电",
            "魔法",
            "连环爆炸"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Magic",
            "Shooter",
            "Combos",
            "Fireball",
            "Lightning",
            "Spells",
            "Particles"
        ],
        "rating": 4.8,
        "ratingCount": 11200,
        "plays": "86.2K",
        "playsNum": 86200,
        "featured": false,
        "hot": false,
        "isNew": false,
        "releaseDate": "2024-11-10",
        "developer": "Claude Fable 5.2 Studio",
        "developerEn": "Claude Fable 5.2 Studio",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/elemental-mage.html",
        "githubUrl": "https://github.com/xinayida/fablegames",
        "cover": "assets/covers/elemental-mage.webp",
        "summary": "Claude Fable 5.2 独立制作的元素法师！在战场中交织轰击连珠火球与连锁闪电，全屏割草解压！",
        "summaryEn": "High-octane top-down magic shooter 100% crafted & coded by Claude Fable 5.2.",
        "description": "节奏明快、特效华丽的 2D 俯视角法术弹幕射击游戏。玩家扮演全系奥术大法师，自由切换烈焰爆轰、连锁闪电与极寒冰锥，利用不同元素的相生相克引爆毁灭性的元素反应！",
        "descriptionEn": "High-octane top-down magic shooter. Harness primal elements: ignite flammable trails with fireballs, chain lightning across crowds, and freeze behemoths with glacial spikes.",
        "features": [
            "炫目粒子光效与流畅的 60FPS 连击战斗体验",
            "多系法术即时切换：火系爆发、冰系减速与雷系传导",
            "极简按键设计，即开即打"
        ],
        "featuresEn": [
            "Vibrant canvas particle visual effects and locked 60FPS combat",
            "Instant elemental switching: Fire explosive, Ice freeze, Lightning chain",
            "Snappy responsive controls for quick play sessions"
        ],
        "controls": [
            {
                "key": "鼠标移动",
                "action": "瞄准施法方向",
                "actionEn": "Aim Spell Direction"
            },
            {
                "key": "鼠标左键",
                "action": "释放元素法术爆发",
                "actionEn": "Cast Elemental Burst"
            },
            {
                "key": "1 2 3 键",
                "action": "切换 烈火 / 寒冰 / 闪电 形态",
                "actionEn": "Switch Fire / Frost / Lightning"
            }
        ],
        "gif": "assets/gifs/elemental-mage.gif"
    },
    {
        "id": "doubao-dance",
        "slug": "doubao-dance-3d-rhythm",
        "title": "豆包炫舞 · 3D节奏竞舞",
        "titleEn": "Doubao Dance: 3D Rhythm & Beat",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "豆包",
            "QQ炫舞",
            "音乐",
            "节奏",
            "3D",
            "舞蹈",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Doubao",
            "Dance",
            "Rhythm",
            "3D Stage",
            "Music",
            "Beat"
        ],
        "rating": 4.9,
        "ratingCount": 31800,
        "plays": "286.4K",
        "playsNum": 286400,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (riba2534)",
        "developerEn": "Claude Fable 5.2 (riba2534)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/doubao-dance.html",
        "originalUrl": "https://fable-5-2-doubao-dance.riba2534.cn/",
        "githubUrl": "https://github.com/riba2534/claude-opus-5-5-demo/tree/fable-5.2-doubao/doubao-dance",
        "cover": "assets/covers/doubao-dance.webp",
        "summary": "Claude Fable 5.2 独立生成的 3D 劲舞节奏游戏！敲方向键踩重拍，和豆包一起登台PK！",
        "summaryEn": "3D rhythm dance game generated end-to-end by Claude Fable 5.2. Hit arrows, catch the heavy beat and outdance three opponents!",
        "description": "敲方向键、踩重拍，和字节跳动的当家吉祥物豆包一起在霓虹 3D 舞台上对决！由 Claude Fable 5.2 独立端到端编写完成，融合了《QQ炫舞》与《劲舞团》经典判定机制，包含现场程序化生成的三首舞曲与完整 WebAudio 音效！",
        "descriptionEn": "Hit arrow keys, catch the downbeat, and take the stage with Doubao against three rivals. 100% generated by Claude Fable 5.2, featuring real-time WebAudio procedural soundtracks and authentic dance mechanics.",
        "features": [
            "Claude Fable 5.2 零人工改动端到端生成的 3D 网页节奏舞蹈内核",
            "经典 4K 方向键连击与空格重拍 Perfect 判定机制",
            "纯程序化 WebAudio 生成的三首电音舞曲与现场光影渲染",
            "官方豆包 3D 头模与细腻的肢体律动动效"
        ],
        "featuresEn": [
            "100% Generated by Claude Fable 5.2 with zero human code touchups",
            "Classic 4-key arrow combos + Space downbeat Perfect judgment",
            "Three procedural WebAudio electronic tracks and live stage spotlights",
            "Authentic 3D Doubao avatar with smooth dance kinematics"
        ],
        "controls": [
            {
                "key": "↑ ↓ ← → 方向键",
                "action": "敲击对应方向按键连击",
                "actionEn": "Hit Directional Arrows"
            },
            {
                "key": "空格 Space",
                "action": "在节拍圆球到达光标处敲击判定",
                "actionEn": "Hit Heavy Beat / Space"
            },
            {
                "key": "P 键",
                "action": "暂停 / 继续",
                "actionEn": "Pause / Resume"
            }
        ],
        "gif": "assets/gifs/doubao-dance.gif"
    },
    {
        "id": "voxel-gta",
        "slug": "fable-theft-auto-voxel",
        "title": "像素侠盗猎车手 · 城市漫游",
        "titleEn": "Fable Theft Auto: Voxel City",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "GTA",
            "开放世界",
            "体素",
            "驾车",
            "射击",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "GTA",
            "Open World",
            "Voxel",
            "Driving",
            "Shooting",
            "Three.js"
        ],
        "rating": 4.8,
        "ratingCount": 24500,
        "plays": "215.3K",
        "playsNum": 215300,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/voxel-gta.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/voxel-gta-city/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/voxel-gta-city",
        "cover": "assets/covers/voxel-gta.webp",
        "summary": "Claude Fable 单提示词生成的体素版 GTA！驾驶车辆漫游积木都市，接受任务单挑市中心线人！",
        "summaryEn": "Voxel GTA clone generated one-shot by Claude Fable. Steal cars, cruise blocky streets, and complete the downtown snitch hit mission!",
        "description": "《Fable Theft Auto 5.1》是由 Claude Fable 5.1+ 通过单轮 Prompt 一次性写成的体素风 3D 开放世界动作游戏。漫步在庞大的积木城市中，抢夺路过的小轿车飞驰，切换手枪与冲锋枪，消灭市中心的敌对目标。",
        "descriptionEn": "Created one-shot by Claude Fable 5.1+, Fable Theft Auto is a 3D voxel sandbox action game. Steal and drive vehicles, toggle firearms, and track down targets across an interactive blocky metropolis.",
        "features": [
            "Three.js 驱动的高性能 3D 体素大世界与载具动力学系统",
            "无缝上车驾驶与下车步行动作切换",
            "多枪械切换、弹药装填与后坐力射击手感"
        ],
        "featuresEn": [
            "Smooth Three.js voxel urban world with driving physics",
            "Seamless vehicle enter/exit and on-foot mechanics",
            "Multiple weapons, reload cycle, and reticle targeting"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "角色移动 / 车辆驾驶油门转向",
                "actionEn": "Move / Steer & Accelerate"
            },
            {
                "key": "鼠标瞄准 + 左键",
                "action": "开火射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "F 键 或 E 键",
                "action": "进入 / 离开车辆",
                "actionEn": "Enter / Exit Vehicle"
            },
            {
                "key": "1 2 3 键 / Q 键",
                "action": "切换武器库装备",
                "actionEn": "Switch Weapons"
            },
            {
                "key": "R 键",
                "action": "填装弹药",
                "actionEn": "Reload"
            }
        ],
        "gif": "assets/gifs/voxel-gta.gif"
    },
    {
        "id": "frostline-kart",
        "slug": "frostline-kart-racing",
        "title": "霜线卡丁车 · 极地冰雪竞速",
        "titleEn": "Frostline Kart: Snow Circuit",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "卡丁车",
            "竞速",
            "冰雪",
            "漂移",
            "道具赛",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Kart",
            "Racing",
            "Snow",
            "Drift",
            "Powerups",
            "Three.js"
        ],
        "rating": 4.8,
        "ratingCount": 19800,
        "plays": "178.6K",
        "playsNum": 178600,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/frostline-kart.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/mario-kart-snow/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/mario-kart-snow",
        "cover": "assets/covers/frostline-kart.webp",
        "summary": "Claude Fable 独立构建的 3D 冰雪卡丁车！8 辆赛车同场角逐，弯道漂移超车夺冠！",
        "summaryEn": "Low-poly 3D snow circuit kart racer generated one-shot by Claude Fable. Battle 7 AI racers across 3 thrilling laps!",
        "description": "纯原生 Three.js 打造的 3D 冰雪卡丁车大奖赛。与 7 位 AI 赛车手在冰封松林环形赛道上展开 3 圈极限竞速，借助路面加速带冲刺、释放导弹阻碍对手！",
        "descriptionEn": "3D low-poly Mario Kart style racer crafted one-shot by Claude Fable. Compete against 7 smart AI karts with chase cam, drift physics, boost pads and defensive items.",
        "features": [
            "8 辆赛车同场竞技，第三人称追尾镜头平滑跟踪",
            "冰面摩擦力、弯道漂移与减速雪堆真实模拟",
            "赛道随机道具箱与攻击导弹机制"
        ],
        "featuresEn": [
            "8-kart dynamic grid with smooth 3rd-person chase camera",
            "Snow/ice surface friction model with drift kinematics",
            "Item boxes and tactical projectile combat"
        ],
        "controls": [
            {
                "key": "↑ 或 W 键",
                "action": "油门加速",
                "actionEn": "Accelerate"
            },
            {
                "key": "↓ 或 S 键",
                "action": "刹车倒车",
                "actionEn": "Brake / Reverse"
            },
            {
                "key": "← → 或 A D",
                "action": "方向盘转向漂移",
                "actionEn": "Steer Left / Right"
            },
            {
                "key": "空格 Space / E 键",
                "action": "释放拾取的赛车道具",
                "actionEn": "Use Item"
            }
        ],
        "gif": "assets/gifs/frostline-kart.gif"
    },
    {
        "id": "robo-tennis",
        "slug": "robo-tennis-3d-arena",
        "title": "机器人网球 · 3D竞技场",
        "titleEn": "Robo Tennis: 3D Robot Match",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "网球",
            "机器人",
            "3D",
            "体育",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Tennis",
            "Robot",
            "3D",
            "Sports",
            "Three.js"
        ],
        "rating": 4.7,
        "ratingCount": 15400,
        "plays": "132.8K",
        "playsNum": 132800,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/robo-tennis.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/robot-tennis/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/robot-tennis",
        "cover": "assets/covers/robo-tennis.webp",
        "summary": "第三人称 3D 机器人网球对决！掌控走位与击球时机，迎战身手敏捷的 CPU 选手！",
        "summaryEn": "Third-person 3D robot tennis game generated one-shot by Claude Fable. Master positioning and timing against a challenging AI CPU!",
        "description": "充满科幻霓虹质感的 3D 机器人网球比赛。玩家操控具有赛博机械骨骼的网球机器人，在精准物理弹跳判定下与 CPU 选手展开高水准的多拍拉锯与暴扣！",
        "descriptionEn": "Cyberpunk 3D robot tennis match built one-shot by Claude Fable. Features realistic ball bounces, racket swing kinematic timings, and adaptive CPU intelligence.",
        "features": [
            "完整的标准网球积分规则与发球/接发球系统",
            "精准的球拍触球点与球路落点物理模拟",
            "支持冲刺跑位、正反手切削与大力扣杀"
        ],
        "featuresEn": [
            "Official tennis scoring rules and serve cycles",
            "Physically grounded sweet-spot racket collision",
            "Sprint positioning, forehand/backhand slices and smashes"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "球场移动走位与击球变线瞄准",
                "actionEn": "Movement & Shot Direction"
            },
            {
                "key": "空格 Space / 鼠标点击",
                "action": "发球 / 挥拍击球",
                "actionEn": "Serve / Swing Racket"
            },
            {
                "key": "Shift 键",
                "action": "加速冲刺救球",
                "actionEn": "Sprint"
            }
        ],
        "gif": "assets/gifs/robo-tennis.gif"
    },
    {
        "id": "rail-rush",
        "slug": "rail-rush-subway-runner",
        "title": "铁道跑酷 · 极速冲锋",
        "titleEn": "Rail Rush: Subway Runner 3D",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "地铁跑酷",
            "3D",
            "无尽跑酷",
            "街机",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Subway Surfer",
            "3D Runner",
            "Endless",
            "Three.js"
        ],
        "rating": 4.8,
        "ratingCount": 22100,
        "plays": "198.7K",
        "playsNum": 198700,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/rail-rush.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/subway-runner/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/subway-runner",
        "cover": "assets/covers/rail-rush.webp",
        "summary": "致敬《地铁跑酷》的 3D 轨道冲刺！在呼啸疾驰的列车车顶翻滚跳跃，收集无尽金币！",
        "summaryEn": "Endless 3D subway runner generated one-shot by Claude Fable. Dodge oncoming express trains, jump barriers and collect coins!",
        "description": "经典地铁跑酷玩法的 3D 原生实现。玩家在三条铁轨间自如变道，躲避疾驰的客运列车与路障，踩着滑板在列车车顶飞速穿梭，挑战极限生还距离！",
        "descriptionEn": "Endless subway runner built one-shot by Claude Fable. Switch between three tracks, roll under signals, jump onto moving train roofs, and ride hoverboards.",
        "features": [
            "流畅的三轨道瞬时变道与跃迁手感",
            "动态迎面行驶的列车与障碍物程序化排布",
            "双击空格激活悬浮滑板保护机制"
        ],
        "featuresEn": [
            "Responsive 3-lane lane shifting and jump/roll kinematics",
            "Procedural oncoming train fleets and track barriers",
            "Double-spacebar hoverboard deployment"
        ],
        "controls": [
            {
                "key": "← → / A D 键",
                "action": "在三条铁轨间变道",
                "actionEn": "Switch Track Left / Right"
            },
            {
                "key": "↑ / W / 空格",
                "action": "跃过路障或跳上车顶",
                "actionEn": "Jump"
            },
            {
                "key": "↓ / S 键",
                "action": "下潜滑铲翻滚避障",
                "actionEn": "Roll Under Barriers"
            },
            {
                "key": "双击空格 Space",
                "action": "踩上悬浮滑板获得额外护盾",
                "actionEn": "Activate Hoverboard"
            }
        ],
        "gif": "assets/gifs/rail-rush.gif"
    },
    {
        "id": "crossy-farm",
        "slug": "crossy-farm-car",
        "title": "疯狂农场斑马线 · 冲出重围",
        "titleEn": "Crossy Farm: You Are the Car",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "天天过马路",
            "体素",
            "休闲",
            "农场",
            "Three.js"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Crossy Road",
            "Voxel",
            "Casual",
            "Farm",
            "Three.js"
        ],
        "rating": 4.7,
        "ratingCount": 16800,
        "plays": "147.2K",
        "playsNum": 147200,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/crossy-farm.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/crossy-farm-car/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/crossy-farm-car",
        "cover": "assets/covers/crossy-farm.webp",
        "summary": "反转版天天过马路！这次你是一辆小轿车，在遍布牛群与小鸡的田园乡道上疯狂穿行！",
        "summaryEn": "Crossy Road inverted! You are the car dodging stampeding herds of cows, sheep and chickens across endless countryside lanes.",
        "description": "经典休闲游戏《天天过马路》的趣味反向构想！玩家化身为一辆萌系体素小车，穿梭在无尽乡间公路上，灵活躲避横冲直撞的奶牛、绵羊和暴走小鸡，切记切勿原地驻留！",
        "descriptionEn": "A playful reverse of Crossy Road coded one-shot by Claude Fable. You drive the car across rural lanes populated by moving livestock with procedural voxel terrain.",
        "features": [
            "纯三维低多边形体素农场画风与生动动物模型",
            "单指/单键轻松点按即走的惬意操作",
            "动态递进难度与本地最高得分记录"
        ],
        "featuresEn": [
            "Low-poly voxel countryside with procedural farm livestock",
            "One-touch responsive hopping mechanics",
            "Progressive traffic pacing and local high score tracking"
        ],
        "controls": [
            {
                "key": "↑ / W / 点击",
                "action": "小车向前跳跃一格",
                "actionEn": "Hop Forward"
            },
            {
                "key": "← → / A D",
                "action": "左右横移变道避让",
                "actionEn": "Hop Left / Right"
            },
            {
                "key": "↓ / S 键",
                "action": "后退避险",
                "actionEn": "Hop Backward"
            }
        ],
        "gif": "assets/gifs/crossy-farm.gif"
    },
    {
        "id": "mario-world",
        "slug": "super-mario-world-1-1",
        "title": "超级马里奥 · 经典1-1关卡",
        "titleEn": "World 1-1: Super Mario Bros Classic",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "马里奥",
            "经典街机",
            "像素",
            "平台跳跃",
            "FC红白机"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Mario",
            "Retro Arcade",
            "Pixel Art",
            "Platformer",
            "NES"
        ],
        "rating": 4.9,
        "ratingCount": 38900,
        "plays": "345.1K",
        "playsNum": 345100,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/mario-world.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/mario-1-1/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/mario-1-1",
        "cover": "assets/covers/mario-world.webp",
        "summary": "Claude Fable 零素材单文件完美复刻红白机《超级马里奥兄弟》世界 1-1 关卡！",
        "summaryEn": "Pixel-perfect standalone Canvas 2D recreation of Super Mario Bros. World 1-1, coded one-shot by Claude Fable.",
        "description": "无需下载任何外部贴图与音效，全部基于纯前端 Canvas 2D 与 WebAudio 实时合成！从顶碎问号砖块、吃超级蘑菇变大、踩扁板栗仔，到钻进地下金币密室、滑下城堡终点旗杆，100% 还原童年红白机核心手感！",
        "descriptionEn": "Fully self-contained NES World 1-1 remake by Claude Fable. Features synthesized chiptune audio, power-up mushrooms, underground coin warp pipes, Goombas, Koopas and the flagpole finale.",
        "features": [
            "100% 纯代码绘制像素图块，零外部图片素材依赖",
            "经典 8-bit 方波音乐与吃金币/跳跃音效原生合成",
            "支持手柄/键盘/移动端触屏全平台操作"
        ],
        "featuresEn": [
            "100% procedural pixel sprite rendering with zero image assets",
            "Authentic 8-bit chip tunes and jump/coin sound effects",
            "Support for keyboard, touch controls and gamepads"
        ],
        "controls": [
            {
                "key": "A / D 或 左右方向键",
                "action": "左右跑动",
                "actionEn": "Run Left / Right"
            },
            {
                "key": "空格 Space / W / ↑",
                "action": "跳跃踩踏敌人 / 撞击砖块",
                "actionEn": "Jump / Stomp"
            },
            {
                "key": "Shift 键",
                "action": "按住冲刺加速跑 / 发射火球",
                "actionEn": "Sprint / Fireball"
            },
            {
                "key": "S / ↓ 键",
                "action": "下蹲 / 钻入特定绿色水管",
                "actionEn": "Crouch / Enter Pipe"
            }
        ],
        "gif": "assets/gifs/mario-world.gif"
    },
    {
        "id": "hollowmere",
        "slug": "hollowmere-terraria-survival",
        "title": "空洞之境 · 泰拉瑞亚沙盒生存",
        "titleEn": "Hollowmere: 2D Sandbox Survival",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "泰拉瑞亚",
            "沙盒",
            "生存",
            "挖矿",
            "锻造",
            "BOSS战"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Terraria",
            "Sandbox",
            "Survival",
            "Mining",
            "Crafting",
            "Boss Fight"
        ],
        "rating": 4.8,
        "ratingCount": 20600,
        "plays": "179.3K",
        "playsNum": 179300,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/hollowmere.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/terraria-sandbox/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/terraria-sandbox",
        "cover": "assets/covers/hollowmere.webp",
        "summary": "致敬《泰拉瑞亚》的 2D 像素沙盒生存大作！自由挖掘地表地底、砍树筑造家园、召唤并击溃克苏鲁之眼！",
        "summaryEn": "Terraria-style 2D sandbox survival game coded one-shot by Claude Fable. Mine ores, craft gear, build shelter, and summon the ancient Eye boss!",
        "description": "由 Claude Fable 单次写成的完整 2D 沙盒生存冒险游戏。拥有庞大的程序化生成地层（表层林地、泥土层、深渊岩石层与熔岩矿脉），玩家可以开采铜铁金矿、制造工作台与武器护甲、点燃火把照亮地底，并在黑夜召唤上古巨型 BOSS 决一死战！",
        "descriptionEn": "Feature-packed 2D procedural sandbox survival built one-shot by Claude Fable. Delve through subterranean strata, smelt ores, craft weapons, construct shelters, and face off with the Eye of Cthulhu.",
        "features": [
            "无尽深度的可破坏体素像素世界与矿物挖掘机制",
            "完善的背包物品栏、装备栏与合成系统",
            "动态昼夜流转、星空坠落与史诗巨兽 BOSS 战"
        ],
        "featuresEn": [
            "Destructible procedural block terrain with mining physics",
            "Full inventory management, equipment and crafting trees",
            "Dynamic day/night cycle, falling stars and multi-phase boss fights"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动走位与平台跳跃",
                "actionEn": "Move & Jump"
            },
            {
                "key": "鼠标左键",
                "action": "挥镐采矿 / 砍树 / 挥剑挥击敌人",
                "actionEn": "Mine Blocks / Attack"
            },
            {
                "key": "鼠标右键",
                "action": "放置方块 / 开启宝箱 / 交互",
                "actionEn": "Place Tile / Interact"
            },
            {
                "key": "数字键 1-9",
                "action": "快捷切换热键栏道具",
                "actionEn": "Select Hotbar Slot"
            }
        ],
        "gif": "assets/gifs/hollowmere.gif"
    },
    {
        "id": "flappy-skies",
        "slug": "flappy-skies-arcade",
        "title": "像素小鸟 · 晴空翱翔",
        "titleEn": "Flappy Skies: High-Flying Classic",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.1+",
            "AI制作",
            "Flappy Bird",
            "经典",
            "像素",
            "休闲",
            "挑战"
        ],
        "tagsEn": [
            "Claude Fable 5.1+",
            "AI Crafted",
            "Flappy Bird",
            "Classic",
            "Pixel Art",
            "Casual",
            "High Score"
        ],
        "rating": 4.7,
        "ratingCount": 14200,
        "plays": "124.5K",
        "playsNum": 124500,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.1+ (sorrycc)",
        "developerEn": "Claude Fable 5.1+ (sorrycc)",
        "aiEngine": "Claude Fable 5.1+",
        "fileUrl": "games/flappy-skies.html",
        "originalUrl": "https://sorrycc.github.io/fable-arcade/games/flappy-bird/",
        "githubUrl": "https://github.com/sorrycc/fable-arcade/tree/main/games/flappy-bird",
        "cover": "assets/covers/flappy-skies.webp",
        "summary": "高品质重制的经典像素小鸟！灵敏的物理气流重力判定，挑战穿梭绿水管的高分巅峰！",
        "summaryEn": "Polished browser recreation of Flappy Bird built one-shot by Claude Fable. Master delicate flap aerodynamics to clear endless pipe gates!",
        "description": "零外部资源加载的纯粹像素小鸟游戏。精致的渐变天空与云层视差滚动、细腻的振翅空气动力学抛物线、清脆的通过音效与高分排行榜，让人一旦开局就停不下来！",
        "descriptionEn": "Standalone Canvas 2D Flappy Bird remake crafted one-shot by Claude Fable. Features parallax sky scapes, precision wing-flap aerodynamics and satisfying chiptune effects.",
        "features": [
            "极度顺滑的 60FPS 物理下坠与振翅升力曲线",
            "随飞行里程自然更迭的晨昏与夜空背景",
            "支持空格、鼠标点击与移动端触控即点即玩"
        ],
        "featuresEn": [
            "Smooth 60FPS gravity and aerodynamic flap impulse physics",
            "Progressive sky transitions and parallax cloud layers",
            "Universal support for Space, mouse clicks and mobile tap"
        ],
        "controls": [
            {
                "key": "空格 Space / 鼠标左键 / 触屏",
                "action": "振翅向上飞跃一段高度",
                "actionEn": "Flap Wings to Ascend"
            }
        ],
        "gif": "assets/gifs/flappy-skies.gif"
    },
    {
        "id": "vector-descent",
        "slug": "descent-vector-lunar-lander",
        "title": "矢量月球着陆器 · 1970复古CRT",
        "titleEn": "Descent: Vector Lunar Lander",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "矢量图形",
            "月球着陆",
            "太空",
            "CRT",
            "物理模拟"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Vector CRT",
            "Lunar Lander",
            "Space",
            "Retro",
            "Physics"
        ],
        "rating": 4.9,
        "ratingCount": 26300,
        "plays": "210.8K",
        "playsNum": 210800,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/vector-descent.html",
        "originalUrl": "https://miaai-lab.github.io/Claude-Fable-5.2-HTML-Files/016-vector-lunar-descent.html",
        "githubUrl": "https://github.com/MiaAI-Lab/Claude-Fable-5.2-HTML-Files",
        "cover": "assets/covers/vector-descent.webp",
        "summary": "Claude Fable 5.2 生成的 70 年代 CRT 矢量发光示波管硬核月球着陆器模拟！",
        "summaryEn": "Playable lunar lander drawn as a 1970s glowing vector CRT monitor with beam phosphor persistence, crafted by Claude Fable 5.2.",
        "description": "《Descent》将 1970 年代示波管 X-Y 显示器的物理光学质感复刻到极致：荧光薄荷绿线框、光斑余辉衰减与束流微抖动。操纵带有惯性阻尼的登月舱，在崎岖环形山脉上喷射主火箭，平稳降落于高倍率着陆平台！",
        "descriptionEn": "An authentic 1970s vector CRT simulation by Claude Fable 5.2. Featuring glowing electron beam phosphor trails, multi-axis lunar gravity physics, thruster dust plumes and deadpan mission-control telemetries.",
        "features": [
            "Canvas 2D 加色混合还原真实的电子枪荧光与光束晕染",
            "真实的月球重力、姿态旋转惯性与双轴推进速度物理",
            "平滑跟随的 2.5 倍进近变焦镜头与幽默的休斯顿地面指令"
        ],
        "featuresEn": [
            "Additive blending recreating phosphor beam cores and halation bloom",
            "Realistic lunar gravity, rotational inertia and velocity kinematics",
            "Dynamic 2.5x close-approach zoom and dry mission-control telemetry"
        ],
        "controls": [
            {
                "key": "A / D 或 左右方向键",
                "action": "向左 / 向右微调登月舱姿态角",
                "actionEn": "Rotate Lander Left / Right"
            },
            {
                "key": "W / ↑ / 空格 Space",
                "action": "喷射主火箭主推进器减速抗衡重力",
                "actionEn": "Fire Main Descent Thruster"
            },
            {
                "key": "Enter 键",
                "action": "启动着陆任务 / 下一阶段",
                "actionEn": "Start Mission"
            }
        ],
        "gif": "assets/gifs/vector-descent.gif"
    },
    {
        "id": "sorrow-rock",
        "slug": "night-watch-sorrow-rock",
        "title": "悲伤岩灯塔守夜人 · 怒海孤舟",
        "titleEn": "Night Watch at Sorrow Rock",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "灯塔",
            "冒险",
            "生存",
            "风暴",
            "氛围感",
            "街机"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Lighthouse",
            "Atmospheric",
            "Survival",
            "Storm",
            "Maritime"
        ],
        "rating": 4.8,
        "ratingCount": 18400,
        "plays": "159.2K",
        "playsNum": 159200,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/sorrow-rock.html",
        "originalUrl": "https://miaai-lab.github.io/Claude-Fable-5.2-HTML-Files/004-lighthouse-keeper-night-watch.html",
        "githubUrl": "https://github.com/MiaAI-Lab/Claude-Fable-5.2-HTML-Files",
        "cover": "assets/covers/sorrow-rock.webp",
        "summary": "深具沉浸感的灯塔孤礁生存游戏！在雷暴与狂涛中添柴加油、转动巨大透镜，指引迷航船队归航！",
        "summaryEn": "Deeply atmospheric lighthouse keeper survival arcade game crafted by Claude Fable 5.2. Keep the flame alive through stormy maritime nights.",
        "description": "由 Claude Fable 5.2 独立制作的高艺术感孤岛生存游戏。玩家化身守塔人，驻守在茫茫暴风雨中央的险恶暗礁上。必须在狂风暴雨中维持发电机供电、修补灯室裂缝、旋转菲涅尔透镜扫射海面，拯救在暗礁周围迷途的商船与货轮。",
        "descriptionEn": "Poignant maritime survival simulation by Claude Fable 5.2. Maintain generators, wind clockwork lantern gears, and sweep the Fresnel beam across crashing ocean waves to rescue storm-tossed ships.",
        "features": [
            "手绘质感风暴海浪物理与戏剧性的闪电天光",
            "环环相扣的灯塔设备巡检与多任务时间管理玩法",
            "动人的环境音效设计与沉浸式航海日志系统"
        ],
        "featuresEn": [
            "Dramatic storm waves with dynamic lightning illumination",
            "Multitask time-management repairing lantern, lens and furnace",
            "Immersive maritime log entries and WebAudio ocean acoustics"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "在灯塔楼梯与露台各层走动",
                "actionEn": "Move Around Lighthouse Decks"
            },
            {
                "key": "空格 Space / E 键",
                "action": "检修设备 / 添柴上发条 / 旋转透镜",
                "actionEn": "Maintain Equipment / Wind Clockwork"
            }
        ],
        "gif": "assets/gifs/sorrow-rock.gif"
    },
    {
        "id": "ariadnes-thread",
        "slug": "ariadnes-thread-labyrinth",
        "title": "阿里阿德涅之线 · 希腊陶画迷宫",
        "titleEn": "Ariadne's Thread: Ancient Greek Labyrinth",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "古希腊",
            "黑绘陶器",
            "迷宫",
            "神话",
            "探索"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Ancient Greece",
            "Pottery",
            "Labyrinth",
            "Mythology",
            "Maze"
        ],
        "rating": 4.8,
        "ratingCount": 17200,
        "plays": "143.6K",
        "playsNum": 143600,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/ariadnes-thread.html",
        "originalUrl": "https://miaai-lab.github.io/Claude-Fable-5.2-HTML-Files/044-ariadnes-thread.html",
        "githubUrl": "https://github.com/MiaAI-Lab/Claude-Fable-5.2-HTML-Files",
        "cover": "assets/covers/ariadnes-thread.webp",
        "summary": "绝美古希腊黑绘陶器艺术风格！深入克里特同心圆迷宫惊醒米诺陶，沿着红色丝线绝命脱逃！",
        "summaryEn": "Labyrinth game rendered in the authentic style of ancient Greek black-figure pottery. Follow the thread home before the Minotaur catches you!",
        "description": "以古希腊雅典黑绘陶器酒杯为载体的高雅艺术解谜游戏。陶土底色、龟裂纹理与黑色釉画构成同心圆克里特迷宫。忒修斯放出一缕赤红丝线步入深处唤醒沉睡的牛头人米诺陶洛斯，随后必须依靠丝线作为记忆与归途循迹逃出生天！",
        "descriptionEn": "Stunning artistic maze game by Claude Fable 5.2 set on an Attic black-figure drinking cup. Unspool the oxide-red thread to the center, wake the Minotaur, and retrace the thread to escape.",
        "features": [
            "纯正古希腊陶绘美学与 SVG 回纹/莲花饰带程序化铺展",
            "同心圆极坐标动态迷宫生成与广度优先 AI 追击寻路算法",
            "柔性红线绳索物理模拟，逃脱时优雅弹回成线团"
        ],
        "featuresEn": [
            "Authentic Attic terracotta aesthetic with procedural meander patterns",
            "Concentric ring labyrinth generation and BFS pursuer pathfinding",
            "Dynamic rope physics unspooling and rewinding the red thread"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "在陶器迷宫环廊中循路前行",
                "actionEn": "Navigate Maze Passages"
            },
            {
                "key": "P 键",
                "action": "暂停 / 查阅陶器题跋铭文",
                "actionEn": "Pause / Inspect Inscriptions"
            }
        ],
        "gif": "assets/gifs/ariadnes-thread.gif"
    },
    {
        "id": "the-combination",
        "slug": "the-combination-safe-cracker",
        "title": "密室金库破译 · 听声辨位开锁",
        "titleEn": "The Combination: Vintage Safe Cracker",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "保险箱",
            "开锁",
            "解谜",
            "听觉益智",
            "复古"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Safe Cracking",
            "Puzzle",
            "Audio Cue",
            "Vintage",
            "Haptics"
        ],
        "rating": 4.8,
        "ratingCount": 16100,
        "plays": "138.4K",
        "playsNum": 138400,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/the-combination.html",
        "originalUrl": "https://miaai-lab.github.io/Claude-Fable-5.2-HTML-Files/056-the-combination.html",
        "githubUrl": "https://github.com/MiaAI-Lab/Claude-Fable-5.2-HTML-Files",
        "cover": "assets/covers/the-combination.webp",
        "summary": "1920年代重型铸铁保险箱听音解码！微弱齿轮卡簧声效，精密手感拨盘破译密码！",
        "summaryEn": "Tactile audio-driven safe-cracking puzzle game crafted by Claude Fable 5.2. Rotate the heavy brass dial and listen for microscopic tumbler clicks.",
        "description": "一扇沉重的 1920 年代黄铜拉丝铸铁金库大门。由 Claude Fable 5.2 精雕细琢的听觉感官益智游戏。转动带刻度的密码旋钮，根据极为细微的机械卡簧棘轮咔嗒声与手感阻尼，逐位攻破三层精密锁芯，开启藏宝深柜！",
        "descriptionEn": "Vintage mechanical puzzle by Claude Fable 5.2. Rotate the engraved dial, feel the friction resistance, and listen closely to subtle brass tumbler clicks to crack open the heavy bank vault.",
        "features": [
            "极具机械质感的铸铁门板与高光黄铜转盘拟物光影",
            "WebAudio 程序化合成的精密齿轮摩擦与弹子落锁声效",
            "支持鼠标拖拽旋转拨盘与键盘微调"
        ],
        "featuresEn": [
            "Realistic skeuomorphic 1920s brushed metal vault rendering",
            "Subtle procedural audio clicks matching lock tumbler teeth",
            "Intuitive rotary dial drag and precision arrow tuning"
        ],
        "controls": [
            {
                "key": "鼠标拖动旋钮 / ← → 键",
                "action": "旋转密码拨盘探寻卡簧落点",
                "actionEn": "Rotate Brass Combination Dial"
            },
            {
                "key": "空格 Space / 点击把手",
                "action": "尝试转动大门把手验证锁舌",
                "actionEn": "Turn Handle to Test Lock"
            }
        ],
        "gif": "assets/gifs/the-combination.gif"
    },
    {
        "id": "gelato-tower",
        "slug": "torre-di-gelato-stacking",
        "title": "意式雪糕叠叠乐 · 一键高塔",
        "titleEn": "Torre di Gelato: One-Button Scoop Stacker",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "AI制作",
            "冰淇淋",
            "堆叠",
            "物理模拟",
            "休闲",
            "治愈"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "AI Crafted",
            "Gelato",
            "Stacking",
            "Physics",
            "Casual",
            "One-Button"
        ],
        "rating": 4.8,
        "ratingCount": 15900,
        "plays": "135.2K",
        "playsNum": 135200,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Claude Fable 5.2 (Anthropic)",
        "developerEn": "Claude Fable 5.2 (Anthropic)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "games/gelato-tower.html",
        "originalUrl": "https://miaai-lab.github.io/Claude-Fable-5.2-HTML-Files/068-gelato-tower.html",
        "githubUrl": "https://github.com/MiaAI-Lab/Claude-Fable-5.2-HTML-Files",
        "cover": "assets/covers/gelato-tower.webp",
        "summary": "高弹性物理碰撞的单键冰淇淋堆叠游戏！开心果、覆盆子、海盐焦糖，打造耸入云霄的雪糕塔！",
        "summaryEn": "One-button physics gelato stacking game by Claude Fable 5.2. Time your drops from the swinging spade to build an enormous wobbly tower!",
        "description": "充满阳光意式风情的物理节奏堆叠游戏。金黄华夫筒上方，一勺勺色彩诱人的手工雪糕在铲子上轻轻晃动。抓住重心平衡的精准瞬间释放雪糕球，利用软体弹性碰撞让雪糕球一层层向上码放，看你能搭建出多少厘米的奇迹雪糕巨塔！",
        "descriptionEn": "Sunny Italian artisan gelato physics stacker by Claude Fable 5.2. Time each scoop drop from the swaying silver spade onto the crispy waffle cone to reach sky-scraping heights without toppling.",
        "features": [
            "逼真弹润的软体物理碰撞与雪糕球摇晃形变质感",
            "包含开心果、西西里血橙、浓缩咖啡等缤纷口味球体",
            "纯单键轻松畅玩，挑战世界最高纪录"
        ],
        "featuresEn": [
            "Elastic soft-body bounce physics and wobble dynamics",
            "Authentic Italian gelato flavors with vibrant color palettes",
            "Pure one-button gameplay suitable for desktop and mobile"
        ],
        "controls": [
            {
                "key": "空格 Space / 鼠标左键点击",
                "action": "把握晃动时机释放雪糕球掉落",
                "actionEn": "Release Scoop from Spade"
            }
        ],
        "gif": "assets/gifs/gelato-tower.gif"
    },
    {
        "id": "three-games",
        "slug": "three-games-fable-trio",
        "title": "Three Games · 三合一神作合集 (Saltline / 钟表匠 / Tidewright)",
        "titleEn": "Three Games: Fable 5.2 Trio",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "三合一",
            "第一初稿",
            "无人类反馈",
            "Felix Rieseberg"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Trio",
            "Zero Human Touch",
            "Raw Output",
            "Felix Rieseberg"
        ],
        "rating": 4.9,
        "ratingCount": 35200,
        "plays": "310.5K",
        "playsNum": 310500,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "felixrieseberg (Claude Fable 5.2)",
        "developerEn": "felixrieseberg (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/MXxb36zKgN261ckbGhmNin",
        "originalUrl": "https://x.com/vineerpasam/status/2119955306096857145",
        "githubUrl": "https://x.com/felixrieseberg",
        "cover": "assets/covers/three-games.webp",
        "gif": "assets/gifs/three-games.gif",
        "summary": "Felix Rieseberg 发布的传奇合集：包含 Saltline、钟表匠之心与 Tidewright 三款零人工反馈初稿作品。",
        "summaryEn": "Legendary trilogy published by Felix Rieseberg featuring Saltline, The Clockmaker's Heart and Tidewright.",
        "description": "这是 Fable 5.2 发布首日转发量最高的神作合集。作者署名写道：'所有游戏均由 Claude Fable 5.2 独立端到端制作，纯第一版初稿，无任何人类反馈修正'。在一个页面中汇聚了三种截然不同的游戏类型与视觉风格。",
        "descriptionEn": "The most widely shared showcase on launch day. Signed by Felix Rieseberg: 'All games made with Claude Fable 5.2. First drafts, no human feedback.' Houses three distinct genres in a unified experience.",
        "features": [
            "汇聚 Saltline、钟表匠之心、Tidewright 三款标志性 AI 独立游戏",
            "零人工调试、纯 LLM 第一初稿端到端生成",
            "涵盖第一人称射击、机械钟表解谜与海洋潮汐生存三大玩法",
            "集成极简切换界面与独立 WebGL 渲染管线"
        ],
        "featuresEn": [
            "Houses three iconic AI games: Saltline, The Clockmaker's Heart, and Tidewright",
            "100% pure first-draft generation with zero human touch or code editing",
            "Seamlessly spans FPS, clockwork mechanical puzzle, and tidal ocean survival",
            "Unified switching interface with dedicated WebGL rendering pipelines"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "角色移动 / 控制",
                "actionEn": "Movement"
            },
            {
                "key": "鼠标",
                "action": "瞄准视角 / 互动点击",
                "actionEn": "Aim / Interact"
            },
            {
                "key": "数字 1 2 3",
                "action": "快速切换对应游戏",
                "actionEn": "Switch Game"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认操作",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "mirror-earth",
        "slug": "mirror-earth-destructible-planet",
        "title": "Mirror Earth · 镜像地球 (实时天气全境破坏模拟)",
        "titleEn": "Mirror Earth: Destructible Planet",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "开放地球",
            "实时天气",
            "全境破坏",
            "Matt Shumer"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Open Earth",
            "Live Weather",
            "Voxel Havoc",
            "Matt Shumer"
        ],
        "rating": 4.9,
        "ratingCount": 42100,
        "plays": "412.0K",
        "playsNum": 412000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "mattshumer_ (Claude Fable 5.2)",
        "developerEn": "mattshumer_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@mattshumer/earth?room=local",
        "originalUrl": "https://x.com/mattshumer_/status/2119877065701036047",
        "githubUrl": "https://x.com/mattshumer_",
        "cover": "assets/covers/mirror-earth.webp",
        "gif": "assets/gifs/mirror-earth.gif",
        "summary": "以整个真实地球为沙盒：全境地表可自由穿梭与摧毁，天气数据与现实世界全球实时同步。",
        "summaryEn": "The entire planet modeled as an interactive destructible sandbox, synced with real-time global weather.",
        "description": "Matt Shumer 借助 Claude Fable 5.2 构建的震撼项目。将整个地球数字化为可破坏的 3D 游戏世界，不仅能够自由缩放穿梭至各大洲各个城市，更有实时天气 API 驱动动态云层与降水，伴随震撼的全境物理破坏粒子效果。",
        "descriptionEn": "A jaw-dropping achievement by Matt Shumer via Claude Fable 5.2. Turns the globe into an open destructible voxel world synced with live Earth weather data and high-yield volumetric physics destruction.",
        "features": [
            "全地球尺度自由漫游缩放与地表无缝穿梭",
            "现实全球天气 API 实时驱动全球云系与气象变化",
            "地表建筑物与地形完全可受物理撞击摧毁",
            "多玩家房间联机与共享空间同步"
        ],
        "featuresEn": [
            "Global planetary scale with seamless zooming from orbit to ground level",
            "Live meteorological APIs powering real-time global cloud and storm fronts",
            "100% destructible surface geography and urban structures",
            "Multiplayer room support for shared planetary exploration"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "高空漫游飞行与水平机动",
                "actionEn": "Fly / Navigate"
            },
            {
                "key": "鼠标滚轮",
                "action": "从近地视角平滑缩放至太空轨道",
                "actionEn": "Zoom to Orbit"
            },
            {
                "key": "鼠标左键",
                "action": "释放动能炮引发局部地表破坏",
                "actionEn": "Fire Kinetic Blast"
            },
            {
                "key": "空格 Space",
                "action": "加速冲刺飞行",
                "actionEn": "Boost Flight"
            }
        ]
    },
    {
        "id": "voxel-engine",
        "slug": "voxel-engine-3d-sandbox",
        "title": "Voxel Engine · 纯原生 3D 体素方块沙盒",
        "titleEn": "Voxel Engine 3D Sandbox",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "我的世界",
            "体素引擎",
            "沙盒建造",
            "WebGL"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Minecraft Style",
            "Voxel Engine",
            "Sandbox",
            "WebGL"
        ],
        "rating": 4.8,
        "ratingCount": 19800,
        "plays": "184.2K",
        "playsNum": 184200,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "mattshumer_ (Claude Fable 5.2)",
        "developerEn": "mattshumer_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@mattshumer/voxel-engine",
        "originalUrl": "https://x.com/mattshumer_/status/2119870965106483384",
        "githubUrl": "https://x.com/mattshumer_",
        "cover": "assets/covers/voxel-engine.webp",
        "gif": "assets/gifs/voxel-engine.gif",
        "summary": "由 Fable 5.2 生成的纯网页体素渲染引擎，支持程序化地形生成、动态光照与实时方块搭建拆除。",
        "summaryEn": "Browser-native voxel sandbox engine by Fable 5.2 with infinite procedural terrain, dynamic lighting and block building.",
        "description": "基于原生 WebGL 与 Three.js 的体素沙盒世界。拥有类似 Minecraft 的无限地形分块加载算法、柏林噪声地形生成、草地方块与岩石破坏粒子，以及实时日夜光影变化系统。",
        "descriptionEn": "A browser-native voxel sandbox powered by WebGL. Features procedural chunk-based Perlin terrain generation, block mining and placing physics, and real-time sun angle lighting.",
        "features": [
            "无限柏林噪声程序化地形渲染与多层 Chunk 管理",
            "毫秒级方块破坏粒子与重力碰撞检测",
            "快捷栏多种方块材质随心放置建造",
            "流畅的 60 FPS 第一人称摄像机控制"
        ],
        "featuresEn": [
            "Infinite Perlin noise chunk generation and dynamic LOD management",
            "Sub-millisecond block fracture particles and physical collision",
            "Quick-slot block selector for diverse architectural building",
            "Silky smooth 60 FPS first-person controller"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "角色平移走动",
                "actionEn": "Walk"
            },
            {
                "key": "鼠标",
                "action": "第一人称视角环视",
                "actionEn": "Look Around"
            },
            {
                "key": "鼠标左键",
                "action": "挖掘与破坏前方方块",
                "actionEn": "Mine Block"
            },
            {
                "key": "鼠标右键",
                "action": "放置当前选中的方块",
                "actionEn": "Place Block"
            },
            {
                "key": "数字 1-9",
                "action": "切换快捷栏方块材质",
                "actionEn": "Select Block Type"
            },
            {
                "key": "空格 Space",
                "action": "跳跃攀爬",
                "actionEn": "Jump"
            }
        ]
    },
    {
        "id": "hogwarts-royale",
        "slug": "hogwarts-royale-magic-battle",
        "title": "Hogwarts Royale · 霍格沃茨魔法吃鸡大逃杀",
        "titleEn": "Hogwarts Royale: Magic Battle Royale",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "魔法对决",
            "吃鸡大逃杀",
            "法术连击",
            "3D对战"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Magic Duel",
            "Battle Royale",
            "Spell Combos",
            "3D Arena"
        ],
        "rating": 4.9,
        "ratingCount": 38900,
        "plays": "375.0K",
        "playsNum": 375000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "mattshumer_ (Claude Fable 5.2)",
        "developerEn": "mattshumer_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@mattshumer/hogwarts-royale",
        "originalUrl": "https://x.com/mattshumer_/status/2119872098306810226",
        "githubUrl": "https://x.com/mattshumer_",
        "cover": "assets/covers/hogwarts-royale.webp",
        "gif": "assets/gifs/hogwarts-royale.gif",
        "summary": "手持魔杖的 3D 大逃杀竞技场：毒圈不断收缩，收集全图上古魔咒与飞天扫帚，决战至最后一巫师！",
        "summaryEn": "Wand-slinging battle royale in a mystical castle courtyard: shrinking ring, ancient spell pickups, and broomstick maneuvers.",
        "description": "结合了吃鸡竞技与魔法对决的快节奏 3D 动作游戏。玩家置身于程序化生成的古堡庭院中，躲避蔓延的魔法风暴毒圈，通过发射闪电、火焰弹、防护盾以及幻影移形消灭竞争对手，夺得魁首。",
        "descriptionEn": "Fast-paced magical battle royale created by Claude Fable 5.2. Outrun the enclosing magical mist storm, loot high-tier wands and ancient incantations, and unleash elemental spell combos to be the last wizard standing.",
        "features": [
            "绚丽的粒子法术弹道：烈焰咒、寒冰爆破与除你武器",
            "经典吃鸡缩圈机制与高低差古堡立体地图",
            "幻影移形瞬间位移与护甲咒防御机制",
            "全 3D 角色动作与魔杖法术手势反馈"
        ],
        "featuresEn": [
            "Brilliant elemental projectile effects: Incendio, Glacius, and Expelliarmus",
            "Shrinking ring zone mechanic with vertical multi-tier castle layout",
            "Apparition blink teleport and Protego shield deflection",
            "Full 3D character kinematics with responsive wand aiming"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "战术走位与闪避",
                "actionEn": "Movement"
            },
            {
                "key": "鼠标左键",
                "action": "挥动魔杖发射主攻魔咒",
                "actionEn": "Cast Attack Spell"
            },
            {
                "key": "鼠标右键",
                "action": "撑开魔力护盾防御反弹",
                "actionEn": "Shield (Protego)"
            },
            {
                "key": "数字 1-4",
                "action": "切换不同的核心魔法技能",
                "actionEn": "Switch Spells"
            },
            {
                "key": "Shift 键",
                "action": "幻影移形短距离瞬移",
                "actionEn": "Blink Teleport"
            }
        ]
    },
    {
        "id": "portals-worlds",
        "slug": "portals-endless-worlds",
        "title": "Portals: Endless Worlds · 传送门无尽异界穿梭",
        "titleEn": "Portals: Endless Worlds",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "多维传送门",
            "解谜探索",
            "无限世界",
            "Ethan Mollick"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Portals",
            "Puzzle Exploration",
            "Multiverse",
            "Ethan Mollick"
        ],
        "rating": 4.8,
        "ratingCount": 24300,
        "plays": "228.6K",
        "playsNum": 228600,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "emollick (Claude Fable 5.2)",
        "developerEn": "emollick (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://portals-endless-worlds.netlify.app/",
        "originalUrl": "https://x.com/emollick/status/2119918307457577163",
        "githubUrl": "https://x.com/emollick",
        "cover": "assets/covers/portals-worlds.webp",
        "gif": "assets/gifs/portals-worlds.gif",
        "summary": "由沃顿商学院教授 Ethan Mollick 提示词促成：步入一道道传送门，无缝跨越数十个奇幻的程序化生成异维度。",
        "summaryEn": "Prompted by Prof. Ethan Mollick: step through glowing portals to seamlessly traverse infinite procedural dimensions.",
        "description": "探索跨维度宇宙的沉浸式解谜漫游游戏。每一个传送门后方都隐藏着一个拥有不同几何法则、奇异重力和梦幻天空盒的异世界，玩家在各个世界之间寻找时空锚点并解开古老机关。",
        "descriptionEn": "An atmospheric dimensional exploration puzzle crafted by Fable 5.2. Each portal door opens directly into an exotic biome with unique geometry, gravity constants, and surreal skyboxes.",
        "features": [
            "无缝非欧几里得传送门视锥渲染技术",
            "数十种差异极大的程序化生态宇宙空间",
            "结合环境重力变化的解谜机制",
            "空灵的程序化合成氛围音乐"
        ],
        "featuresEn": [
            "Seamless non-Euclidean portal view rendering in pure WebGL",
            "Dozens of contrasting procedural dimensional realms",
            "Gravity-shifting environmental spatial puzzles",
            "Ethereal procedural ambient audio score"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "角色漫步移动",
                "actionEn": "Movement"
            },
            {
                "key": "鼠标",
                "action": "转动视线观察传送门内外",
                "actionEn": "Look View"
            },
            {
                "key": "E 键",
                "action": "激活时空锚点与机关交互",
                "actionEn": "Activate Portal Anchor"
            },
            {
                "key": "空格 Space",
                "action": "失重跳跃与漂浮",
                "actionEn": "Float Jump"
            }
        ]
    },
    {
        "id": "scooby-reverse",
        "slug": "i-would-have-gotten-away",
        "title": "I Would Have Gotten Away · 逆向解谜捉迷藏侦探",
        "titleEn": "I Would Have Gotten Away With It",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "逆向解谜",
            "潜行伪装",
            "美式卡通",
            "幽默逃脱"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Reverse Mystery",
            "Stealth",
            "Cartoon Humor",
            "Ethan Mollick"
        ],
        "rating": 4.7,
        "ratingCount": 16500,
        "plays": "152.0K",
        "playsNum": 152000,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "emollick (Claude Fable 5.2)",
        "developerEn": "emollick (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://i-would-have-gotten-away-with-it.netlify.app/",
        "originalUrl": "https://x.com/emollick/status/2119876449494540554",
        "githubUrl": "https://x.com/emollick",
        "cover": "assets/covers/scooby-reverse.webp",
        "gif": "assets/gifs/scooby-reverse.gif",
        "summary": "经典史酷比侦探剧的反转：这次你扮演幽灵反派，必须在爱管闲事的小分队揭露真相前精心布置机关！",
        "summaryEn": "Scooby-Doo mystery turned upside down: play the haunted villain and orchestrate traps before the sleuths unmask you!",
        "description": "充满幽默感的美式复古卡通逆向潜行策略游戏。玩家扮演假扮幽灵的大亨，在古堡各处布置升降滑索、干冰烟雾与机械怪物，吓跑侦探小队，并在被当场抓获前成功逃之夭夭。",
        "descriptionEn": "A clever comic stealth strategy game by Ethan Mollick & Fable 5.2. Flipping classic cartoon tropes, you play the masked culprit rigging traps, creating fake paranormal hoaxes, and dodging meddling kids.",
        "features": [
            "颠覆传统的反派视角策略布防玩法",
            "经典美式复古卡通艺术风格与幽默音效",
            "丰富的机关道具：投影仪、滑轮索道与假门",
            "充满变数的侦探 AI 行为树巡逻逻辑"
        ],
        "featuresEn": [
            "Fresh villain-perspective strategic stealth gameplay",
            "Retro Saturday-morning cartoon visual aesthetic and comic SFX",
            "Rich inventory of hoax tools: holograms, zip-lines, and trapdoors",
            "Dynamic AI behavior trees guiding the meddling detectives"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "在房间布设惊吓陷阱与道具",
                "actionEn": "Place Traps"
            },
            {
                "key": "W A S D / 方向键",
                "action": "幽灵反派悄悄潜行",
                "actionEn": "Sneak Move"
            },
            {
                "key": "空格 Space",
                "action": "手动拉动电闸触发连环恐慌",
                "actionEn": "Trigger Scare"
            }
        ]
    },
    {
        "id": "what-water-keeps",
        "slug": "what-the-water-keeps",
        "title": "What the Water Keeps · 水之秘境深渊叙事冒险",
        "titleEn": "What the Water Keeps: Deep Narrative",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "唯美叙事",
            "水下探秘",
            "互动小说",
            "深海氛围"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Underwater",
            "Poetic Narrative",
            "Atmospheric",
            "Kevin Ngo"
        ],
        "rating": 4.9,
        "ratingCount": 27800,
        "plays": "260.4K",
        "playsNum": 260400,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://what-the-water-keeps.vercel.app/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2119868968307695818",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/what-water-keeps.webp",
        "gif": "assets/gifs/what-water-keeps.gif",
        "summary": "Kevin Ngo 潜心打造的深水互动艺术之作：在幽暗水域潜行，打捞沉睡在深渊之底的记忆回响。",
        "summaryEn": "A haunting poetic dive created by Kevin Ngo: delve into murky ocean depths to dredge up buried memories.",
        "description": "极具电影感的水下探险叙事游戏。游戏采用独特的深海水色渲染与流动光斑滤镜，伴随柔和的潜水呼吸声，玩家操控探测仪器在水下残骸间搜寻遗落的录音带与历史碎片，揭开一段隐秘过往。",
        "descriptionEn": "A cinematic underwater interactive journey crafted by Kevin Ngo through Claude Fable 5.2. Features procedural fluid light refraction, submerged hydrophone audio, and an evocative mystery narrative.",
        "features": [
            "极致唯美的水下焦散与深海悬浮微粒渲染",
            "电影级环境水声设计与沉浸式动态音景",
            "深度剧情互动与多重隐喻结局分支",
            "细腻的潜水声呐与打捞工具交互"
        ],
        "featuresEn": [
            "Stunning underwater caustic refraction and suspended marine snow particles",
            "Binaural underwater hydrophone soundscapes and dynamic audio",
            "Evocative branched narrative with multiple thematic conclusions",
            "Tactile sonar ping and underwater salvage mechanics"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "潜水艇 / 潜水员水下平滑游动",
                "actionEn": "Swim / Propel"
            },
            {
                "key": "鼠标左键",
                "action": "发射声呐脉冲扫描水底残骸",
                "actionEn": "Sonar Pulse"
            },
            {
                "key": "E 键",
                "action": "调查沉船遗物并倾听回忆",
                "actionEn": "Inspect Relic"
            },
            {
                "key": "空格 / Shift",
                "action": "上浮浮潜 / 下潜深海",
                "actionEn": "Ascend / Descend"
            }
        ]
    },
    {
        "id": "turbo-tails",
        "slug": "turbo-tails-arcade-racer",
        "title": "Turbo Tails · 涡轮尾迹狂飙竞速",
        "titleEn": "Turbo Tails Arcade Racer",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "街机赛车",
            "涡轮喷射",
            "极速漂移",
            "3D赛道"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Racer",
            "Turbo Boost",
            "Drifting",
            "Peter Yang"
        ],
        "rating": 4.8,
        "ratingCount": 31200,
        "plays": "298.5K",
        "playsNum": 298500,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "petergyang (Claude Fable 5.2)",
        "developerEn": "petergyang (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://turbo-tails.vercel.app",
        "originalUrl": "https://x.com/petergyang/status/2119901658394358005",
        "githubUrl": "https://x.com/petergyang",
        "cover": "assets/covers/turbo-tails.webp",
        "gif": "assets/gifs/turbo-tails.gif",
        "summary": "由 Peter Yang 制作的超爽快 3D 街机竞速：喷射彩色粒子尾迹，在弯道连续极限漂移蓄满氮气！",
        "summaryEn": "High-octane arcade 3D racer by Peter Yang: leave vibrant particle trails and chain corner drifts for nitrous.",
        "description": "极具速度感的 3D 原生 WebGL 赛车游戏。继承了经典世嘉街机风格的狂暴驾驶手感，车轮带有抓地力滑移曲线与粒子胎痕，在城市夜景高速公路与山路大回环中争夺极速第一名。",
        "descriptionEn": "A thrill-fueled 3D browser racer created by Peter Yang with Claude Fable 5.2. Channelling vintage Sega arcade physics, complete with drift slip angles, tire smoke particles, and explosive nitrous boosts.",
        "features": [
            "街机级爽快漂移力学与多段氮气喷射机制",
            "绚丽的霓虹光带尾迹与动态速度线特效",
            "程序化生成的立交桥与发卡弯竞速赛道",
            "多款性能各异的酷炫街车随心驾驭"
        ],
        "featuresEn": [
            "Arcade-calibrated drift handling with tiered nitro boost gauges",
            "Luminescent neon tail-light ribbons and dynamic motion blur lines",
            "Procedural overpass highways and hair-raising hairpin loops",
            "Multiple tuned sports cars with responsive suspension kinematics"
        ],
        "controls": [
            {
                "key": "W / ↑",
                "action": "油门全开向前狂飙",
                "actionEn": "Throttle Accelerate"
            },
            {
                "key": "S / ↓",
                "action": "刹车制动与倒车",
                "actionEn": "Brake / Reverse"
            },
            {
                "key": "A D / ← →",
                "action": "左右转向切入弯心",
                "actionEn": "Steer Left / Right"
            },
            {
                "key": "空格 Space",
                "action": "拉动手刹进入极限漂移",
                "actionEn": "Handbrake Drift"
            },
            {
                "key": "Shift 键",
                "action": "引爆全油门涡轮氮气",
                "actionEn": "Nitrous Boost"
            }
        ]
    },
    {
        "id": "rug-racer",
        "slug": "childhood-rug-racer",
        "title": "Childhood Rug Racer · 地毯童年小汽车怀旧竞速",
        "titleEn": "Childhood Rug Racer",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "童年回忆",
            "玩具汽车",
            "城市地毯",
            "物理模拟"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Nostalgia",
            "Toy Car",
            "Play Mat",
            "NoClipEpe"
        ],
        "rating": 4.8,
        "ratingCount": 21500,
        "plays": "205.3K",
        "playsNum": 205300,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "noclipepe (Claude Fable 5.2)",
        "developerEn": "noclipepe (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://noclipepe.pages.dev/rug/",
        "originalUrl": "https://x.com/noclipepe/status/2119728047754547326",
        "githubUrl": "https://x.com/noclipepe",
        "cover": "assets/covers/rug-racer.webp",
        "gif": "assets/gifs/rug-racer.gif",
        "summary": "让全世界网友瞬间泪目的创意之作：在小时候房间里印着道路和房屋的经典交通游戏地毯上开车！",
        "summaryEn": "Whimsical nostalgia trip: pilot micro toy cars directly across the iconic childhood city traffic play rug!",
        "description": "Noclipepe 运用 Fable 5.2 唤醒所有人童年记忆的温馨作品。将小时候几乎人手一张的经典儿童交通道路游戏地毯高精建模为 3D 赛道，操作小玩具车在印有医院、警察局和小桥的毛绒地毯上欢快奔跑。",
        "descriptionEn": "A heartwarming nostalgic hit created by Noclipepe via Fable 5.2. Faithfully reconstructs the legendary childhood city-street play mat into an interactive micro-scale 3D playground with delightful toy car physics.",
        "features": [
            "完美还原经典儿童房城市道路图案地毯高保真材质",
            "逼真有趣的微型合金玩具小车弹簧悬挂物理",
            "各种地毯上的玩具方块障碍物与斜坡飞车",
            "充满童趣的玩具喇叭鸣笛音效"
        ],
        "featuresEn": [
            "Faithful micro-scale textile shader reproducing the iconic city road rug",
            "Playful springy toy vehicle suspension and bouncing dynamics",
            "Toy brick ramps, obstacle blocks and carpet folds to leap across",
            "Charming toy car horn honks and rolling carpet SFX"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "驾驶小玩具车在道路上行驶",
                "actionEn": "Drive Toy Car"
            },
            {
                "key": "空格 Space",
                "action": "按响可爱的玩具喇叭",
                "actionEn": "Honk Horn"
            },
            {
                "key": "R 键",
                "action": "车辆翻转时立即扶正复位",
                "actionEn": "Reset Position"
            }
        ]
    },
    {
        "id": "rambo-dino",
        "slug": "rambo-dino-2d-action",
        "title": "Rambo Dino · 兰博恐龙热血横版街机扫射",
        "titleEn": "Rambo Dino 2D Action",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "横版过关",
            "热血突击",
            "硬派像素",
            "暴爽射击"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Side Scroller",
            "Run and Gun",
            "Pixel Art",
            "NoClipEpe"
        ],
        "rating": 4.8,
        "ratingCount": 18700,
        "plays": "176.4K",
        "playsNum": 176400,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "noclipepe (Claude Fable 5.2)",
        "developerEn": "noclipepe (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://noclipepe.pages.dev/dino",
        "originalUrl": "https://x.com/noclipepe/status/2119927838321328577",
        "githubUrl": "https://x.com/noclipepe",
        "cover": "assets/covers/rambo-dino.webp",
        "gif": "assets/gifs/rambo-dino.gif",
        "summary": "一只身绑红色头巾、手提重型加特林机枪的霸王龙横扫战场，重温合金弹头般的爽快突突突！",
        "summaryEn": "A red-bandana T-Rex packing a heavy Gatling gun: relive the classic Metal Slug arcade run-and-gun ecstasy!",
        "description": "由 Noclipepe 借助 Fable 5.2 打造的硬派横版射击动作游戏。玩家扮演武装到牙齿的恐龙战士兰博，在枪林弹雨中跳跃躲闪，发射火箭筒与全屏弹幕，将敌方机械军团碾成废铁。",
        "descriptionEn": "An explosive retro run-and-gun side-scroller created by Noclipepe with Claude Fable 5.2. Take command of an unstoppable heavily-armed Rambo dinosaur blazing through swarms of mechanical enemies.",
        "features": [
            "经典合金弹头式的硬核横版平台跳跃射击",
            "加特林重机枪、散弹枪与核能火箭筒丰富武器库",
            "极具打击感的像素爆炸与击飞物理反馈",
            "动感十足的 16-bit 街机电音配乐"
        ],
        "featuresEn": [
            "Pure Metal-Slug-inspired 2D run-and-gun combat mechanics",
            "Arsenal featuring Gatlings, spread shotguns, and tactical RPGs",
            "Juicy pixel particle explosions and screen shake impact",
            "High-energy 16-bit chiptune arcade soundtrack"
        ],
        "controls": [
            {
                "key": "A D / ← →",
                "action": "霸王龙左右突进奔跑",
                "actionEn": "Run Left / Right"
            },
            {
                "key": "W / ↑",
                "action": "向上瞄准射击 / 平台跳跃",
                "actionEn": "Aim Up / Jump"
            },
            {
                "key": "J / 空格",
                "action": "重机枪疯狂倾泻弹药",
                "actionEn": "Fire Weapon"
            },
            {
                "key": "K 键",
                "action": "投掷高爆破片手雷",
                "actionEn": "Toss Grenade"
            }
        ]
    },
    {
        "id": "frontline-warfare",
        "slug": "frontline-warfare-deathmatch",
        "title": "Frontline Warfare · 前线战争殊死对决",
        "titleEn": "Frontline Warfare Deathmatch",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "战地对抗",
            "掩体突击",
            "团队死斗",
            "3D射击"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Battlefield",
            "Cover Shooter",
            "Team Deathmatch",
            "Robot"
        ],
        "rating": 4.8,
        "ratingCount": 26400,
        "plays": "254.0K",
        "playsNum": 254000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "alightinastorm (Claude Fable 5.2)",
        "developerEn": "alightinastorm (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://spawn.co/@robot/frontline-warfare-deathmatch",
        "originalUrl": "https://x.com/alightinastorm/status/2120020469487440210",
        "githubUrl": "https://x.com/alightinastorm",
        "cover": "assets/covers/frontline-warfare.webp",
        "gif": "assets/gifs/frontline-warfare.gif",
        "summary": "沉浸式 3D 团队死斗对抗：在饱受炮火洗礼的工业阵地穿梭，依靠战术掩体与精准点射击退敌军。",
        "summaryEn": "Tactical 3D team deathmatch arena: maneuver through war-torn industrial frontlines using cover and precise marksmanship.",
        "description": "由 alightinastorm 创作的拟真军事风格网页第一人称对抗射击。具有完善的掩体规避系统、兵种射程判定与后坐力抑制机制，带给玩家纯粹的战场交火压迫感。",
        "descriptionEn": "A gritty military-style FPS built by alightinastorm using Claude Fable 5.2. Delivers authentic combat adrenaline with physical bullet ballistics, dynamic cover mechanics, and intelligent tactical AI squads.",
        "features": [
            "真实的弹道下坠计算与精确头部爆头伤害倍率",
            "复杂掩体交互系统与战术滑铲位移",
            "动态战况计分板与智能人机战术小队",
            "多武器切换：突击步枪、战术手枪与狙击长枪"
        ],
        "featuresEn": [
            "Realistic ballistic drop and lethal headshot damage multipliers",
            "Fluid cover mounting and tactical crouch slide mechanics",
            "Dynamic battle scoreboard with intelligent squad combat AI",
            "Multi-weapon loadouts: assault rifles, sidearms, and marksman rifles"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "战术走位与阵地转移",
                "actionEn": "Tactical Movement"
            },
            {
                "key": "鼠标移动",
                "action": "准星精确指向",
                "actionEn": "Reticle Aiming"
            },
            {
                "key": "鼠标左键",
                "action": "开火射击",
                "actionEn": "Fire Weapon"
            },
            {
                "key": "鼠标右键",
                "action": "机瞄精确瞄准",
                "actionEn": "ADS View"
            },
            {
                "key": "R 键",
                "action": "更换战术弹匣",
                "actionEn": "Reload"
            },
            {
                "key": "C 键",
                "action": "下蹲寻找沙袋掩体",
                "actionEn": "Crouch behind cover"
            }
        ]
    },
    {
        "id": "feed-backrooms",
        "slug": "feed-the-backrooms-horror",
        "title": "Feed the Backrooms · 喂养后室恐怖逃脱",
        "titleEn": "Feed the Backrooms",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "后室迷宫",
            "恐怖求生",
            "实体追逐",
            "手电探险"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Backrooms",
            "Horror Survival",
            "Liminal Spaces",
            "LexnLin"
        ],
        "rating": 4.8,
        "ratingCount": 29400,
        "plays": "281.0K",
        "playsNum": 281000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "LexnLin (Claude Fable 5.2)",
        "developerEn": "LexnLin (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://feed-backrooms.vercel.app",
        "originalUrl": "https://x.com/LexnLin/status/2119966127149429093",
        "githubUrl": "https://x.com/LexnLin",
        "cover": "assets/covers/feed-backrooms.webp",
        "gif": "assets/gifs/feed-backrooms.gif",
        "summary": "迷失在无限泛黄墙纸与日光灯蜂鸣声的'后室'中，收集祭品喂养游荡的潜伏实体，寻找逃出生天的出口！",
        "summaryEn": "Lost in the infinite mono-yellow hallways of the Backrooms: collect sacrifices to appease entities and find the exit!",
        "description": "LexnLin 借助 Claude Fable 5.2 精准复刻后室（The Backrooms）精神内核的恐怖生存解谜游戏。潮湿的地毯、闪烁滋滋作响的荧光灯、拐角处突然响起的未知脚步声，为你带来身临其境的心理恐惧体验。",
        "descriptionEn": "A chilling survival horror experience by LexnLin via Claude Fable 5.2. Recreates the iconic liminal dread of The Backrooms: buzzing fluorescent tubes, damp carpets, and terrifying spatial entities tracking your scent.",
        "features": [
            "经典 Level 0 无限黄色迷宫程序化生成地图",
            "基于音源传播的实体感知与追踪 AI",
            "有限电量手电筒与生存理智值（Sanity）管理",
            "高压环境下的潜行搜集与献祭解密机制"
        ],
        "featuresEn": [
            "Infinite Level 0 mono-yellow procedural labyrinth architecture",
            "Acoustic hearing perception and tracking algorithms for entities",
            "Flickering battery flashlight and sanity management meter",
            "High-tension stealth scavenging and sacrifice altar progression"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "轻手轻脚在走廊走动",
                "actionEn": "Walk Carefully"
            },
            {
                "key": "鼠标",
                "action": "晃动手电筒探照四周",
                "actionEn": "Flashlight Aim"
            },
            {
                "key": "F 键",
                "action": "开关手电筒以节约电量",
                "actionEn": "Toggle Flashlight"
            },
            {
                "key": "E 键",
                "action": "捡起地面补给品或献祭物品",
                "actionEn": "Scavenge / Feed"
            },
            {
                "key": "Shift 键",
                "action": "听到异响时全力冲刺逃跑",
                "actionEn": "Panic Sprint"
            }
        ]
    },
    {
        "id": "cloud-stunt-3d",
        "slug": "cloud-stunt-3d",
        "title": "Cloud Stunt 3D · 云端特技飞行竞速",
        "titleEn": "Cloud Stunt 3D",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "特技飞行",
            "云海空战",
            "穿越光环",
            "3D飞行模拟"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Aerobatics",
            "Flight Sim",
            "Cloudscape",
            "jev_chat"
        ],
        "rating": 4.8,
        "ratingCount": 20400,
        "plays": "195.2K",
        "playsNum": 195200,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "jev_chat (Claude Fable 5.2)",
        "developerEn": "jev_chat (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://finderchangchang.github.io/cloud-stunt-3d/",
        "originalUrl": "https://x.com/jev_chat/status/2120015641151426838",
        "githubUrl": "https://x.com/jev_chat",
        "cover": "assets/covers/cloud-stunt-3d.webp",
        "gif": "assets/gifs/cloud-stunt-3d.gif",
        "summary": "驾驶高机动特技单翼机在壮阔云海穿行：穿越浮空光环，完成桶滚与失速俯冲挑战极速纪录！",
        "summaryEn": "Pilot an agile stunt monoplane through breathtaking cloudscapes: thread mid-air rings and pull barrel rolls for records!",
        "description": "极具自由度的 3D 特技飞行模拟游戏。借助原生 WebGL 的体积云雾着色器，玩家在蓝天白云与悬浮群岛之间翱翔，拥有完整的 6 自由度空气动力学俯仰、滚转与偏航操控手感。",
        "descriptionEn": "An exhilarating 3D flight aerobatics game built with Claude Fable 5.2. Features 6DOF aerodynamic physics, volumetric cloud shaders, floating sky island checkpoints, and responsive throttle control.",
        "features": [
            "纯 WebGL 体积云海光影着色与高空穿云效果",
            "逼真的空气动力学升力、失速与重力过载手感",
            "连贯的空中穿越光环计时赛与高难度特技积分",
            "平滑的第三人称飞行跟随机位与驾驶舱内视角切换"
        ],
        "featuresEn": [
            "Pure WebGL volumetric cloudscape shaders with dynamic sky scattering",
            "Aerodynamic lift, drag, stall limits, and G-force flight kinematics",
            "Time-attack ring-threading circuits and acrobatic stunt trick combos",
            "Seamless toggle between chase chase-cam and cockpit view"
        ],
        "controls": [
            {
                "key": "W / S",
                "action": "机头下俯俯冲 / 上仰爬升",
                "actionEn": "Pitch Down / Up"
            },
            {
                "key": "A / D",
                "action": "机翼左右副翼倾斜滚转",
                "actionEn": "Roll Left / Right"
            },
            {
                "key": "← / →",
                "action": "方向舵偏航调整航向",
                "actionEn": "Rudder Yaw"
            },
            {
                "key": "空格 Space",
                "action": "加力推力全开加速",
                "actionEn": "Full Boost"
            },
            {
                "key": "C 键",
                "action": "切换座舱/机尾摄影机视角",
                "actionEn": "Toggle Camera"
            }
        ]
    },
    {
        "id": "worm-rider",
        "slug": "worm-rider-dune-odyssey",
        "title": "Worm Rider · 沙虫骑手沙漠冒险",
        "titleEn": "Worm Rider: Dune Odyssey",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "沙丘科幻",
            "巨型沙虫",
            "沙漠狂奔",
            "震撼视觉"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Dune Inspired",
            "Sandworm",
            "Desert Odyssey",
            "AmirMushich"
        ],
        "rating": 4.9,
        "ratingCount": 36700,
        "plays": "348.0K",
        "playsNum": 348000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "AmirMushich (Claude Fable 5.2)",
        "developerEn": "AmirMushich (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://github.com/amirmushichge/worm-rider",
        "originalUrl": "https://x.com/AmirMushich/status/2119937977426338283",
        "githubUrl": "https://x.com/AmirMushich",
        "cover": "assets/covers/worm-rider.webp",
        "gif": "assets/gifs/worm-rider.gif",
        "summary": "致敬《沙丘》的史诗级沙漠狂飙：召唤并驾驭百米长的远古巨型沙虫，在漫天黄沙中穿梭征服荒原！",
        "summaryEn": "Epic desert odyssey inspired by Dune: summon and ride a hundred-meter ancient sandworm across roaring sand seas!",
        "description": "AmirMushich 借助 Fable 5.2 实现的视觉奇迹。通过反向运动学（IK）实时模拟多节沙虫身躯在沙丘起伏中的波浪形穿梭，扬起漫天沙尘，震撼的沙暴粒子与震耳欲聋的地底轰鸣令人热血沸腾。",
        "descriptionEn": "A breathtaking desert riding simulation crafted by AmirMushich using Fable 5.2. Features procedural multi-segment inverse kinematics (IK) animating a massive sandworm cresting sand dunes amid blinding dust storms.",
        "features": [
            "程序化多节段身体反向运动学（IK）动态摆动",
            "浩瀚无垠的流体沙丘物理与狂暴沙暴粒子系统",
            "驾驭钩爪控制沙虫转向与破沙飞跃",
            "震撼的 WebAudio 低频地底生物轰鸣声效"
        ],
        "featuresEn": [
            "Procedural multi-segmented inverse kinematics (IK) spine animation",
            "Endless desert dunes with real-time fluid particle sandstorms",
            "Maker hooks steering mechanics: breach sand dunes and dive deep",
            "Deep sub-bass synthesized earth tremor acoustics"
        ],
        "controls": [
            {
                "key": "A / D",
                "action": "拉动左/右侧挽具引导沙虫急转弯",
                "actionEn": "Steer Left / Right"
            },
            {
                "key": "W / S",
                "action": "策动沙虫极速破沙冲刺 / 潜入沙底",
                "actionEn": "Surge / Submerge"
            },
            {
                "key": "空格 Space",
                "action": "借力沙丘腾空飞跃沙海",
                "actionEn": "Sandwave Leap"
            },
            {
                "key": "鼠标移动",
                "action": "从骑手高空视角俯瞰荒漠",
                "actionEn": "Pan Horizon Camera"
            }
        ]
    },
    {
        "id": "roost-moto",
        "slug": "roost-dirt-bike-stunt",
        "title": "Roost · 泥地越野摩托冲刺",
        "titleEn": "Roost Dirt Bike Stunt",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "越野摩托",
            "泥泞赛道",
            "空中特技",
            "物理重力"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Motocross",
            "Dirt Bike",
            "Physics Stunt",
            "Tejas"
        ],
        "rating": 4.8,
        "ratingCount": 17200,
        "plays": "163.5K",
        "playsNum": 163500,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "tejas3732 (Claude Fable 5.2)",
        "developerEn": "tejas3732 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/DLnFodkTwvawCNwurDmSZK?sk=5N6PtC07f1niB7h3I6clZQ",
        "originalUrl": "https://x.com/tejas3732/status/2120091513657139549",
        "githubUrl": "https://x.com/tejas3732",
        "cover": "assets/covers/roost-moto.webp",
        "gif": "assets/gifs/roost-moto.gif",
        "summary": "轰鸣的二冲程引擎与泥浆四溅的越野赛道：驾驭轻量级越野摩托，在起伏土坡完成超高难度的腾空翻转！",
        "summaryEn": "Screaming two-stroke engines and roosting mud: control a lightweight dirt bike across rugged dirt jumps and air flips!",
        "description": "极具挑战性的 3D 物理越野摩托特技游戏。物理引擎真实计算了前后避震器的压缩回弹阻尼与骑手重心转移，在泥泞起伏的越野赛道上飞驰，稍有不慎便会车翻人仰。",
        "descriptionEn": "A physics-intensive motocross trial game crafted by Tejas with Claude Fable 5.2. Accurately simulates dual-suspension dampening, rider weight transfer, mud roost spray, and high-flying aerial flips.",
        "features": [
            "独立前后轮悬挂弹簧物理与地面附着力模拟",
            "空中姿态重心微调与 360 度前后空翻特技",
            "飞溅泥土颗粒与泥泞抓地痕迹实时渲染",
            "狂暴逼真的单缸摩托引擎排气声浪"
        ],
        "featuresEn": [
            "Independent front/rear suspension spring dampening and tire friction",
            "Mid-air rider center-of-mass pitch control for 360 front/backflips",
            "Roost particle spray and dynamic mud groove surface deformation",
            "Raw high-revving 2-stroke exhaust audio simulation"
        ],
        "controls": [
            {
                "key": "W / ↑",
                "action": "大拧油门向前爆冲",
                "actionEn": "Throttle Forward"
            },
            {
                "key": "S / ↓",
                "action": "重刹后轮防止冲出赛道",
                "actionEn": "Rear Brake"
            },
            {
                "key": "A / D / ← →",
                "action": "空中前后倾斜调整骑手重心",
                "actionEn": "Lean Forward / Backward"
            },
            {
                "key": "空格 Space",
                "action": "弹射离合器暴力起步",
                "actionEn": "Clutch Dump Launch"
            }
        ]
    },
    {
        "id": "stray-cat",
        "slug": "stray-cat-city-sim",
        "title": "Stray Cat · 流浪猫城市模拟",
        "titleEn": "Stray Cat City Simulator",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "猫咪模拟",
            "治愈放松",
            "城市屋顶",
            "攀爬穿梭"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Cat Sim",
            "Relaxing",
            "Rooftops",
            "Aimikoda"
        ],
        "rating": 4.9,
        "ratingCount": 33100,
        "plays": "315.8K",
        "playsNum": 315800,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "aimikoda (Claude Fable 5.2)",
        "developerEn": "aimikoda (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/4nPXUKJjQWNsZEHVNmXXCt",
        "originalUrl": "https://x.com/aimikoda/status/2120120133712593118",
        "githubUrl": "https://x.com/aimikoda",
        "cover": "assets/covers/stray-cat.webp",
        "gif": "assets/gifs/stray-cat.gif",
        "summary": "化身一只敏捷小猫穿梭在现代都市的屋顶与小巷：跳上空调外机、打翻桌上水杯，享受悠闲猫生！",
        "summaryEn": "Become an agile kitten exploring city rooftops and alleys: leap onto AC units, knock cups over, and enjoy feline life!",
        "description": "Aimikoda 借助 Fable 5.2 带来的温暖治愈之作。你是一只在城市里自由漫步的小橘猫，拥有流畅优雅的四足奔跑动画、抓挠地毯、喵喵叫与高难度墙檐轻功跳跃能力，用猫咪的独特视角重新打量人类世界。",
        "descriptionEn": "A heartwarming urban adventure created by Aimikoda via Claude Fable 5.2. Roam freely as a nimble ginger cat across balconies, gutters, and back alleys with lifelike paw kinematics, playful mischief, and cozy meows.",
        "features": [
            "细腻逼真的猫咪四足步态与空中翻身稳当落地系统",
            "生动的猫咪专属互动：打翻花盆、蹭路人裤腿、猫爪抓沙发",
            "垂直立体的都市探索：管道、晾衣架与铁丝网穿行",
            "一键发出萌力十足的清脆猫叫"
        ],
        "featuresEn": [
            "Graceful procedural quadruped locomotion and feline righting reflex",
            "Playful cat interactions: swatting mugs, scratching poles, and naps",
            "Vertical urban exploration spanning drainpipes, canopies, and ledges",
            "Dedicated button to chirp and meow with procedural pitch variations"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "猫爪轻盈跑动跳跃",
                "actionEn": "Cat Movement"
            },
            {
                "key": "鼠标移动",
                "action": "小猫灵动视角环视",
                "actionEn": "Look Around"
            },
            {
                "key": "空格 Space",
                "action": "敏捷跃上高墙与空调外机",
                "actionEn": "Pounce / Jump"
            },
            {
                "key": "E 键",
                "action": "伸出爪子推下边缘物品",
                "actionEn": "Swat Object"
            },
            {
                "key": "M 键",
                "action": "奶声奶气喵喵叫",
                "actionEn": "Meow"
            }
        ]
    },
    {
        "id": "tilt-labyrinth",
        "slug": "tilt-labyrinth-gravity",
        "title": "Tilt Labyrinth · 重力倾斜迷宫",
        "titleEn": "Tilt Labyrinth",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "重力球",
            "木制迷宫",
            "物理碰撞",
            "巧避陷阱"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Gravity Ball",
            "Wooden Labyrinth",
            "Physics Tilt",
            "Mylifcc"
        ],
        "rating": 4.7,
        "ratingCount": 15400,
        "plays": "142.0K",
        "playsNum": 142000,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "mylifcc (Claude Fable 5.2)",
        "developerEn": "mylifcc (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://blog.silencestar.com/posts/tilt-labyrinth/play/",
        "originalUrl": "https://x.com/mylifcc/status/2120054646282870910",
        "githubUrl": "https://x.com/mylifcc",
        "cover": "assets/covers/tilt-labyrinth.webp",
        "gif": "assets/gifs/tilt-labyrinth.gif",
        "summary": "经典物理木盘滚珠桌游重现：倾斜盘面控制钢珠精准避开密密麻麻的深坑陷阱，平稳滚入终点星标！",
        "summaryEn": "Classic wooden tilt-board puzzle re-engineered: tilt the table to guide a polished steel ball around treacherous pitfalls!",
        "description": "极具真实质感的 3D 物理平衡解谜小游戏。钢珠在木纹盘面上滑动时拥有真实的重力加速度、壁面弹性碰撞以及令人极度解压的滚珠滚轴音效，考验玩家极具耐心的微操掌控力。",
        "descriptionEn": "A satisfying, tactile 3D physical marble maze created by Mylifcc with Fable 5.2. Recreates the timeless analog tabletop toy with sub-pixel collision physics, authentic rolling wood rumble, and tricky trap holes.",
        "features": [
            "超逼真的刚体动力学与球面滚动摩擦力计算",
            "精细的清漆原木材质与金属光泽反光着色",
            "支持鼠标平滑拖拽倾斜与键盘微调双操作模式",
            "多个精心设计的复杂迷宫关卡挑战"
        ],
        "featuresEn": [
            "Rigid-body mechanics calculating angular velocity and sphere friction",
            "Detailed varnished mahogany wood and shiny chrome sphere shaders",
            "Dual control options: analog mouse drag tilt or keyboard micro-adjust",
            "Dozens of hand-crafted ascending difficulty maze layouts"
        ],
        "controls": [
            {
                "key": "鼠标拖拽",
                "action": "按住鼠标平滑倾斜木质迷宫盘面",
                "actionEn": "Tilt Maze Board"
            },
            {
                "key": "W A S D / 方向键",
                "action": "精细微调各方向倾角角度",
                "actionEn": "Nudge Tilt"
            },
            {
                "key": "R 键",
                "action": "钢珠掉入黑洞时一键重置",
                "actionEn": "Reset Ball"
            }
        ]
    },
    {
        "id": "silicon-seduction",
        "slug": "silicon-seduction-cyber-rpg",
        "title": "Silicon Seduction · 硅基诱惑黑客RPG",
        "titleEn": "Silicon Seduction Cyber RPG",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "赛博朋克",
            "网络黑客",
            "分支剧情",
            "RPG决策"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Cyberpunk",
            "Hacking RPG",
            "Branching",
            "ZryMiller"
        ],
        "rating": 4.8,
        "ratingCount": 21800,
        "plays": "208.5K",
        "playsNum": 208500,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "ZryMiller (Claude Fable 5.2)",
        "developerEn": "ZryMiller (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://silicon-seduction.vercel.app/",
        "originalUrl": "https://x.com/ZryMiller/status/2119918766691954691",
        "githubUrl": "https://x.com/ZryMiller",
        "cover": "assets/covers/silicon-seduction.webp",
        "gif": "assets/gifs/silicon-seduction.gif",
        "summary": "霓虹雨夜下的赛博朋克黑客角色扮演：潜入巨型财阀核心数据库，在道德边缘抉择人类与 AI 的未来！",
        "summaryEn": "Cyberpunk noir role-playing in a neon rain cityscape: breach megacorp mainframes and decide the fate of humanity and AI!",
        "description": "ZryMiller 构思的赛博朋克叙事 RPG。游戏融合了终端命令行代码入侵小游戏、分支丰富的深层剧情对话以及霓虹交织的暗色调界面，你的每一次选择都在改写地下黑客帝国的权力格局。",
        "descriptionEn": "A neon-soaked cyberpunk narrative RPG built by ZryMiller via Claude Fable 5.2. Combines interactive terminal hacking mini-games with deep philosophical dialogue trees and fateful moral crossroads.",
        "features": [
            "扣人心弦的深度科幻剧情与多结局走向",
            "终端命令行破解解谜与节点防火墙绕过机制",
            "高度风格化的赛博朋克霓虹终端视觉美学",
            "合成波电子乐与机械键盘按键击打音效"
        ],
        "featuresEn": [
            "Gripping speculative sci-fi storyline featuring multiple ending states",
            "Interactive terminal bypass and cybersecurity puzzle nodes",
            "Stylized CRT scanline cyber-terminal visual design",
            "Immersive synthwave soundtrack paired with mechanical key-clatter audio"
        ],
        "controls": [
            {
                "key": "鼠标点击",
                "action": "选择剧情对话与行动分支",
                "actionEn": "Select Dialogue Choice"
            },
            {
                "key": "键盘输入",
                "action": "在黑客终端输入指令破解密码",
                "actionEn": "Type Terminal Command"
            },
            {
                "key": "Tab / Esc",
                "action": "切换背包植入体与系统菜单",
                "actionEn": "Toggle Cyberware Menu"
            }
        ]
    },
    {
        "id": "vippi-fps",
        "slug": "vippi-neon-arena-shooter",
        "title": "Vippi · 极简霓虹快节奏射击",
        "titleEn": "Vippi Neon Arena Shooter",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "几何霓虹",
            "超快节奏",
            "弹幕竞技",
            "空间位移"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Neon Shooter",
            "Hyper-Fast",
            "Arena",
            "Shrit1401"
        ],
        "rating": 4.8,
        "ratingCount": 23600,
        "plays": "224.0K",
        "playsNum": 224000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "Shrit1401 (Claude Fable 5.2)",
        "developerEn": "Shrit1401 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://vippi.vercel.app/",
        "originalUrl": "https://x.com/Shrit1401/status/2120060593763926314",
        "githubUrl": "https://x.com/Shrit1401",
        "cover": "assets/covers/vippi-fps.webp",
        "gif": "assets/gifs/vippi-fps.gif",
        "summary": "灵感源自经典几何战争的快节奏竞技场射击：纯黑背景与璀璨发光霓虹线框，在密集弹幕中瞬间闪避消灭敌人！",
        "summaryEn": "Hyper-kinetic neon vector arena shooter: glide across a pitch-black abyss blasting geometric invaders with lasers!",
        "description": "Shrit1401 带来的极速节奏射击体验。游戏采用纯粹的高亮发光线框视觉风格，玩家驾驶灵活的几何飞行器，在四面八方涌来的多边形蜂群中穿梭漂移，连续击杀触发绚丽的粒子冲击波。",
        "descriptionEn": "A lightning-fast vector arcade shooter by Shrit1401 coded by Claude Fable 5.2. Channels Geometry Wars aesthetics with ultra-responsive inertia physics, screen-clearing pulse bombs, and kaleidoscopic bloom explosions.",
        "features": [
            "极其顺滑的 120 FPS 响应手感与惯性滑移漂移",
            "发光泛光（Bloom）几何线条与绚烂的爆炸粒子",
            "多样化的几何敌人：追踪菱形、自爆三角与巨型母舰",
            "节奏强劲的电子合成节拍卡点打击反馈"
        ],
        "featuresEn": [
            "Silky 120 FPS responsive controls with momentum-based sliding drift",
            "Hyper-saturated vector bloom line graphics and particle shockwaves",
            "Diverse geometric enemies: homing diamonds, suicide triangles, and motherships",
            "High-tempo beat-synced hit confirms and acoustic pulse synth"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "飞行器惯性滑行机动",
                "actionEn": "Glide Movement"
            },
            {
                "key": "鼠标移动",
                "action": "360 度全向武器瞄准",
                "actionEn": "Aim Crosshair"
            },
            {
                "key": "鼠标左键",
                "action": "高速连射脉冲激光",
                "actionEn": "Rapid Laser Fire"
            },
            {
                "key": "空格 Space",
                "action": "释放全屏清屏冲击波护盾",
                "actionEn": "Nova Shockwave Bomb"
            }
        ]
    },
    {
        "id": "voice-fighter",
        "slug": "four-character-fighting-game",
        "title": "Four-character Fight · 声控格斗四字乱斗",
        "titleEn": "Four-Character Fighting Game",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "格斗对战",
            "街头霸王风",
            "必杀连招",
            "声音/按键响应"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Fighter",
            "Street Fighter",
            "Combos",
            "Promoden"
        ],
        "rating": 4.8,
        "ratingCount": 20100,
        "plays": "189.6K",
        "playsNum": 189600,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "promodenstudio (Claude Fable 5.2)",
        "developerEn": "promodenstudio (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/1QGGhB68jMCjjjeeKtKNUo",
        "originalUrl": "https://x.com/promodenstudio/status/2120085977079107788",
        "githubUrl": "https://x.com/promodenstudio",
        "cover": "assets/covers/voice-fighter.webp",
        "gif": "assets/gifs/voice-fighter.gif",
        "summary": "由 Promoden Studio 打造的硬派 2D 街机格斗：四位身怀绝技的武术宗师，支持经典按键搓招与连击必杀！",
        "summaryEn": "Hard-hitting 2D arcade fighter by Promoden: four legendary masters clashing with combo inputs and super specials!",
        "description": "致敬街霸与拳皇的复古街机格斗游戏。拥有完整的受击硬直、格挡减伤、浮空追击与下前拳（波动拳）等经典格斗指令输入系统，每一拳每一腿都充满拳拳到肉的打击感。",
        "descriptionEn": "A classic retro arcade 2D fighting game crafted with Claude Fable 5.2. Boasts authentic frame data, hit-stun timings, block dampening, aerial juggles, and quarter-circle command inputs for signature specials.",
        "features": [
            "严谨的格斗判定框（Hitbox/Hurtbox）与连段取消机制",
            "四大特色迥异的格斗宗师与专属必杀技大招",
            "经典的波动拳、升龙拳与全屏超必杀炫酷立绘",
            "支持键盘双人同屏对战与智能 AI 单人街机闯关"
        ],
        "featuresEn": [
            "Authentic fighting game frame data, hitboxes, and special cancels",
            "Four distinct martial arts characters with unique special move sets",
            "Iconic Hadouken and Shoryuken command gestures with super portraits",
            "Supports 2-player local keyboard battle and arcade ladder AI"
        ],
        "controls": [
            {
                "key": "A / D",
                "action": "角色前后走位与后退格挡",
                "actionEn": "Walk / Block"
            },
            {
                "key": "W / S",
                "action": "跳跃腾空 / 下蹲防守",
                "actionEn": "Jump / Crouch"
            },
            {
                "key": "J / K",
                "action": "轻拳 / 重脚攻击",
                "actionEn": "Light Punch / Heavy Kick"
            },
            {
                "key": "U / I",
                "action": "特殊技与超必杀释放",
                "actionEn": "Special / EX Super"
            }
        ]
    },
    {
        "id": "vowlorn-rpg",
        "slug": "vowlorn-fantasy-code-rpg",
        "title": "VOWLORN · 破誓者全代码奇幻RPG",
        "titleEn": "VOWLORN Fantasy Code RPG",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "硬核RPG",
            "纯代码生成",
            "装备构筑",
            "暗黑地下城"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Dark Fantasy",
            "Code RPG",
            "Builds",
            "Higgsfield"
        ],
        "rating": 4.9,
        "ratingCount": 44500,
        "plays": "430.0K",
        "playsNum": 430000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "higgsfield_ai (Claude Fable 5.2)",
        "developerEn": "higgsfield_ai (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://higgsfield.ai/@higgsfield.studio/blogs/fable-5-2-built-this-rpg-from-pure-code-here-s-every-step",
        "originalUrl": "https://x.com/higgsfield_ai/status/2119997122896601269",
        "githubUrl": "https://x.com/higgsfield_ai",
        "cover": "assets/covers/vowlorn-rpg.webp",
        "gif": "assets/gifs/vowlorn-rpg.gif",
        "summary": "Higgsfield 团队全网刷屏的里程碑之作：100% 纯代码由 Fable 5.2 生成，深度暗黑奇幻地下城冒险与装备构筑！",
        "summaryEn": "Viral landmark by Higgsfield: 100% pure code generated by Fable 5.2 featuring dark fantasy dungeon crawling and deep loot builds!",
        "description": "这是被 Higgsfield 官方长文专门报道的 AI 独立游戏奇迹。Fable 5.2 从零写就了完整的程序化暗黑地下城生成器、怪物战斗 AI、属性天赋树、战利品掉落与随机词条附魔系统，带来无比沉浸的硬核 RPG 体验。",
        "descriptionEn": "A viral breakthrough extensively documented by Higgsfield Studio. Fable 5.2 engineered procedural dungeon generation, monster behavior AI, skill perk trees, and randomized affix loot mechanics entirely from scratch.",
        "features": [
            "程序化暗黑地牢迷宫生成与战争迷雾系统",
            "深度装备 Build 搭配：传奇武器、套装效果与符文镶嵌",
            "硬核实时动作战斗：翻滚躲闪、法术吟唱与体力值管理",
            "史诗级暗黑哥特氛围美术与沉浸式中世纪原声配乐"
        ],
        "featuresEn": [
            "Procedural multi-level gothic dungeon layouts with dynamic fog-of-war",
            "Deep ARPG loot system: legendary gear, set synergies, and socketed gems",
            "Challenging real-time combat with stamina metering, dodges, and spellcasting",
            "Haunting dark fantasy art direction and sweeping medieval ambient score"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "地牢探索与战术走位",
                "actionEn": "Dungeon Movement"
            },
            {
                "key": "鼠标左键",
                "action": "主手武器挥击攻击",
                "actionEn": "Main Hand Attack"
            },
            {
                "key": "鼠标右键",
                "action": "举盾格挡或施展副手法术",
                "actionEn": "Shield Block / Off-hand"
            },
            {
                "key": "空格 Space",
                "action": "快速翻滚躲避致命攻击",
                "actionEn": "Evasive Roll"
            },
            {
                "key": "数字 1-4",
                "action": "释放高阶奥术与治疗药水",
                "actionEn": "Hotbar Spells / Flasks"
            },
            {
                "key": "I 键",
                "action": "打开装备背包与人物属性面板",
                "actionEn": "Inventory Panel"
            }
        ]
    },
    {
        "id": "oil-paint-game",
        "slug": "oil-paint-hand-painted-world",
        "title": "Oil Paint · 油画质感沉浸探索",
        "titleEn": "Oil Paint: Hand-Painted World",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "油画艺术",
            "厚涂笔触",
            "唯美风光",
            "沉浸探索"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Oil Paint",
            "Painterly Art",
            "Impressionism",
            "BlendiByl"
        ],
        "rating": 4.8,
        "ratingCount": 19200,
        "plays": "183.0K",
        "playsNum": 183000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "BlendiByl (Claude Fable 5.2)",
        "developerEn": "BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/blendi/oil-paint",
        "originalUrl": "https://x.com/BlendiByl/status/2120341251178594532",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/oil-paint-game.webp",
        "gif": "assets/gifs/oil-paint-game.gif",
        "summary": "宛如漫步在印象派大师画布之中的艺术游戏：厚涂油彩笔触随微风起伏，探寻画布背后的生命诗篇！",
        "summaryEn": "Step inside a living impressionist oil painting: thick expressive brushstrokes sway gently as you uncover painted secrets!",
        "description": "BlendiByl 借助 Fable 5.2 开发的艺术风格探索冒险。利用独特的自定义着色器将整个 3D 场景渲染为充满触感质地的厚涂油画，一草一木、光影折射均带有画笔涂抹的肌理感，让人流连忘返。",
        "descriptionEn": "A painterly art adventure created by BlendiByl using Claude Fable 5.2. Employs a custom post-processing shader stack that transforms 3D geometry into tangible impressionist impasto oil brushstrokes.",
        "features": [
            "令人惊叹的程序化油画笔触肌理与色彩混色着色器",
            "风吹麦浪与树影摇曳的动态画布呼吸效果",
            "寻找遗失的画笔颜料解锁场景隐藏区域",
            "优雅宁静的古典弦乐背景旋律"
        ],
        "featuresEn": [
            "Custom impasto paint stroke post-fx pipeline with pigment blending",
            "Breathing world dynamics: wind ripples through textured canvas grass",
            "Scavenge lost pigment tubes to restore color to dimmed vistas",
            "Tranquil classical violin and cello soundtrack"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "在如画的美景中漫步探索",
                "actionEn": "Walk the Canvas"
            },
            {
                "key": "鼠标移动",
                "action": "全景欣赏油画笔触光影",
                "actionEn": "Rotate View"
            },
            {
                "key": "E 键",
                "action": "采集画中颜料与色彩交互",
                "actionEn": "Collect Pigment"
            },
            {
                "key": "空格 Space",
                "action": "轻盈跳跃越过画中溪流",
                "actionEn": "Jump over brook"
            }
        ]
    },
    {
        "id": "crosstown-nyc",
        "slug": "crosstown-open-world-nyc",
        "title": "CROSSTOWN · 纽约开放世界极速穿行",
        "titleEn": "CROSSTOWN: Open-World NYC",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "开放世界",
            "纽约曼哈顿",
            "极速穿梭",
            "都市漫游"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Open World",
            "NYC Manhattan",
            "Urban Roam",
            "Matt Shumer"
        ],
        "rating": 4.9,
        "ratingCount": 48200,
        "plays": "468.0K",
        "playsNum": 468000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "mattshumer_ (Claude Fable 5.2)",
        "developerEn": "mattshumer_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://nyc.somethingbig.ai/",
        "originalUrl": "https://x.com/mattshumer_/status/2120282133503820150",
        "githubUrl": "https://x.com/mattshumer_",
        "cover": "assets/covers/crosstown-nyc.webp",
        "gif": "assets/gifs/crosstown-nyc.gif",
        "summary": "Matt Shumer 轰动推特的'7天挑战'巨制：程序化纽约曼哈顿高楼林立，在车流穿梭中体验次世代开放都市！",
        "summaryEn": "Matt Shumer's viral open-world epic: towering Manhattan skyscrapers, traffic simulation, and urban traversal built in days!",
        "description": "「Rockstar 花了 8 年制作 GTA，Fable 5.2 正在用几天时间证明未来」。Matt Shumer 借助 Fable 5.2 构建的纽约开放世界早期演示，拥有摩天大楼天际线、街道车流碰撞、多建筑进出和极速奔跑穿梭机制，备受行业瞩目。",
        "descriptionEn": "A viral marvel by Matt Shumer: 'Rockstar took 8 years, Fable 5.2 is doing this in days.' Explore Manhattan's dense urban grid, hop into cruising sports cars, weave through traffic, and test early mechanics.",
        "features": [
            "高度还原的纽约曼哈顿网格化街区与摩天大楼天际线",
            "车辆驾驶物理系统与智能城市交通车流 AI",
            "高楼攀爬跳跃与极速街道跑酷穿梭体验",
            "实时按键（B 键）向开发者提交改进反馈"
        ],
        "featuresEn": [
            "Dense Manhattan grid architecture with towering skyscraper skylines",
            "Dynamic vehicle handling kinematics and urban traffic AI routines",
            "Rooftop parkour traversal and seamless on-foot urban sprint",
            "Integrated real-time player telemetry feedback hotkey (B key)"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "街头疾跑或驾车穿梭",
                "actionEn": "Run / Drive"
            },
            {
                "key": "鼠标",
                "action": "观察曼哈顿壮丽天际线",
                "actionEn": "Look View"
            },
            {
                "key": "F 键",
                "action": "进入或离开道路上的载具",
                "actionEn": "Enter / Exit Vehicle"
            },
            {
                "key": "空格 Space",
                "action": "跳跃翻越街边护栏与障碍",
                "actionEn": "Parkour Vault"
            },
            {
                "key": "B 键",
                "action": "打开实时反馈面板提交建议",
                "actionEn": "Submit Feedback"
            }
        ]
    },
    {
        "id": "lanternfall",
        "slug": "lanternfall-shadow-descent",
        "title": "LANTERNFALL · 提灯骤降暗影生存",
        "titleEn": "LANTERNFALL: Shadow Descent",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "提灯微光",
            "地牢生存",
            "暗影迷雾",
            "克苏鲁氛围"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Lantern",
            "Dungeon Survival",
            "Darkness",
            "Loktar00"
        ],
        "rating": 4.8,
        "ratingCount": 19600,
        "plays": "188.4K",
        "playsNum": 188400,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "loktar00 (Claude Fable 5.2)",
        "developerEn": "loktar00 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://loktar00.github.io/lanternfall/",
        "originalUrl": "https://x.com/loktar00/status/2120192761542615271",
        "githubUrl": "https://x.com/loktar00",
        "cover": "assets/covers/lanternfall.webp",
        "gif": "assets/gifs/lanternfall.gif",
        "summary": "Loktar00 呈现的幽闭暗影生存神作：提灯是你唯一的生命依托，在无尽黑夜中添油续命，躲避阴影生物！",
        "summaryEn": "A chilling dungeon descent by Loktar00: your oil lantern is your only lifeline; keep the flame fed to ward off shadows!",
        "description": "以光与影为核心机制的暗影生存探索游戏。地底深渊中潜伏着吞噬光芒的暗影怪兽，提灯的油量正在一分一秒流逝。收集散落的煤油瓶与发光水晶，点亮远古符文祭坛方能驱散深沉黑暗。",
        "descriptionEn": "A tension-soaked survival horror experience by Loktar00 powered by Claude Fable 5.2. Darkness isn't just absence of light—it's a living entity. Manage your dwindling lantern oil to keep lurking beasts at bay.",
        "features": [
            "动态光锥与暗影迷雾体积渲染系统",
            "提灯煤油消耗与火焰强弱动态影响可视范围",
            "对光线敏感的潜伏阴影生物 AI 生态",
            "地下遗迹古老谜题与祭坛点燃机制"
        ],
        "featuresEn": [
            "Dynamic volumetric light cone and creeping shadow fog rendering",
            "Lantern fuel decay affecting sight radius and monster aggression",
            "Light-averse predatory shadow creature behavioral ecology",
            "Subterranean environmental puzzles and sanctuary braziers"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "小心翼翼在黑暗迷宫中前行",
                "actionEn": "Careful Movement"
            },
            {
                "key": "鼠标",
                "action": "举起提灯照射探索方向",
                "actionEn": "Direct Lantern Light"
            },
            {
                "key": "F 键",
                "action": "给提灯补充煤油续火",
                "actionEn": "Refill Lantern Oil"
            },
            {
                "key": "E 键",
                "action": "搜集矿灯与点亮壁上火把",
                "actionEn": "Ignite Torch / Pickup"
            }
        ]
    },
    {
        "id": "rooftop-rally",
        "slug": "rooftop-rally-pickleball",
        "title": "Rooftop Rally · 屋顶匹克球竞技",
        "titleEn": "Rooftop Rally: Skyline Pickleball",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "匹克球",
            "网球竞技",
            "高空天台",
            "物理回弹"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Pickleball",
            "Sports Arcade",
            "Skyline",
            "Chongdashu"
        ],
        "rating": 4.8,
        "ratingCount": 24800,
        "plays": "236.2K",
        "playsNum": 236200,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "chongdashu (Claude Fable 5.2)",
        "developerEn": "chongdashu (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://wavedash.com/games/rooftop-rally",
        "originalUrl": "https://x.com/chongdashu/status/2120154573356793883",
        "githubUrl": "https://x.com/chongdashu",
        "cover": "assets/covers/rooftop-rally.webp",
        "gif": "assets/gifs/rooftop-rally.gif",
        "summary": "在摩天大楼天台打当下最火爆的匹克球！精准切球、强力扣杀，在开阔云海全景下与强劲 AI 争夺天台球王！",
        "summaryEn": "Play high-stakes pickleball on skyscraper rooftops! Master drop shots, kitchen volleys, and smashes above the clouds!",
        "description": "由知名开发者 Chongdashu 运用 Fable 5.2 制作的趣味高空体育竞技游戏。将当下风靡全球的匹克球搬到了摩天大楼的屋顶球场，逼真的击球物理、清脆的球拍击打声和多变的风向让每一局对拉都充满乐趣。",
        "descriptionEn": "An energetic sports arcade hit crafted by Chongdashu via Claude Fable 5.2. Brings the worldwide pickleball phenomenon to breathtaking high-altitude rooftop courts with authentic paddle pop and spin acoustics.",
        "features": [
            "严格遵循匹克球非截击区（厨房区）发球与落点规则",
            "逼真的旋转球空气动力学与球拍接触角度弹射",
            "俯瞰摩天大楼全景的壮阔天台视觉舞台",
            "多难度自适应球路预测 AI 对手"
        ],
        "featuresEn": [
            "Faithful implementation of pickleball 'kitchen' non-volley zone rules",
            "Realistic ball spin aerodynamic curves and paddle face trajectory deflection",
            "Spectacular panoramic high-rise skyline court backdrop",
            "Adaptive multi-tier AI opponent capable of defensive dinks and smashes"
        ],
        "controls": [
            {
                "key": "A D / ← →",
                "action": "底线左右横向移动就位",
                "actionEn": "Move Lateral"
            },
            {
                "key": "W S / ↑ ↓",
                "action": "上网截击或后撤防守",
                "actionEn": "Approach Net / Retreat"
            },
            {
                "key": "空格 / 鼠标左键",
                "action": "挥拍击球（长按蓄力扣杀）",
                "actionEn": "Swing Paddle / Smash"
            },
            {
                "key": "Shift 键",
                "action": "放短球（Dink）与吊高球",
                "actionEn": "Soft Dink / Lob Shot"
            }
        ]
    },
    {
        "id": "dread-district",
        "slug": "dread-district-mystery",
        "title": "Dread & District · 恐惧街区悬疑解谜",
        "titleEn": "Dread & District Mystery",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "悬疑探案",
            "解谜密室",
            "氛围渲染",
            "寻物侦探"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Detective",
            "Mystery",
            "Room Escape",
            "Ethan Mollick"
        ],
        "rating": 4.7,
        "ratingCount": 16900,
        "plays": "158.0K",
        "playsNum": 158000,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "emollick (Claude Fable 5.2)",
        "developerEn": "emollick (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://dread-and-district.netlify.app",
        "originalUrl": "https://x.com/emollick/status/2120248525254742318",
        "githubUrl": "https://x.com/emollick",
        "cover": "assets/covers/dread-district.webp",
        "gif": "assets/gifs/dread-district.gif",
        "summary": "穿行在雾气弥漫的维多利亚式老街区：搜集散落物证、破解机关锁扣，拼凑出隐藏在黑夜背后的惊人谜案！",
        "summaryEn": "Navigate fog-shrouded Victorian alleys: discover clues, decipher antique lockboxes, and solve a chilling urban mystery!",
        "description": "Ethan Mollick 带来的精致悬疑侦探解谜作品。玩家置身于一座被神秘迷雾笼罩的古老街区，需要仔细搜查每一个房间与街道角落，利用道具栏中的放大镜与古董钥匙破译层层密码。",
        "descriptionEn": "A captivating detective escape puzzle crafted by Ethan Mollick and Claude Fable 5.2. Explore evocative mist-covered Victorian streets and parlors, examining antique mechanisms and connecting hidden clues.",
        "features": [
            "经典维多利亚复古侦探视觉风格与细腻场景建模",
            "精巧的机械密码锁、暗门与机关盒解谜设计",
            "条理清晰的侦探线索笔记本与证据合成系统",
            "引人入胜的悬疑案情发展与意外真相揭秘"
        ],
        "featuresEn": [
            "Detailed Victorian neo-gothic art direction and period props",
            "Intricate physical lockbox puzzles, hidden levers, and cipher decoders",
            "Detective case notebook indexing evidence threads and deductions",
            "Engrossing mystery plotline with unexpected story revelations"
        ],
        "controls": [
            {
                "key": "鼠标点击",
                "action": "调查场景物品与拾取关键道具",
                "actionEn": "Examine / Pick Up"
            },
            {
                "key": "拖拽物品",
                "action": "将背包中的道具拖至机关进行交互",
                "actionEn": "Use Item on Object"
            },
            {
                "key": "W A S D / 方向键",
                "action": "切换不同的街区与房间视角",
                "actionEn": "Switch View"
            },
            {
                "key": "Tab 键",
                "action": "翻开侦探线索记录手册",
                "actionEn": "Open Detective Log"
            }
        ]
    },
    {
        "id": "mist-mountain-gate",
        "slug": "mist-mountain-gate-3d",
        "title": "Mist-Locked Mountain · 雾锁山门国风硬核3D动作",
        "titleEn": "Mist-Locked Mountain Gate 3D",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "国风仙侠",
            "硬核动作",
            "单文件30MB",
            "刀光剑影"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Wuxia Action",
            "Hardcore 3D",
            "Single File",
            "op7418"
        ],
        "rating": 4.9,
        "ratingCount": 46800,
        "plays": "452.0K",
        "playsNum": 452000,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "op7418 (Claude Fable 5.2)",
        "developerEn": "op7418 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://op7418.github.io/guizang-game-skill/",
        "originalUrl": "https://x.com/op7418/status/2120694045299327187",
        "githubUrl": "https://github.com/op7418/guizang-game-skill",
        "cover": "assets/covers/mist-mountain-gate.webp",
        "gif": "assets/gifs/mist-mountain-gate.gif",
        "summary": "国内顶尖技术博主 op7418 耗费 4.5 亿 Token 与 6 小时打磨：单 HTML 文件打包 33MB 完整国风硬核动作游戏，模型动作光影惊艳！",
        "summaryEn": "Viral masterpiece by op7418 using 450M tokens: a full 33MB single-file 3D Wuxia action game with custom models and combat!",
        "description": "这是中文互联网上关于 Fable 5.2 讨论度最高的里程碑神作之一。作者在一个下午通过 4.5 亿 Token 的持续迭代与专业反馈（7轮调优、即梦生图、Tripo生成与骨骼绑定、Three.js自研渲染），将 5 个带骨骼 3D 角色、2 把武器、12 种道具、8 条配音与完整动作打击感打包进单份约 33MB HTML 中，刀光剑影、万剑归宗一气呵成。",
        "descriptionEn": "One of the most praised community achievements by op7418 using Claude Fable 5.2. Iterated over 450M tokens and 6 hours into a 33MB self-contained single-HTML 3D martial arts action game with rigged meshes, fluid combat moves, Boss phases, and voice acting.",
        "features": [
            "极罕见的单文件约 33MB 完整嵌入式 3D 国风动作游戏架构（断网亦可畅玩）",
            "5个带骨骼3D角色、2把武器、12种场景道具与5种掉落物",
            "三段连招、闪避、格挡、弹反、处决、饮药、御剑与全屏大招「万剑归宗」",
            "具有二阶段狂暴与过场台词的 Boss 战，搭配 8 条真实声优配音",
            "Three.js 自建分层雪景远山雾效、随风摇曳草地与水光青石台渲染"
        ],
        "featuresEn": [
            "Historic 33MB self-contained single-file 3D browser action game architecture",
            "5 rigged 3D characters, 2 weapons, 12 scene props, and 5 drop items",
            "3-hit combos, dodge, parry, execution, potion drinking, flying swords, and 'Ten Thousand Swords' ultimate",
            "Two-phase epic Boss battle with cinematic dialogue and 8 voice acting lines",
            "Custom Three.js layered snow/fog distant mountains, dynamic wind-blown grass, and wet stone reflections"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "武学宗师灵动步法移动",
                "actionEn": "Stance Movement"
            },
            {
                "key": "鼠标左键 / J 键",
                "action": "连环剑诀平砍连击",
                "actionEn": "Sword Strike Combo"
            },
            {
                "key": "鼠标右键 / K 键",
                "action": "凌空斩击与万剑归宗",
                "actionEn": "Heavy Slash / Flying Swords"
            },
            {
                "key": "空格 Space",
                "action": "踏空而行踏云梯跳跃",
                "actionEn": "Cloud Step Jump"
            },
            {
                "key": "Shift 键",
                "action": "身如鬼魅残影闪避",
                "actionEn": "Phantom Dash"
            }
        ]
    },
    {
        "id": "waking-river",
        "slug": "the-waking-river",
        "title": "The Waking River · 苏醒之河唯美漂流之旅",
        "titleEn": "The Waking River",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "唯美治愈",
            "水流物理",
            "泛舟探索",
            "环境音效"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Tranquil",
            "River Drift",
            "Atmospheric",
            "flxrnc"
        ],
        "rating": 4.8,
        "ratingCount": 18200,
        "plays": "173.5K",
        "playsNum": 173500,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "flxrnc (Claude Fable 5.2)",
        "developerEn": "flxrnc (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://rivergame-kappa.vercel.app",
        "originalUrl": "https://x.com/flxrnc/status/2120494277528580110",
        "githubUrl": "https://x.com/flxrnc",
        "cover": "assets/covers/waking-river.webp",
        "gif": "assets/gifs/waking-river.gif",
        "summary": "乘一叶扁舟顺流而下：倾听两岸潺潺流水与鸟鸣，在晨曦与星光交替间体验一场洗涤心灵的唯美漂流。",
        "summaryEn": "Drift down a tranquil river on a gentle wooden canoe: take in morning mists, riverside wildlife, and shimmering waters.",
        "description": "flxrnc 借助 Fable 5.2 创造的冥想级治愈之作。河流拥有真实的流体水动力学模拟，载着轻盈的小木舟穿过葱郁森林、幽深峡谷与静谧湖泊，两岸风景在程序化日出与黄昏中变换，带来无尽宁静。",
        "descriptionEn": "A meditative atmospheric river journey by flxrnc created with Claude Fable 5.2. Features fluid buoyancy physics carrying a small wooden canoe through procedurally shifting biomes under gentle day-to-night transitions.",
        "features": [
            "逼真柔和的流体水波着色与真实浮力漂浮力学",
            "随时间流转的动态昼夜循环天光与水面反光",
            "两岸野生动物与生机盎然的自然生态环境",
            "极其解压的高保真自然水流声与环境白噪音"
        ],
        "featuresEn": [
            "Gentle procedural water wave shaders paired with buoyant hull physics",
            "Dynamic day-night lighting cycles reflecting off the peaceful surface",
            "Procedural riverbanks populated with lush flora and wildlife",
            "Calming binaural stream foley and soothing organic nature soundscapes"
        ],
        "controls": [
            {
                "key": "A / D / ← →",
                "action": "划动木桨调整小舟航向",
                "actionEn": "Paddle Steer"
            },
            {
                "key": "W / ↑",
                "action": "发力划水加速顺流而下",
                "actionEn": "Paddle Forward"
            },
            {
                "key": "S / ↓",
                "action": "反向划水减速停舟观景",
                "actionEn": "Brake Canoe"
            },
            {
                "key": "鼠标移动",
                "action": "360 度环顾两岸自然风光",
                "actionEn": "Pan River View"
            }
        ]
    },
    {
        "id": "first-crush",
        "slug": "first-crush-romance-sim",
        "title": "First Crush · 初见心动青春互动模拟",
        "titleEn": "First Crush Romance Sim",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "互动视觉小说",
            "心动抉择",
            "治愈养成",
            "多结局"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Romance Sim",
            "Visual Novel",
            "Choices Matter",
            "Kieran"
        ],
        "rating": 4.7,
        "ratingCount": 17800,
        "plays": "165.2K",
        "playsNum": 165200,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "kieranklaassen (Claude Fable 5.2)",
        "developerEn": "kieranklaassen (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://frontier.every.to/experiments/first-crush",
        "originalUrl": "https://x.com/kieranklaassen/status/2119871673294037280",
        "githubUrl": "https://x.com/kieranklaassen",
        "cover": "assets/covers/first-crush.webp",
        "gif": "assets/gifs/first-crush.gif",
        "summary": "重温校园时代的青涩与悸动：细腻的心情互动分支，每一个微小眼神与话语选择都将决定好感度的走向！",
        "summaryEn": "Relive the flutter of youth: an intimate interactive romantic story where subtle gestures and dialogue steer destinies!",
        "description": "Kieran Klaassen 构筑的温暖校园互动小品。游戏聚焦于青春期最细腻的情感碰撞，以清新柔和的色调呈现角色微表情与内心独白，让玩家重温初恋时的脸红心跳与美好期许。",
        "descriptionEn": "A gentle and nostalgic coming-of-age romance interactive by Kieran Klaassen via Claude Fable 5.2. Highlights delicate emotional beats, witty dialogue branches, and subtle character body language.",
        "features": [
            "细腻入微的角色情感心理分支与实时心动值计算",
            "日系轻小说般明亮温暖的手绘画风与界面排版",
            "多种截然不同的人生结局与甜蜜隐藏彩蛋",
            "舒缓动听的原声钢琴背景音乐"
        ],
        "featuresEn": [
            "Nuanced emotional dialogue branches and live relationship meters",
            "Warm watercolor-inspired visual presentation and typography",
            "Multiple distinct relationship endings and unlockable memories",
            "Heartfelt acoustic piano motifs underscoring pivotal moments"
        ],
        "controls": [
            {
                "key": "鼠标左键",
                "action": "推进对话文本与点击选项",
                "actionEn": "Progress / Select Choice"
            },
            {
                "key": "空格 Space",
                "action": "快速快进已读剧情段落",
                "actionEn": "Fast-Forward Read Text"
            },
            {
                "key": "Esc 键",
                "action": "查看历史对话记录与心动度",
                "actionEn": "View History & Affinity"
            }
        ]
    },
    {
        "id": "starry-nightrider",
        "slug": "starry-nightrider-cyber-cruise",
        "title": "Starry Nightrider · 星夜骑士赛博巡航",
        "titleEn": "Starry Nightrider Cyber Cruise",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "赛博朋克",
            "夜间飞驰",
            "合成波音乐",
            "炫目光影"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Synthwave",
            "Cyber Cruise",
            "Neon Highway",
            "Ebbyamir"
        ],
        "rating": 4.8,
        "ratingCount": 25300,
        "plays": "241.0K",
        "playsNum": 241000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "ebbyamir (Claude Fable 5.2)",
        "developerEn": "ebbyamir (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://starrynightrider.com",
        "originalUrl": "https://x.com/ebbyamir/status/2120284261089673376",
        "githubUrl": "https://x.com/ebbyamir",
        "cover": "assets/covers/starry-nightrider.webp",
        "gif": "assets/gifs/starry-nightrider.gif",
        "summary": "Ebbyamir 打造的 Synthwave 赛博巡航：驾驶改装跑车穿行在紫金色调的星空高速，沉醉于合成器电音！",
        "summaryEn": "A dreamy synthwave cruise by Ebbyamir: pilot a retro-futuristic ride across star-strewn purple-haze highways!",
        "description": "复古未来主义美学的极致展现。游戏采用绚烂的紫粉霓虹与星空着色器，流光溢彩的网格地平线向远方无尽延伸，玩家在没有终点的公路巡航中聆听经典复古合成波，享受最惬意的公路漫游。",
        "descriptionEn": "A masterclass in retro-futuristic synthwave aesthetics by Ebbyamir with Claude Fable 5.2. Cruise endlessly along glowing magenta highways into an 80s wireframe sunset accompanied by pulsing synthesizer basslines.",
        "features": [
            "经典 80 年代复古未来主义网格地面与动态紫霞夕阳",
            "流畅的车辆悬挂惯性与车身灯光流线反射",
            "内置多首纯正合成波（Synthwave/Outrun）原声电音",
            "支持车内仪表盘第一人称沉浸式驾驶视角"
        ],
        "featuresEn": [
            "Iconic 1980s neon wireframe terrain and animated synthwave sunset",
            "Dynamic vehicle chassis roll, neon underglow, and reflective paint",
            "Integrated multi-track retro synthwave and outrun radio station",
            "Immersive cockpit first-person dashboard camera option"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "操纵赛博超跑穿梭车流",
                "actionEn": "Steer / Accelerate"
            },
            {
                "key": "空格 Space",
                "action": "启动超频霓虹推进器",
                "actionEn": "Nitro Cruise"
            },
            {
                "key": "C 键",
                "action": "切换车外全景与车内仪表视角",
                "actionEn": "Switch Camera"
            },
            {
                "key": "N 键",
                "action": "换一首车载合成波电音歌曲",
                "actionEn": "Next Music Track"
            }
        ]
    },
    {
        "id": "yardclash",
        "slug": "yardclash-arena-brawler",
        "title": "YARDCLASH · 庭院冲突多人对撞",
        "titleEn": "YARDCLASH Arena Brawler",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "派对乱斗",
            "搞笑物理",
            "道具互殴",
            "多人竞技"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Party Brawler",
            "Ragdoll Physics",
            "Backyard",
            "AugustCastilIo"
        ],
        "rating": 4.8,
        "ratingCount": 21000,
        "plays": "199.5K",
        "playsNum": 199500,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "AugustCastilIo (Claude Fable 5.2)",
        "developerEn": "AugustCastilIo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://yardclash.vercel.app/",
        "originalUrl": "https://x.com/AugustCastilIo/status/2120302122776342865",
        "githubUrl": "https://x.com/AugustCastilIo",
        "cover": "assets/covers/yardclash.webp",
        "gif": "assets/gifs/yardclash.gif",
        "summary": "后院派对大乱斗：操纵软趴趴的布娃娃角色，捡起割草机、烧烤架和充气泳池玩具将对手撞飞出场地！",
        "summaryEn": "Hilarious backyard ragdoll party brawler: grab lawnmowers, BBQ grills, and pool noodles to knock rivals out of the yard!",
        "description": "充满欢声笑语的物理派对格斗游戏。基于搞笑的布娃娃物理引擎，庭院中的水管、除草机、折叠椅全都可以成为趁手武器，互相冲撞推搡，带来绝妙的解压狂欢体验。",
        "descriptionEn": "A riotous physics party brawler crafted by AugustCastilIo via Fable 5.2. Players control wobbly ragdoll pugilists wielding backyard tools—from weed whackers to folding patio chairs—to eject opponents from the lawn.",
        "features": [
            "搞笑解压的全身布娃娃关节物理与滑稽碰撞反应",
            "丰富的庭院环境互动武器：割草机、喷水龙头与飞盘",
            "支持多人同屏乱斗与混乱擂台淘汰机制",
            "欢乐欢快的派对音效与夸张的受击语音"
        ],
        "featuresEn": [
            "Hilarious full-body active ragdoll physics and bouncy impact reactions",
            "Interactive backyard arsenal: lawnmowers, garden hoses, and frisbees",
            "Ring-out elimination mechanics supporting chaotic multi-fighter rounds",
            "Upbeat party soundtrack with comic slapstick sound effects"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "摇摇晃晃奔跑位移",
                "actionEn": "Wobbly Movement"
            },
            {
                "key": "J 键",
                "action": "挥舞王八拳猛烈出击",
                "actionEn": "Wild Punch"
            },
            {
                "key": "K 键",
                "action": "抓取身旁的庭院物品与扔掷",
                "actionEn": "Grab / Throw Prop"
            },
            {
                "key": "空格 Space",
                "action": "借助蹦床全力跃起下砸",
                "actionEn": "Trampoline Jump Slam"
            }
        ]
    },
    {
        "id": "fable52-fps-repro",
        "slug": "fable-5-2-fps-repro",
        "title": "Fable 5.2 FPS Repro · 工业射击纯净复现",
        "titleEn": "Fable 5.2 FPS Repro",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "纯净复现",
            "工业集装箱",
            "PCF阴影",
            "无人工修饰"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Clean Repro",
            "Port FPS",
            "PCF Shadows",
            "wquguru"
        ],
        "rating": 4.8,
        "ratingCount": 27100,
        "plays": "258.0K",
        "playsNum": 258000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "wquguru (Claude Fable 5.2)",
        "developerEn": "wquguru (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://wquguru.github.io/fable52-fps-repro/",
        "originalUrl": "https://x.com/wquguru/status/2120383332722905400",
        "githubUrl": "https://x.com/wquguru",
        "cover": "assets/covers/fable52-fps-repro.webp",
        "gif": "assets/gifs/fable52-fps-repro.gif",
        "summary": "开发者 wquguru 对官方发布会经典 FPS 演示的纯净完整复现：独立还原光影集装箱码头与完整射击管线！",
        "summaryEn": "Developer wquguru's clean independent reproduction of the historic launch FPS: photorealistic port and shooting mechanics!",
        "description": "旨在验证 Claude Fable 5.2 独立端到端生成能力的复现工程。完全依照原始 Prompt 重新促成，生成了高度一致的高动态范围工业港口场景、物理枪械后坐力模型与实时投射阴影，证明了 AI 开发的可复现性。",
        "descriptionEn": "A clean room reproduction engineered by wquguru to benchmark Claude Fable 5.2's autonomous generation. Faithfully recreates the port container terminal, weapon kinematics, and PCF soft shadow rendering.",
        "features": [
            "严谨验证 AI 原生代码生成复现性的标杆项目",
            "高质量 PCF 柔和阴影与工业集装箱 PBR 材质表现",
            "精确的机械瞄具准星缩放与枪口火光粒子",
            "基于 WebGL 的零依赖轻量化快速启动"
        ],
        "featuresEn": [
            "Benchmark reproduction confirming deterministic prompt generation quality",
            "High-fidelity PCF shadow filters and industrial container PBR materials",
            "Crisp iron-sight magnification and procedural muzzle flash particles",
            "Zero-dependency browser native execution with instant loading"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "战术走位移动",
                "actionEn": "Tactical Movement"
            },
            {
                "key": "鼠标移动",
                "action": "转动射击准星",
                "actionEn": "Aim Reticle"
            },
            {
                "key": "鼠标左键",
                "action": "开火射击靶标",
                "actionEn": "Fire Weapon"
            },
            {
                "key": "鼠标右键",
                "action": "举枪机械瞄准 (ADS)",
                "actionEn": "Aim Down Sights"
            },
            {
                "key": "R 键",
                "action": "战术弹匣更换",
                "actionEn": "Reload Magazine"
            }
        ]
    },
    {
        "id": "lumina-zombies",
        "slug": "lumina-zombies-survival",
        "title": "Lumina Zombies · 卢米娜丧尸无尽狂潮",
        "titleEn": "Lumina Zombies Survival",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "丧尸生存",
            "尸潮防守",
            "枪械升级",
            "夜战突围"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Zombie Wave",
            "Survival FPS",
            "Weapon Upgrades",
            "LuminaBench"
        ],
        "rating": 4.9,
        "ratingCount": 39800,
        "plays": "384.5K",
        "playsNum": 384500,
        "featured": true,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "LuminaBench (Claude Fable 5.2)",
        "developerEn": "LuminaBench (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://luminazombies.com/",
        "originalUrl": "https://x.com/LuminaBench/status/2120660076927099048",
        "githubUrl": "https://x.com/LuminaBench",
        "cover": "assets/covers/lumina-zombies.webp",
        "gif": "assets/gifs/lumina-zombies.gif",
        "summary": "由 LuminaBench 呈现的黑夜丧尸生存大潮：在四面涌来的无尽丧尸尸潮中杀出血路，升级军火库坚守黎明！",
        "summaryEn": "Nightmarish zombie horde survival by LuminaBench: mow down swarms of relentless undead and upgrade your arsenal!",
        "description": "极具压迫感的 3D 丧尸生存射击游戏。黑夜中成百上千具丧尸循着枪声蜂拥而至，玩家在废弃都市广场布设防线，利用机枪扫射、霰弹近战与阔剑地雷粉碎尸群，在每一波狂潮中夺取喘息之机。",
        "descriptionEn": "An adrenaline-pumping 3D horde survival shooter crafted by LuminaBench via Fable 5.2. Confront wave after wave of bloodthirsty zombies in a ruined urban courtyard, acquiring firepower upgrades to endure until daybreak.",
        "features": [
            "同屏海量丧尸集群寻路与群聚涌动 AI",
            "断肢断头判定与暴爽血浆飞溅打击反馈",
            "丰富的军火库升级系统：双管霰弹枪、雷电发生器与哨戒炮",
            "震撼的尸潮嘶吼音效与紧张窒息的夜战氛围"
        ],
        "featuresEn": [
            "Flocking swarm algorithms managing hundreds of active undead on-screen",
            "Dismemberment impact physics with visceral splatter feedback",
            "Extensive defensive armory: double-barrel shotguns, Tesla coils, and turrets",
            "Bone-chilling directional zombie groans and frantic survival ambiance"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "边退边打保持拉扯距离",
                "actionEn": "Kiting Movement"
            },
            {
                "key": "鼠标移动",
                "action": "准星瞄准丧尸头部弱点",
                "actionEn": "Headshot Aim"
            },
            {
                "key": "鼠标左键",
                "action": "全力开火扫射尸群",
                "actionEn": "Unleash Weapon Fire"
            },
            {
                "key": "数字 1-4",
                "action": "切换步枪、霰弹枪或重火器",
                "actionEn": "Switch Weapons"
            },
            {
                "key": "R 键",
                "action": "在弹药打空前快速换弹",
                "actionEn": "Reload Weapon"
            }
        ]
    },
    {
        "id": "skywake-flight",
        "slug": "skywake-aerial-combat",
        "title": "SKYWAKE · 天际尾流战斗飞行",
        "titleEn": "SKYWAKE Aerial Combat",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "超音速战机",
            "空战狗斗",
            "锁定导弹",
            "云海翻滚"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Fighter Jet",
            "Dogfight",
            "Lock-on Missile",
            "Aniket"
        ],
        "rating": 4.8,
        "ratingCount": 28300,
        "plays": "270.0K",
        "playsNum": 270000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "aniketjart (Claude Fable 5.2)",
        "developerEn": "aniketjart (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://app.usecrayon.ai/play/992c2130-43da-416b-a577-aed9514d3057",
        "originalUrl": "https://x.com/aniketjart/status/2120378493729222700",
        "githubUrl": "https://x.com/aniketjart",
        "cover": "assets/covers/skywake-flight.webp",
        "gif": "assets/gifs/skywake-flight.gif",
        "summary": "由 Aniket 打造的现代空战狗斗传奇：驾驭第五代隐形战机冲破音障，在万米高空锁定敌机发射响尾蛇导弹！",
        "summaryEn": "Modern aerial dogfight thriller by Aniket: pilot fifth-gen stealth fighters, shatter Mach speeds, and lock Sidewinders!",
        "description": "极富视听震撼的高空战机缠斗动作游戏。音爆云震碎长空，机炮火舌喷涌而出，配备 HUD 平显雷达锁定、热诱饵弹防御以及超机动过失速机动，体验身为王牌飞行员的终极快感。",
        "descriptionEn": "A breathtaking high-altitude jet combat simulator by Aniket via Claude Fable 5.2. Features transonic sonic boom vapors, animated radar HUD displays, flare countermeasures, and high-G Cobra post-stall maneuvers.",
        "features": [
            "真实的现代超音速喷气战机空气动力学与后燃器加速",
            "HUD 瞄准头盔显示界面与主动雷达导弹锁定机制",
            "热诱饵弹释放系统以摆脱敌方红外制导空对空导弹",
            "万米高空云海壮观立体空域与高速音爆视觉特效"
        ],
        "featuresEn": [
            "Supersonic fighter jet aerodynamics with twin afterburner kinematics",
            "Functional helmet HUD reticle with active radar missile lock tone",
            "Countermeasure flare dispenser to spoof incoming heat-seeking missiles",
            "Breathtaking high-altitude cloud canyons and Mach cone vapor visual FX"
        ],
        "controls": [
            {
                "key": "W / S",
                "action": "操纵杆推拉：机头俯冲 / 跃升",
                "actionEn": "Pitch Control"
            },
            {
                "key": "A / D",
                "action": "机翼滚转倾斜机动",
                "actionEn": "Roll Wings"
            },
            {
                "key": "鼠标左键",
                "action": "发射 20mm 火神机炮扫射",
                "actionEn": "Fire Vulcan Cannon"
            },
            {
                "key": "空格 Space",
                "action": "发射雷达锁定空对空导弹",
                "actionEn": "Fire Sidewinder Missile"
            },
            {
                "key": "Shift 键",
                "action": "加力燃烧室开启超音速巡航",
                "actionEn": "Afterburner Boost"
            },
            {
                "key": "X 键",
                "action": "释放热诱饵弹干扰敌方锁定",
                "actionEn": "Deploy Flares"
            }
        ]
    },
    {
        "id": "ringfall-fps",
        "slug": "ringfall-orbital-strike",
        "title": "Ringfall · 环形陨落太空射击",
        "titleEn": "Ringfall Orbital Strike",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "环形空间站",
            "零重力枪战",
            "科幻射击",
            "光子能量枪"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Space Station",
            "Zero-G FPS",
            "Sci-Fi Laser",
            "Rehan Shei"
        ],
        "rating": 4.8,
        "ratingCount": 26900,
        "plays": "256.4K",
        "playsNum": 256400,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "rehan_shei (Claude Fable 5.2)",
        "developerEn": "rehan_shei (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/games/rehan/ringfall",
        "originalUrl": "https://x.com/rehan_shei/status/2119994607291584962",
        "githubUrl": "https://x.com/rehan_shei",
        "cover": "assets/covers/ringfall-fps.webp",
        "gif": "assets/gifs/ringfall-fps.gif",
        "summary": "Rehan Shei 构筑的巨型太空环世界枪战：在失重的轨道环形甲板跳跃穿梭，用光子等离子枪击碎机械叛军！",
        "summaryEn": "Rehan Shei's colossal orbital ring FPS: leap through zero-g habitats and blast rogue synthetic squads with plasma guns!",
        "description": "致敬《光环》传奇宏大世界观的太空科幻第一人称射击。置身于旋转的人造重力巨型环形空间站上，抬头即可望见头顶弯曲耸立的另一侧甲板大陆，光子能量武器与微重力喷气背包带来超凡战斗机动性。",
        "descriptionEn": "An ambitious sci-fi FPS homage to mega-structural ringworlds by Rehan Shei. Set on an artificial-gravity megastructure curving high above the player, featuring zero-g thruster jumps and plasma railguns.",
        "features": [
            "壮丽的环形世界几何弧度与轨道太空全景视效",
            "微重力喷气背包悬浮跃迁与磁力吸附靴走位",
            "等离子突击步枪与反物质蓄力狙击光束",
            "未来科幻战术装甲能量护盾自我再生系统"
        ],
        "featuresEn": [
            "Magnificent curving ringworld geometry arching overhead into space",
            "Zero-gravity thruster leap dynamics and magnetic boot ground locks",
            "Plasma assault rifles and anti-matter charge-up railgun lances",
            "Regenerative tactical shield overlay and sci-fi HUD display"
        ],
        "controls": [
            {
                "key": "W A S D",
                "action": "环世界甲板战术位移",
                "actionEn": "Orbital Movement"
            },
            {
                "key": "鼠标移动",
                "action": "全景瞄准射击准星",
                "actionEn": "Aim Reticle"
            },
            {
                "key": "鼠标左键",
                "action": "发射高能光子等离子束",
                "actionEn": "Fire Plasma"
            },
            {
                "key": "鼠标右键",
                "action": "护目镜远距战术放大",
                "actionEn": "Tactical Scope"
            },
            {
                "key": "空格 Space",
                "action": "启动喷气背包长距离失重滑翔",
                "actionEn": "Jetpack Glide Jump"
            }
        ]
    },
    {
        "id": "chairmageddon",
        "slug": "chairmageddon-physics-havoc",
        "title": "Chairmageddon · 椅子大狂欢物理浩劫",
        "titleEn": "Chairmageddon Physics Havoc",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "疯狂物理",
            "办公椅狂飙",
            "解压发泄",
            "连锁多米诺"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Physics Havoc",
            "Office Chairs",
            "Destruction",
            "ArgoFowl"
        ],
        "rating": 4.8,
        "ratingCount": 22400,
        "plays": "214.0K",
        "playsNum": 214000,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2024-11-12",
        "developer": "argofowl (Claude Fable 5.2)",
        "developerEn": "argofowl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://fowllabs.com/fable-5-2/chairmageddon/",
        "originalUrl": "https://x.com/argofowl/status/2120568779537273263",
        "githubUrl": "https://x.com/argofowl",
        "cover": "assets/covers/chairmageddon.webp",
        "gif": "assets/gifs/chairmageddon.gif",
        "summary": "Fowl Labs 出品的终极办公室解压神器：成百上千把旋转办公椅如同海啸般多米诺连锁撞击，彻底摧毁无聊！",
        "summaryEn": "Ultimate office stress relief by Fowl Labs: send hundreds of rolling swivel chairs into chaotic chain collisions!",
        "description": "极具魔性与解压快感的 3D 物理破坏模拟器。在大型办公室和竞技场中，玩家可以用爆炸物、巨型保龄球和重力反转装置同时驱动满屏的带轮办公椅，看它们漫天飞舞、连锁翻滚，体验无比爽快的物理狂欢。",
        "descriptionEn": "A wickedly hilarious physics destruction playground by ArgoFowl at Fowl Labs. Trigger shockwaves, bowling balls, and gravity warps amidst hundreds of wheel-swivel office chairs tumbling in domino chaos.",
        "features": [
            "同屏支持数百件高精度旋转轮办公椅刚体物理计算",
            "狂暴的多米诺骨牌连锁碰撞与慢动作爆炸特效",
            "多样化的物理工具箱：重力反转、引力黑洞与弹射风扇",
            "清脆响亮、极度解压的滑轮碰撞与金属撞击音效"
        ],
        "featuresEn": [
            "Rigid-body solver driving hundreds of rolling swivel chairs simultaneously",
            "Chaotic domino chain-reaction collisions and cinematic slow-mo blasts",
            "Whimsical physics toybox: gravity inverters, vortex vacuums, and mega-fans",
            "Immensely satisfying metal clatter and wheel squeak audio foley"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "猛力抓起并大力掷出办公椅",
                "actionEn": "Fling Office Chair"
            },
            {
                "key": "W A S D",
                "action": "在狂欢破坏现场漫游观察",
                "actionEn": "Free Cam Roam"
            },
            {
                "key": "空格 Space",
                "action": "在场景中央引爆椅子冲击波",
                "actionEn": "Trigger Havoc Shockwave"
            },
            {
                "key": "R 键",
                "action": "重新摆满整整齐齐的椅子群",
                "actionEn": "Reset Room"
            }
        ]
    },
    {
        "id": "uno-com-escada-a",
        "slug": "uno-com-escada-a-fiat-uno-with-a",
        "title": "Uno com Escada 车顶绑梯子的菲亚特 Uno 赛道",
        "titleEn": "Uno com Escada: a Fiat Uno with a ladder on a race circuit",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "3D",
            "ViktorKav"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "3D",
            "ViktorKav"
        ],
        "rating": 4.9,
        "ratingCount": 29816,
        "plays": "269.0K",
        "playsNum": 268956,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-18",
        "developer": "@ViktorKav (Claude Fable 5.2)",
        "developerEn": "@ViktorKav (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://viktorkav.com.br/apoio/uno-com-escada/fable/",
        "originalUrl": "https://x.com/ViktorKav/status/2122647483281015155",
        "githubUrl": "https://github.com/viktorkav/uno-com-escada",
        "cover": "assets/covers/uno-com-escada-a.webp",
        "gif": "assets/gifs/uno-com-escada-a.gif",
        "summary": "开着车顶绑梯子的 96 款 Uno Mille 跑赛道；一个 603 KB 的 HTML，没用引擎、3D 库和贴图，车、树林、天空和 1.0 发动机的声音全由代码生成",
        "summaryEn": "Drive a 1996 Uno Mille with a ladder on the roof around a circuit. One 603 KB HTML file with no engine, 3D library or textures; the car, forest, sky and engine sound all come from code.",
        "description": "《Uno com Escada 车顶绑梯子的菲亚特 Uno 赛道》是由 @ViktorKav 使用 Claude Fable 5.2 制作的网页游戏。开着车顶绑梯子的 96 款 Uno Mille 跑赛道；一个 603 KB 的 HTML，没用引擎、3D 库和贴图，车、树林、天空和 1.0 发动机的声音全由代码生成",
        "descriptionEn": "Uno com Escada: a Fiat Uno with a ladder on a race circuit is a browser game created by @ViktorKav with Claude Fable 5.2. Drive a 1996 Uno Mille with a ladder on the roof around a circuit. One 603 KB HTML file with no engine, 3D library or textures; the car, forest, sky and engine sound all come from code.",
        "features": [
            "由 @ViktorKav 使用 Claude Fable 5.2 打造的原生网页游戏",
            "开着车顶绑梯子的 96 款 Uno Mille 跑赛道；一个 603 KB 的 HTML，没用引擎、3D 库和贴图，车、树林、天空和 1.0 发动机的声音全由代码生成",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @ViktorKav with Claude Fable 5.2",
            "Drive a 1996 Uno Mille with a ladder on the roof around a circuit. One 603 KB HTML file with no engine, 3D library or textures; the car, forest, sky and engine sound all come from code.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "emberwick-a-pixel-metroidvania",
        "slug": "emberwick-a-pixel-metroidvania",
        "title": "Emberwick 像素银河恶魔城",
        "titleEn": "Emberwick — a pixel metroidvania",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "WebGL",
            "像素风",
            "程序化生成",
            "银河恶魔城"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "WebGL",
            "Pixel Art",
            "Procedural",
            "Metroidvania"
        ],
        "rating": 4.9,
        "ratingCount": 20654,
        "plays": "188.8K",
        "playsNum": 188792,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-12-01",
        "developer": "@xikhar (Claude Fable 5.2)",
        "developerEn": "@xikhar (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://xikhar.github.io/emberwick-demo/",
        "originalUrl": "https://x.com/xikhar/status/2127443467651747840",
        "githubUrl": "https://x.com/xikhar",
        "cover": "assets/covers/emberwick-a-pixel-metroidvania.webp",
        "gif": "assets/gifs/emberwick-a-pixel-metroidvania.gif",
        "summary": "一天做出的像素风银河恶魔城试玩版：浏览器里跑，没有游戏引擎、没有库、没有精灵图，全部程序化生成，用 WebGL2 实时逐像素渲染；Fable 5.2 + fal MCP",
        "summaryEn": "A playable pixel metroidvania demo made in a day with Fable 5.2 and fal MCP. It runs in the browser with no game engine, no libraries and no sprites: everything is procedural and rendered as pixels in real time with WebGL2.",
        "description": "《Emberwick 像素银河恶魔城》是由 @xikhar 使用 Claude Fable 5.2 制作的网页游戏。一天做出的像素风银河恶魔城试玩版：浏览器里跑，没有游戏引擎、没有库、没有精灵图，全部程序化生成，用 WebGL2 实时逐像素渲染；Fable 5.2 + fal MCP",
        "descriptionEn": "Emberwick — a pixel metroidvania is a browser game created by @xikhar with Claude Fable 5.2. A playable pixel metroidvania demo made in a day with Fable 5.2 and fal MCP. It runs in the browser with no game engine, no libraries and no sprites: everything is procedural and rendered as pixels in real time with WebGL2.",
        "features": [
            "由 @xikhar 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一天做出的像素风银河恶魔城试玩版：浏览器里跑，没有游戏引擎、没有库、没有精灵图，全部程序化生成，用 WebGL2 实时逐像素渲染；Fable 5.2 + fal MCP",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @xikhar with Claude Fable 5.2",
            "A playable pixel metroidvania demo made in a day with Fable 5.2 and fal MCP. It runs in the browser with no game engine, no libraries and no sprites: everything is procedural and rendered as pixels in real time with WebGL2.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "small-magic-wizard-sandbox",
        "slug": "small-magic-wizard-sandbox",
        "title": "Small Magic 巫师沙盒",
        "titleEn": "Small Magic — wizard sandbox",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "物理引擎",
            "开源",
            "沙盒",
            "BlendiByl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "Physics",
            "Open Source",
            "Sandbox",
            "BlendiByl"
        ],
        "rating": 4.9,
        "ratingCount": 15755,
        "plays": "145.9K",
        "playsNum": 145924,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@BlendiByl (Claude Fable 5.2)",
        "developerEn": "@BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/play/blendi/small-magic",
        "originalUrl": "https://x.com/BlendiByl/status/2121594536153718972",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/small-magic-wizard-sandbox.webp",
        "gif": "assets/gifs/small-magic-wizard-sandbox.gif",
        "summary": "一天做出的巫师沙盒：7 种法术、约 1800 块可破坏的物理碎片，零模型零贴图，开源",
        "summaryEn": "Built in one day: 7 spells, about 1,800 destructible physics pieces, no models or textures, open source.",
        "description": "《Small Magic 巫师沙盒》是由 @BlendiByl 使用 Claude Fable 5.2 制作的网页游戏。一天做出的巫师沙盒：7 种法术、约 1800 块可破坏的物理碎片，零模型零贴图，开源",
        "descriptionEn": "Small Magic — wizard sandbox is a browser game created by @BlendiByl with Claude Fable 5.2. Built in one day: 7 spells, about 1,800 destructible physics pieces, no models or textures, open source.",
        "features": [
            "由 @BlendiByl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一天做出的巫师沙盒：7 种法术、约 1800 块可破坏的物理碎片，零模型零贴图，开源",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BlendiByl with Claude Fable 5.2",
            "Built in one day: 7 spells, about 1,800 destructible physics pieces, no models or textures, open source.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "omw-a-castle-valley",
        "slug": "omw-a-castle-valley-in-oil-brush-strokes",
        "title": "omw 油画笔触的城堡山谷",
        "titleEn": "omw: a castle valley in oil brush strokes",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "Three.js",
            "像素风",
            "__morse"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Three.js",
            "Pixel Art",
            "__morse"
        ],
        "rating": 4.9,
        "ratingCount": 14709,
        "plays": "136.8K",
        "playsNum": 136768,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-16",
        "developer": "@__morse (Claude Fable 5.2)",
        "developerEn": "@__morse (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://omw-game.kimaki.dev",
        "originalUrl": "https://x.com/__morse/status/2122013410309153042",
        "githubUrl": "https://github.com/remorses/castle-valley",
        "cover": "assets/covers/omw-a-castle-valley.webp",
        "gif": "assets/gifs/omw-a-castle-valley.gif",
        "summary": "把 @de5imulate 那张「omw」像素画做成浏览器里能玩的 three.js 游戏，整个画面像油画笔触",
        "summaryEn": "The \"omw\" pixel-art post by @de5imulate rebuilt as a playable three.js game in the browser, rendered like an oil painting.",
        "description": "《omw 油画笔触的城堡山谷》是由 @__morse 使用 Claude Fable 5.2 制作的网页游戏。把 @de5imulate 那张「omw」像素画做成浏览器里能玩的 three.js 游戏，整个画面像油画笔触",
        "descriptionEn": "omw: a castle valley in oil brush strokes is a browser game created by @__morse with Claude Fable 5.2. The \"omw\" pixel-art post by @de5imulate rebuilt as a playable three.js game in the browser, rendered like an oil painting.",
        "features": [
            "由 @__morse 使用 Claude Fable 5.2 打造的原生网页游戏",
            "把 @de5imulate 那张「omw」像素画做成浏览器里能玩的 three.js 游戏，整个画面像油画笔触",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @__morse with Claude Fable 5.2",
            "The \"omw\" pixel-art post by @de5imulate rebuilt as a playable three.js game in the browser, rendered like an oil painting.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "serpent-s-sun-a",
        "slug": "serpent-s-sun-a-huge-bronze-age-mmorpg",
        "title": "Serpent's Sun 青铜时代大型网游世界",
        "titleEn": "Serpent's Sun — a huge Bronze Age MMORPG world",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "MMO",
            "Izkimar"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "MMO",
            "Izkimar"
        ],
        "rating": 4.9,
        "ratingCount": 11112,
        "plays": "105.3K",
        "playsNum": 105296,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-12-02",
        "developer": "@Izkimar (Claude Fable 5.2)",
        "developerEn": "@Izkimar (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@izkimar/serpent-s-sun",
        "originalUrl": "https://x.com/Izkimar/status/2127835103841681724",
        "githubUrl": "https://x.com/Izkimar",
        "cover": "assets/covers/serpent-s-sun-a.webp",
        "gif": "assets/gifs/serpent-s-sun-a.gif",
        "summary": "大到作者自己逛了 10 多个小时还没走完的 MMORPG：像晨风遇上野蛮人柯南，建在坠落星际文明废墟上的青铜时代世界，没有主线、没有引导，组队挑个方向就出发；Fable 5.2 + Spawn 做的，浏览器里能玩",
        "summaryEn": "An MMORPG world so big its author has explored it for 10+ hours and barely scratched the surface: Morrowind meets Conan in a Bronze Age world built on a fallen star-age civilization, with no rails and no handholding. Built with Fable 5.2 + Spawn, playable in the browser.",
        "description": "《Serpent's Sun 青铜时代大型网游世界》是由 @Izkimar 使用 Claude Fable 5.2 制作的网页游戏。大到作者自己逛了 10 多个小时还没走完的 MMORPG：像晨风遇上野蛮人柯南，建在坠落星际文明废墟上的青铜时代世界，没有主线、没有引导，组队挑个方向就出发；Fable 5.2 + Spawn 做的，浏览器里能玩",
        "descriptionEn": "Serpent's Sun — a huge Bronze Age MMORPG world is a browser game created by @Izkimar with Claude Fable 5.2. An MMORPG world so big its author has explored it for 10+ hours and barely scratched the surface: Morrowind meets Conan in a Bronze Age world built on a fallen star-age civilization, with no rails and no handholding. Built with Fable 5.2 + Spawn, playable in the browser.",
        "features": [
            "由 @Izkimar 使用 Claude Fable 5.2 打造的原生网页游戏",
            "大到作者自己逛了 10 多个小时还没走完的 MMORPG：像晨风遇上野蛮人柯南，建在坠落星际文明废墟上的青铜时代世界，没有主线、没有引导，组队挑个方向就出发；Fable 5.2 + Spawn 做的，浏览器里能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Izkimar with Claude Fable 5.2",
            "An MMORPG world so big its author has explored it for 10+ hours and barely scratched the surface: Morrowind meets Conan in a Bronze Age world built on a fallen star-age civilization, with no rails and no handholding. Built with Fable 5.2 + Spawn, playable in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "tennis",
        "slug": "tennis",
        "title": "Tennis：让它放开做，结果是个 Pong",
        "titleEn": "Tennis",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "photonstorm"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "photonstorm"
        ],
        "rating": 4.9,
        "ratingCount": 10459,
        "plays": "99.6K",
        "playsNum": 99584,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@photonstorm (Claude Fable 5.2)",
        "developerEn": "@photonstorm (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tennis.sixfingerpunch.com/",
        "originalUrl": "https://x.com/photonstorm/status/2120330010112434313",
        "githubUrl": "https://x.com/photonstorm",
        "cover": "assets/covers/tennis.webp",
        "gif": "assets/gifs/tennis.gif",
        "summary": "让它「放开做一个游戏」，看着只是个 Pong，玩起来才知道不止于此",
        "summaryEn": "Asked to \"go wild\" making a game, it returned what looks like a Pong clone — until you play it.",
        "description": "《Tennis：让它放开做，结果是个 Pong》是由 @photonstorm 使用 Claude Fable 5.2 制作的网页游戏。让它「放开做一个游戏」，看着只是个 Pong，玩起来才知道不止于此",
        "descriptionEn": "Tennis is a browser game created by @photonstorm with Claude Fable 5.2. Asked to \"go wild\" making a game, it returned what looks like a Pong clone — until you play it.",
        "features": [
            "由 @photonstorm 使用 Claude Fable 5.2 打造的原生网页游戏",
            "让它「放开做一个游戏」，看着只是个 Pong，玩起来才知道不止于此",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @photonstorm with Claude Fable 5.2",
            "Asked to \"go wild\" making a game, it returned what looks like a Pong clone — until you play it.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "brushwild-a-procedural-open",
        "slug": "brushwild-a-procedural-open-world-rpg",
        "title": "Brushwild 程序化开放世界 RPG",
        "titleEn": "Brushwild: a procedural open-world RPG",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "像素风",
            "开放世界",
            "程序化生成",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "Pixel Art",
            "Open World",
            "Procedural",
            "kevin_t_ngo"
        ],
        "rating": 4.9,
        "ratingCount": 9099,
        "plays": "87.7K",
        "playsNum": 87684,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-25",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/procedural-rpg/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2125321244686029289",
        "githubUrl": "https://github.com/kevintngo/procedural-rpg",
        "cover": "assets/covers/brushwild-a-procedural-open.webp",
        "gif": "assets/gifs/brushwild-a-procedural-open.gif",
        "summary": "程序化生成的开放世界动作 RPG，整个游戏是一个约 300kB 的 HTML 文件，每个像素都由着色器画成钢笔加彩铅的手绘风；三种职业、技能树、装备、城镇和地牢，电脑和手机浏览器都能玩",
        "summaryEn": "A procedural open-world action RPG in a single ~300kB HTML file. Every pixel is drawn by shaders in a pen and coloured-pencil style. Three classes, skill trees, loot, towns and dungeons, playable on desktop or phone.",
        "description": "《Brushwild 程序化开放世界 RPG》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。程序化生成的开放世界动作 RPG，整个游戏是一个约 300kB 的 HTML 文件，每个像素都由着色器画成钢笔加彩铅的手绘风；三种职业、技能树、装备、城镇和地牢，电脑和手机浏览器都能玩",
        "descriptionEn": "Brushwild: a procedural open-world RPG is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A procedural open-world action RPG in a single ~300kB HTML file. Every pixel is drawn by shaders in a pen and coloured-pencil style. Three classes, skill trees, loot, towns and dungeons, playable on desktop or phone.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "程序化生成的开放世界动作 RPG，整个游戏是一个约 300kB 的 HTML 文件，每个像素都由着色器画成钢笔加彩铅的手绘风；三种职业、技能树、装备、城镇和地牢，电脑和手机浏览器都能玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A procedural open-world action RPG in a single ~300kB HTML file. Every pixel is drawn by shaders in a pen and coloured-pencil style. Three classes, skill trees, loot, towns and dungeons, playable on desktop or phone.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "cinderwatch-a-tower-defense",
        "slug": "cinderwatch-a-tower-defense-in-a-single-html",
        "title": "Cinderwatch 单文件塔防",
        "titleEn": "Cinderwatch: a tower defense in a single HTML file",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "3D",
            "塔防",
            "开源",
            "单文件HTML"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "3D",
            "Tower Defense",
            "Open Source",
            "Single HTML"
        ],
        "rating": 4.9,
        "ratingCount": 8306,
        "plays": "80.7K",
        "playsNum": 80740,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-24",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/cinderwatch/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2125119969109418333",
        "githubUrl": "https://github.com/kevintngo/cinderwatch",
        "cover": "assets/covers/cinderwatch-a-tower-defense.webp",
        "gif": "assets/gifs/cinderwatch-a-tower-defense.gif",
        "summary": "整个游戏只有一个 HTML 文件的 3D 等距视角塔防，内置 AI 指挥官可以自动布防，浏览器打开就能玩，已开源",
        "summaryEn": "A 3D isometric tower defense that fits in one HTML file. A built-in AI commander can run the defense for you. Open source and playable in the browser.",
        "description": "《Cinderwatch 单文件塔防》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。整个游戏只有一个 HTML 文件的 3D 等距视角塔防，内置 AI 指挥官可以自动布防，浏览器打开就能玩，已开源",
        "descriptionEn": "Cinderwatch: a tower defense in a single HTML file is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A 3D isometric tower defense that fits in one HTML file. A built-in AI commander can run the defense for you. Open source and playable in the browser.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "整个游戏只有一个 HTML 文件的 3D 等距视角塔防，内置 AI 指挥官可以自动布防，浏览器打开就能玩，已开源",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A 3D isometric tower defense that fits in one HTML file. A built-in AI commander can run the defense for you. Open source and playable in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "8848-a-survival-game",
        "slug": "8848-a-survival-game-on-everest",
        "title": "8848 珠峰生存游戏",
        "titleEn": "8848 — a survival game on Everest",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "生存",
            "AravSrinivas"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "Survival",
            "AravSrinivas"
        ],
        "rating": 4.9,
        "ratingCount": 7138,
        "plays": "70.5K",
        "playsNum": 70520,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@AravSrinivas (Claude Fable 5.2)",
        "developerEn": "@AravSrinivas (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://everest.pplx.app",
        "originalUrl": "https://x.com/AravSrinivas/status/2126731322123227495",
        "githubUrl": "https://x.com/AravSrinivas",
        "cover": "assets/covers/8848-a-survival-game.webp",
        "gif": "assets/gifs/8848-a-survival-game.gif",
        "summary": "在珠穆朗玛峰上求生的浏览器游戏；Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1,160 美元",
        "summaryEn": "A browser survival game set on Mount Everest, built by Perplexity in multi-agent mode with Fable 5.2 as the orchestrator and Gemini Neon subagents. Total cost was about $1,160.",
        "description": "《8848 珠峰生存游戏》是由 @AravSrinivas 使用 Claude Fable 5.2 制作的网页游戏。在珠穆朗玛峰上求生的浏览器游戏；Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1,160 美元",
        "descriptionEn": "8848 — a survival game on Everest is a browser game created by @AravSrinivas with Claude Fable 5.2. A browser survival game set on Mount Everest, built by Perplexity in multi-agent mode with Fable 5.2 as the orchestrator and Gemini Neon subagents. Total cost was about $1,160.",
        "features": [
            "由 @AravSrinivas 使用 Claude Fable 5.2 打造的原生网页游戏",
            "在珠穆朗玛峰上求生的浏览器游戏；Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1,160 美元",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AravSrinivas with Claude Fable 5.2",
            "A browser survival game set on Mount Everest, built by Perplexity in multi-agent mode with Fable 5.2 as the orchestrator and Gemini Neon subagents. Total cost was about $1,160.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "neon-coast-a-cop",
        "slug": "neon-coast-a-cop-chase-racer-in-a",
        "title": "Neon Coast 海滨小镇警匪追车",
        "titleEn": "Neon Coast — a cop-chase racer in a seaside town",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "IndieRoom_"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "IndieRoom_"
        ],
        "rating": 4.8,
        "ratingCount": 5502,
        "plays": "56.2K",
        "playsNum": 56212,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-12-09",
        "developer": "@IndieRoom_ (Claude Fable 5.2)",
        "developerEn": "@IndieRoom_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://meshy.land/g/neon-coast-diy57ugzvugx",
        "originalUrl": "https://x.com/IndieRoom_/status/2127679719244181962",
        "githubUrl": "https://x.com/IndieRoom_",
        "cover": "assets/covers/neon-coast-a-cop.webp",
        "gif": "assets/gifs/neon-coast-a-cop.gif",
        "summary": "GTA 6 发售后做的警匪追车赛车：海滨小镇、12 辆车、警察在后面追、3 圈计时；用 Fable 5.2 和 Meshy Agent 做了约 10 小时、花 170 美元，没有手工建模",
        "summaryEn": "A cop-chase racer made after GTA 6 came out: a seaside town, 12 cars, cops on your tail and 3 timed laps. Built with Fable 5.2 and Meshy Agent in about 10 hours for $170, with no hand modeling.",
        "description": "《Neon Coast 海滨小镇警匪追车》是由 @IndieRoom_ 使用 Claude Fable 5.2 制作的网页游戏。GTA 6 发售后做的警匪追车赛车：海滨小镇、12 辆车、警察在后面追、3 圈计时；用 Fable 5.2 和 Meshy Agent 做了约 10 小时、花 170 美元，没有手工建模",
        "descriptionEn": "Neon Coast — a cop-chase racer in a seaside town is a browser game created by @IndieRoom_ with Claude Fable 5.2. A cop-chase racer made after GTA 6 came out: a seaside town, 12 cars, cops on your tail and 3 timed laps. Built with Fable 5.2 and Meshy Agent in about 10 hours for $170, with no hand modeling.",
        "features": [
            "由 @IndieRoom_ 使用 Claude Fable 5.2 打造的原生网页游戏",
            "GTA 6 发售后做的警匪追车赛车：海滨小镇、12 辆车、警察在后面追、3 圈计时；用 Fable 5.2 和 Meshy Agent 做了约 10 小时、花 170 美元，没有手工建模",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @IndieRoom_ with Claude Fable 5.2",
            "A cop-chase racer made after GTA 6 came out: a seaside town, 12 cars, cops on your tail and 3 timed laps. Built with Fable 5.2 and Meshy Agent in about 10 hours for $170, with no hand modeling.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "goku-four-star-road",
        "slug": "goku-four-star-road",
        "title": "Goku: Four-Star Road 悟空：四星之路",
        "titleEn": "Goku: Four-Star Road",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "aniketjart"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "aniketjart"
        ],
        "rating": 4.8,
        "ratingCount": 4830,
        "plays": "50.3K",
        "playsNum": 50332,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-15",
        "developer": "@aniketjart (Claude Fable 5.2)",
        "developerEn": "@aniketjart (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://app.usecrayon.ai/play/76dbd04f-0684-4486-8cc4-eae0585295e8",
        "originalUrl": "https://x.com/aniketjart/status/2121793239175119279",
        "githubUrl": "https://x.com/aniketjart",
        "cover": "assets/covers/goku-four-star-road.webp",
        "gif": "assets/gifs/goku-four-star-road.gif",
        "summary": "照着龙珠红缎带军篇做的同人动作游戏，three.js 写的，目前能玩前两张地图",
        "summaryEn": "A fan action game based on Dragon Ball's Red Ribbon Army saga, built with three.js. A work in progress; the first two maps are playable.",
        "description": "《Goku: Four-Star Road 悟空：四星之路》是由 @aniketjart 使用 Claude Fable 5.2 制作的网页游戏。照着龙珠红缎带军篇做的同人动作游戏，three.js 写的，目前能玩前两张地图",
        "descriptionEn": "Goku: Four-Star Road is a browser game created by @aniketjart with Claude Fable 5.2. A fan action game based on Dragon Ball's Red Ribbon Army saga, built with three.js. A work in progress; the first two maps are playable.",
        "features": [
            "由 @aniketjart 使用 Claude Fable 5.2 打造的原生网页游戏",
            "照着龙珠红缎带军篇做的同人动作游戏，three.js 写的，目前能玩前两张地图",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @aniketjart with Claude Fable 5.2",
            "A fan action game based on Dragon Ball's Red Ribbon Army saga, built with three.js. A work in progress; the first two maps are playable.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "vice-86-open-world",
        "slug": "vice-86-open-world-driving-in-a-neon",
        "title": "VICE '86 霓虹 1986 迈阿密开放世界驾驶",
        "titleEn": "VICE '86: open-world driving in a neon 1986 Miami",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "Three.js",
            "WebGL",
            "开放世界",
            "AravSrinivas"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Three.js",
            "WebGL",
            "Open World",
            "AravSrinivas"
        ],
        "rating": 4.8,
        "ratingCount": 4507,
        "plays": "47.5K",
        "playsNum": 47504,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-17",
        "developer": "@AravSrinivas (Claude Fable 5.2)",
        "developerEn": "@AravSrinivas (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://heat.pplx.app",
        "originalUrl": "https://x.com/AravSrinivas/status/2122338465648103676",
        "githubUrl": "https://x.com/AravSrinivas",
        "cover": "assets/covers/vice-86-open-world.webp",
        "gif": "assets/gifs/vice-86-open-world.gif",
        "summary": "浏览器里跑的开放世界驾驶游戏，没用游戏引擎和 three.js，自己写的 WebGL2 渲染器，城市、车、雨和引擎声全是代码生成，约 6.3 万行 JavaScript",
        "summaryEn": "An open-world driving game that runs in the browser. No game engine and no three.js: it has its own WebGL2 renderer, and the city, cars, rain and engine sounds are all generated by code, about 63,000 lines of JavaScript.",
        "description": "《VICE '86 霓虹 1986 迈阿密开放世界驾驶》是由 @AravSrinivas 使用 Claude Fable 5.2 制作的网页游戏。浏览器里跑的开放世界驾驶游戏，没用游戏引擎和 three.js，自己写的 WebGL2 渲染器，城市、车、雨和引擎声全是代码生成，约 6.3 万行 JavaScript",
        "descriptionEn": "VICE '86: open-world driving in a neon 1986 Miami is a browser game created by @AravSrinivas with Claude Fable 5.2. An open-world driving game that runs in the browser. No game engine and no three.js: it has its own WebGL2 renderer, and the city, cars, rain and engine sounds are all generated by code, about 63,000 lines of JavaScript.",
        "features": [
            "由 @AravSrinivas 使用 Claude Fable 5.2 打造的原生网页游戏",
            "浏览器里跑的开放世界驾驶游戏，没用游戏引擎和 three.js，自己写的 WebGL2 渲染器，城市、车、雨和引擎声全是代码生成，约 6.3 万行 JavaScript",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AravSrinivas with Claude Fable 5.2",
            "An open-world driving game that runs in the browser. No game engine and no three.js: it has its own WebGL2 renderer, and the city, cars, rain and engine sounds are all generated by code, about 63,000 lines of JavaScript.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "voidlight-depths-a-space",
        "slug": "voidlight-depths-a-space-dungeon-crawler-in-one",
        "title": "Voidlight Depths 太空地牢探险",
        "titleEn": "Voidlight Depths — a space dungeon crawler in one HTML file",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "kevin_t_ngo"
        ],
        "rating": 4.8,
        "ratingCount": 4200,
        "plays": "44.8K",
        "playsNum": 44816,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/voidlight/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2125982976483975534",
        "githubUrl": "https://github.com/kevintngo/voidlight",
        "cover": "assets/covers/voidlight-depths-a-space.webp",
        "gif": "assets/gifs/voidlight-depths-a-space.gif",
        "summary": "太空题材的地牢探险游戏，整个游戏是一个 164kB 的 HTML 文件，没有任何素材，贴图、模型和音效全由代码生成",
        "summaryEn": "A space dungeon crawler that fits in a single 164 kB HTML file. No assets: every texture, model and sound is generated in code.",
        "description": "《Voidlight Depths 太空地牢探险》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。太空题材的地牢探险游戏，整个游戏是一个 164kB 的 HTML 文件，没有任何素材，贴图、模型和音效全由代码生成",
        "descriptionEn": "Voidlight Depths — a space dungeon crawler in one HTML file is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A space dungeon crawler that fits in a single 164 kB HTML file. No assets: every texture, model and sound is generated in code.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "太空题材的地牢探险游戏，整个游戏是一个 164kB 的 HTML 文件，没有任何素材，贴图、模型和音效全由代码生成",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A space dungeon crawler that fits in a single 164 kB HTML file. No assets: every texture, model and sound is generated in code.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "hollowcore-an-anime-bullet",
        "slug": "hollowcore-an-anime-bullet-hell-shooter",
        "title": "HOLLOWCORE 程序化关卡的动漫弹幕射击",
        "titleEn": "HOLLOWCORE — an anime bullet-hell shooter",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "程序化生成",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Procedural",
            "kevin_t_ngo"
        ],
        "rating": 4.8,
        "ratingCount": 4014,
        "plays": "43.2K",
        "playsNum": 43192,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-12-07",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/hollowcore/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2129620714445844975",
        "githubUrl": "https://github.com/kevintngo/hollowcore",
        "cover": "assets/covers/hollowcore-an-anime-bullet.webp",
        "gif": "assets/gifs/hollowcore-an-anime-bullet.gif",
        "summary": "用 fal 和 Fable 5.2 做的动漫风弹幕射击，关卡程序化生成，每局都不一样，浏览器直接玩",
        "summaryEn": "An anime bullet-hell shooter with procedural levels, made with fal and Fable 5.2. Every run is different; play it in the browser.",
        "description": "《HOLLOWCORE 程序化关卡的动漫弹幕射击》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。用 fal 和 Fable 5.2 做的动漫风弹幕射击，关卡程序化生成，每局都不一样，浏览器直接玩",
        "descriptionEn": "HOLLOWCORE — an anime bullet-hell shooter is a browser game created by @kevin_t_ngo with Claude Fable 5.2. An anime bullet-hell shooter with procedural levels, made with fal and Fable 5.2. Every run is different; play it in the browser.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用 fal 和 Fable 5.2 做的动漫风弹幕射击，关卡程序化生成，每局都不一样，浏览器直接玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "An anime bullet-hell shooter with procedural levels, made with fal and Fable 5.2. Every run is different; play it in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "little-city-a-hand",
        "slug": "little-city-a-hand-drawn-city-builder",
        "title": "Little City 手绘小城建造",
        "titleEn": "Little City: a hand-drawn city builder",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "沙盒",
            "sprezzyyy"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "Sandbox",
            "sprezzyyy"
        ],
        "rating": 4.8,
        "ratingCount": 3765,
        "plays": "41.0K",
        "playsNum": 41008,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-25",
        "developer": "@sprezzyyy (Claude Fable 5.2)",
        "developerEn": "@sprezzyyy (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://littlecity.io",
        "originalUrl": "https://x.com/sprezzyyy/status/2125321545665192054",
        "githubUrl": "https://github.com/yaoderek/littlecity.io",
        "cover": "assets/covers/little-city-a-hand.webp",
        "gif": "assets/gifs/little-city-a-hand.gif",
        "summary": "受 Townscaper 启发的沙盒造城游戏：放下几个方块，它们自己变成手绘风的小镇并活起来，浏览器打开就能玩",
        "summaryEn": "A sandbox city builder inspired by Townscaper. Place a few blocks, watch them turn into a hand-drawn town, then watch it come to life. Plays in the browser.",
        "description": "《Little City 手绘小城建造》是由 @sprezzyyy 使用 Claude Fable 5.2 制作的网页游戏。受 Townscaper 启发的沙盒造城游戏：放下几个方块，它们自己变成手绘风的小镇并活起来，浏览器打开就能玩",
        "descriptionEn": "Little City: a hand-drawn city builder is a browser game created by @sprezzyyy with Claude Fable 5.2. A sandbox city builder inspired by Townscaper. Place a few blocks, watch them turn into a hand-drawn town, then watch it come to life. Plays in the browser.",
        "features": [
            "由 @sprezzyyy 使用 Claude Fable 5.2 打造的原生网页游戏",
            "受 Townscaper 启发的沙盒造城游戏：放下几个方块，它们自己变成手绘风的小镇并活起来，浏览器打开就能玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @sprezzyyy with Claude Fable 5.2",
            "A sandbox city builder inspired by Townscaper. Place a few blocks, watch them turn into a hand-drawn town, then watch it come to life. Plays in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "gta-shenzhen",
        "slug": "gta-shenzhen",
        "title": "GTA Shenzhen GTA 版深圳全城",
        "titleEn": "GTA Shenzhen",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "KinGao476942"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "KinGao476942"
        ],
        "rating": 4.8,
        "ratingCount": 3691,
        "plays": "40.4K",
        "playsNum": 40364,
        "featured": false,
        "hot": true,
        "isNew": true,
        "releaseDate": "2026-11-22",
        "developer": "@KinGao476942 (Claude Fable 5.2)",
        "developerEn": "@KinGao476942 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://gtashenzhen.com",
        "originalUrl": "https://x.com/KinGao476942/status/2123967104601014521",
        "githubUrl": "https://x.com/KinGao476942",
        "cover": "assets/covers/gta-shenzhen.webp",
        "gif": "assets/gifs/gta-shenzhen.gif",
        "summary": "按 OSM 实景数据建出的深圳全城：8.3 万栋楼、6.2 万条路，能在天上飞、落地开车、搜地点导航，晚上还能开全城灯光秀；Fable 5.2 加 Tripo 做了三天",
        "summaryEn": "The whole city of Shenzhen built from OpenStreetMap data: 83,182 buildings and 62,088 roads. Fly over it, land and drive a car, search for any place, and set off a city-wide light show at night. Made with Fable 5.2 and Tripo in three days.",
        "description": "《GTA Shenzhen GTA 版深圳全城》是由 @KinGao476942 使用 Claude Fable 5.2 制作的网页游戏。按 OSM 实景数据建出的深圳全城：8.3 万栋楼、6.2 万条路，能在天上飞、落地开车、搜地点导航，晚上还能开全城灯光秀；Fable 5.2 加 Tripo 做了三天",
        "descriptionEn": "GTA Shenzhen is a browser game created by @KinGao476942 with Claude Fable 5.2. The whole city of Shenzhen built from OpenStreetMap data: 83,182 buildings and 62,088 roads. Fly over it, land and drive a car, search for any place, and set off a city-wide light show at night. Made with Fable 5.2 and Tripo in three days.",
        "features": [
            "由 @KinGao476942 使用 Claude Fable 5.2 打造的原生网页游戏",
            "按 OSM 实景数据建出的深圳全城：8.3 万栋楼、6.2 万条路，能在天上飞、落地开车、搜地点导航，晚上还能开全城灯光秀；Fable 5.2 加 Tripo 做了三天",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @KinGao476942 with Claude Fable 5.2",
            "The whole city of Shenzhen built from OpenStreetMap data: 83,182 buildings and 62,088 roads. Fly over it, land and drive a car, search for any place, and set off a city-wide light show at night. Made with Fable 5.2 and Tripo in three days.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "ramayana-the-sacred-fires",
        "slug": "ramayana-the-sacred-fires",
        "title": "Ramayana: The Sacred Fires 罗摩衍那动作冒险",
        "titleEn": "Ramayana: The Sacred Fires",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "Thaxnay"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "Thaxnay"
        ],
        "rating": 4.8,
        "ratingCount": 3589,
        "plays": "39.5K",
        "playsNum": 39468,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-23",
        "developer": "@Thaxnay (Claude Fable 5.2)",
        "developerEn": "@Thaxnay (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://thaxnay.com/ramayana/",
        "originalUrl": "https://x.com/Thaxnay/status/2124574054296219939",
        "githubUrl": "https://x.com/Thaxnay",
        "cover": "assets/covers/ramayana-the-sacred-fires.webp",
        "gif": "assets/gifs/ramayana-the-sacred-fires.gif",
        "summary": "扮演罗摩在开阔山谷里守护修行的仙人、找隐藏彩蛋的第三人称动作游戏，电脑和手机浏览器都能玩",
        "summaryEn": "A third-person action-adventure where you play as Rama, cross an open valley, protect the sages and find secrets. Runs in the browser on desktop and mobile.",
        "description": "《Ramayana: The Sacred Fires 罗摩衍那动作冒险》是由 @Thaxnay 使用 Claude Fable 5.2 制作的网页游戏。扮演罗摩在开阔山谷里守护修行的仙人、找隐藏彩蛋的第三人称动作游戏，电脑和手机浏览器都能玩",
        "descriptionEn": "Ramayana: The Sacred Fires is a browser game created by @Thaxnay with Claude Fable 5.2. A third-person action-adventure where you play as Rama, cross an open valley, protect the sages and find secrets. Runs in the browser on desktop and mobile.",
        "features": [
            "由 @Thaxnay 使用 Claude Fable 5.2 打造的原生网页游戏",
            "扮演罗摩在开阔山谷里守护修行的仙人、找隐藏彩蛋的第三人称动作游戏，电脑和手机浏览器都能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Thaxnay with Claude Fable 5.2",
            "A third-person action-adventure where you play as Rama, cross an open valley, protect the sages and find secrets. Runs in the browser on desktop and mobile.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "red-clay-chase-a",
        "slug": "red-clay-chase-a-police-chase-on-red",
        "title": "Red Clay Chase 红土路上的警匪追车",
        "titleEn": "Red Clay Chase: a police chase on red dirt roads",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "noclipepe"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "noclipepe"
        ],
        "rating": 4.8,
        "ratingCount": 3224,
        "plays": "36.3K",
        "playsNum": 36276,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-25",
        "developer": "@noclipepe (Claude Fable 5.2)",
        "developerEn": "@noclipepe (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://noclipepe.pages.dev/chase",
        "originalUrl": "https://x.com/noclipepe/status/2124805085393813586",
        "githubUrl": "https://github.com/noclipepe/red-clay-chase",
        "cover": "assets/covers/red-clay-chase-a.webp",
        "gif": "assets/gifs/red-clay-chase-a.gif",
        "summary": "GTA 式的浏览器警匪追车：开车在红土路上被警察追，没用游戏引擎，也没用任何素材；作者说 Fable 5.2 花了 2.5 小时、115 美元",
        "summaryEn": "A GTA-style police chase that plays in the browser. No game engine and zero assets. The author says Fable 5.2 spent 2.5 hours and $115 on it.",
        "description": "《Red Clay Chase 红土路上的警匪追车》是由 @noclipepe 使用 Claude Fable 5.2 制作的网页游戏。GTA 式的浏览器警匪追车：开车在红土路上被警察追，没用游戏引擎，也没用任何素材；作者说 Fable 5.2 花了 2.5 小时、115 美元",
        "descriptionEn": "Red Clay Chase: a police chase on red dirt roads is a browser game created by @noclipepe with Claude Fable 5.2. A GTA-style police chase that plays in the browser. No game engine and zero assets. The author says Fable 5.2 spent 2.5 hours and $115 on it.",
        "features": [
            "由 @noclipepe 使用 Claude Fable 5.2 打造的原生网页游戏",
            "GTA 式的浏览器警匪追车：开车在红土路上被警察追，没用游戏引擎，也没用任何素材；作者说 Fable 5.2 花了 2.5 小时、115 美元",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @noclipepe with Claude Fable 5.2",
            "A GTA-style police chase that plays in the browser. No game engine and zero assets. The author says Fable 5.2 spent 2.5 hours and $115 on it.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "solar-a-tiny-solar",
        "slug": "solar-a-tiny-solar-system-you-can-fly",
        "title": "Solar 可以飞来飞去的迷你太阳系",
        "titleEn": "Solar: a tiny solar system you can fly around",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "开源",
            "BlendiByl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "Open Source",
            "BlendiByl"
        ],
        "rating": 4.8,
        "ratingCount": 3016,
        "plays": "34.5K",
        "playsNum": 34456,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-17",
        "developer": "@BlendiByl (Claude Fable 5.2)",
        "developerEn": "@BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/play/blendi/solar",
        "originalUrl": "https://x.com/BlendiByl/status/2122673770607591855",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/solar-a-tiny-solar.webp",
        "gif": "assets/gifs/solar-a-tiny-solar.gif",
        "summary": "受《星际拓荒》启发：真实轨道和引力，行星之间一路连续飞行，星球全由代码画出；开源",
        "summaryEn": "Inspired by Outer Wilds: real orbits and gravity, unbroken flights between planets, and every world drawn by code. Open source.",
        "description": "《Solar 可以飞来飞去的迷你太阳系》是由 @BlendiByl 使用 Claude Fable 5.2 制作的网页游戏。受《星际拓荒》启发：真实轨道和引力，行星之间一路连续飞行，星球全由代码画出；开源",
        "descriptionEn": "Solar: a tiny solar system you can fly around is a browser game created by @BlendiByl with Claude Fable 5.2. Inspired by Outer Wilds: real orbits and gravity, unbroken flights between planets, and every world drawn by code. Open source.",
        "features": [
            "由 @BlendiByl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "受《星际拓荒》启发：真实轨道和引力，行星之间一路连续飞行，星球全由代码画出；开源",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BlendiByl with Claude Fable 5.2",
            "Inspired by Outer Wilds: real orbits and gravity, unbroken flights between planets, and every world drawn by code. Open source.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "coloured-pencil",
        "slug": "coloured-pencil",
        "title": "Coloured Pencil 彩铅风游戏",
        "titleEn": "Coloured Pencil",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "开源",
            "BlendiByl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Open Source",
            "BlendiByl"
        ],
        "rating": 4.8,
        "ratingCount": 2910,
        "plays": "33.5K",
        "playsNum": 33532,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@BlendiByl (Claude Fable 5.2)",
        "developerEn": "@BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/blendi/coloured-pencil",
        "originalUrl": "https://x.com/BlendiByl/status/2121130385723789637",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/coloured-pencil.webp",
        "gif": "assets/gifs/coloured-pencil.gif",
        "summary": "彩色铅笔质感的小镇游戏片段，所有着色和整个小镇都是代码；开源",
        "summaryEn": "A colored-pencil game slice; every surface's shading and the whole town are code. Open source.",
        "description": "《Coloured Pencil 彩铅风游戏》是由 @BlendiByl 使用 Claude Fable 5.2 制作的网页游戏。彩色铅笔质感的小镇游戏片段，所有着色和整个小镇都是代码；开源",
        "descriptionEn": "Coloured Pencil is a browser game created by @BlendiByl with Claude Fable 5.2. A colored-pencil game slice; every surface's shading and the whole town are code. Open source.",
        "features": [
            "由 @BlendiByl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "彩色铅笔质感的小镇游戏片段，所有着色和整个小镇都是代码；开源",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BlendiByl with Claude Fable 5.2",
            "A colored-pencil game slice; every surface's shading and the whole town are code. Open source.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "ebb-a-shapeshifting-water",
        "slug": "ebb-a-shapeshifting-water-platformer",
        "title": "EBB 变形水滴物理平台解谜",
        "titleEn": "EBB — a shapeshifting water platformer",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "程序化生成",
            "物理引擎",
            "解谜",
            "Rubzem"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Procedural",
            "Physics",
            "Puzzle",
            "Rubzem"
        ],
        "rating": 4.8,
        "ratingCount": 2690,
        "plays": "31.6K",
        "playsNum": 31600,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-22",
        "developer": "@Rubzem (Claude Fable 5.2)",
        "developerEn": "@Rubzem (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tesana.com/game/ebb",
        "originalUrl": "https://x.com/Rubzem/status/2124142554371502140",
        "githubUrl": "https://x.com/Rubzem",
        "cover": "assets/covers/ebb-a-shapeshifting-water.webp",
        "gif": "assets/gifs/ebb-a-shapeshifting-water.gif",
        "summary": "扮演一团能融化、结冰、飘起来的水去解谜的物理平台游戏；全程序化生成，只有 190 KB，一小时做完",
        "summaryEn": "A physics platformer where you play as water that melts, freezes and floats to solve puzzles. Entirely procedural, 190 KB, built in one hour.",
        "description": "《EBB 变形水滴物理平台解谜》是由 @Rubzem 使用 Claude Fable 5.2 制作的网页游戏。扮演一团能融化、结冰、飘起来的水去解谜的物理平台游戏；全程序化生成，只有 190 KB，一小时做完",
        "descriptionEn": "EBB — a shapeshifting water platformer is a browser game created by @Rubzem with Claude Fable 5.2. A physics platformer where you play as water that melts, freezes and floats to solve puzzles. Entirely procedural, 190 KB, built in one hour.",
        "features": [
            "由 @Rubzem 使用 Claude Fable 5.2 打造的原生网页游戏",
            "扮演一团能融化、结冰、飘起来的水去解谜的物理平台游戏；全程序化生成，只有 190 KB，一小时做完",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Rubzem with Claude Fable 5.2",
            "A physics platformer where you play as water that melts, freezes and floats to solve puzzles. Entirely procedural, 190 KB, built in one hour.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "aphelion-station-a-quake",
        "slug": "aphelion-station-a-quake-3-inspired-arena-shooter",
        "title": "Aphelion Station 空间站竞技场射击",
        "titleEn": "Aphelion Station — a Quake 3-inspired arena shooter",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "AravSrinivas"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "AravSrinivas"
        ],
        "rating": 4.8,
        "ratingCount": 2690,
        "plays": "31.6K",
        "playsNum": 31600,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-01",
        "developer": "@AravSrinivas (Claude Fable 5.2)",
        "developerEn": "@AravSrinivas (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://aphelion.pplx.app",
        "originalUrl": "https://x.com/AravSrinivas/status/2127435993674641499",
        "githubUrl": "https://x.com/AravSrinivas",
        "cover": "assets/covers/aphelion-station-a-quake.webp",
        "gif": "assets/gifs/aphelion-station-a-quake.gif",
        "summary": "受 Quake 3 启发的浏览器竞技场射击：在空间站里一路打到露天甲板，四种能量武器；等离子弹、轨道炮光束、火箭尾焰、闪电和弹痕都是实时着色器。Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1240 美元",
        "summaryEn": "A browser arena shooter: fight armed guards through a space station and out onto its open decks with four energy weapons. Plasma bolts, a rail beam, rocket trails, arc lightning and glowing scorch marks are all real-time shaders. Built on Perplexity in multi-agent mode with Fable 5.2 as orchestrator and Gemini Neon subagents, for about $1240.",
        "description": "《Aphelion Station 空间站竞技场射击》是由 @AravSrinivas 使用 Claude Fable 5.2 制作的网页游戏。受 Quake 3 启发的浏览器竞技场射击：在空间站里一路打到露天甲板，四种能量武器；等离子弹、轨道炮光束、火箭尾焰、闪电和弹痕都是实时着色器。Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1240 美元",
        "descriptionEn": "Aphelion Station — a Quake 3-inspired arena shooter is a browser game created by @AravSrinivas with Claude Fable 5.2. A browser arena shooter: fight armed guards through a space station and out onto its open decks with four energy weapons. Plasma bolts, a rail beam, rocket trails, arc lightning and glowing scorch marks are all real-time shaders. Built on Perplexity in multi-agent mode with Fable 5.2 as orchestrator and Gemini Neon subagents, for about $1240.",
        "features": [
            "由 @AravSrinivas 使用 Claude Fable 5.2 打造的原生网页游戏",
            "受 Quake 3 启发的浏览器竞技场射击：在空间站里一路打到露天甲板，四种能量武器；等离子弹、轨道炮光束、火箭尾焰、闪电和弹痕都是实时着色器。Perplexity 多 Agent 模式做的，Fable 5.2 当总指挥、Gemini Neon 当子 Agent，总花费约 1240 美元",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AravSrinivas with Claude Fable 5.2",
            "A browser arena shooter: fight armed guards through a space station and out onto its open decks with four energy weapons. Plasma bolts, a rail beam, rocket trails, arc lightning and glowing scorch marks are all real-time shaders. Built on Perplexity in multi-agent mode with Fable 5.2 as orchestrator and Gemini Neon subagents, for about $1240.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "patchwork-quilt",
        "slug": "patchwork-quilt",
        "title": "Patchwork Quilt 拼布定格风",
        "titleEn": "Patchwork Quilt",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "开源",
            "BlendiByl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Open Source",
            "BlendiByl"
        ],
        "rating": 4.8,
        "ratingCount": 2587,
        "plays": "30.7K",
        "playsNum": 30704,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@BlendiByl (Claude Fable 5.2)",
        "developerEn": "@BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/blendi/patchwork-quilt",
        "originalUrl": "https://x.com/BlendiByl/status/2120746541636047347",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/patchwork-quilt.webp",
        "gif": "assets/gifs/patchwork-quilt.gif",
        "summary": "整张地图都是代码；开源",
        "summaryEn": "A patchwork, stop-motion style game slice. The whole map is code. Open source.",
        "description": "《Patchwork Quilt 拼布定格风》是由 @BlendiByl 使用 Claude Fable 5.2 制作的网页游戏。整张地图都是代码；开源",
        "descriptionEn": "Patchwork Quilt is a browser game created by @BlendiByl with Claude Fable 5.2. A patchwork, stop-motion style game slice. The whole map is code. Open source.",
        "features": [
            "由 @BlendiByl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "整张地图都是代码；开源",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BlendiByl with Claude Fable 5.2",
            "A patchwork, stop-motion style game slice. The whole map is code. Open source.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "the-last-lantern-a",
        "slug": "the-last-lantern-a-tower-defense-game-in",
        "title": "The Last Lantern 90 年代卡通风塔防",
        "titleEn": "The Last Lantern — a tower defense game in 90s cartoon style",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "塔防",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Tower Defense",
            "kevin_t_ngo"
        ],
        "rating": 4.8,
        "ratingCount": 2507,
        "plays": "30.0K",
        "playsNum": 30004,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-03",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/last-lantern/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2128480691809890782",
        "githubUrl": "https://github.com/kevintngo/last-lantern",
        "cover": "assets/covers/the-last-lantern-a.webp",
        "gif": "assets/gifs/the-last-lantern-a.gif",
        "summary": "画风像 90 年代动画片的塔防游戏，浏览器里能玩；fal + Fable 5.2 做的，仓库里公开了提示词",
        "summaryEn": "A tower defense game that looks like a 90s cartoon, playable in the browser. Made with fal and Fable 5.2; the prompt is published in the repo.",
        "description": "《The Last Lantern 90 年代卡通风塔防》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。画风像 90 年代动画片的塔防游戏，浏览器里能玩；fal + Fable 5.2 做的，仓库里公开了提示词",
        "descriptionEn": "The Last Lantern — a tower defense game in 90s cartoon style is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A tower defense game that looks like a 90s cartoon, playable in the browser. Made with fal and Fable 5.2; the prompt is published in the repo.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "画风像 90 年代动画片的塔防游戏，浏览器里能玩；fal + Fable 5.2 做的，仓库里公开了提示词",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A tower defense game that looks like a 90s cartoon, playable in the browser. Made with fal and Fable 5.2; the prompt is published in the repo.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "siege-wing-a-helicopter",
        "slug": "siege-wing-a-helicopter-in-a-medieval-war",
        "title": "Siege Wing 直升机攻城",
        "titleEn": "Siege Wing — a helicopter in a medieval war",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "builderjaydub"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "builderjaydub"
        ],
        "rating": 4.8,
        "ratingCount": 2293,
        "plays": "28.1K",
        "playsNum": 28128,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@builderjaydub (Claude Fable 5.2)",
        "developerEn": "@builderjaydub (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://bannerfall.itch.io/siege-wing",
        "originalUrl": "https://x.com/builderjaydub/status/2120223731520040966",
        "githubUrl": "https://x.com/builderjaydub",
        "cover": "assets/covers/siege-wing-a-helicopter.webp",
        "gif": "assets/gifs/siege-wing-a-helicopter.gif",
        "summary": "开直升机打中世纪战争：火炮、火箭、导弹三种武器，躲罗马弩炮、拆城堡",
        "summaryEn": "Fly a chopper with cannon, rockets and missiles, dodge Roman ballistae and bring down the castle.",
        "description": "《Siege Wing 直升机攻城》是由 @builderjaydub 使用 Claude Fable 5.2 制作的网页游戏。开直升机打中世纪战争：火炮、火箭、导弹三种武器，躲罗马弩炮、拆城堡",
        "descriptionEn": "Siege Wing — a helicopter in a medieval war is a browser game created by @builderjaydub with Claude Fable 5.2. Fly a chopper with cannon, rockets and missiles, dodge Roman ballistae and bring down the castle.",
        "features": [
            "由 @builderjaydub 使用 Claude Fable 5.2 打造的原生网页游戏",
            "开直升机打中世纪战争：火炮、火箭、导弹三种武器，躲罗马弩炮、拆城堡",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @builderjaydub with Claude Fable 5.2",
            "Fly a chopper with cannon, rockets and missiles, dodge Roman ballistae and bring down the castle.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "snowdrift-a-high-speed",
        "slug": "snowdrift-a-high-speed-drifting-game",
        "title": "Snowdrift 高速漂移赛车",
        "titleEn": "Snowdrift — a high-speed drifting game",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "漂移",
            "ExponentLabs_"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Drift",
            "ExponentLabs_"
        ],
        "rating": 4.8,
        "ratingCount": 2238,
        "plays": "27.7K",
        "playsNum": 27652,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-02",
        "developer": "@ExponentLabs_ (Claude Fable 5.2)",
        "developerEn": "@ExponentLabs_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://benchmarks.zzz.link/drifting-game/2026-11-30/",
        "originalUrl": "https://x.com/ExponentLabs_/status/2127326828301894088",
        "githubUrl": "https://x.com/ExponentLabs_",
        "cover": "assets/covers/snowdrift-a-high-speed.webp",
        "gif": "assets/gifs/snowdrift-a-high-speed.gif",
        "summary": "雪地赛道上的高速赛车漂移游戏，电脑和手机浏览器都能玩；Claude Code + Fable 5.2 做的",
        "summaryEn": "A high-speed racing and drifting game on snowy tracks that runs in desktop and mobile browsers. Built with Claude Code and Fable 5.2.",
        "description": "《Snowdrift 高速漂移赛车》是由 @ExponentLabs_ 使用 Claude Fable 5.2 制作的网页游戏。雪地赛道上的高速赛车漂移游戏，电脑和手机浏览器都能玩；Claude Code + Fable 5.2 做的",
        "descriptionEn": "Snowdrift — a high-speed drifting game is a browser game created by @ExponentLabs_ with Claude Fable 5.2. A high-speed racing and drifting game on snowy tracks that runs in desktop and mobile browsers. Built with Claude Code and Fable 5.2.",
        "features": [
            "由 @ExponentLabs_ 使用 Claude Fable 5.2 打造的原生网页游戏",
            "雪地赛道上的高速赛车漂移游戏，电脑和手机浏览器都能玩；Claude Code + Fable 5.2 做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @ExponentLabs_ with Claude Fable 5.2",
            "A high-speed racing and drifting game on snowy tracks that runs in desktop and mobile browsers. Built with Claude Code and Fable 5.2.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "blight-a-soulslike-boss",
        "slug": "blight-a-soulslike-boss-fight-demo",
        "title": "BLIGHT 魂系 Boss 战试玩",
        "titleEn": "BLIGHT — a soulslike boss fight demo",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "Three.js",
            "xikhar"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Three.js",
            "xikhar"
        ],
        "rating": 4.8,
        "ratingCount": 2126,
        "plays": "26.7K",
        "playsNum": 26672,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-08",
        "developer": "@xikhar (Claude Fable 5.2)",
        "developerEn": "@xikhar (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://xikhar.github.io/blight",
        "originalUrl": "https://x.com/xikhar/status/2130128573747036616",
        "githubUrl": "https://x.com/xikhar",
        "cover": "assets/covers/blight-a-soulslike-boss.webp",
        "gif": "assets/gifs/blight-a-soulslike-boss.gif",
        "summary": "浏览器里用 Three.js 跑的魂系动作游戏试玩：素材用 Tripo H3.5 等模型生成，角色的骨骼绑定和动画是 Fable 5.2 在 Blender 里做的",
        "summaryEn": "A soulslike action demo that runs in the browser on Three.js. The assets came from Tripo H3.5 and other models on fal, and Fable 5.2 rigged and animated the characters in Blender.",
        "description": "《BLIGHT 魂系 Boss 战试玩》是由 @xikhar 使用 Claude Fable 5.2 制作的网页游戏。浏览器里用 Three.js 跑的魂系动作游戏试玩：素材用 Tripo H3.5 等模型生成，角色的骨骼绑定和动画是 Fable 5.2 在 Blender 里做的",
        "descriptionEn": "BLIGHT — a soulslike boss fight demo is a browser game created by @xikhar with Claude Fable 5.2. A soulslike action demo that runs in the browser on Three.js. The assets came from Tripo H3.5 and other models on fal, and Fable 5.2 rigged and animated the characters in Blender.",
        "features": [
            "由 @xikhar 使用 Claude Fable 5.2 打造的原生网页游戏",
            "浏览器里用 Three.js 跑的魂系动作游戏试玩：素材用 Tripo H3.5 等模型生成，角色的骨骼绑定和动画是 Fable 5.2 在 Blender 里做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @xikhar with Claude Fable 5.2",
            "A soulslike action demo that runs in the browser on Three.js. The assets came from Tripo H3.5 and other models on fal, and Fable 5.2 rigged and animated the characters in Blender.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "dawnlings-tilt-the-valley",
        "slug": "dawnlings-tilt-the-valley-roll-the-blobs",
        "title": "Dawnlings 倾斜山谷滚团子",
        "titleEn": "Dawnlings — tilt the valley, roll the blobs",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "kevin_t_ngo"
        ],
        "rating": 4.8,
        "ratingCount": 2011,
        "plays": "25.7K",
        "playsNum": 25664,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-18",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kengoworks.itch.io/dawnlings",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2122969346935017497",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/dawnlings-tilt-the-valley.webp",
        "gif": "assets/gifs/dawnlings-tilt-the-valley.gif",
        "summary": "致敬 PSP 上 LocoRoco 的浏览器游戏：不直接控制小团子，而是倾斜整个山谷让它们滚动、分裂、合体，把沉睡的世界一点点唤醒；音效和概念图用 fal 生成",
        "summaryEn": "A browser game inspired by LocoRoco: you tilt the land so sleepy blobs roll, split and merge, waking the valley into color. Sound effects and concept art were generated on fal.",
        "description": "《Dawnlings 倾斜山谷滚团子》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。致敬 PSP 上 LocoRoco 的浏览器游戏：不直接控制小团子，而是倾斜整个山谷让它们滚动、分裂、合体，把沉睡的世界一点点唤醒；音效和概念图用 fal 生成",
        "descriptionEn": "Dawnlings — tilt the valley, roll the blobs is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A browser game inspired by LocoRoco: you tilt the land so sleepy blobs roll, split and merge, waking the valley into color. Sound effects and concept art were generated on fal.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "致敬 PSP 上 LocoRoco 的浏览器游戏：不直接控制小团子，而是倾斜整个山谷让它们滚动、分裂、合体，把沉睡的世界一点点唤醒；音效和概念图用 fal 生成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A browser game inspired by LocoRoco: you tilt the land so sleepy blobs roll, split and merge, waking the valley into color. Sound effects and concept art were generated on fal.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "getting-there-a-storybook",
        "slug": "getting-there-a-storybook-game-about-a-kid",
        "title": "Getting There 小孩和狗的回家路",
        "titleEn": "Getting There — a storybook game about a kid, a dog and a long way home",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "Rubzem"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Rubzem"
        ],
        "rating": 4.8,
        "ratingCount": 1992,
        "plays": "25.5K",
        "playsNum": 25496,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-01",
        "developer": "@Rubzem (Claude Fable 5.2)",
        "developerEn": "@Rubzem (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tesana.com/game/getting-there",
        "originalUrl": "https://x.com/Rubzem/status/2127489547328233732",
        "githubUrl": "https://x.com/Rubzem",
        "cover": "assets/covers/getting-there-a-storybook.webp",
        "gif": "assets/gifs/getting-there-a-storybook.gif",
        "summary": "手绘绘本感的 2D 治愈小游戏，讲一个小孩和一条狗走很远的路回家；5 小时从零做出，新加 11 章：马丘比丘、泰姬陵、长城、金字塔、里约、蝴蝶森林、圣诞集市等，画面和声音全由 AI 生成",
        "summaryEn": "A calm 2D game with a hand-painted feel, made from scratch in 5 hours. 11 new chapters include Machu Picchu, the Taj Mahal, the Great Wall, the pyramids, Rio, a butterfly forest and a Christmas market. Everything you see and hear was made with AI.",
        "description": "《Getting There 小孩和狗的回家路》是由 @Rubzem 使用 Claude Fable 5.2 制作的网页游戏。手绘绘本感的 2D 治愈小游戏，讲一个小孩和一条狗走很远的路回家；5 小时从零做出，新加 11 章：马丘比丘、泰姬陵、长城、金字塔、里约、蝴蝶森林、圣诞集市等，画面和声音全由 AI 生成",
        "descriptionEn": "Getting There — a storybook game about a kid, a dog and a long way home is a browser game created by @Rubzem with Claude Fable 5.2. A calm 2D game with a hand-painted feel, made from scratch in 5 hours. 11 new chapters include Machu Picchu, the Taj Mahal, the Great Wall, the pyramids, Rio, a butterfly forest and a Christmas market. Everything you see and hear was made with AI.",
        "features": [
            "由 @Rubzem 使用 Claude Fable 5.2 打造的原生网页游戏",
            "手绘绘本感的 2D 治愈小游戏，讲一个小孩和一条狗走很远的路回家；5 小时从零做出，新加 11 章：马丘比丘、泰姬陵、长城、金字塔、里约、蝴蝶森林、圣诞集市等，画面和声音全由 AI 生成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Rubzem with Claude Fable 5.2",
            "A calm 2D game with a hand-painted feel, made from scratch in 5 hours. 11 new chapters include Machu Picchu, the Taj Mahal, the Great Wall, the pyramids, Rio, a butterfly forest and a Christmas market. Everything you see and hear was made with AI.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "the-world-of-hoodcraft",
        "slug": "the-world-of-hoodcraft",
        "title": "The World of Hoodcraft 兜帽工艺世界",
        "titleEn": "The World of Hoodcraft",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "多人联机",
            "Izkimar"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Multiplayer",
            "Izkimar"
        ],
        "rating": 4.8,
        "ratingCount": 1960,
        "plays": "25.2K",
        "playsNum": 25216,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-19",
        "developer": "@Izkimar (Claude Fable 5.2)",
        "developerEn": "@Izkimar (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@izkimar/the-world-of-hoodcraft",
        "originalUrl": "https://x.com/Izkimar/status/2123188582836031910",
        "githubUrl": "https://x.com/Izkimar",
        "cover": "assets/covers/the-world-of-hoodcraft.webp",
        "gif": "assets/gifs/the-world-of-hoodcraft.gif",
        "summary": "把魔兽世界和 GTA 揉在一起的浏览器多人游戏：抢马车、通缉升到五星会被法师变成羊，6000 个联网 NPC，开放 PvP",
        "summaryEn": "World of Warcraft meets GTA in the browser: hijack wagons, hit 5-star heat until battlemages turn you into a sheep. 6,000 networked NPCs, fully multiplayer with open PvP.",
        "description": "《The World of Hoodcraft 兜帽工艺世界》是由 @Izkimar 使用 Claude Fable 5.2 制作的网页游戏。把魔兽世界和 GTA 揉在一起的浏览器多人游戏：抢马车、通缉升到五星会被法师变成羊，6000 个联网 NPC，开放 PvP",
        "descriptionEn": "The World of Hoodcraft is a browser game created by @Izkimar with Claude Fable 5.2. World of Warcraft meets GTA in the browser: hijack wagons, hit 5-star heat until battlemages turn you into a sheep. 6,000 networked NPCs, fully multiplayer with open PvP.",
        "features": [
            "由 @Izkimar 使用 Claude Fable 5.2 打造的原生网页游戏",
            "把魔兽世界和 GTA 揉在一起的浏览器多人游戏：抢马车、通缉升到五星会被法师变成羊，6000 个联网 NPC，开放 PvP",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Izkimar with Claude Fable 5.2",
            "World of Warcraft meets GTA in the browser: hijack wagons, hit 5-star heat until battlemages turn you into a sheep. 6,000 networked NPCs, fully multiplayer with open PvP.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "crashterra-an-alien-survival",
        "slug": "crashterra-an-alien-survival-shooter-from-a-single",
        "title": "CRASHTERRA 一句提示词做出的外星生存射击",
        "titleEn": "CRASHTERRA — an alien survival shooter from a single prompt",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "生存",
            "iamchuck504"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Survival",
            "iamchuck504"
        ],
        "rating": 4.8,
        "ratingCount": 1813,
        "plays": "23.9K",
        "playsNum": 23928,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-04",
        "developer": "@iamchuck504 (Claude Fable 5.2)",
        "developerEn": "@iamchuck504 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://crashterra.vercel.app",
        "originalUrl": "https://x.com/iamchuck504/status/2128353925380080013",
        "githubUrl": "https://x.com/iamchuck504",
        "cover": "assets/covers/crashterra-an-alien-survival.webp",
        "gif": "assets/gifs/crashterra-an-alien-survival.gif",
        "summary": "一句提示词花 2 小时 40 分钟做出的风格化第一人称射击：坠毁在外星球求生，地形、飞船、怪物、武器和音乐音效全用代码生成，没有一个素材文件；Fable 5.2 编排、Opus 5.5 和 Astra 6.2 一起做",
        "summaryEn": "A stylized first-person shooter about surviving a crash on an alien planet, built from one prompt in 2 hours 40 minutes. Terrain, ship, creatures, weapons, music and sound are all generated in code with no asset files. Fable 5.2 orchestrated, with Opus 5.5 and Astra 6.2 working alongside it.",
        "description": "《CRASHTERRA 一句提示词做出的外星生存射击》是由 @iamchuck504 使用 Claude Fable 5.2 制作的网页游戏。一句提示词花 2 小时 40 分钟做出的风格化第一人称射击：坠毁在外星球求生，地形、飞船、怪物、武器和音乐音效全用代码生成，没有一个素材文件；Fable 5.2 编排、Opus 5.5 和 Astra 6.2 一起做",
        "descriptionEn": "CRASHTERRA — an alien survival shooter from a single prompt is a browser game created by @iamchuck504 with Claude Fable 5.2. A stylized first-person shooter about surviving a crash on an alien planet, built from one prompt in 2 hours 40 minutes. Terrain, ship, creatures, weapons, music and sound are all generated in code with no asset files. Fable 5.2 orchestrated, with Opus 5.5 and Astra 6.2 working alongside it.",
        "features": [
            "由 @iamchuck504 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一句提示词花 2 小时 40 分钟做出的风格化第一人称射击：坠毁在外星球求生，地形、飞船、怪物、武器和音乐音效全用代码生成，没有一个素材文件；Fable 5.2 编排、Opus 5.5 和 Astra 6.2 一起做",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @iamchuck504 with Claude Fable 5.2",
            "A stylized first-person shooter about surviving a crash on an alien planet, built from one prompt in 2 hours 40 minutes. Terrain, ship, creatures, weapons, music and sound are all generated in code with no asset files. Fable 5.2 orchestrated, with Opus 5.5 and Astra 6.2 working alongside it.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "hadal-a-dive-into",
        "slug": "hadal-a-dive-into-the-mariana-trench",
        "title": "HADAL 下潜马里亚纳海沟",
        "titleEn": "HADAL: a dive into the Mariana Trench",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "AravSrinivas"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "AravSrinivas"
        ],
        "rating": 4.7,
        "ratingCount": 1605,
        "plays": "22.1K",
        "playsNum": 22108,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-18",
        "developer": "@AravSrinivas (Claude Fable 5.2)",
        "developerEn": "@AravSrinivas (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://mariana.pplx.app",
        "originalUrl": "https://x.com/AravSrinivas/status/2122713692324384793",
        "githubUrl": "https://x.com/AravSrinivas",
        "cover": "assets/covers/hadal-a-dive-into.webp",
        "gif": "assets/gifs/hadal-a-dive-into.gif",
        "summary": "从珊瑚礁出发，坐潜艇经过沉船和鲸落一路潜到挑战者深渊，沿途扫描 18 处发现；自己写的 WebGPU 渲染器，没有引擎和素材，整个游戏是一个 373 KB 的 HTML",
        "summaryEn": "Start on a sunlit reef, board a submarine and descend past shipwrecks and a whale fall to Challenger Deep, scanning 18 discoveries. A hand-written WebGPU renderer with no engine or assets, in one 373 KB HTML file.",
        "description": "《HADAL 下潜马里亚纳海沟》是由 @AravSrinivas 使用 Claude Fable 5.2 制作的网页游戏。从珊瑚礁出发，坐潜艇经过沉船和鲸落一路潜到挑战者深渊，沿途扫描 18 处发现；自己写的 WebGPU 渲染器，没有引擎和素材，整个游戏是一个 373 KB 的 HTML",
        "descriptionEn": "HADAL: a dive into the Mariana Trench is a browser game created by @AravSrinivas with Claude Fable 5.2. Start on a sunlit reef, board a submarine and descend past shipwrecks and a whale fall to Challenger Deep, scanning 18 discoveries. A hand-written WebGPU renderer with no engine or assets, in one 373 KB HTML file.",
        "features": [
            "由 @AravSrinivas 使用 Claude Fable 5.2 打造的原生网页游戏",
            "从珊瑚礁出发，坐潜艇经过沉船和鲸落一路潜到挑战者深渊，沿途扫描 18 处发现；自己写的 WebGPU 渲染器，没有引擎和素材，整个游戏是一个 373 KB 的 HTML",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AravSrinivas with Claude Fable 5.2",
            "Start on a sunlit reef, board a submarine and descend past shipwrecks and a whale fall to Challenger Deep, scanning 18 discoveries. A hand-written WebGPU renderer with no engine or assets, in one 373 KB HTML file.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "valle-morta",
        "slug": "valle-morta",
        "title": "Valle Morta 丧尸生存射击",
        "titleEn": "Valle Morta",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "3D",
            "生存",
            "丧尸",
            "LexnLin"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "3D",
            "Survival",
            "Zombie",
            "LexnLin"
        ],
        "rating": 4.7,
        "ratingCount": 1486,
        "plays": "21.1K",
        "playsNum": 21072,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-16",
        "developer": "@LexnLin (Claude Fable 5.2)",
        "developerEn": "@LexnLin (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://valle-morta.vercel.app/",
        "originalUrl": "https://x.com/LexnLin/status/2121934071429468543",
        "githubUrl": "https://github.com/Leonxlnx/valle-morta",
        "cover": "assets/covers/valle-morta.webp",
        "gif": "assets/gifs/valle-morta.gif",
        "summary": "两天做出的第一人称丧尸生存射击，战火中的阿尔卑斯山谷，没用任何现成 3D 素材，画面全是代码生成",
        "summaryEn": "A first-person zombie survival shooter in a war-torn alpine valley, built in two days. No premade 3D assets; every visual is generated in code.",
        "description": "《Valle Morta 丧尸生存射击》是由 @LexnLin 使用 Claude Fable 5.2 制作的网页游戏。两天做出的第一人称丧尸生存射击，战火中的阿尔卑斯山谷，没用任何现成 3D 素材，画面全是代码生成",
        "descriptionEn": "Valle Morta is a browser game created by @LexnLin with Claude Fable 5.2. A first-person zombie survival shooter in a war-torn alpine valley, built in two days. No premade 3D assets; every visual is generated in code.",
        "features": [
            "由 @LexnLin 使用 Claude Fable 5.2 打造的原生网页游戏",
            "两天做出的第一人称丧尸生存射击，战火中的阿尔卑斯山谷，没用任何现成 3D 素材，画面全是代码生成",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @LexnLin with Claude Fable 5.2",
            "A first-person zombie survival shooter in a war-torn alpine valley, built in two days. No premade 3D assets; every visual is generated in code.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "unsung-vale-open-world",
        "slug": "unsung-vale-open-world-rpg",
        "title": "Unsung Vale 开放世界 RPG",
        "titleEn": "Unsung Vale — open-world RPG",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "开放世界",
            "LexnLin"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "Open World",
            "LexnLin"
        ],
        "rating": 4.7,
        "ratingCount": 1422,
        "plays": "20.5K",
        "playsNum": 20512,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@LexnLin (Claude Fable 5.2)",
        "developerEn": "@LexnLin (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://unsung-vale.vercel.app/",
        "originalUrl": "https://x.com/LexnLin/status/2121253191748669705",
        "githubUrl": "https://github.com/Leonxlnx/unsung-vale",
        "cover": "assets/covers/unsung-vale-open-world.webp",
        "gif": "assets/gifs/unsung-vale-open-world.gif",
        "summary": "第三人称开放世界 RPG 试玩版，没用任何素材，画面全是代码生成",
        "summaryEn": "A third-person open-world RPG demo. No assets: everything on screen is made with code.",
        "description": "《Unsung Vale 开放世界 RPG》是由 @LexnLin 使用 Claude Fable 5.2 制作的网页游戏。第三人称开放世界 RPG 试玩版，没用任何素材，画面全是代码生成",
        "descriptionEn": "Unsung Vale — open-world RPG is a browser game created by @LexnLin with Claude Fable 5.2. A third-person open-world RPG demo. No assets: everything on screen is made with code.",
        "features": [
            "由 @LexnLin 使用 Claude Fable 5.2 打造的原生网页游戏",
            "第三人称开放世界 RPG 试玩版，没用任何素材，画面全是代码生成",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @LexnLin with Claude Fable 5.2",
            "A third-person open-world RPG demo. No assets: everything on screen is made with code.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "cayley-flight-simulator",
        "slug": "cayley-flight-simulator",
        "title": "Cayley 浏览器飞行模拟",
        "titleEn": "Cayley flight simulator",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "物理引擎",
            "一次成型",
            "lionel_mora"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Physics",
            "One-Shot",
            "lionel_mora"
        ],
        "rating": 4.7,
        "ratingCount": 1403,
        "plays": "20.3K",
        "playsNum": 20344,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@lionel_mora (Claude Fable 5.2)",
        "developerEn": "@lionel_mora (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://lauramionel.github.io/cayley-flight-simulator/",
        "originalUrl": "https://x.com/lionel_mora/status/2120554787812860294",
        "githubUrl": "https://x.com/lionel_mora",
        "cover": "assets/covers/cayley-flight-simulator.webp",
        "gif": "assets/gifs/cayley-flight-simulator.gif",
        "summary": "一夜生成，按真实空气动力学逐段计算机翼的升力和阻力",
        "summaryEn": "One-shot overnight: real wing physics that computes lift and drag for each part of the wing.",
        "description": "《Cayley 浏览器飞行模拟》是由 @lionel_mora 使用 Claude Fable 5.2 制作的网页游戏。一夜生成，按真实空气动力学逐段计算机翼的升力和阻力",
        "descriptionEn": "Cayley flight simulator is a browser game created by @lionel_mora with Claude Fable 5.2. One-shot overnight: real wing physics that computes lift and drag for each part of the wing.",
        "features": [
            "由 @lionel_mora 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一夜生成，按真实空气动力学逐段计算机翼的升力和阻力",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @lionel_mora with Claude Fable 5.2",
            "One-shot overnight: real wing physics that computes lift and drag for each part of the wing.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "voidlight-vfx-a-playable",
        "slug": "voidlight-vfx-a-playable-spell-effects-demo",
        "title": "Voidlight VFX 太空特效对战演示",
        "titleEn": "Voidlight VFX — a playable spell-effects demo",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 1390,
        "plays": "20.2K",
        "playsNum": 20232,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-02",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://voidlight-vfx.vercel.app",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2127801225836130765",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/voidlight-vfx-a-playable.webp",
        "gif": "assets/gifs/voidlight-vfx-a-playable.gif",
        "summary": "选一名角色进场看特效的可玩演示，Selvage、Star Knight、Vesper 等角色各有一套技能光效；Fable 5.2 + fal MCP 做的",
        "summaryEn": "Pick a character such as Selvage, Star Knight or Vesper and try out their ability effects in the browser. Made with Fable 5.2 and fal MCP.",
        "description": "《Voidlight VFX 太空特效对战演示》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。选一名角色进场看特效的可玩演示，Selvage、Star Knight、Vesper 等角色各有一套技能光效；Fable 5.2 + fal MCP 做的",
        "descriptionEn": "Voidlight VFX — a playable spell-effects demo is a browser game created by @kevin_t_ngo with Claude Fable 5.2. Pick a character such as Selvage, Star Knight or Vesper and try out their ability effects in the browser. Made with Fable 5.2 and fal MCP.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "选一名角色进场看特效的可玩演示，Selvage、Star Knight、Vesper 等角色各有一套技能光效；Fable 5.2 + fal MCP 做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "Pick a character such as Selvage, Star Knight or Vesper and try out their ability effects in the browser. Made with Fable 5.2 and fal MCP.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "fall-line-downhill-mtb",
        "slug": "fall-line-downhill-mtb",
        "title": "Fall Line 山地车速降",
        "titleEn": "Fall Line: downhill MTB",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "Three.js",
            "BananaOfMercy"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Three.js",
            "BananaOfMercy"
        ],
        "rating": 4.7,
        "ratingCount": 1387,
        "plays": "20.2K",
        "playsNum": 20204,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-19",
        "developer": "@BananaOfMercy (Claude Fable 5.2)",
        "developerEn": "@BananaOfMercy (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://fallline-9zo.pages.dev",
        "originalUrl": "https://x.com/BananaOfMercy/status/2123037856398733438",
        "githubUrl": "https://x.com/BananaOfMercy",
        "cover": "assets/covers/fall-line-downhill-mtb.webp",
        "gif": "assets/gifs/fall-line-downhill-mtb.gif",
        "summary": "three.js 写的山地车速降游戏，浏览器里用键盘就能玩；作者花 7 天把每一版都骑一遍，告诉它哪里手感不对",
        "summaryEn": "A downhill mountain bike game in three.js, playable in the browser with a keyboard. The author spent 7 days riding every build and telling Fable what felt wrong.",
        "description": "《Fall Line 山地车速降》是由 @BananaOfMercy 使用 Claude Fable 5.2 制作的网页游戏。three.js 写的山地车速降游戏，浏览器里用键盘就能玩；作者花 7 天把每一版都骑一遍，告诉它哪里手感不对",
        "descriptionEn": "Fall Line: downhill MTB is a browser game created by @BananaOfMercy with Claude Fable 5.2. A downhill mountain bike game in three.js, playable in the browser with a keyboard. The author spent 7 days riding every build and telling Fable what felt wrong.",
        "features": [
            "由 @BananaOfMercy 使用 Claude Fable 5.2 打造的原生网页游戏",
            "three.js 写的山地车速降游戏，浏览器里用键盘就能玩；作者花 7 天把每一版都骑一遍，告诉它哪里手感不对",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BananaOfMercy with Claude Fable 5.2",
            "A downhill mountain bike game in three.js, playable in the browser with a keyboard. The author spent 7 days riding every build and telling Fable what felt wrong.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "lumenwake-a-sky-island",
        "slug": "lumenwake-a-sky-island-action-rpg-in-one",
        "title": "Lumenwake 浮空岛动作 RPG",
        "titleEn": "Lumenwake — a sky-island action RPG in one HTML file",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "程序化生成",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Procedural",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 1291,
        "plays": "19.4K",
        "playsNum": 19364,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/lumenwake/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2126132754849120655",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/lumenwake-a-sky-island.webp",
        "gif": "assets/gifs/lumenwake-a-sky-island.gif",
        "summary": "整个动作 RPG 是一个 802 kB 的 HTML 文件，没有任何素材文件和运行时依赖；在程序生成的世界里做任务、打小怪、斗 Boss 刷装备，浏览器打开就能玩",
        "summaryEn": "An entire action RPG in a single 802 kB HTML file, with no asset files or runtime dependencies. Go on missions through procedural worlds, fight mobs and battle bosses for loot. Plays in the browser.",
        "description": "《Lumenwake 浮空岛动作 RPG》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。整个动作 RPG 是一个 802 kB 的 HTML 文件，没有任何素材文件和运行时依赖；在程序生成的世界里做任务、打小怪、斗 Boss 刷装备，浏览器打开就能玩",
        "descriptionEn": "Lumenwake — a sky-island action RPG in one HTML file is a browser game created by @kevin_t_ngo with Claude Fable 5.2. An entire action RPG in a single 802 kB HTML file, with no asset files or runtime dependencies. Go on missions through procedural worlds, fight mobs and battle bosses for loot. Plays in the browser.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "整个动作 RPG 是一个 802 kB 的 HTML 文件，没有任何素材文件和运行时依赖；在程序生成的世界里做任务、打小怪、斗 Boss 刷装备，浏览器打开就能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "An entire action RPG in a single 802 kB HTML file, with no asset files or runtime dependencies. Go on missions through procedural worlds, fight mobs and battle bosses for loot. Plays in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "pocketling-2-a-customizable",
        "slug": "pocketling-2-a-customizable-pocket-pet",
        "title": "Pocketling 2 可定制口袋宠物机",
        "titleEn": "Pocketling 2 — a customizable pocket pet",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "像素风",
            "开源",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "Pixel Art",
            "Open Source",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 1266,
        "plays": "19.1K",
        "playsNum": 19140,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-10",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/pocketling2/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2130424840687636499",
        "githubUrl": "https://github.com/kevintngo/pocketling2",
        "cover": "assets/covers/pocketling-2-a-customizable.webp",
        "gif": "assets/gifs/pocketling-2-a-customizable.gif",
        "summary": "可以自己定制的口袋宠物机：宽幅像素屏、十二个动作按键，还挂着一串挂饰；用 fal、Fable 5.2 和 three.js 做的，已开源",
        "summaryEn": "A customizable pocket pet with a wide pixel screen, twelve action buttons and a charm chain. Made with fal, Fable 5.2 and three.js, open source.",
        "description": "《Pocketling 2 可定制口袋宠物机》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。可以自己定制的口袋宠物机：宽幅像素屏、十二个动作按键，还挂着一串挂饰；用 fal、Fable 5.2 和 three.js 做的，已开源",
        "descriptionEn": "Pocketling 2 — a customizable pocket pet is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A customizable pocket pet with a wide pixel screen, twelve action buttons and a charm chain. Made with fal, Fable 5.2 and three.js, open source.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "可以自己定制的口袋宠物机：宽幅像素屏、十二个动作按键，还挂着一串挂饰；用 fal、Fable 5.2 和 three.js 做的，已开源",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A customizable pocket pet with a wide pixel screen, twelve action buttons and a charm chain. Made with fal, Fable 5.2 and three.js, open source.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "starfall-a-browser-moba",
        "slug": "starfall-a-browser-moba",
        "title": "星陨战纪：网页版类王者荣耀",
        "titleEn": "Starfall — a browser MOBA",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "FuSheng_0306"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "FuSheng_0306"
        ],
        "rating": 4.7,
        "ratingCount": 1253,
        "plays": "19.0K",
        "playsNum": 19028,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@FuSheng_0306 (Claude Fable 5.2)",
        "developerEn": "@FuSheng_0306 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://sanwan.ai/games/xingyun-moba/",
        "originalUrl": "https://x.com/FuSheng_0306/status/2121237878097207583",
        "githubUrl": "https://x.com/FuSheng_0306",
        "cover": "assets/covers/starfall-a-browser-moba.webp",
        "gif": "assets/gifs/starfall-a-browser-moba.gif",
        "summary": "一句提示词，Fable 5.2 跑了约 20 小时；5 个英雄，一个真人玩家加 NPC",
        "summaryEn": "One prompt, about 20 hours of Fable 5.2: five heroes, one human player and NPCs.",
        "description": "《星陨战纪：网页版类王者荣耀》是由 @FuSheng_0306 使用 Claude Fable 5.2 制作的网页游戏。一句提示词，Fable 5.2 跑了约 20 小时；5 个英雄，一个真人玩家加 NPC",
        "descriptionEn": "Starfall — a browser MOBA is a browser game created by @FuSheng_0306 with Claude Fable 5.2. One prompt, about 20 hours of Fable 5.2: five heroes, one human player and NPCs.",
        "features": [
            "由 @FuSheng_0306 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一句提示词，Fable 5.2 跑了约 20 小时；5 个英雄，一个真人玩家加 NPC",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @FuSheng_0306 with Claude Fable 5.2",
            "One prompt, about 20 hours of Fable 5.2: five heroes, one human player and NPCs.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "maad-maxxing",
        "slug": "maad-maxxing",
        "title": "MAAD MAXXING",
        "titleEn": "MAAD MAXXING",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Andrew_Blumson"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Andrew_Blumson"
        ],
        "rating": 4.7,
        "ratingCount": 1250,
        "plays": "19.0K",
        "playsNum": 19000,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@Andrew_Blumson (Claude Fable 5.2)",
        "developerEn": "@Andrew_Blumson (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://maad-maxxing.vercel.app/",
        "originalUrl": "https://x.com/Andrew_Blumson/status/2120599812512833557",
        "githubUrl": "https://x.com/Andrew_Blumson",
        "cover": "assets/covers/maad-maxxing.webp",
        "gif": "assets/gifs/maad-maxxing.gif",
        "summary": "纯代码、零素材；前 3 关可玩，音频用 ElevenLabs",
        "summaryEn": "100% code, no assets. First 3 stages playable; audio by ElevenLabs.",
        "description": "《MAAD MAXXING》是由 @Andrew_Blumson 使用 Claude Fable 5.2 制作的网页游戏。纯代码、零素材；前 3 关可玩，音频用 ElevenLabs",
        "descriptionEn": "MAAD MAXXING is a browser game created by @Andrew_Blumson with Claude Fable 5.2. 100% code, no assets. First 3 stages playable; audio by ElevenLabs.",
        "features": [
            "由 @Andrew_Blumson 使用 Claude Fable 5.2 打造的原生网页游戏",
            "纯代码、零素材；前 3 关可玩，音频用 ElevenLabs",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Andrew_Blumson with Claude Fable 5.2",
            "100% code, no assets. First 3 stages playable; audio by ElevenLabs.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "market-order",
        "slug": "market-order",
        "title": "Market Order 股价说了算的开放世界",
        "titleEn": "Market Order",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "开放世界",
            "emollick"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Open World",
            "emollick"
        ],
        "rating": 4.7,
        "ratingCount": 1150,
        "plays": "18.1K",
        "playsNum": 18132,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-20",
        "developer": "@emollick (Claude Fable 5.2)",
        "developerEn": "@emollick (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://market-order-city.netlify.app/",
        "originalUrl": "https://x.com/emollick/status/2123520499368263977",
        "githubUrl": "https://x.com/emollick",
        "cover": "assets/covers/market-order.webp",
        "gif": "assets/gifs/market-order.gif",
        "summary": "偷车、接任务的开放世界驾驶游戏：通缉等级、天气和天际线全由 Anthropic 股票 ANT 的实时行情决定",
        "summaryEn": "An open-world driving game where you steal cars and run missions. Everything from your wanted level to the weather is driven by Anthropic's ANT stock price.",
        "description": "《Market Order 股价说了算的开放世界》是由 @emollick 使用 Claude Fable 5.2 制作的网页游戏。偷车、接任务的开放世界驾驶游戏：通缉等级、天气和天际线全由 Anthropic 股票 ANT 的实时行情决定",
        "descriptionEn": "Market Order is a browser game created by @emollick with Claude Fable 5.2. An open-world driving game where you steal cars and run missions. Everything from your wanted level to the weather is driven by Anthropic's ANT stock price.",
        "features": [
            "由 @emollick 使用 Claude Fable 5.2 打造的原生网页游戏",
            "偷车、接任务的开放世界驾驶游戏：通缉等级、天气和天际线全由 Anthropic 股票 ANT 的实时行情决定",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @emollick with Claude Fable 5.2",
            "An open-world driving game where you steal cars and run missions. Everything from your wanted level to the weather is driven by Anthropic's ANT stock price.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "pocketling-a-tamagotchi-inspired",
        "slug": "pocketling-a-tamagotchi-inspired-virtual-pet",
        "title": "Pocketling 电子宠物",
        "titleEn": "Pocketling — a Tamagotchi-inspired virtual pet",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "开源",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "Open Source",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 1022,
        "plays": "17.0K",
        "playsNum": 17012,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-10",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/pocketling/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2130233460816248933",
        "githubUrl": "https://github.com/kevintngo/pocketling",
        "cover": "assets/covers/pocketling-a-tamagotchi-inspired.webp",
        "gif": "assets/gifs/pocketling-a-tamagotchi-inspired.gif",
        "summary": "致敬拓麻歌子的电子宠物，浏览器里直接养；用 Fable 5.2 和 three.js 做的，已开源",
        "summaryEn": "A Tamagotchi-inspired pet you raise right in the browser. Made with Fable 5.2 and three.js, open source.",
        "description": "《Pocketling 电子宠物》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。致敬拓麻歌子的电子宠物，浏览器里直接养；用 Fable 5.2 和 three.js 做的，已开源",
        "descriptionEn": "Pocketling — a Tamagotchi-inspired virtual pet is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A Tamagotchi-inspired pet you raise right in the browser. Made with Fable 5.2 and three.js, open source.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "致敬拓麻歌子的电子宠物，浏览器里直接养；用 Fable 5.2 和 three.js 做的，已开源",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A Tamagotchi-inspired pet you raise right in the browser. Made with Fable 5.2 and three.js, open source.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "cozy-lisbon",
        "slug": "cozy-lisbon",
        "title": "Cozy Lisbon 飞越里斯本",
        "titleEn": "Cozy Lisbon",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "goncalo_canhoto"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "goncalo_canhoto"
        ],
        "rating": 4.7,
        "ratingCount": 1006,
        "plays": "16.9K",
        "playsNum": 16872,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@goncalo_canhoto (Claude Fable 5.2)",
        "developerEn": "@goncalo_canhoto (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://cozylisbon.vercel.app",
        "originalUrl": "https://x.com/goncalo_canhoto/status/2119932946346094690",
        "githubUrl": "https://x.com/goncalo_canhoto",
        "cover": "assets/covers/cozy-lisbon.webp",
        "gif": "assets/gifs/cozy-lisbon.gif",
        "summary": "一条提示词做的小飞机游戏，在里斯本上空慢慢飞",
        "summaryEn": "A one-prompt cozy game about a little plane flying over Lisbon.",
        "description": "《Cozy Lisbon 飞越里斯本》是由 @goncalo_canhoto 使用 Claude Fable 5.2 制作的网页游戏。一条提示词做的小飞机游戏，在里斯本上空慢慢飞",
        "descriptionEn": "Cozy Lisbon is a browser game created by @goncalo_canhoto with Claude Fable 5.2. A one-prompt cozy game about a little plane flying over Lisbon.",
        "features": [
            "由 @goncalo_canhoto 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一条提示词做的小飞机游戏，在里斯本上空慢慢飞",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @goncalo_canhoto with Claude Fable 5.2",
            "A one-prompt cozy game about a little plane flying over Lisbon.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "templo-do-veu-a",
        "slug": "templo-do-veu-a-browser-soulslike",
        "title": "Templo do Véu 面纱神殿 浏览器魂系动作游戏",
        "titleEn": "Templo do Véu — a browser soulslike",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "3D",
            "ViktorKav"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "3D",
            "ViktorKav"
        ],
        "rating": 4.7,
        "ratingCount": 997,
        "plays": "16.8K",
        "playsNum": 16788,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-04",
        "developer": "@ViktorKav (Claude Fable 5.2)",
        "developerEn": "@ViktorKav (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://viktorkav.com.br/apoio/templo-do-veu/",
        "originalUrl": "https://x.com/ViktorKav/status/2128450766751019209",
        "githubUrl": "https://github.com/viktorkav/templo-do-veu",
        "cover": "assets/covers/templo-do-veu-a.webp",
        "gif": "assets/gifs/templo-do-veu-a.gif",
        "summary": "一天做出的魂系动作游戏：穿过地下神殿挑战 12 米高的守护者，能翻滚、弹反、举盾、喝药，浏览器里能玩，支持键鼠和手柄；Astra 6.2 在 Blender 做 3D、Sol 6.2 写 Godot、Fable 5.2 统筹，模型用 Tripo 生成",
        "summaryEn": "A soulslike made in one day: cross an underground temple and fight a 12-meter guardian, with rolls, parries, blocking and potions. Plays in the browser with mouse and keyboard or an Xbox controller. Astra 6.2 made the 3D in Blender, Sol 6.2 coded it in Godot, and Fable 5.2 coordinated; models generated with Tripo.",
        "description": "《Templo do Véu 面纱神殿 浏览器魂系动作游戏》是由 @ViktorKav 使用 Claude Fable 5.2 制作的网页游戏。一天做出的魂系动作游戏：穿过地下神殿挑战 12 米高的守护者，能翻滚、弹反、举盾、喝药，浏览器里能玩，支持键鼠和手柄；Astra 6.2 在 Blender 做 3D、Sol 6.2 写 Godot、Fable 5.2 统筹，模型用 Tripo 生成",
        "descriptionEn": "Templo do Véu — a browser soulslike is a browser game created by @ViktorKav with Claude Fable 5.2. A soulslike made in one day: cross an underground temple and fight a 12-meter guardian, with rolls, parries, blocking and potions. Plays in the browser with mouse and keyboard or an Xbox controller. Astra 6.2 made the 3D in Blender, Sol 6.2 coded it in Godot, and Fable 5.2 coordinated; models generated with Tripo.",
        "features": [
            "由 @ViktorKav 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一天做出的魂系动作游戏：穿过地下神殿挑战 12 米高的守护者，能翻滚、弹反、举盾、喝药，浏览器里能玩，支持键鼠和手柄；Astra 6.2 在 Blender 做 3D、Sol 6.2 写 Godot、Fable 5.2 统筹，模型用 Tripo 生成",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @ViktorKav with Claude Fable 5.2",
            "A soulslike made in one day: cross an underground temple and fight a 12-meter guardian, with rolls, parries, blocking and potions. Plays in the browser with mouse and keyboard or an Xbox controller. Astra 6.2 made the 3D in Blender, Sol 6.2 coded it in Godot, and Fable 5.2 coordinated; models generated with Tripo.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "thread-ripper-a-manga",
        "slug": "thread-ripper-a-manga-style-roguelike",
        "title": "Thread Ripper 漫画风肉鸽",
        "titleEn": "Thread Ripper — a manga-style roguelike",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "Three.js",
            "aniketjart"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "Three.js",
            "aniketjart"
        ],
        "rating": 4.7,
        "ratingCount": 965,
        "plays": "16.5K",
        "playsNum": 16508,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@aniketjart (Claude Fable 5.2)",
        "developerEn": "@aniketjart (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://app.usecrayon.ai/play/thread-ripper",
        "originalUrl": "https://x.com/aniketjart/status/2126597257445384288",
        "githubUrl": "https://x.com/aniketjart",
        "cover": "assets/covers/thread-ripper-a-manga.webp",
        "gif": "assets/gifs/thread-ripper-a-manga.gif",
        "summary": "受《黑色五叶草》新一季启发的漫画风肉鸽动作游戏；Fable 5.2 + Gemini Neon + Crayon + three.js",
        "summaryEn": "A manga-style roguelike action game inspired by the new season of Black Clover. Made with Fable 5.2, Gemini Neon, Crayon and three.js.",
        "description": "《Thread Ripper 漫画风肉鸽》是由 @aniketjart 使用 Claude Fable 5.2 制作的网页游戏。受《黑色五叶草》新一季启发的漫画风肉鸽动作游戏；Fable 5.2 + Gemini Neon + Crayon + three.js",
        "descriptionEn": "Thread Ripper — a manga-style roguelike is a browser game created by @aniketjart with Claude Fable 5.2. A manga-style roguelike action game inspired by the new season of Black Clover. Made with Fable 5.2, Gemini Neon, Crayon and three.js.",
        "features": [
            "由 @aniketjart 使用 Claude Fable 5.2 打造的原生网页游戏",
            "受《黑色五叶草》新一季启发的漫画风肉鸽动作游戏；Fable 5.2 + Gemini Neon + Crayon + three.js",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @aniketjart with Claude Fable 5.2",
            "A manga-style roguelike action game inspired by the new season of Black Clover. Made with Fable 5.2, Gemini Neon, Crayon and three.js.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "banana-mine-rush",
        "slug": "banana-mine-rush",
        "title": "Banana Mine Rush 矿洞卡丁车",
        "titleEn": "Banana Mine Rush",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "3D",
            "多人联机",
            "0xChuckstock"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "3D",
            "Multiplayer",
            "0xChuckstock"
        ],
        "rating": 4.7,
        "ratingCount": 939,
        "plays": "16.3K",
        "playsNum": 16284,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@0xChuckstock (Claude Fable 5.2)",
        "developerEn": "@0xChuckstock (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://remix.gg/g/banana-mine-rush",
        "originalUrl": "https://x.com/0xChuckstock/status/2120125184606658728",
        "githubUrl": "https://x.com/0xChuckstock",
        "cover": "assets/covers/banana-mine-rush.webp",
        "gif": "assets/gifs/banana-mine-rush.gif",
        "summary": "3D 卡丁车，浏览器免登录就能玩，带多人和排行榜",
        "summaryEn": "A 3D kart racer on Remix: plays instantly in the browser with no account, with multiplayer and leaderboards.",
        "description": "《Banana Mine Rush 矿洞卡丁车》是由 @0xChuckstock 使用 Claude Fable 5.2 制作的网页游戏。3D 卡丁车，浏览器免登录就能玩，带多人和排行榜",
        "descriptionEn": "Banana Mine Rush is a browser game created by @0xChuckstock with Claude Fable 5.2. A 3D kart racer on Remix: plays instantly in the browser with no account, with multiplayer and leaderboards.",
        "features": [
            "由 @0xChuckstock 使用 Claude Fable 5.2 打造的原生网页游戏",
            "3D 卡丁车，浏览器免登录就能玩，带多人和排行榜",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @0xChuckstock with Claude Fable 5.2",
            "A 3D kart racer on Remix: plays instantly in the browser with no account, with multiplayer and leaderboards.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "kickoff-a-rocket-league",
        "slug": "kickoff-a-rocket-league-that-runs-in-the",
        "title": "KICKOFF 浏览器里的火箭联盟",
        "titleEn": "KICKOFF — a Rocket League that runs in the browser",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "开源",
            "BlendiByl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Open Source",
            "BlendiByl"
        ],
        "rating": 4.7,
        "ratingCount": 926,
        "plays": "16.2K",
        "playsNum": 16172,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@BlendiByl (Claude Fable 5.2)",
        "developerEn": "@BlendiByl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://patch.gg/play/blendi/kickoff",
        "originalUrl": "https://x.com/BlendiByl/status/2126219474768740761",
        "githubUrl": "https://x.com/BlendiByl",
        "cover": "assets/covers/kickoff-a-rocket-league.webp",
        "gif": "assets/gifs/kickoff-a-rocket-league.gif",
        "summary": "用 Fable 5.2 做的火箭联盟式足球车游戏，在浏览器里跑，手感做得很足，而且开源",
        "summaryEn": "A Rocket-League-style car-soccer game made with Fable 5.2 that runs in the browser. The feel is remarkably convincing, and it is open source.",
        "description": "《KICKOFF 浏览器里的火箭联盟》是由 @BlendiByl 使用 Claude Fable 5.2 制作的网页游戏。用 Fable 5.2 做的火箭联盟式足球车游戏，在浏览器里跑，手感做得很足，而且开源",
        "descriptionEn": "KICKOFF — a Rocket League that runs in the browser is a browser game created by @BlendiByl with Claude Fable 5.2. A Rocket-League-style car-soccer game made with Fable 5.2 that runs in the browser. The feel is remarkably convincing, and it is open source.",
        "features": [
            "由 @BlendiByl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用 Fable 5.2 做的火箭联盟式足球车游戏，在浏览器里跑，手感做得很足，而且开源",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BlendiByl with Claude Fable 5.2",
            "A Rocket-League-style car-soccer game made with Fable 5.2 that runs in the browser. The feel is remarkably convincing, and it is open source.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "reelbound-an-action-rpg",
        "slug": "reelbound-an-action-rpg-you-play-in-the",
        "title": "Reelbound 浏览器里玩的动作 RPG",
        "titleEn": "Reelbound — an action RPG you play in the browser",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 920,
        "plays": "16.1K",
        "playsNum": 16116,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-03",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.playreelbound.com/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2128354817794064456",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/reelbound-an-action-rpg.webp",
        "gif": "assets/gifs/reelbound-an-action-rpg.gif",
        "summary": "两个人 4 天做出的动作 RPG，直接在浏览器里玩（只支持电脑）；用 fal、Fable 5.2 和虚幻 5.9 做的，另有一页制作日志",
        "summaryEn": "An action RPG two people made in four days with fal, Fable 5.2 and Unreal Engine 5.9, playable in a desktop browser. A separate page logs how it was made.",
        "description": "《Reelbound 浏览器里玩的动作 RPG》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。两个人 4 天做出的动作 RPG，直接在浏览器里玩（只支持电脑）；用 fal、Fable 5.2 和虚幻 5.9 做的，另有一页制作日志",
        "descriptionEn": "Reelbound — an action RPG you play in the browser is a browser game created by @kevin_t_ngo with Claude Fable 5.2. An action RPG two people made in four days with fal, Fable 5.2 and Unreal Engine 5.9, playable in a desktop browser. A separate page logs how it was made.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "两个人 4 天做出的动作 RPG，直接在浏览器里玩（只支持电脑）；用 fal、Fable 5.2 和虚幻 5.9 做的，另有一页制作日志",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "An action RPG two people made in four days with fal, Fable 5.2 and Unreal Engine 5.9, playable in a desktop browser. A separate page logs how it was made.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "tachyon-sprint",
        "slug": "tachyon-sprint",
        "title": "Tachyon Sprint WebGPU 赛车",
        "titleEn": "Tachyon Sprint",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "_satyam_ai"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "_satyam_ai"
        ],
        "rating": 4.7,
        "ratingCount": 901,
        "plays": "15.9K",
        "playsNum": 15948,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-21",
        "developer": "@_satyam_ai (Claude Fable 5.2)",
        "developerEn": "@_satyam_ai (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://satyam-fp.github.io/race/v1/",
        "originalUrl": "https://x.com/_satyam_ai/status/2123787482747764918",
        "githubUrl": "https://x.com/_satyam_ai",
        "cover": "assets/covers/tachyon-sprint.webp",
        "gif": "assets/gifs/tachyon-sprint.gif",
        "summary": "完全跑在 Chrome 里的 WebGPU 赛车游戏，引擎是作者从零写的，赛车等大部分素材由 Fable 5.2 和 GPT-6.2 Astra 做；要开 GPU 加速的 Chrome",
        "summaryEn": "A racing game running entirely in Chrome on WebGPU, on an engine the author is writing from scratch. Most assets, including the car, were made by Fable 5.2 and GPT-6.2 Astra.",
        "description": "《Tachyon Sprint WebGPU 赛车》是由 @_satyam_ai 使用 Claude Fable 5.2 制作的网页游戏。完全跑在 Chrome 里的 WebGPU 赛车游戏，引擎是作者从零写的，赛车等大部分素材由 Fable 5.2 和 GPT-6.2 Astra 做；要开 GPU 加速的 Chrome",
        "descriptionEn": "Tachyon Sprint is a browser game created by @_satyam_ai with Claude Fable 5.2. A racing game running entirely in Chrome on WebGPU, on an engine the author is writing from scratch. Most assets, including the car, were made by Fable 5.2 and GPT-6.2 Astra.",
        "features": [
            "由 @_satyam_ai 使用 Claude Fable 5.2 打造的原生网页游戏",
            "完全跑在 Chrome 里的 WebGPU 赛车游戏，引擎是作者从零写的，赛车等大部分素材由 Fable 5.2 和 GPT-6.2 Astra 做；要开 GPU 加速的 Chrome",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @_satyam_ai with Claude Fable 5.2",
            "A racing game running entirely in Chrome on WebGPU, on an engine the author is writing from scratch. Most assets, including the car, were made by Fable 5.2 and GPT-6.2 Astra.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "ashgate-a-sci-fi",
        "slug": "ashgate-a-sci-fi-turn-based-rpg",
        "title": "Ashgate 科幻回合制 RPG",
        "titleEn": "Ashgate — a sci-fi turn-based RPG",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "kevin_t_ngo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "kevin_t_ngo"
        ],
        "rating": 4.7,
        "ratingCount": 882,
        "plays": "15.8K",
        "playsNum": 15780,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-09",
        "developer": "@kevin_t_ngo (Claude Fable 5.2)",
        "developerEn": "@kevin_t_ngo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://kevintngo.github.io/ashgate/",
        "originalUrl": "https://x.com/kevin_t_ngo/status/2130441103069634673",
        "githubUrl": "https://x.com/kevin_t_ngo",
        "cover": "assets/covers/ashgate-a-sci-fi.webp",
        "gif": "assets/gifs/ashgate-a-sci-fi.gif",
        "summary": "浏览器里直接玩的科幻回合制 RPG，用 fal 和 Fable 5.2 做的",
        "summaryEn": "A sci-fi turn-based RPG you can play in the browser, made with fal and Fable 5.2.",
        "description": "《Ashgate 科幻回合制 RPG》是由 @kevin_t_ngo 使用 Claude Fable 5.2 制作的网页游戏。浏览器里直接玩的科幻回合制 RPG，用 fal 和 Fable 5.2 做的",
        "descriptionEn": "Ashgate — a sci-fi turn-based RPG is a browser game created by @kevin_t_ngo with Claude Fable 5.2. A sci-fi turn-based RPG you can play in the browser, made with fal and Fable 5.2.",
        "features": [
            "由 @kevin_t_ngo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "浏览器里直接玩的科幻回合制 RPG，用 fal 和 Fable 5.2 做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @kevin_t_ngo with Claude Fable 5.2",
            "A sci-fi turn-based RPG you can play in the browser, made with fal and Fable 5.2.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "firefly-jar-catch-fireflies",
        "slug": "firefly-jar-catch-fireflies-before-night-falls",
        "title": "Firefly Jar 天黑前捉萤火虫",
        "titleEn": "Firefly Jar — catch fireflies before night falls",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "prasenx"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "prasenx"
        ],
        "rating": 4.7,
        "ratingCount": 853,
        "plays": "15.5K",
        "playsNum": 15528,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@prasenx (Claude Fable 5.2)",
        "developerEn": "@prasenx (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://starknightt.github.io/firefly-jar",
        "originalUrl": "https://x.com/prasenx/status/2125980702336549056",
        "githubUrl": "https://github.com/StarKnightt/firefly-jar",
        "cover": "assets/covers/firefly-jar-catch-fireflies.webp",
        "gif": "assets/gifs/firefly-jar-catch-fireflies.gif",
        "summary": "八岁那年的夏夜：在草地上散步，天黑前把二十只萤火虫捉进玻璃罐，再把它们放走；浏览器里直接玩",
        "summaryEn": "A summer evening when you were eight: wander the meadow, catch twenty fireflies in a glass jar before dark, then let them go. Plays in the browser.",
        "description": "《Firefly Jar 天黑前捉萤火虫》是由 @prasenx 使用 Claude Fable 5.2 制作的网页游戏。八岁那年的夏夜：在草地上散步，天黑前把二十只萤火虫捉进玻璃罐，再把它们放走；浏览器里直接玩",
        "descriptionEn": "Firefly Jar — catch fireflies before night falls is a browser game created by @prasenx with Claude Fable 5.2. A summer evening when you were eight: wander the meadow, catch twenty fireflies in a glass jar before dark, then let them go. Plays in the browser.",
        "features": [
            "由 @prasenx 使用 Claude Fable 5.2 打造的原生网页游戏",
            "八岁那年的夏夜：在草地上散步，天黑前把二十只萤火虫捉进玻璃罐，再把它们放走；浏览器里直接玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @prasenx with Claude Fable 5.2",
            "A summer evening when you were eight: wander the meadow, catch twenty fireflies in a glass jar before dark, then let them go. Plays in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "fly-in-kit-a",
        "slug": "fly-in-kit-a-flying-mini-game-for",
        "title": "Fly-In Kit 给咖啡店做的飞行小游戏",
        "titleEn": "Fly-In Kit: a flying mini-game for a café",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "AmirMushich"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "AmirMushich"
        ],
        "rating": 4.7,
        "ratingCount": 808,
        "plays": "15.1K",
        "playsNum": 15136,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-17",
        "developer": "@AmirMushich (Claude Fable 5.2)",
        "developerEn": "@AmirMushich (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://github.com/amirmushichge/fly-in-kit",
        "originalUrl": "https://x.com/AmirMushich/status/2122421769462284615",
        "githubUrl": "https://x.com/AmirMushich",
        "cover": "assets/covers/fly-in-kit-a.webp",
        "gif": "assets/gifs/fly-in-kit-a.gif",
        "summary": "按真实街道重建咖啡店周边 7,970 栋楼，飞行收集 5 颗咖啡豆、降落屋顶换一杯免费咖啡；可换成地图上任何店铺",
        "summaryEn": "It rebuilds the real streets around a coffee shop, 7,970 buildings: fly, collect 5 beans and land on the roof to win a free coffee. Works for any business on the map.",
        "description": "《Fly-In Kit 给咖啡店做的飞行小游戏》是由 @AmirMushich 使用 Claude Fable 5.2 制作的网页游戏。按真实街道重建咖啡店周边 7,970 栋楼，飞行收集 5 颗咖啡豆、降落屋顶换一杯免费咖啡；可换成地图上任何店铺",
        "descriptionEn": "Fly-In Kit: a flying mini-game for a café is a browser game created by @AmirMushich with Claude Fable 5.2. It rebuilds the real streets around a coffee shop, 7,970 buildings: fly, collect 5 beans and land on the roof to win a free coffee. Works for any business on the map.",
        "features": [
            "由 @AmirMushich 使用 Claude Fable 5.2 打造的原生网页游戏",
            "按真实街道重建咖啡店周边 7,970 栋楼，飞行收集 5 颗咖啡豆、降落屋顶换一杯免费咖啡；可换成地图上任何店铺",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AmirMushich with Claude Fable 5.2",
            "It rebuilds the real streets around a coffee shop, 7,970 buildings: fly, collect 5 beans and land on the roof to win a free coffee. Works for any business on the map.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "thunder-valley-dino-chase",
        "slug": "thunder-valley-dino-chase",
        "title": "Thunder Valley 恐龙追逐",
        "titleEn": "Thunder Valley dino chase",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "WebGL",
            "像素风",
            "loktar00"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "WebGL",
            "Pixel Art",
            "loktar00"
        ],
        "rating": 4.6,
        "ratingCount": 763,
        "plays": "14.7K",
        "playsNum": 14744,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@loktar00 (Claude Fable 5.2)",
        "developerEn": "@loktar00 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://loktar00.github.io/llm-test-pages/fable52-dino-chase/",
        "originalUrl": "https://x.com/loktar00/status/2120905457380507991",
        "githubUrl": "https://x.com/loktar00",
        "cover": "assets/covers/thunder-valley-dino-chase.webp",
        "gif": "assets/gifs/thunder-valley-dino-chase.gif",
        "summary": "不用引擎和库，自己写的 WebGL 渲染器，恐龙和树都是一层层像素叠成的 3D",
        "summaryEn": "Vanilla JS with its own WebGL renderer; dinos, trees and terrain are stacked 2D pixel slices.",
        "description": "《Thunder Valley 恐龙追逐》是由 @loktar00 使用 Claude Fable 5.2 制作的网页游戏。不用引擎和库，自己写的 WebGL 渲染器，恐龙和树都是一层层像素叠成的 3D",
        "descriptionEn": "Thunder Valley dino chase is a browser game created by @loktar00 with Claude Fable 5.2. Vanilla JS with its own WebGL renderer; dinos, trees and terrain are stacked 2D pixel slices.",
        "features": [
            "由 @loktar00 使用 Claude Fable 5.2 打造的原生网页游戏",
            "不用引擎和库，自己写的 WebGL 渲染器，恐龙和树都是一层层像素叠成的 3D",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @loktar00 with Claude Fable 5.2",
            "Vanilla JS with its own WebGL renderer; dinos, trees and terrain are stacked 2D pixel slices.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "kuzushi-an-open-source",
        "slug": "kuzushi-an-open-source-game-written-by-fable",
        "title": "KUZUSHI 崩し",
        "titleEn": "KUZUSHI — an open-source game written by Fable and Opus",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "3D",
            "PixiJS"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "3D",
            "PixiJS"
        ],
        "rating": 4.6,
        "ratingCount": 725,
        "plays": "14.4K",
        "playsNum": 14408,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@PixiJS (Claude Fable 5.2)",
        "developerEn": "@PixiJS (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://goodstuff.pixijs.io/kuzushi/",
        "originalUrl": "https://x.com/PixiJS/status/2126137684506619982",
        "githubUrl": "https://github.com/pixijs/open-games/tree/main/kuzushi",
        "cover": "assets/covers/kuzushi-an-open-source.webp",
        "gif": "assets/gifs/kuzushi-an-open-source.gif",
        "summary": "PixiJS 官方放出的开源游戏，完全由 Fable 和 Opus 写成，基于面向 Agent 的 ECS 运行时 Ritmo 和 PixiJS 3D；浏览器里直接玩",
        "summaryEn": "An open-source game PixiJS released, written entirely by Fable and Opus. Built on Ritmo, the agent-first ECS runtime, with PixiJS 3D. Plays in the browser.",
        "description": "《KUZUSHI 崩し》是由 @PixiJS 使用 Claude Fable 5.2 制作的网页游戏。PixiJS 官方放出的开源游戏，完全由 Fable 和 Opus 写成，基于面向 Agent 的 ECS 运行时 Ritmo 和 PixiJS 3D；浏览器里直接玩",
        "descriptionEn": "KUZUSHI — an open-source game written by Fable and Opus is a browser game created by @PixiJS with Claude Fable 5.2. An open-source game PixiJS released, written entirely by Fable and Opus. Built on Ritmo, the agent-first ECS runtime, with PixiJS 3D. Plays in the browser.",
        "features": [
            "由 @PixiJS 使用 Claude Fable 5.2 打造的原生网页游戏",
            "PixiJS 官方放出的开源游戏，完全由 Fable 和 Opus 写成，基于面向 Agent 的 ECS 运行时 Ritmo 和 PixiJS 3D；浏览器里直接玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @PixiJS with Claude Fable 5.2",
            "An open-source game PixiJS released, written entirely by Fable and Opus. Built on Ritmo, the agent-first ECS runtime, with PixiJS 3D. Plays in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "drift-veresk-9",
        "slug": "drift-veresk-9",
        "title": "DRIFT: Veresk-9 小行星带空间站解谜",
        "titleEn": "DRIFT: Veresk-9",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "3D",
            "解谜",
            "漂移",
            "Rencrypta"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "3D",
            "Puzzle",
            "Drift",
            "Rencrypta"
        ],
        "rating": 4.6,
        "ratingCount": 702,
        "plays": "14.2K",
        "playsNum": 14212,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-20",
        "developer": "@Rencrypta (Claude Fable 5.2)",
        "developerEn": "@Rencrypta (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "http://drift.harma.cc/en",
        "originalUrl": "https://x.com/Rencrypta/status/2123527249064321465",
        "githubUrl": "https://x.com/Rencrypta",
        "cover": "assets/covers/drift-veresk-9.webp",
        "gif": "assets/gifs/drift-veresk-9.gif",
        "summary": "第一人称 3D 太空解谜：23 世纪小行星带，飞去一座死掉的采矿站关掉信标，却发现船员从没撤离；有聊天记录、语音日志和藏起来的秘密，桌面浏览器直接玩",
        "summaryEn": "A first-person 3D space puzzle game in the browser. Fly to a dead mining station in the asteroid belt to silence its beacon, and find the crew never evacuated.",
        "description": "《DRIFT: Veresk-9 小行星带空间站解谜》是由 @Rencrypta 使用 Claude Fable 5.2 制作的网页游戏。第一人称 3D 太空解谜：23 世纪小行星带，飞去一座死掉的采矿站关掉信标，却发现船员从没撤离；有聊天记录、语音日志和藏起来的秘密，桌面浏览器直接玩",
        "descriptionEn": "DRIFT: Veresk-9 is a browser game created by @Rencrypta with Claude Fable 5.2. A first-person 3D space puzzle game in the browser. Fly to a dead mining station in the asteroid belt to silence its beacon, and find the crew never evacuated.",
        "features": [
            "由 @Rencrypta 使用 Claude Fable 5.2 打造的原生网页游戏",
            "第一人称 3D 太空解谜：23 世纪小行星带，飞去一座死掉的采矿站关掉信标，却发现船员从没撤离；有聊天记录、语音日志和藏起来的秘密，桌面浏览器直接玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Rencrypta with Claude Fable 5.2",
            "A first-person 3D space puzzle game in the browser. Fly to a dead mining station in the asteroid belt to silence its beacon, and find the crew never evacuated.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "ink-flight",
        "slug": "ink-flight",
        "title": "Ink Flight 飞过速写本的纸飞机",
        "titleEn": "Ink Flight",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "3D",
            "prasenx"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "3D",
            "prasenx"
        ],
        "rating": 4.6,
        "ratingCount": 696,
        "plays": "14.2K",
        "playsNum": 14156,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-20",
        "developer": "@prasenx (Claude Fable 5.2)",
        "developerEn": "@prasenx (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://wavedash.com/games/ink-flight",
        "originalUrl": "https://x.com/prasenx/status/2123467881170243808",
        "githubUrl": "https://github.com/StarKnightt/ink-flight",
        "cover": "assets/covers/ink-flight.webp",
        "gif": "assets/gifs/ink-flight.gif",
        "summary": "开着一架折出来的纸飞机飞过它用代码画的世界，没用图片和 3D 模型，浏览器里直接飞",
        "summaryEn": "Fly a folded paper plane through a world drawn entirely in code. No images, no 3D models, playable in the browser.",
        "description": "《Ink Flight 飞过速写本的纸飞机》是由 @prasenx 使用 Claude Fable 5.2 制作的网页游戏。开着一架折出来的纸飞机飞过它用代码画的世界，没用图片和 3D 模型，浏览器里直接飞",
        "descriptionEn": "Ink Flight is a browser game created by @prasenx with Claude Fable 5.2. Fly a folded paper plane through a world drawn entirely in code. No images, no 3D models, playable in the browser.",
        "features": [
            "由 @prasenx 使用 Claude Fable 5.2 打造的原生网页游戏",
            "开着一架折出来的纸飞机飞过它用代码画的世界，没用图片和 3D 模型，浏览器里直接飞",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @prasenx with Claude Fable 5.2",
            "Fly a folded paper plane through a world drawn entirely in code. No images, no 3D models, playable in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "age-of-epochs-a",
        "slug": "age-of-epochs-a-holiday-break-game",
        "title": "Age of Epochs 假期做的策略游戏",
        "titleEn": "Age of Epochs — a holiday-break game",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "sokrypton"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "sokrypton"
        ],
        "rating": 4.6,
        "ratingCount": 683,
        "plays": "14.0K",
        "playsNum": 14044,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@sokrypton (Claude Fable 5.2)",
        "developerEn": "@sokrypton (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://ageofepochs.com",
        "originalUrl": "https://x.com/sokrypton/status/2126919540638691352",
        "githubUrl": "https://x.com/sokrypton",
        "cover": "assets/covers/age-of-epochs-a.webp",
        "gif": "assets/gifs/age-of-epochs-a.gif",
        "summary": "假期项目：浏览器里玩的游戏，用 Opus 5.5 和 Fable 5.2 开发，配乐来自 Suno，片头动画来自 Gemini",
        "summaryEn": "A holiday-break project that plays in the browser. The game was developed with Opus 5.5 and Fable 5.2, with a Suno music cover and a Gemini logo animation.",
        "description": "《Age of Epochs 假期做的策略游戏》是由 @sokrypton 使用 Claude Fable 5.2 制作的网页游戏。假期项目：浏览器里玩的游戏，用 Opus 5.5 和 Fable 5.2 开发，配乐来自 Suno，片头动画来自 Gemini",
        "descriptionEn": "Age of Epochs — a holiday-break game is a browser game created by @sokrypton with Claude Fable 5.2. A holiday-break project that plays in the browser. The game was developed with Opus 5.5 and Fable 5.2, with a Suno music cover and a Gemini logo animation.",
        "features": [
            "由 @sokrypton 使用 Claude Fable 5.2 打造的原生网页游戏",
            "假期项目：浏览器里玩的游戏，用 Opus 5.5 和 Fable 5.2 开发，配乐来自 Suno，片头动画来自 Gemini",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @sokrypton with Claude Fable 5.2",
            "A holiday-break project that plays in the browser. The game was developed with Opus 5.5 and Fable 5.2, with a Suno music cover and a Gemini logo animation.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "ashen-vigil",
        "slug": "ashen-vigil",
        "title": "ASHEN VIGIL 余烬守夜",
        "titleEn": "ASHEN VIGIL",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "3D",
            "CapyCola"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "3D",
            "CapyCola"
        ],
        "rating": 4.6,
        "ratingCount": 677,
        "plays": "14.0K",
        "playsNum": 13988,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-22",
        "developer": "@CapyCola (Claude Fable 5.2)",
        "developerEn": "@CapyCola (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/3o9NKKmpezAFEan5SeVaxn",
        "originalUrl": "https://x.com/CapyCola/status/2123707546779451602",
        "githubUrl": "https://x.com/CapyCola",
        "cover": "assets/covers/ashen-vigil.webp",
        "gif": "assets/gifs/ashen-vigil.gif",
        "summary": "只发一句话做出的 3D 类吸血鬼幸存者：雨夜修道院废墟里撑过 5 分钟，5 种武器、7 种强化、4 种杂兵和一个 Boss；约 6900 行代码，画面和声音全由代码生成",
        "summaryEn": "A 3D survivors-like made from a single message: last 5 minutes in a rainy ruined abbey with 5 weapons, 7 upgrades, 4 enemy types and a boss. About 6,900 lines of code, with every visual and sound generated in code.",
        "description": "《ASHEN VIGIL 余烬守夜》是由 @CapyCola 使用 Claude Fable 5.2 制作的网页游戏。只发一句话做出的 3D 类吸血鬼幸存者：雨夜修道院废墟里撑过 5 分钟，5 种武器、7 种强化、4 种杂兵和一个 Boss；约 6900 行代码，画面和声音全由代码生成",
        "descriptionEn": "ASHEN VIGIL is a browser game created by @CapyCola with Claude Fable 5.2. A 3D survivors-like made from a single message: last 5 minutes in a rainy ruined abbey with 5 weapons, 7 upgrades, 4 enemy types and a boss. About 6,900 lines of code, with every visual and sound generated in code.",
        "features": [
            "由 @CapyCola 使用 Claude Fable 5.2 打造的原生网页游戏",
            "只发一句话做出的 3D 类吸血鬼幸存者：雨夜修道院废墟里撑过 5 分钟，5 种武器、7 种强化、4 种杂兵和一个 Boss；约 6900 行代码，画面和声音全由代码生成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @CapyCola with Claude Fable 5.2",
            "A 3D survivors-like made from a single message: last 5 minutes in a rainy ruined abbey with 5 weapons, 7 upgrades, 4 enemy types and a boss. About 6,900 lines of code, with every visual and sound generated in code.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "kumokiri",
        "slug": "kumokiri",
        "title": "KUMOKIRI 水墨武士",
        "titleEn": "KUMOKIRI",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "Three.js",
            "aniketjart"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Three.js",
            "aniketjart"
        ],
        "rating": 4.6,
        "ratingCount": 677,
        "plays": "14.0K",
        "playsNum": 13988,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@aniketjart (Claude Fable 5.2)",
        "developerEn": "@aniketjart (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://app.usecrayon.ai/play/0cd7624e-1297-417e-a5be-b3c3036a496a",
        "originalUrl": "https://x.com/aniketjart/status/2121101334900617631",
        "githubUrl": "https://x.com/aniketjart",
        "cover": "assets/covers/kumokiri.webp",
        "gif": "assets/gifs/kumokiri.gif",
        "summary": "绘画风的武士游戏，Fable 5.2 + Crayon + three.js",
        "summaryEn": "A painterly samurai game made with Fable 5.2, Crayon and three.js.",
        "description": "《KUMOKIRI 水墨武士》是由 @aniketjart 使用 Claude Fable 5.2 制作的网页游戏。绘画风的武士游戏，Fable 5.2 + Crayon + three.js",
        "descriptionEn": "KUMOKIRI is a browser game created by @aniketjart with Claude Fable 5.2. A painterly samurai game made with Fable 5.2, Crayon and three.js.",
        "features": [
            "由 @aniketjart 使用 Claude Fable 5.2 打造的原生网页游戏",
            "绘画风的武士游戏，Fable 5.2 + Crayon + three.js",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @aniketjart with Claude Fable 5.2",
            "A painterly samurai game made with Fable 5.2, Crayon and three.js.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "leonida-springs-a-gta",
        "slug": "leonida-springs-a-gta-style-boating-game",
        "title": "Leonida Springs GTA 风开船游戏",
        "titleEn": "Leonida Springs — a GTA-style boating game",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "3D",
            "Three.js",
            "notjazii"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "3D",
            "Three.js",
            "notjazii"
        ],
        "rating": 4.6,
        "ratingCount": 661,
        "plays": "13.8K",
        "playsNum": 13848,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-08",
        "developer": "@notjazii (Claude Fable 5.2)",
        "developerEn": "@notjazii (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tests.jazii.dev/tests/fable-5-2-leonida-springs/",
        "originalUrl": "https://x.com/notjazii/status/2130291304059797834",
        "githubUrl": "https://github.com/ItsJazii/Leonida-Springs",
        "cover": "assets/covers/leonida-springs-a-gta.webp",
        "gif": "assets/gifs/leonida-springs-a-gta.gif",
        "summary": "一天做出的 GTA 风格开船游戏：Fable 5.2 用 Tripo 生成 3D 模型、Blender 做动画、Three.js 渲染",
        "summaryEn": "A GTA-style boating game made in one day. Fable 5.2 used Tripo for the 3D models, Blender for the animations and Three.js for rendering.",
        "description": "《Leonida Springs GTA 风开船游戏》是由 @notjazii 使用 Claude Fable 5.2 制作的网页游戏。一天做出的 GTA 风格开船游戏：Fable 5.2 用 Tripo 生成 3D 模型、Blender 做动画、Three.js 渲染",
        "descriptionEn": "Leonida Springs — a GTA-style boating game is a browser game created by @notjazii with Claude Fable 5.2. A GTA-style boating game made in one day. Fable 5.2 used Tripo for the 3D models, Blender for the animations and Three.js for rendering.",
        "features": [
            "由 @notjazii 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一天做出的 GTA 风格开船游戏：Fable 5.2 用 Tripo 生成 3D 模型、Blender 做动画、Three.js 渲染",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @notjazii with Claude Fable 5.2",
            "A GTA-style boating game made in one day. Fable 5.2 used Tripo for the 3D models, Blender for the animations and Three.js for rendering.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "small-zero-racing-evolved",
        "slug": "small-zero-racing-evolved-a-racing-game-on",
        "title": "Small Zero: Racing Evolved 赛车游戏",
        "titleEn": "Small Zero: Racing Evolved — a racing game on Spawn",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "3D",
            "Smallzero"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "3D",
            "Smallzero"
        ],
        "rating": 4.6,
        "ratingCount": 661,
        "plays": "13.8K",
        "playsNum": 13848,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@Smallzero (Claude Fable 5.2)",
        "developerEn": "@Smallzero (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@smallzero/small-zero-racing-evolved",
        "originalUrl": "https://x.com/Smallzero/status/2127217486542340235",
        "githubUrl": "https://x.com/Smallzero",
        "cover": "assets/covers/small-zero-racing-evolved.webp",
        "gif": "assets/gifs/small-zero-racing-evolved.gif",
        "summary": "在 Spawn 上用 Fable 5.2 做的 3D 赛车游戏；作者每出一个新模型都拿赛车游戏当测试，说这是目前做到的最高水平",
        "summaryEn": "A 3D racing game made with Fable 5.2 on Spawn. The author builds a racing game as a benchmark for every new model and calls this one the peak so far.",
        "description": "《Small Zero: Racing Evolved 赛车游戏》是由 @Smallzero 使用 Claude Fable 5.2 制作的网页游戏。在 Spawn 上用 Fable 5.2 做的 3D 赛车游戏；作者每出一个新模型都拿赛车游戏当测试，说这是目前做到的最高水平",
        "descriptionEn": "Small Zero: Racing Evolved — a racing game on Spawn is a browser game created by @Smallzero with Claude Fable 5.2. A 3D racing game made with Fable 5.2 on Spawn. The author builds a racing game as a benchmark for every new model and calls this one the peak so far.",
        "features": [
            "由 @Smallzero 使用 Claude Fable 5.2 打造的原生网页游戏",
            "在 Spawn 上用 Fable 5.2 做的 3D 赛车游戏；作者每出一个新模型都拿赛车游戏当测试，说这是目前做到的最高水平",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Smallzero with Claude Fable 5.2",
            "A 3D racing game made with Fable 5.2 on Spawn. The author builds a racing game as a benchmark for every new model and calls this one the peak so far.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "pogo-riot",
        "slug": "pogo-riot",
        "title": "Pogo Riot 弹跳杆射击",
        "titleEn": "Pogo Riot",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "Pumpnasterr"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Pumpnasterr"
        ],
        "rating": 4.6,
        "ratingCount": 654,
        "plays": "13.8K",
        "playsNum": 13792,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@Pumpnasterr (Claude Fable 5.2)",
        "developerEn": "@Pumpnasterr (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@abbidabbi/pogo-riot",
        "originalUrl": "https://x.com/Pumpnasterr/status/2121343507885682917",
        "githubUrl": "https://x.com/Pumpnasterr",
        "cover": "assets/covers/pogo-riot.webp",
        "gif": "assets/gifs/pogo-riot.gif",
        "summary": "多人混战 FPS，踩着弹跳杆一边跳一边瞄准",
        "summaryEn": "A free-for-all FPS where you bounce on a pogo stick and aim at the same time.",
        "description": "《Pogo Riot 弹跳杆射击》是由 @Pumpnasterr 使用 Claude Fable 5.2 制作的网页游戏。多人混战 FPS，踩着弹跳杆一边跳一边瞄准",
        "descriptionEn": "Pogo Riot is a browser game created by @Pumpnasterr with Claude Fable 5.2. A free-for-all FPS where you bounce on a pogo stick and aim at the same time.",
        "features": [
            "由 @Pumpnasterr 使用 Claude Fable 5.2 打造的原生网页游戏",
            "多人混战 FPS，踩着弹跳杆一边跳一边瞄准",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Pumpnasterr with Claude Fable 5.2",
            "A free-for-all FPS where you bounce on a pogo stick and aim at the same time.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "save-the-world",
        "slug": "save-the-world",
        "title": "Save the World 拯救世界",
        "titleEn": "Save the World",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "3D",
            "global_techgirl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "3D",
            "global_techgirl"
        ],
        "rating": 4.6,
        "ratingCount": 651,
        "plays": "13.8K",
        "playsNum": 13764,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@global_techgirl (Claude Fable 5.2)",
        "developerEn": "@global_techgirl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://save-the-world-fable.vercel.app/",
        "originalUrl": "https://x.com/global_techgirl/status/2120246750459961453",
        "githubUrl": "https://x.com/global_techgirl",
        "cover": "assets/covers/save-the-world.webp",
        "gif": "assets/gifs/save-the-world.gif",
        "summary": "街道、3D 模型和音效都是它做或找的，宣传视频也是它自己玩着录的；电脑上玩最好",
        "summaryEn": "It built the street, found the 3D models and sounds, and played the game itself to record the trailer. Best on a laptop.",
        "description": "《Save the World 拯救世界》是由 @global_techgirl 使用 Claude Fable 5.2 制作的网页游戏。街道、3D 模型和音效都是它做或找的，宣传视频也是它自己玩着录的；电脑上玩最好",
        "descriptionEn": "Save the World is a browser game created by @global_techgirl with Claude Fable 5.2. It built the street, found the 3D models and sounds, and played the game itself to record the trailer. Best on a laptop.",
        "features": [
            "由 @global_techgirl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "街道、3D 模型和音效都是它做或找的，宣传视频也是它自己玩着录的；电脑上玩最好",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @global_techgirl with Claude Fable 5.2",
            "It built the street, found the 3D models and sounds, and played the game itself to record the trailer. Best on a laptop.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "skein-an-action-combat",
        "slug": "skein-an-action-combat-micro-mmo-in-the",
        "title": "SKEIN 浏览器里的动作战斗小型 MMO",
        "titleEn": "SKEIN — an action combat micro-MMO in the browser",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "MMO",
            "Pumpnasterr"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "MMO",
            "Pumpnasterr"
        ],
        "rating": 4.6,
        "ratingCount": 648,
        "plays": "13.7K",
        "playsNum": 13736,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-08",
        "developer": "@Pumpnasterr (Claude Fable 5.2)",
        "developerEn": "@Pumpnasterr (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@abbidabbi/skein",
        "originalUrl": "https://x.com/Pumpnasterr/status/2130134186958668208",
        "githubUrl": "https://x.com/Pumpnasterr",
        "cover": "assets/covers/skein-an-action-combat.webp",
        "gif": "assets/gifs/skein-an-action-combat.gif",
        "summary": "作者在 Spawn 7 里用 Fable 5.2 每天做 10 小时做出来的：500 多件可换装备、连招战斗、手写剧情任务，两个种族争夺一个破碎的世界，已开放抢先体验",
        "summaryEn": "Built in Spawn 7 with Fable 5.2, ten hours a day: 500+ pieces of modular gear, combo combat, handwritten quests, and two races fighting over a broken world. Live in early access.",
        "description": "《SKEIN 浏览器里的动作战斗小型 MMO》是由 @Pumpnasterr 使用 Claude Fable 5.2 制作的网页游戏。作者在 Spawn 7 里用 Fable 5.2 每天做 10 小时做出来的：500 多件可换装备、连招战斗、手写剧情任务，两个种族争夺一个破碎的世界，已开放抢先体验",
        "descriptionEn": "SKEIN — an action combat micro-MMO in the browser is a browser game created by @Pumpnasterr with Claude Fable 5.2. Built in Spawn 7 with Fable 5.2, ten hours a day: 500+ pieces of modular gear, combo combat, handwritten quests, and two races fighting over a broken world. Live in early access.",
        "features": [
            "由 @Pumpnasterr 使用 Claude Fable 5.2 打造的原生网页游戏",
            "作者在 Spawn 7 里用 Fable 5.2 每天做 10 小时做出来的：500 多件可换装备、连招战斗、手写剧情任务，两个种族争夺一个破碎的世界，已开放抢先体验",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Pumpnasterr with Claude Fable 5.2",
            "Built in Spawn 7 with Fable 5.2, ten hours a day: 500+ pieces of modular gear, combo combat, handwritten quests, and two races fighting over a broken world. Live in early access.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "xiyou-x-a-journey",
        "slug": "xiyou-x-a-journey-to-the-west-tower",
        "title": "西游X 西游题材塔防",
        "titleEn": "Xiyou X: a Journey to the West tower defense",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "塔防",
            "PhyrexNi"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Tower Defense",
            "PhyrexNi"
        ],
        "rating": 4.6,
        "ratingCount": 638,
        "plays": "13.7K",
        "playsNum": 13652,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-18",
        "developer": "@PhyrexNi (Claude Fable 5.2)",
        "developerEn": "@PhyrexNi (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://nisen0808-web.github.io/xiyou-td-play/",
        "originalUrl": "https://x.com/PhyrexNi/status/2122602578978709908",
        "githubUrl": "https://x.com/PhyrexNi",
        "cover": "assets/covers/xiyou-x-a-journey.webp",
        "gif": "assets/gifs/xiyou-x-a-journey.gif",
        "summary": "西游题材塔防测试版：八个关卡、五种难度，可抽特殊角色卡；网页和手机浏览器都能玩，横屏体验更好",
        "summaryEn": "A tower defense test build with eight levels, five difficulties and special character cards to draw. Runs in desktop and mobile browsers, best in landscape.",
        "description": "《西游X 西游题材塔防》是由 @PhyrexNi 使用 Claude Fable 5.2 制作的网页游戏。西游题材塔防测试版：八个关卡、五种难度，可抽特殊角色卡；网页和手机浏览器都能玩，横屏体验更好",
        "descriptionEn": "Xiyou X: a Journey to the West tower defense is a browser game created by @PhyrexNi with Claude Fable 5.2. A tower defense test build with eight levels, five difficulties and special character cards to draw. Runs in desktop and mobile browsers, best in landscape.",
        "features": [
            "由 @PhyrexNi 使用 Claude Fable 5.2 打造的原生网页游戏",
            "西游题材塔防测试版：八个关卡、五种难度，可抽特殊角色卡；网页和手机浏览器都能玩，横屏体验更好",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @PhyrexNi with Claude Fable 5.2",
            "A tower defense test build with eight levels, five difficulties and special character cards to draw. Runs in desktop and mobile browsers, best in landscape.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "kestrel-head-solstice-racing",
        "slug": "kestrel-head-solstice-racing",
        "title": "Kestrel Head 赛车（Solstice 引擎）",
        "titleEn": "Kestrel Head — Solstice racing",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "SamGCoder"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "SamGCoder"
        ],
        "rating": 4.6,
        "ratingCount": 629,
        "plays": "13.6K",
        "playsNum": 13568,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@SamGCoder (Claude Fable 5.2)",
        "developerEn": "@SamGCoder (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://samg-coder.github.io/solstice-racing/",
        "originalUrl": "https://x.com/SamGCoder/status/2120044542087070066",
        "githubUrl": "https://github.com/SamG-Coder/solstice-racing",
        "cover": "assets/covers/kestrel-head-solstice-racing.webp",
        "gif": "assets/gifs/kestrel-head-solstice-racing.gif",
        "summary": "用作者自己的 Rust + WebGPU 引擎；在 Blender 里建了保时捷 992 GT3 R 和 3 公里海岛赛道，支持手柄",
        "summaryEn": "Built on the author's own Rust + WebGPU engine: a Porsche 992 GT3 R modeled in Blender and a 3 km island circuit. Controller support.",
        "description": "《Kestrel Head 赛车（Solstice 引擎）》是由 @SamGCoder 使用 Claude Fable 5.2 制作的网页游戏。用作者自己的 Rust + WebGPU 引擎；在 Blender 里建了保时捷 992 GT3 R 和 3 公里海岛赛道，支持手柄",
        "descriptionEn": "Kestrel Head — Solstice racing is a browser game created by @SamGCoder with Claude Fable 5.2. Built on the author's own Rust + WebGPU engine: a Porsche 992 GT3 R modeled in Blender and a 3 km island circuit. Controller support.",
        "features": [
            "由 @SamGCoder 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用作者自己的 Rust + WebGPU 引擎；在 Blender 里建了保时捷 992 GT3 R 和 3 公里海岛赛道，支持手柄",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @SamGCoder with Claude Fable 5.2",
            "Built on the author's own Rust + WebGPU engine: a Porsche 992 GT3 R modeled in Blender and a 3 km island circuit. Controller support.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "hitofude",
        "slug": "hitofude",
        "title": "HITOFUDE 一筆 水墨动作游戏",
        "titleEn": "HITOFUDE",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "positronx_"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "positronx_"
        ],
        "rating": 4.6,
        "ratingCount": 622,
        "plays": "13.5K",
        "playsNum": 13512,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@positronx_ (Claude Fable 5.2)",
        "developerEn": "@positronx_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://shubhu121.github.io/hitdude/play/",
        "originalUrl": "https://x.com/positronx_/status/2120374208043876422",
        "githubUrl": "https://x.com/positronx_",
        "cover": "assets/covers/hitofude.webp",
        "gif": "assets/gifs/hitofude.gif",
        "summary": "每一帧都是代码画的墨；Boss 会擦掉关卡，你的剑是一支毛笔",
        "summaryEn": "Every frame brushed in code as sumi ink on paper. The boss erases the level; your sword is a paintbrush.",
        "description": "《HITOFUDE 一筆 水墨动作游戏》是由 @positronx_ 使用 Claude Fable 5.2 制作的网页游戏。每一帧都是代码画的墨；Boss 会擦掉关卡，你的剑是一支毛笔",
        "descriptionEn": "HITOFUDE is a browser game created by @positronx_ with Claude Fable 5.2. Every frame brushed in code as sumi ink on paper. The boss erases the level; your sword is a paintbrush.",
        "features": [
            "由 @positronx_ 使用 Claude Fable 5.2 打造的原生网页游戏",
            "每一帧都是代码画的墨；Boss 会擦掉关卡，你的剑是一支毛笔",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @positronx_ with Claude Fable 5.2",
            "Every frame brushed in code as sumi ink on paper. The boss erases the level; your sword is a paintbrush.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "paper-snow-a-snow",
        "slug": "paper-snow-a-snow-day-game-in-one",
        "title": "Paper Snow 纸片小镇的下雪天",
        "titleEn": "Paper Snow — a snow day game in one HTML file",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "3D",
            "prasenx"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "3D",
            "prasenx"
        ],
        "rating": 4.6,
        "ratingCount": 610,
        "plays": "13.4K",
        "playsNum": 13400,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@prasenx (Claude Fable 5.2)",
        "developerEn": "@prasenx (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://starknightt.github.io/paper-snow",
        "originalUrl": "https://x.com/prasenx/status/2126314965833560130",
        "githubUrl": "https://github.com/StarKnightt/paper-snow",
        "cover": "assets/covers/paper-snow-a-snow.webp",
        "gif": "assets/gifs/paper-snow-a-snow.gif",
        "summary": "雪后清晨的纸片小镇小游戏，整个作品是一个 98KB 的 HTML 文件，没有图片、3D 模型和音频文件",
        "summaryEn": "A cozy snow day game set in a paper town. The whole thing is a single 98 KB HTML file with no images, 3D models or sound files.",
        "description": "《Paper Snow 纸片小镇的下雪天》是由 @prasenx 使用 Claude Fable 5.2 制作的网页游戏。雪后清晨的纸片小镇小游戏，整个作品是一个 98KB 的 HTML 文件，没有图片、3D 模型和音频文件",
        "descriptionEn": "Paper Snow — a snow day game in one HTML file is a browser game created by @prasenx with Claude Fable 5.2. A cozy snow day game set in a paper town. The whole thing is a single 98 KB HTML file with no images, 3D models or sound files.",
        "features": [
            "由 @prasenx 使用 Claude Fable 5.2 打造的原生网页游戏",
            "雪后清晨的纸片小镇小游戏，整个作品是一个 98KB 的 HTML 文件，没有图片、3D 模型和音频文件",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @prasenx with Claude Fable 5.2",
            "A cozy snow day game set in a paper town. The whole thing is a single 98 KB HTML file with no images, 3D models or sound files.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "unwritten-an-open-world",
        "slug": "unwritten-an-open-world-drawn-entirely-in-text",
        "title": "UNWRITTEN 全用文字字符画的开放世界",
        "titleEn": "UNWRITTEN: an open world drawn entirely in text characters",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "开放世界",
            "Tetriss112"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Open World",
            "Tetriss112"
        ],
        "rating": 4.6,
        "ratingCount": 606,
        "plays": "13.4K",
        "playsNum": 13372,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-25",
        "developer": "@Tetriss112 (Claude Fable 5.2)",
        "developerEn": "@Tetriss112 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tetriss22.github.io/unwritten/",
        "originalUrl": "https://x.com/Tetriss112/status/2125302656616849796",
        "githubUrl": "https://github.com/Tetriss22/unwritten",
        "cover": "assets/covers/unwritten-an-open-world.webp",
        "gif": "assets/gifs/unwritten-an-open-world.gif",
        "summary": "ASCII 开放世界动作游戏：世界正被一个词一个词删掉，你是最后一位能把它写回来的抄写员；五片大陆、骑马作战、三种武器、火与闪电，最终 Boss 叫 THE EDITOR；没有一张图片，墙、树、马和每根草都是文字字符，共 2,737 行代码",
        "summaryEn": "An ASCII open-world action game. Something is deleting the world one word at a time, and you are the last Scribe who can write it back. Five lands, horseback combat, three weapons, fire and lightning, and a final boss called THE EDITOR. No image files, 2,737 lines of code.",
        "description": "《UNWRITTEN 全用文字字符画的开放世界》是由 @Tetriss112 使用 Claude Fable 5.2 制作的网页游戏。ASCII 开放世界动作游戏：世界正被一个词一个词删掉，你是最后一位能把它写回来的抄写员；五片大陆、骑马作战、三种武器、火与闪电，最终 Boss 叫 THE EDITOR；没有一张图片，墙、树、马和每根草都是文字字符，共 2,737 行代码",
        "descriptionEn": "UNWRITTEN: an open world drawn entirely in text characters is a browser game created by @Tetriss112 with Claude Fable 5.2. An ASCII open-world action game. Something is deleting the world one word at a time, and you are the last Scribe who can write it back. Five lands, horseback combat, three weapons, fire and lightning, and a final boss called THE EDITOR. No image files, 2,737 lines of code.",
        "features": [
            "由 @Tetriss112 使用 Claude Fable 5.2 打造的原生网页游戏",
            "ASCII 开放世界动作游戏：世界正被一个词一个词删掉，你是最后一位能把它写回来的抄写员；五片大陆、骑马作战、三种武器、火与闪电，最终 Boss 叫 THE EDITOR；没有一张图片，墙、树、马和每根草都是文字字符，共 2,737 行代码",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Tetriss112 with Claude Fable 5.2",
            "An ASCII open-world action game. Something is deleting the world one word at a time, and you are the last Scribe who can write it back. Five lands, horseback combat, three weapons, fire and lightning, and a final boss called THE EDITOR. No image files, 2,737 lines of code.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "midnight-pass",
        "slug": "midnight-pass",
        "title": "Midnight Pass 山路漂移",
        "titleEn": "Midnight Pass",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "物理引擎",
            "漂移",
            "andreysuperior"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Physics",
            "Drift",
            "andreysuperior"
        ],
        "rating": 4.6,
        "ratingCount": 603,
        "plays": "13.3K",
        "playsNum": 13344,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@andreysuperior (Claude Fable 5.2)",
        "developerEn": "@andreysuperior (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/UD9pGEN4QFA8F5EadRw8eL",
        "originalUrl": "https://x.com/andreysuperior/status/2120666660130746458",
        "githubUrl": "https://x.com/andreysuperior",
        "cover": "assets/covers/midnight-pass.webp",
        "gif": "assets/gifs/midnight-pass.gif",
        "summary": "一个 HTML 文件、603 行、零素材；漂移物理、整座山和引擎声都是生成的",
        "summaryEn": "One HTML file, 603 lines, zero assets: real drift physics, a generated mountain, synthesized engine and tyres.",
        "description": "《Midnight Pass 山路漂移》是由 @andreysuperior 使用 Claude Fable 5.2 制作的网页游戏。一个 HTML 文件、603 行、零素材；漂移物理、整座山和引擎声都是生成的",
        "descriptionEn": "Midnight Pass is a browser game created by @andreysuperior with Claude Fable 5.2. One HTML file, 603 lines, zero assets: real drift physics, a generated mountain, synthesized engine and tyres.",
        "features": [
            "由 @andreysuperior 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一个 HTML 文件、603 行、零素材；漂移物理、整座山和引擎声都是生成的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @andreysuperior with Claude Fable 5.2",
            "One HTML file, 603 lines, zero assets: real drift physics, a generated mountain, synthesized engine and tyres.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "zhiying-red-dragon-a",
        "slug": "zhiying-red-dragon-a-shadow-puppet-action-game",
        "title": "Zhiying · Red Dragon 纸影·赤龙 皮影风动作游戏",
        "titleEn": "Zhiying · Red Dragon — a shadow-puppet action game",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "3D",
            "gkxspace"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "3D",
            "gkxspace"
        ],
        "rating": 4.6,
        "ratingCount": 603,
        "plays": "13.3K",
        "playsNum": 13344,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-02",
        "developer": "@gkxspace (Claude Fable 5.2)",
        "developerEn": "@gkxspace (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://zhiying-60r.pages.dev",
        "originalUrl": "https://x.com/gkxspace/status/2128090197900611635",
        "githubUrl": "https://x.com/gkxspace",
        "cover": "assets/covers/zhiying-red-dragon-a.webp",
        "gif": "assets/gifs/zhiying-red-dragon-a.gif",
        "summary": "东方剪纸皮影画风的 3D 动作游戏：水墨漆面实时倒影、冲击波涟漪、皮影幕布投影，能弹反弓箭、重斩破盾；Fable 5.2 编排、Opus 5.5 执行，模型用 Tripo 生成，浏览器里能玩",
        "summaryEn": "A 3D action game in a Chinese paper-cut shadow-puppet style, with ink-lacquer reflections, shockwave ripples, arrow parries and shield-breaking heavy slashes. Orchestrated by Fable 5.2 and executed by Opus 5.5, with models from Tripo; playable in the browser.",
        "description": "《Zhiying · Red Dragon 纸影·赤龙 皮影风动作游戏》是由 @gkxspace 使用 Claude Fable 5.2 制作的网页游戏。东方剪纸皮影画风的 3D 动作游戏：水墨漆面实时倒影、冲击波涟漪、皮影幕布投影，能弹反弓箭、重斩破盾；Fable 5.2 编排、Opus 5.5 执行，模型用 Tripo 生成，浏览器里能玩",
        "descriptionEn": "Zhiying · Red Dragon — a shadow-puppet action game is a browser game created by @gkxspace with Claude Fable 5.2. A 3D action game in a Chinese paper-cut shadow-puppet style, with ink-lacquer reflections, shockwave ripples, arrow parries and shield-breaking heavy slashes. Orchestrated by Fable 5.2 and executed by Opus 5.5, with models from Tripo; playable in the browser.",
        "features": [
            "由 @gkxspace 使用 Claude Fable 5.2 打造的原生网页游戏",
            "东方剪纸皮影画风的 3D 动作游戏：水墨漆面实时倒影、冲击波涟漪、皮影幕布投影，能弹反弓箭、重斩破盾；Fable 5.2 编排、Opus 5.5 执行，模型用 Tripo 生成，浏览器里能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @gkxspace with Claude Fable 5.2",
            "A 3D action game in a Chinese paper-cut shadow-puppet style, with ink-lacquer reflections, shockwave ripples, arrow parries and shield-breaking heavy slashes. Orchestrated by Fable 5.2 and executed by Opus 5.5, with models from Tripo; playable in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "turbo-stack",
        "slug": "turbo-stack",
        "title": "Turbo Stack 精灵堆叠赛车",
        "titleEn": "Turbo Stack",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "像素风",
            "blueemi99"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Pixel Art",
            "blueemi99"
        ],
        "rating": 4.6,
        "ratingCount": 600,
        "plays": "13.3K",
        "playsNum": 13316,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-22",
        "developer": "@blueemi99 (Claude Fable 5.2)",
        "developerEn": "@blueemi99 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://turbo-stack-nine.vercel.app",
        "originalUrl": "https://x.com/blueemi99/status/2124207899501101247",
        "githubUrl": "https://x.com/blueemi99",
        "cover": "assets/covers/turbo-stack.webp",
        "gif": "assets/gifs/turbo-stack.gif",
        "summary": "用精灵堆叠技术（把像素画一层层叠起来，转到任何角度都能看）做的赛车游戏",
        "summaryEn": "A racing game drawn with sprite stacking, where layers of pixel art are stacked so a car can be seen from any angle.",
        "description": "《Turbo Stack 精灵堆叠赛车》是由 @blueemi99 使用 Claude Fable 5.2 制作的网页游戏。用精灵堆叠技术（把像素画一层层叠起来，转到任何角度都能看）做的赛车游戏",
        "descriptionEn": "Turbo Stack is a browser game created by @blueemi99 with Claude Fable 5.2. A racing game drawn with sprite stacking, where layers of pixel art are stacked so a car can be seen from any angle.",
        "features": [
            "由 @blueemi99 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用精灵堆叠技术（把像素画一层层叠起来，转到任何角度都能看）做的赛车游戏",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @blueemi99 with Claude Fable 5.2",
            "A racing game drawn with sprite stacking, where layers of pixel art are stacked so a car can be seen from any angle.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "farewell-light",
        "slug": "farewell-light",
        "title": "Farewell Light",
        "titleEn": "Farewell Light",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "RyanSael"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "RyanSael"
        ],
        "rating": 4.6,
        "ratingCount": 590,
        "plays": "13.2K",
        "playsNum": 13232,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@RyanSael (Claude Fable 5.2)",
        "developerEn": "@RyanSael (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://sael.net/demo/farewell-light/",
        "originalUrl": "https://x.com/RyanSael/status/2120695866684231998",
        "githubUrl": "https://x.com/RyanSael",
        "cover": "assets/covers/farewell-light.webp",
        "gif": "assets/gifs/farewell-light.gif",
        "summary": "一晚上做出的玩法演示",
        "summaryEn": "A gameplay demo made overnight.",
        "description": "《Farewell Light》是由 @RyanSael 使用 Claude Fable 5.2 制作的网页游戏。一晚上做出的玩法演示",
        "descriptionEn": "Farewell Light is a browser game created by @RyanSael with Claude Fable 5.2. A gameplay demo made overnight.",
        "features": [
            "由 @RyanSael 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一晚上做出的玩法演示",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @RyanSael with Claude Fable 5.2",
            "A gameplay demo made overnight.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "knock-it-off",
        "slug": "knock-it-off",
        "title": "Knock It Off 猫咪推东西",
        "titleEn": "Knock It Off",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "3D",
            "单文件HTML",
            "argofowl"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "3D",
            "Single HTML",
            "argofowl"
        ],
        "rating": 4.6,
        "ratingCount": 587,
        "plays": "13.2K",
        "playsNum": 13204,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@argofowl (Claude Fable 5.2)",
        "developerEn": "@argofowl (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://fowllabs.com/fable-5-2/knock-it-off/",
        "originalUrl": "https://x.com/argofowl/status/2121276206683410839",
        "githubUrl": "https://x.com/argofowl",
        "cover": "assets/covers/knock-it-off.webp",
        "gif": "assets/gifs/knock-it-off.gif",
        "summary": "凌晨三点当一只猫，一爪一爪把桌上东西推下去还不能吵醒主人；单个 HTML，没用 3D 模型",
        "summaryEn": "You're a cat at 3am, swatting everything off the desk without waking the human. A single HTML file with no 3D models.",
        "description": "《Knock It Off 猫咪推东西》是由 @argofowl 使用 Claude Fable 5.2 制作的网页游戏。凌晨三点当一只猫，一爪一爪把桌上东西推下去还不能吵醒主人；单个 HTML，没用 3D 模型",
        "descriptionEn": "Knock It Off is a browser game created by @argofowl with Claude Fable 5.2. You're a cat at 3am, swatting everything off the desk without waking the human. A single HTML file with no 3D models.",
        "features": [
            "由 @argofowl 使用 Claude Fable 5.2 打造的原生网页游戏",
            "凌晨三点当一只猫，一爪一爪把桌上东西推下去还不能吵醒主人；单个 HTML，没用 3D 模型",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @argofowl with Claude Fable 5.2",
            "You're a cat at 3am, swatting everything off the desk without waking the human. A single HTML file with no 3D models.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "survivors",
        "slug": "survivors",
        "title": "Survivors 吸血鬼幸存者 + 魔兽式装备",
        "titleEn": "Survivors",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "BLACKST0CK"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "BLACKST0CK"
        ],
        "rating": 4.6,
        "ratingCount": 578,
        "plays": "13.1K",
        "playsNum": 13120,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@BLACKST0CK (Claude Fable 5.2)",
        "developerEn": "@BLACKST0CK (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://remix.gg/g/survivors",
        "originalUrl": "https://x.com/BLACKST0CK/status/2120329788896498123",
        "githubUrl": "https://x.com/BLACKST0CK",
        "cover": "assets/covers/survivors.webp",
        "gif": "assets/gifs/survivors.gif",
        "summary": "幸存者玩法加魔兽式升级和装备，单人或最多 4 人合作",
        "summaryEn": "Vampire Survivors with WoW-style leveling and loot. Solo or co-op for up to 4.",
        "description": "《Survivors 吸血鬼幸存者 + 魔兽式装备》是由 @BLACKST0CK 使用 Claude Fable 5.2 制作的网页游戏。幸存者玩法加魔兽式升级和装备，单人或最多 4 人合作",
        "descriptionEn": "Survivors is a browser game created by @BLACKST0CK with Claude Fable 5.2. Vampire Survivors with WoW-style leveling and loot. Solo or co-op for up to 4.",
        "features": [
            "由 @BLACKST0CK 使用 Claude Fable 5.2 打造的原生网页游戏",
            "幸存者玩法加魔兽式升级和装备，单人或最多 4 人合作",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BLACKST0CK with Claude Fable 5.2",
            "Vampire Survivors with WoW-style leveling and loot. Solo or co-op for up to 4.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "thermal",
        "slug": "thermal",
        "title": "Thermal 滑翔伞",
        "titleEn": "Thermal",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "loktar00"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "loktar00"
        ],
        "rating": 4.6,
        "ratingCount": 578,
        "plays": "13.1K",
        "playsNum": 13120,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@loktar00 (Claude Fable 5.2)",
        "developerEn": "@loktar00 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://loktar00.github.io/llm-test-pages/fable52-hang-glider/",
        "originalUrl": "https://x.com/loktar00/status/2121005021131083851",
        "githubUrl": "https://x.com/loktar00",
        "cover": "assets/covers/thermal.webp",
        "gif": "assets/gifs/thermal.gif",
        "summary": "驾驶滑翔伞借热气流飞到终点目标",
        "summaryEn": "A little hang glider game: ride the thermals and reach the target.",
        "description": "《Thermal 滑翔伞》是由 @loktar00 使用 Claude Fable 5.2 制作的网页游戏。驾驶滑翔伞借热气流飞到终点目标",
        "descriptionEn": "Thermal is a browser game created by @loktar00 with Claude Fable 5.2. A little hang glider game: ride the thermals and reach the target.",
        "features": [
            "由 @loktar00 使用 Claude Fable 5.2 打造的原生网页游戏",
            "驾驶滑翔伞借热气流飞到终点目标",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @loktar00 with Claude Fable 5.2",
            "A little hang glider game: ride the thermals and reach the target.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "pot-hat-penguin-a",
        "slug": "pot-hat-penguin-a-cozy-side-scrolling-platformer",
        "title": "Pot-Hat Penguin 戴锅帽的企鹅横版平台跳跃",
        "titleEn": "Pot-Hat Penguin — a cozy side-scrolling platformer",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "0xRishi"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "0xRishi"
        ],
        "rating": 4.6,
        "ratingCount": 568,
        "plays": "13.0K",
        "playsNum": 13036,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-07",
        "developer": "@0xRishi (Claude Fable 5.2)",
        "developerEn": "@0xRishi (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://opengame.io/@fate/pot-hat-penguin-the-runaway-egg",
        "originalUrl": "https://x.com/0xRishi/status/2128974363798237467",
        "githubUrl": "https://x.com/0xRishi",
        "cover": "assets/covers/pot-hat-penguin-a.webp",
        "gif": "assets/gifs/pot-hat-penguin-a.gif",
        "summary": "用 Neon 和 Fable 5.2 把 kevin_t_ngo 的一段动画做成了温馨的横版平台跳跃游戏，PixiJS 写的，浏览器里能玩",
        "summaryEn": "Neon and Fable 5.2 turned an animation by kevin_t_ngo into a cozy side-scrolling platformer built with PixiJS. Plays in the browser.",
        "description": "《Pot-Hat Penguin 戴锅帽的企鹅横版平台跳跃》是由 @0xRishi 使用 Claude Fable 5.2 制作的网页游戏。用 Neon 和 Fable 5.2 把 kevin_t_ngo 的一段动画做成了温馨的横版平台跳跃游戏，PixiJS 写的，浏览器里能玩",
        "descriptionEn": "Pot-Hat Penguin — a cozy side-scrolling platformer is a browser game created by @0xRishi with Claude Fable 5.2. Neon and Fable 5.2 turned an animation by kevin_t_ngo into a cozy side-scrolling platformer built with PixiJS. Plays in the browser.",
        "features": [
            "由 @0xRishi 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用 Neon 和 Fable 5.2 把 kevin_t_ngo 的一段动画做成了温馨的横版平台跳跃游戏，PixiJS 写的，浏览器里能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @0xRishi with Claude Fable 5.2",
            "Neon and Fable 5.2 turned an animation by kevin_t_ngo into a cozy side-scrolling platformer built with PixiJS. Plays in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "thimble-knights",
        "slug": "thimble-knights",
        "title": "Thimble Knights 动物卡牌对战",
        "titleEn": "Thimble Knights",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "_nilni"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "_nilni"
        ],
        "rating": 4.6,
        "ratingCount": 562,
        "plays": "13.0K",
        "playsNum": 12980,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@_nilni (Claude Fable 5.2)",
        "developerEn": "@_nilni (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.aigameshare.com/games/animal-card-battle-game?play=1&mode=fullscreen",
        "originalUrl": "https://x.com/_nilni/status/2120435983032447382",
        "githubUrl": "https://x.com/_nilni",
        "cover": "assets/covers/thimble-knights.webp",
        "gif": "assets/gifs/thimble-knights.gif",
        "summary": "实时策略卡牌对战，角色是一群可爱小动物",
        "summaryEn": "A real-time animal card battle game.",
        "description": "《Thimble Knights 动物卡牌对战》是由 @_nilni 使用 Claude Fable 5.2 制作的网页游戏。实时策略卡牌对战，角色是一群可爱小动物",
        "descriptionEn": "Thimble Knights is a browser game created by @_nilni with Claude Fable 5.2. A real-time animal card battle game.",
        "features": [
            "由 @_nilni 使用 Claude Fable 5.2 打造的原生网页游戏",
            "实时策略卡牌对战，角色是一群可爱小动物",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @_nilni with Claude Fable 5.2",
            "A real-time animal card battle game.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "harbor-lights-grand-prix",
        "slug": "harbor-lights-grand-prix",
        "title": "Harbor Lights Grand Prix 港口大奖赛",
        "titleEn": "Harbor Lights Grand Prix",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "像素风",
            "Tetriss112"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Pixel Art",
            "Tetriss112"
        ],
        "rating": 4.6,
        "ratingCount": 555,
        "plays": "12.9K",
        "playsNum": 12924,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@Tetriss112 (Claude Fable 5.2)",
        "developerEn": "@Tetriss112 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tetriss22.github.io/harbor-gp/",
        "originalUrl": "https://x.com/Tetriss112/status/2120946576663134308",
        "githubUrl": "https://x.com/Tetriss112",
        "cover": "assets/covers/harbor-lights-grand-prix.webp",
        "gif": "assets/gifs/harbor-lights-grand-prix.gif",
        "summary": "一个 HTML 文件：像素小岛上 20 辆车跑 22 个弯的街道赛，赛前可以下注（虚拟筹码）",
        "summaryEn": "One HTML file: 20 pixel cars on a 22-corner street circuit, with a betting window before each race (play money).",
        "description": "《Harbor Lights Grand Prix 港口大奖赛》是由 @Tetriss112 使用 Claude Fable 5.2 制作的网页游戏。一个 HTML 文件：像素小岛上 20 辆车跑 22 个弯的街道赛，赛前可以下注（虚拟筹码）",
        "descriptionEn": "Harbor Lights Grand Prix is a browser game created by @Tetriss112 with Claude Fable 5.2. One HTML file: 20 pixel cars on a 22-corner street circuit, with a betting window before each race (play money).",
        "features": [
            "由 @Tetriss112 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一个 HTML 文件：像素小岛上 20 辆车跑 22 个弯的街道赛，赛前可以下注（虚拟筹码）",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Tetriss112 with Claude Fable 5.2",
            "One HTML file: 20 pixel cars on a 22-corner street circuit, with a betting window before each race (play money).",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "fighting-game-plays-on",
        "slug": "fighting-game-plays-on-phones",
        "title": "格斗游戏（手机浏览器可玩）",
        "titleEn": "Fighting game (plays on phones)",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "s_shigel"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "s_shigel"
        ],
        "rating": 4.6,
        "ratingCount": 552,
        "plays": "12.9K",
        "playsNum": 12896,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@s_shigel (Claude Fable 5.2)",
        "developerEn": "@s_shigel (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/QvSjL7Hexf3nKdUP9Zerr7",
        "originalUrl": "https://x.com/s_shigel/status/2120300080569975034",
        "githubUrl": "https://x.com/s_shigel",
        "cover": "assets/covers/fighting-game-plays-on.webp",
        "gif": "assets/gifs/fighting-game-plays-on.gif",
        "summary": "一晚上迭代出来的格斗游戏",
        "summaryEn": "A fighting game iterated overnight, playable in a mobile browser.",
        "description": "《格斗游戏（手机浏览器可玩）》是由 @s_shigel 使用 Claude Fable 5.2 制作的网页游戏。一晚上迭代出来的格斗游戏",
        "descriptionEn": "Fighting game (plays on phones) is a browser game created by @s_shigel with Claude Fable 5.2. A fighting game iterated overnight, playable in a mobile browser.",
        "features": [
            "由 @s_shigel 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一晚上迭代出来的格斗游戏",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @s_shigel with Claude Fable 5.2",
            "A fighting game iterated overnight, playable in a mobile browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "aussie-outback-4x4",
        "slug": "aussie-outback-4x4",
        "title": "Aussie Outback 4x4 澳洲越野",
        "titleEn": "Aussie Outback 4x4",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "SamGCoder"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "SamGCoder"
        ],
        "rating": 4.6,
        "ratingCount": 549,
        "plays": "12.9K",
        "playsNum": 12868,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@SamGCoder (Claude Fable 5.2)",
        "developerEn": "@SamGCoder (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://rust4x4.com/",
        "originalUrl": "https://x.com/SamGCoder/status/2121513178303811931",
        "githubUrl": "https://x.com/SamGCoder",
        "cover": "assets/covers/aussie-outback-4x4.webp",
        "gif": "assets/gifs/aussie-outback-4x4.gif",
        "summary": "作者自己的 Rust + WebGPU 引擎：泥地、涉溪、攀岩、差速锁、胎压和动态天气",
        "summaryEn": "Off-roading in the Australian bush on the author's own Rust + WebGPU engine: mud, creek crossings, rock crawling, diff locks, tyre pressure and dynamic weather.",
        "description": "《Aussie Outback 4x4 澳洲越野》是由 @SamGCoder 使用 Claude Fable 5.2 制作的网页游戏。作者自己的 Rust + WebGPU 引擎：泥地、涉溪、攀岩、差速锁、胎压和动态天气",
        "descriptionEn": "Aussie Outback 4x4 is a browser game created by @SamGCoder with Claude Fable 5.2. Off-roading in the Australian bush on the author's own Rust + WebGPU engine: mud, creek crossings, rock crawling, diff locks, tyre pressure and dynamic weather.",
        "features": [
            "由 @SamGCoder 使用 Claude Fable 5.2 打造的原生网页游戏",
            "作者自己的 Rust + WebGPU 引擎：泥地、涉溪、攀岩、差速锁、胎压和动态天气",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @SamGCoder with Claude Fable 5.2",
            "Off-roading in the Australian bush on the author's own Rust + WebGPU engine: mud, creek crossings, rock crawling, diff locks, tyre pressure and dynamic weather.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "the-vast-horizon",
        "slug": "the-vast-horizon",
        "title": "The Vast Horizon 文字冲浪",
        "titleEn": "The Vast Horizon",
        "category": "3A冒险",
        "categoryEn": "3A Adventure",
        "categoryId": "adventure",
        "tags": [
            "Claude Fable 5.2",
            "3A冒险",
            "多人联机",
            "OdinLovis"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "3A Adventure",
            "Multiplayer",
            "OdinLovis"
        ],
        "rating": 4.6,
        "ratingCount": 539,
        "plays": "12.8K",
        "playsNum": 12784,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@OdinLovis (Claude Fable 5.2)",
        "developerEn": "@OdinLovis (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://the-vast-horizon.vercel.app",
        "originalUrl": "https://x.com/OdinLovis/status/2120198469755503091",
        "githubUrl": "https://x.com/OdinLovis",
        "cover": "assets/covers/the-vast-horizon.webp",
        "gif": "assets/gifs/the-vast-horizon.gif",
        "summary": "多人在同一片湖上冲浪，输入一个词就会改变世界",
        "summaryEn": "A multiplayer surf game on a shared lake; type a word and the world changes.",
        "description": "《The Vast Horizon 文字冲浪》是由 @OdinLovis 使用 Claude Fable 5.2 制作的网页游戏。多人在同一片湖上冲浪，输入一个词就会改变世界",
        "descriptionEn": "The Vast Horizon is a browser game created by @OdinLovis with Claude Fable 5.2. A multiplayer surf game on a shared lake; type a word and the world changes.",
        "features": [
            "由 @OdinLovis 使用 Claude Fable 5.2 打造的原生网页游戏",
            "多人在同一片湖上冲浪，输入一个词就会改变世界",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @OdinLovis with Claude Fable 5.2",
            "A multiplayer surf game on a shared lake; type a word and the world changes.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "midnight-grid",
        "slug": "midnight-grid",
        "title": "Midnight Grid 午夜城市飙车",
        "titleEn": "Midnight Grid",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "开放世界",
            "mikenevermiss"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Open World",
            "mikenevermiss"
        ],
        "rating": 4.6,
        "ratingCount": 539,
        "plays": "12.8K",
        "playsNum": 12784,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-15",
        "developer": "@mikenevermiss (Claude Fable 5.2)",
        "developerEn": "@mikenevermiss (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://mikenevermiss.github.io/midnight-grid/",
        "originalUrl": "https://x.com/mikenevermiss/status/2121900977959612500",
        "githubUrl": "https://x.com/mikenevermiss",
        "cover": "assets/covers/midnight-grid.webp",
        "gif": "assets/gifs/midnight-grid.gif",
        "summary": "一句提示词做出的开放世界驾驶游戏：在城市里飙车、撞车、被警察追，车辆、建筑、贴图和音效全是代码生成",
        "summaryEn": "An open-world driving game from one prompt: race through the city, crash into traffic and get chased by the cops. Every car, building, texture and sound is generated in code.",
        "description": "《Midnight Grid 午夜城市飙车》是由 @mikenevermiss 使用 Claude Fable 5.2 制作的网页游戏。一句提示词做出的开放世界驾驶游戏：在城市里飙车、撞车、被警察追，车辆、建筑、贴图和音效全是代码生成",
        "descriptionEn": "Midnight Grid is a browser game created by @mikenevermiss with Claude Fable 5.2. An open-world driving game from one prompt: race through the city, crash into traffic and get chased by the cops. Every car, building, texture and sound is generated in code.",
        "features": [
            "由 @mikenevermiss 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一句提示词做出的开放世界驾驶游戏：在城市里飙车、撞车、被警察追，车辆、建筑、贴图和音效全是代码生成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @mikenevermiss with Claude Fable 5.2",
            "An open-world driving game from one prompt: race through the city, crash into traffic and get chased by the cops. Every car, building, texture and sound is generated in code.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "monster-math",
        "slug": "monster-math",
        "title": "Monster Math 怪兽数学",
        "titleEn": "Monster Math",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "开源",
            "AIandDesign"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Open Source",
            "AIandDesign"
        ],
        "rating": 4.6,
        "ratingCount": 539,
        "plays": "12.8K",
        "playsNum": 12784,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-16",
        "developer": "@AIandDesign (Claude Fable 5.2)",
        "developerEn": "@AIandDesign (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://monstermath.ai-created.com",
        "originalUrl": "https://x.com/AIandDesign/status/2122108555356778615",
        "githubUrl": "https://x.com/AIandDesign",
        "cover": "assets/covers/monster-math.webp",
        "gif": "assets/gifs/monster-math.gif",
        "summary": "仿宝可梦的小学 K–5 数学练习和辅导游戏，MIT 开源，可以在线玩也能本地跑",
        "summaryEn": "A Pokémon-inspired K-5 math practice and tutoring game. Open source under MIT; play it online or run it locally.",
        "description": "《Monster Math 怪兽数学》是由 @AIandDesign 使用 Claude Fable 5.2 制作的网页游戏。仿宝可梦的小学 K–5 数学练习和辅导游戏，MIT 开源，可以在线玩也能本地跑",
        "descriptionEn": "Monster Math is a browser game created by @AIandDesign with Claude Fable 5.2. A Pokémon-inspired K-5 math practice and tutoring game. Open source under MIT; play it online or run it locally.",
        "features": [
            "由 @AIandDesign 使用 Claude Fable 5.2 打造的原生网页游戏",
            "仿宝可梦的小学 K–5 数学练习和辅导游戏，MIT 开源，可以在线玩也能本地跑",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AIandDesign with Claude Fable 5.2",
            "A Pokémon-inspired K-5 math practice and tutoring game. Open source under MIT; play it online or run it locally.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "hoppy-meadow",
        "slug": "hoppy-meadow",
        "title": "Hoppy Meadow 跳跳草地",
        "titleEn": "Hoppy Meadow",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "0xChuckstock"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "0xChuckstock"
        ],
        "rating": 4.6,
        "ratingCount": 533,
        "plays": "12.7K",
        "playsNum": 12728,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@0xChuckstock (Claude Fable 5.2)",
        "developerEn": "@0xChuckstock (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://remix.gg/g/hoppy-meadow",
        "originalUrl": "https://x.com/0xChuckstock/status/2120620907865473448",
        "githubUrl": "https://x.com/0xChuckstock",
        "cover": "assets/covers/hoppy-meadow.webp",
        "gif": "assets/gifs/hoppy-meadow.gif",
        "summary": "看起来是普通平台跳跃，到旗杆之后才有反转",
        "summaryEn": "Looks like a simple platformer until you reach the flagpole.",
        "description": "《Hoppy Meadow 跳跳草地》是由 @0xChuckstock 使用 Claude Fable 5.2 制作的网页游戏。看起来是普通平台跳跃，到旗杆之后才有反转",
        "descriptionEn": "Hoppy Meadow is a browser game created by @0xChuckstock with Claude Fable 5.2. Looks like a simple platformer until you reach the flagpole.",
        "features": [
            "由 @0xChuckstock 使用 Claude Fable 5.2 打造的原生网页游戏",
            "看起来是普通平台跳跃，到旗杆之后才有反转",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @0xChuckstock with Claude Fable 5.2",
            "Looks like a simple platformer until you reach the flagpole.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "brix-84",
        "slug": "brix-84",
        "title": "BRIX '84 打砖块",
        "titleEn": "BRIX '84",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "0xChuckstock"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "0xChuckstock"
        ],
        "rating": 4.6,
        "ratingCount": 533,
        "plays": "12.7K",
        "playsNum": 12728,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@0xChuckstock (Claude Fable 5.2)",
        "developerEn": "@0xChuckstock (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://remix.gg/g/brix-84",
        "originalUrl": "https://x.com/0xChuckstock/status/2120896397839126579",
        "githubUrl": "https://x.com/0xChuckstock",
        "cover": "assets/covers/brix-84.webp",
        "gif": "assets/gifs/brix-84.gif",
        "summary": "看似普通打砖块，吃到第二个道具后画风突变",
        "summaryEn": "Block breaker that gets wild after the second power-up.",
        "description": "《BRIX '84 打砖块》是由 @0xChuckstock 使用 Claude Fable 5.2 制作的网页游戏。看似普通打砖块，吃到第二个道具后画风突变",
        "descriptionEn": "BRIX '84 is a browser game created by @0xChuckstock with Claude Fable 5.2. Block breaker that gets wild after the second power-up.",
        "features": [
            "由 @0xChuckstock 使用 Claude Fable 5.2 打造的原生网页游戏",
            "看似普通打砖块，吃到第二个道具后画风突变",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @0xChuckstock with Claude Fable 5.2",
            "Block breaker that gets wild after the second power-up.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "shark-riders",
        "slug": "shark-riders",
        "title": "Shark Riders 骑鲨鱼射击",
        "titleEn": "Shark Riders",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "Pumpnasterr"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "Pumpnasterr"
        ],
        "rating": 4.6,
        "ratingCount": 530,
        "plays": "12.7K",
        "playsNum": 12700,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-23",
        "developer": "@Pumpnasterr (Claude Fable 5.2)",
        "developerEn": "@Pumpnasterr (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@abbidabbi/shark-riders",
        "originalUrl": "https://x.com/Pumpnasterr/status/2124565052766216236",
        "githubUrl": "https://x.com/Pumpnasterr",
        "cover": "assets/covers/shark-riders.webp",
        "gif": "assets/gifs/shark-riders.gif",
        "summary": "骑着大白鲨的第一人称射击：在鲨鱼背上开枪、撕咬、用鱼叉拖人，还能潜下水躲起来",
        "summaryEn": "A first-person shooter where you ride a great white: shoot from its back, bite, harpoon enemies and dive to hide. Runs in the browser.",
        "description": "《Shark Riders 骑鲨鱼射击》是由 @Pumpnasterr 使用 Claude Fable 5.2 制作的网页游戏。骑着大白鲨的第一人称射击：在鲨鱼背上开枪、撕咬、用鱼叉拖人，还能潜下水躲起来",
        "descriptionEn": "Shark Riders is a browser game created by @Pumpnasterr with Claude Fable 5.2. A first-person shooter where you ride a great white: shoot from its back, bite, harpoon enemies and dive to hide. Runs in the browser.",
        "features": [
            "由 @Pumpnasterr 使用 Claude Fable 5.2 打造的原生网页游戏",
            "骑着大白鲨的第一人称射击：在鲨鱼背上开枪、撕咬、用鱼叉拖人，还能潜下水躲起来",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Pumpnasterr with Claude Fable 5.2",
            "A first-person shooter where you ride a great white: shoot from its back, bite, harpoon enemies and dive to hide. Runs in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "open-world-kart-adventure",
        "slug": "open-world-kart-adventure",
        "title": "开放世界冒险卡丁车",
        "titleEn": "Open-world kart adventure",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "开放世界",
            "一次成型",
            "realWeZZard"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Open World",
            "One-Shot",
            "realWeZZard"
        ],
        "rating": 4.6,
        "ratingCount": 523,
        "plays": "12.6K",
        "playsNum": 12644,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@realWeZZard (Claude Fable 5.2)",
        "developerEn": "@realWeZZard (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://claude.ai/artifact/FpdQ81sJs1KiV1a6JCY4jj",
        "originalUrl": "https://x.com/realWeZZard/status/2120379500492185939",
        "githubUrl": "https://x.com/realWeZZard",
        "cover": "assets/covers/open-world-kart-adventure.webp",
        "gif": "assets/gifs/open-world-kart-adventure.gif",
        "summary": "一次生成，耗时三小时；主线半小时可以通关",
        "summaryEn": "One-shot in three hours; the main quest takes about half an hour.",
        "description": "《开放世界冒险卡丁车》是由 @realWeZZard 使用 Claude Fable 5.2 制作的网页游戏。一次生成，耗时三小时；主线半小时可以通关",
        "descriptionEn": "Open-world kart adventure is a browser game created by @realWeZZard with Claude Fable 5.2. One-shot in three hours; the main quest takes about half an hour.",
        "features": [
            "由 @realWeZZard 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一次生成，耗时三小时；主线半小时可以通关",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @realWeZZard with Claude Fable 5.2",
            "One-shot in three hours; the main quest takes about half an hour.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "babushka-an-mmo-shooter",
        "slug": "babushka-an-mmo-shooter-in-a-frozen-city",
        "title": "Babushka 冰封城市里的 MMO 射击游戏",
        "titleEn": "Babushka — an MMO shooter in a frozen city",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "MMO",
            "BabushkaEnjoyer"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "MMO",
            "BabushkaEnjoyer"
        ],
        "rating": 4.6,
        "ratingCount": 520,
        "plays": "12.6K",
        "playsNum": 12616,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-08",
        "developer": "@BabushkaEnjoyer (Claude Fable 5.2)",
        "developerEn": "@BabushkaEnjoyer (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.spawn.co/@babushkaenjoyer/babushka",
        "originalUrl": "https://x.com/BabushkaEnjoyer/status/2129846068888179027",
        "githubUrl": "https://x.com/BabushkaEnjoyer",
        "cover": "assets/covers/babushka-an-mmo-shooter.webp",
        "gif": "assets/gifs/babushka-an-mmo-shooter.gif",
        "summary": "作者为这个世界写过几部小说，现在用 Claude Fable 5.2 在 Spawn 上把它做成 MMO 射击游戏：坐地铁、偷自行车、接任务，黑狼来了就跑",
        "summaryEn": "The author wrote whole novels set in this world and is now building it on Spawn with Claude Fable 5.2: ride the metro, steal a bike, take quests, and run when the Black Wolves come.",
        "description": "《Babushka 冰封城市里的 MMO 射击游戏》是由 @BabushkaEnjoyer 使用 Claude Fable 5.2 制作的网页游戏。作者为这个世界写过几部小说，现在用 Claude Fable 5.2 在 Spawn 上把它做成 MMO 射击游戏：坐地铁、偷自行车、接任务，黑狼来了就跑",
        "descriptionEn": "Babushka — an MMO shooter in a frozen city is a browser game created by @BabushkaEnjoyer with Claude Fable 5.2. The author wrote whole novels set in this world and is now building it on Spawn with Claude Fable 5.2: ride the metro, steal a bike, take quests, and run when the Black Wolves come.",
        "features": [
            "由 @BabushkaEnjoyer 使用 Claude Fable 5.2 打造的原生网页游戏",
            "作者为这个世界写过几部小说，现在用 Claude Fable 5.2 在 Spawn 上把它做成 MMO 射击游戏：坐地铁、偷自行车、接任务，黑狼来了就跑",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @BabushkaEnjoyer with Claude Fable 5.2",
            "The author wrote whole novels set in this world and is now building it on Spawn with Claude Fable 5.2: ride the metro, steal a bike, take quests, and run when the Black Wolves come.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "giant-leap",
        "slug": "giant-leap",
        "title": "Giant Leap 从月球跳回地球",
        "titleEn": "Giant Leap",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "handsher_NGU"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "handsher_NGU"
        ],
        "rating": 4.6,
        "ratingCount": 517,
        "plays": "12.6K",
        "playsNum": 12588,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@handsher_NGU (Claude Fable 5.2)",
        "developerEn": "@handsher_NGU (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://giant-leap.vercel.app",
        "originalUrl": "https://x.com/handsher_NGU/status/2120287667141374212",
        "githubUrl": "https://x.com/handsher_NGU",
        "cover": "assets/covers/giant-leap.webp",
        "gif": "assets/gifs/giant-leap.gif",
        "summary": "只需要跳",
        "summaryEn": "Jump from the Moon to the Earth. You just jump.",
        "description": "《Giant Leap 从月球跳回地球》是由 @handsher_NGU 使用 Claude Fable 5.2 制作的网页游戏。只需要跳",
        "descriptionEn": "Giant Leap is a browser game created by @handsher_NGU with Claude Fable 5.2. Jump from the Moon to the Earth. You just jump.",
        "features": [
            "由 @handsher_NGU 使用 Claude Fable 5.2 打造的原生网页游戏",
            "只需要跳",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @handsher_NGU with Claude Fable 5.2",
            "Jump from the Moon to the Earth. You just jump.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "cozy-bakery",
        "slug": "cozy-bakery",
        "title": "Cozy Bakery 葡萄牙合作厨房",
        "titleEn": "Cozy Bakery",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "goncalo_canhoto"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "goncalo_canhoto"
        ],
        "rating": 4.6,
        "ratingCount": 514,
        "plays": "12.6K",
        "playsNum": 12560,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@goncalo_canhoto (Claude Fable 5.2)",
        "developerEn": "@goncalo_canhoto (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://cozybakery.vercel.app",
        "originalUrl": "https://x.com/goncalo_canhoto/status/2120530199649432063",
        "githubUrl": "https://x.com/goncalo_canhoto",
        "cover": "assets/covers/cozy-bakery.webp",
        "gif": "assets/gifs/cozy-bakery.gif",
        "summary": "类似 Overcooked 的多人做饭游戏，做蛋挞和 francesinha，1–4 人，手机也能玩",
        "summaryEn": "An Overcooked-style co-op cooking game around Portugal, 1 to 4 players, works on mobile.",
        "description": "《Cozy Bakery 葡萄牙合作厨房》是由 @goncalo_canhoto 使用 Claude Fable 5.2 制作的网页游戏。类似 Overcooked 的多人做饭游戏，做蛋挞和 francesinha，1–4 人，手机也能玩",
        "descriptionEn": "Cozy Bakery is a browser game created by @goncalo_canhoto with Claude Fable 5.2. An Overcooked-style co-op cooking game around Portugal, 1 to 4 players, works on mobile.",
        "features": [
            "由 @goncalo_canhoto 使用 Claude Fable 5.2 打造的原生网页游戏",
            "类似 Overcooked 的多人做饭游戏，做蛋挞和 francesinha，1–4 人，手机也能玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @goncalo_canhoto with Claude Fable 5.2",
            "An Overcooked-style co-op cooking game around Portugal, 1 to 4 players, works on mobile.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "nightclub-drift-speed",
        "slug": "nightclub-drift-speed",
        "title": "NightClub: Drift & Speed 夜店漂移",
        "titleEn": "NightClub: Drift & Speed",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "漂移",
            "Story91_"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Drift",
            "Story91_"
        ],
        "rating": 4.6,
        "ratingCount": 514,
        "plays": "12.6K",
        "playsNum": 12560,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@Story91_ (Claude Fable 5.2)",
        "developerEn": "@Story91_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.nightclub-driftspeed.xyz/",
        "originalUrl": "https://x.com/Story91_/status/2121016763190059194",
        "githubUrl": "https://x.com/Story91_",
        "cover": "assets/covers/nightclub-drift-speed.webp",
        "gif": "assets/gifs/nightclub-drift-speed.gif",
        "summary": "浏览器里的漂移赛车，带全球排行榜，72 小时从空文件夹做出来",
        "summaryEn": "A browser drift racing game with a worldwide leaderboard, built from an empty folder in 72 hours.",
        "description": "《NightClub: Drift & Speed 夜店漂移》是由 @Story91_ 使用 Claude Fable 5.2 制作的网页游戏。浏览器里的漂移赛车，带全球排行榜，72 小时从空文件夹做出来",
        "descriptionEn": "NightClub: Drift & Speed is a browser game created by @Story91_ with Claude Fable 5.2. A browser drift racing game with a worldwide leaderboard, built from an empty folder in 72 hours.",
        "features": [
            "由 @Story91_ 使用 Claude Fable 5.2 打造的原生网页游戏",
            "浏览器里的漂移赛车，带全球排行榜，72 小时从空文件夹做出来",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Story91_ with Claude Fable 5.2",
            "A browser drift racing game with a worldwide leaderboard, built from an empty folder in 72 hours.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "irondusk-yard-7",
        "slug": "irondusk-yard-7",
        "title": "IRONDUSK — Yard 7 射击关卡",
        "titleEn": "IRONDUSK — Yard 7",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "3D",
            "vista8"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "3D",
            "vista8"
        ],
        "rating": 4.6,
        "ratingCount": 514,
        "plays": "12.6K",
        "playsNum": 12560,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-12",
        "developer": "@vista8 (Claude Fable 5.2)",
        "developerEn": "@vista8 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://qiaomu.t5t6.com/irondusk-yard-7/",
        "originalUrl": "https://x.com/vista8/status/2120383046239285264",
        "githubUrl": "https://x.com/vista8",
        "cover": "assets/covers/irondusk-yard-7.webp",
        "gif": "assets/gifs/irondusk-yard-7.gif",
        "summary": "一条提示词要一个 3A 画风的小关卡；另一条做了支持 AI 和双人对战的 3D 打砖块",
        "summaryEn": "One prompt asking for a tiny FPS level that can keep up with AAA visuals. A second prompt made a 3D brick breaker with AI and two-player modes.",
        "description": "《IRONDUSK — Yard 7 射击关卡》是由 @vista8 使用 Claude Fable 5.2 制作的网页游戏。一条提示词要一个 3A 画风的小关卡；另一条做了支持 AI 和双人对战的 3D 打砖块",
        "descriptionEn": "IRONDUSK — Yard 7 is a browser game created by @vista8 with Claude Fable 5.2. One prompt asking for a tiny FPS level that can keep up with AAA visuals. A second prompt made a 3D brick breaker with AI and two-player modes.",
        "features": [
            "由 @vista8 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一条提示词要一个 3A 画风的小关卡；另一条做了支持 AI 和双人对战的 3D 打砖块",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @vista8 with Claude Fable 5.2",
            "One prompt asking for a tiny FPS level that can keep up with AAA visuals. A second prompt made a 3D brick breaker with AI and two-player modes.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "pattinson-verse",
        "slug": "pattinson-verse",
        "title": "Pattinson-Verse 罗伯特·帕丁森全角色闯关",
        "titleEn": "Pattinson-Verse",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "noclipepe"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "noclipepe"
        ],
        "rating": 4.6,
        "ratingCount": 504,
        "plays": "12.5K",
        "playsNum": 12476,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-22",
        "developer": "@noclipepe (Claude Fable 5.2)",
        "developerEn": "@noclipepe (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://noclipepe.pages.dev/pattinson-verse/",
        "originalUrl": "https://x.com/noclipepe/status/2124204825294295250",
        "githubUrl": "https://x.com/noclipepe",
        "cover": "assets/covers/pattinson-verse.webp",
        "gif": "assets/gifs/pattinson-verse.gif",
        "summary": "把罗伯特·帕丁森演过的角色串成一个街机清版游戏：邦德、蝙蝠侠、霍格沃茨、暮光之城、沙丘；GPT-6.2 Astra 和 Fable 5.2 一起做的",
        "summaryEn": "An arcade brawler that puts Robert Pattinson's roles in one game: James Bond, Batman, Hogwarts, Twilight and Dune. Built with GPT-6.2 Astra and Fable 5.2.",
        "description": "《Pattinson-Verse 罗伯特·帕丁森全角色闯关》是由 @noclipepe 使用 Claude Fable 5.2 制作的网页游戏。把罗伯特·帕丁森演过的角色串成一个街机清版游戏：邦德、蝙蝠侠、霍格沃茨、暮光之城、沙丘；GPT-6.2 Astra 和 Fable 5.2 一起做的",
        "descriptionEn": "Pattinson-Verse is a browser game created by @noclipepe with Claude Fable 5.2. An arcade brawler that puts Robert Pattinson's roles in one game: James Bond, Batman, Hogwarts, Twilight and Dune. Built with GPT-6.2 Astra and Fable 5.2.",
        "features": [
            "由 @noclipepe 使用 Claude Fable 5.2 打造的原生网页游戏",
            "把罗伯特·帕丁森演过的角色串成一个街机清版游戏：邦德、蝙蝠侠、霍格沃茨、暮光之城、沙丘；GPT-6.2 Astra 和 Fable 5.2 一起做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @noclipepe with Claude Fable 5.2",
            "An arcade brawler that puts Robert Pattinson's roles in one game: James Bond, Batman, Hogwarts, Twilight and Dune. Built with GPT-6.2 Astra and Fable 5.2.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "poke-dodge",
        "slug": "poke-dodge",
        "title": "Poke Dodge 宝可梦躲避球",
        "titleEn": "Poke Dodge",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "crtvTeknologist"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "crtvTeknologist"
        ],
        "rating": 4.6,
        "ratingCount": 501,
        "plays": "12.4K",
        "playsNum": 12448,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@crtvTeknologist (Claude Fable 5.2)",
        "developerEn": "@crtvTeknologist (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://poke-jam.vercel.app",
        "originalUrl": "https://x.com/crtvTeknologist/status/2121319366830809285",
        "githubUrl": "https://x.com/crtvTeknologist",
        "cover": "assets/covers/poke-dodge.webp",
        "gif": "assets/gifs/poke-dodge.gif",
        "summary": "2v2 宝可梦 × 躲避球，带 NBA Jam 味道；有道馆天梯、属性克制和携带道具",
        "summaryEn": "A 2v2 Pokemon x dodgeball mashup with NBA Jam flavor: gym ladder, type matchups and held items, on a Three.js stage.",
        "description": "《Poke Dodge 宝可梦躲避球》是由 @crtvTeknologist 使用 Claude Fable 5.2 制作的网页游戏。2v2 宝可梦 × 躲避球，带 NBA Jam 味道；有道馆天梯、属性克制和携带道具",
        "descriptionEn": "Poke Dodge is a browser game created by @crtvTeknologist with Claude Fable 5.2. A 2v2 Pokemon x dodgeball mashup with NBA Jam flavor: gym ladder, type matchups and held items, on a Three.js stage.",
        "features": [
            "由 @crtvTeknologist 使用 Claude Fable 5.2 打造的原生网页游戏",
            "2v2 宝可梦 × 躲避球，带 NBA Jam 味道；有道馆天梯、属性克制和携带道具",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @crtvTeknologist with Claude Fable 5.2",
            "A 2v2 Pokemon x dodgeball mashup with NBA Jam flavor: gym ladder, type matchups and held items, on a Three.js stage.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "paperwing-a-paper-airplane",
        "slug": "paperwing-a-paper-airplane-arcade-game",
        "title": "Paperwing 纸飞机飞行游戏",
        "titleEn": "Paperwing — a paper airplane arcade game",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "trevin"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "trevin"
        ],
        "rating": 4.6,
        "ratingCount": 498,
        "plays": "12.4K",
        "playsNum": 12420,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@trevin (Claude Fable 5.2)",
        "developerEn": "@trevin (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://demos.trev.in/games/paperwing",
        "originalUrl": "https://x.com/trevin/status/2126817332450427105",
        "githubUrl": "https://x.com/trevin",
        "cover": "assets/covers/paperwing-a-paper-airplane.webp",
        "gif": "assets/gifs/paperwing-a-paper-airplane.gif",
        "summary": "纸艺风格的纸飞机飞行街机游戏，three.js 加 Papercraft Skill，用 Neon 和 Fable 5.2 一步步迭代；可以添加到主屏幕离线玩",
        "summaryEn": "A papercraft-style paper airplane flying game built with three.js and the Papercraft skill, iterated with Neon and Fable 5.2. It installs as a PWA and works offline.",
        "description": "《Paperwing 纸飞机飞行游戏》是由 @trevin 使用 Claude Fable 5.2 制作的网页游戏。纸艺风格的纸飞机飞行街机游戏，three.js 加 Papercraft Skill，用 Neon 和 Fable 5.2 一步步迭代；可以添加到主屏幕离线玩",
        "descriptionEn": "Paperwing — a paper airplane arcade game is a browser game created by @trevin with Claude Fable 5.2. A papercraft-style paper airplane flying game built with three.js and the Papercraft skill, iterated with Neon and Fable 5.2. It installs as a PWA and works offline.",
        "features": [
            "由 @trevin 使用 Claude Fable 5.2 打造的原生网页游戏",
            "纸艺风格的纸飞机飞行街机游戏，three.js 加 Papercraft Skill，用 Neon 和 Fable 5.2 一步步迭代；可以添加到主屏幕离线玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @trevin with Claude Fable 5.2",
            "A papercraft-style paper airplane flying game built with three.js and the Papercraft skill, iterated with Neon and Fable 5.2. It installs as a PWA and works offline.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "dead-summer-an-open",
        "slug": "dead-summer-an-open-world-zombie-game",
        "title": "DEAD SUMMER 开放世界丧尸游戏",
        "titleEn": "DEAD SUMMER — an open-world zombie game",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "开放世界",
            "丧尸",
            "Tetriss112"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Open World",
            "Zombie",
            "Tetriss112"
        ],
        "rating": 4.6,
        "ratingCount": 498,
        "plays": "12.4K",
        "playsNum": 12420,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-30",
        "developer": "@Tetriss112 (Claude Fable 5.2)",
        "developerEn": "@Tetriss112 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://tetriss22.github.io/dead-summer/",
        "originalUrl": "https://x.com/Tetriss112/status/2127141789907943831",
        "githubUrl": "https://github.com/Tetriss22/dead-summer",
        "cover": "assets/covers/dead-summer-an-open.webp",
        "gif": "assets/gifs/dead-summer-an-open.gif",
        "summary": "3 小时做出的浏览器丧尸游戏：加油站、商店、药店、地铁和麦田组成的开放世界，进屋屋顶会掀开，有昼夜和下雨，头灯耗电池，还能开皮卡撞丧尸；早期测试版",
        "summaryEn": "A browser zombie game made in 3 hours: an open world with a gas station, store, pharmacy, subway and wheat fields, roofs that lift off when you enter, a day/night cycle, a battery-hungry headlamp and a drivable pickup. Early test build.",
        "description": "《DEAD SUMMER 开放世界丧尸游戏》是由 @Tetriss112 使用 Claude Fable 5.2 制作的网页游戏。3 小时做出的浏览器丧尸游戏：加油站、商店、药店、地铁和麦田组成的开放世界，进屋屋顶会掀开，有昼夜和下雨，头灯耗电池，还能开皮卡撞丧尸；早期测试版",
        "descriptionEn": "DEAD SUMMER — an open-world zombie game is a browser game created by @Tetriss112 with Claude Fable 5.2. A browser zombie game made in 3 hours: an open world with a gas station, store, pharmacy, subway and wheat fields, roofs that lift off when you enter, a day/night cycle, a battery-hungry headlamp and a drivable pickup. Early test build.",
        "features": [
            "由 @Tetriss112 使用 Claude Fable 5.2 打造的原生网页游戏",
            "3 小时做出的浏览器丧尸游戏：加油站、商店、药店、地铁和麦田组成的开放世界，进屋屋顶会掀开，有昼夜和下雨，头灯耗电池，还能开皮卡撞丧尸；早期测试版",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Tetriss112 with Claude Fable 5.2",
            "A browser zombie game made in 3 hours: an open world with a gas station, store, pharmacy, subway and wheat fields, roofs that lift off when you enter, a day/night cycle, a battery-hungry headlamp and a drivable pickup. Early test build.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "summer-rewritten-a-pixel",
        "slug": "summer-rewritten-a-pixel-art-anime-visual-novel",
        "title": "SUMMER, REWRITTEN 像素风动漫视觉小说",
        "titleEn": "SUMMER, REWRITTEN — a pixel-art anime visual novel",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "像素风",
            "cryptowluha"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Pixel Art",
            "cryptowluha"
        ],
        "rating": 4.6,
        "ratingCount": 498,
        "plays": "12.4K",
        "playsNum": 12420,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-04",
        "developer": "@cryptowluha (Claude Fable 5.2)",
        "developerEn": "@cryptowluha (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://cryptowluha.github.io/summer-rewritten/",
        "originalUrl": "https://x.com/cryptowluha/status/2128612954425942030",
        "githubUrl": "https://github.com/cryptowluha/summer-rewritten",
        "cover": "assets/covers/summer-rewritten-a-pixel.webp",
        "gif": "assets/gifs/summer-rewritten-a-pixel.gif",
        "summary": "一部小小的像素风动漫视觉小说，照着 Pinterest 找的参考图，15 分钟用 Fable 5.2 从零写代码做出来，浏览器里能玩",
        "summaryEn": "A tiny pixel-art anime visual novel built from scratch in code in about 15 minutes with Fable 5.2, using Pinterest references. Playable in the browser.",
        "description": "《SUMMER, REWRITTEN 像素风动漫视觉小说》是由 @cryptowluha 使用 Claude Fable 5.2 制作的网页游戏。一部小小的像素风动漫视觉小说，照着 Pinterest 找的参考图，15 分钟用 Fable 5.2 从零写代码做出来，浏览器里能玩",
        "descriptionEn": "SUMMER, REWRITTEN — a pixel-art anime visual novel is a browser game created by @cryptowluha with Claude Fable 5.2. A tiny pixel-art anime visual novel built from scratch in code in about 15 minutes with Fable 5.2, using Pinterest references. Playable in the browser.",
        "features": [
            "由 @cryptowluha 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一部小小的像素风动漫视觉小说，照着 Pinterest 找的参考图，15 分钟用 Fable 5.2 从零写代码做出来，浏览器里能玩",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @cryptowluha with Claude Fable 5.2",
            "A tiny pixel-art anime visual novel built from scratch in code in about 15 minutes with Fable 5.2, using Pinterest references. Playable in the browser.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "maple-run",
        "slug": "maple-run",
        "title": "Maple Run 枫叶跑酷",
        "titleEn": "Maple Run",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "开源",
            "nan_in_space"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Open Source",
            "nan_in_space"
        ],
        "rating": 4.6,
        "ratingCount": 494,
        "plays": "12.4K",
        "playsNum": 12392,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-24",
        "developer": "@nan_in_space (Claude Fable 5.2)",
        "developerEn": "@nan_in_space (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://maple-run-fable.vercel.app",
        "originalUrl": "https://x.com/nan_in_space/status/2125041219244015900",
        "githubUrl": "https://github.com/nanha0130/maple-run-fable",
        "cover": "assets/covers/maple-run.webp",
        "gif": "assets/gifs/maple-run.gif",
        "summary": "地铁跑酷式的跑酷游戏，用 Fable 5.2 重做并开源；上传任意角色图片就能用它来跑，角色是 Viggle PINOC 从单张图生成的带骨骼高斯泼溅",
        "summaryEn": "A Subway Surfers-style runner rebuilt with Fable 5.2 and open sourced. Upload any character image and play as that character; characters are rigged Gaussian splats made from one image with Viggle PINOC.",
        "description": "《Maple Run 枫叶跑酷》是由 @nan_in_space 使用 Claude Fable 5.2 制作的网页游戏。地铁跑酷式的跑酷游戏，用 Fable 5.2 重做并开源；上传任意角色图片就能用它来跑，角色是 Viggle PINOC 从单张图生成的带骨骼高斯泼溅",
        "descriptionEn": "Maple Run is a browser game created by @nan_in_space with Claude Fable 5.2. A Subway Surfers-style runner rebuilt with Fable 5.2 and open sourced. Upload any character image and play as that character; characters are rigged Gaussian splats made from one image with Viggle PINOC.",
        "features": [
            "由 @nan_in_space 使用 Claude Fable 5.2 打造的原生网页游戏",
            "地铁跑酷式的跑酷游戏，用 Fable 5.2 重做并开源；上传任意角色图片就能用它来跑，角色是 Viggle PINOC 从单张图生成的带骨骼高斯泼溅",
            "浏览器即开即玩，无需安装插件或客户端",
            "提供完整开源代码仓库，可学习与二次创作"
        ],
        "featuresEn": [
            "Browser-native game crafted by @nan_in_space with Claude Fable 5.2",
            "A Subway Surfers-style runner rebuilt with Fable 5.2 and open sourced. Upload any character image and play as that character; characters are rigged Gaussian splats made from one image with Viggle PINOC.",
            "Instant play directly in the browser with zero downloads",
            "Open-source repository available for inspection and remixing"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "ignition-fighting-game",
        "slug": "ignition-fighting-game",
        "title": "IGNITION 零界 格斗游戏",
        "titleEn": "IGNITION fighting game",
        "category": "动作射击",
        "categoryEn": "Action & Shooting",
        "categoryId": "action",
        "tags": [
            "Claude Fable 5.2",
            "动作射击",
            "s_shigel"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Action & Shooting",
            "s_shigel"
        ],
        "rating": 4.6,
        "ratingCount": 491,
        "plays": "12.4K",
        "playsNum": 12364,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@s_shigel (Claude Fable 5.2)",
        "developerEn": "@s_shigel (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://fighting-game-ignition.saito-931.workers.dev",
        "originalUrl": "https://x.com/s_shigel/status/2120895161890914336",
        "githubUrl": "https://x.com/s_shigel",
        "cover": "assets/covers/ignition-fighting-game.webp",
        "gif": "assets/gifs/ignition-fighting-game.gif",
        "summary": "2D 格斗游戏，带生成的语音和音效，能存对战记录和回放",
        "summaryEn": "A 2D fighting game with generated voices and sound, play logs and replays.",
        "description": "《IGNITION 零界 格斗游戏》是由 @s_shigel 使用 Claude Fable 5.2 制作的网页游戏。2D 格斗游戏，带生成的语音和音效，能存对战记录和回放",
        "descriptionEn": "IGNITION fighting game is a browser game created by @s_shigel with Claude Fable 5.2. A 2D fighting game with generated voices and sound, play logs and replays.",
        "features": [
            "由 @s_shigel 使用 Claude Fable 5.2 打造的原生网页游戏",
            "2D 格斗游戏，带生成的语音和音效，能存对战记录和回放",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @s_shigel with Claude Fable 5.2",
            "A 2D fighting game with generated voices and sound, play logs and replays.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "角色移动",
                "actionEn": "Move"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "瞄准与攻击射击",
                "actionEn": "Aim & Fire"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 闪避",
                "actionEn": "Jump / Dodge"
            }
        ]
    },
    {
        "id": "last-light-a-godot",
        "slug": "last-light-a-godot-game-in-a-single",
        "title": "Last Light 单个 HTML 文件里的 Godot 灯塔游戏",
        "titleEn": "Last Light — a Godot game in a single HTML file",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "WebGL",
            "单文件HTML",
            "davidpwalter"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "WebGL",
            "Single HTML",
            "davidpwalter"
        ],
        "rating": 4.6,
        "ratingCount": 491,
        "plays": "12.4K",
        "playsNum": 12364,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-03",
        "developer": "@davidpwalter (Claude Fable 5.2)",
        "developerEn": "@davidpwalter (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://shinygen.ai/godot_html/lighthouse_storm.html",
        "originalUrl": "https://x.com/davidpwalter/status/2127466185021411421",
        "githubUrl": "https://x.com/davidpwalter",
        "cover": "assets/covers/last-light-a-godot.webp",
        "gif": "assets/gifs/last-light-a-godot.gif",
        "summary": "Godot 游戏塞进一个 HTML 文件：WebGPU 渲染、WebGL 兜底，约 10MB 下载，gdscript 直接写在页面里；约 1300 行的 HTML 由 Fable 5.2 写成",
        "summaryEn": "A Godot game packed into one HTML file: WebGPU rendering with a WebGL fallback, about a 10MB download, with the gdscript written right in the page. Fable 5.2 wrote the roughly 1,300-line file.",
        "description": "《Last Light 单个 HTML 文件里的 Godot 灯塔游戏》是由 @davidpwalter 使用 Claude Fable 5.2 制作的网页游戏。Godot 游戏塞进一个 HTML 文件：WebGPU 渲染、WebGL 兜底，约 10MB 下载，gdscript 直接写在页面里；约 1300 行的 HTML 由 Fable 5.2 写成",
        "descriptionEn": "Last Light — a Godot game in a single HTML file is a browser game created by @davidpwalter with Claude Fable 5.2. A Godot game packed into one HTML file: WebGPU rendering with a WebGL fallback, about a 10MB download, with the gdscript written right in the page. Fable 5.2 wrote the roughly 1,300-line file.",
        "features": [
            "由 @davidpwalter 使用 Claude Fable 5.2 打造的原生网页游戏",
            "Godot 游戏塞进一个 HTML 文件：WebGPU 渲染、WebGL 兜底，约 10MB 下载，gdscript 直接写在页面里；约 1300 行的 HTML 由 Fable 5.2 写成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @davidpwalter with Claude Fable 5.2",
            "A Godot game packed into one HTML file: WebGPU rendering with a WebGL fallback, about a 10MB download, with the gdscript written right in the page. Fable 5.2 wrote the roughly 1,300-line file.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "reef-dive",
        "slug": "reef-dive",
        "title": "Reef Dive 珊瑚潜水",
        "titleEn": "Reef Dive",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "Three.js",
            "boona11"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "Three.js",
            "boona11"
        ],
        "rating": 4.6,
        "ratingCount": 485,
        "plays": "12.3K",
        "playsNum": 12308,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@boona11 (Claude Fable 5.2)",
        "developerEn": "@boona11 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://wavedash.com/games/reef-dive",
        "originalUrl": "https://x.com/boona11/status/2120886837422195123",
        "githubUrl": "https://x.com/boona11",
        "cover": "assets/covers/reef-dive.webp",
        "gif": "assets/gifs/reef-dive.gif",
        "summary": "作者把十月做的 three.js 潜水游戏交给 Fable 5.2 改了一天，画面大升级",
        "summaryEn": "A three.js diving game the author handed to Fable 5.2 for one day to make it feel like a much bigger game.",
        "description": "《Reef Dive 珊瑚潜水》是由 @boona11 使用 Claude Fable 5.2 制作的网页游戏。作者把十月做的 three.js 潜水游戏交给 Fable 5.2 改了一天，画面大升级",
        "descriptionEn": "Reef Dive is a browser game created by @boona11 with Claude Fable 5.2. A three.js diving game the author handed to Fable 5.2 for one day to make it feel like a much bigger game.",
        "features": [
            "由 @boona11 使用 Claude Fable 5.2 打造的原生网页游戏",
            "作者把十月做的 three.js 潜水游戏交给 Fable 5.2 改了一天，画面大升级",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @boona11 with Claude Fable 5.2",
            "A three.js diving game the author handed to Fable 5.2 for one day to make it feel like a much bigger game.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "snow-realm-a-3d",
        "slug": "snow-realm-a-3d-christmas-town",
        "title": "雪境 Snow Realm 3D 圣诞小镇",
        "titleEn": "Snow Realm — a 3D Christmas town",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "3D",
            "yanchuanlab"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "3D",
            "yanchuanlab"
        ],
        "rating": 4.6,
        "ratingCount": 485,
        "plays": "12.3K",
        "playsNum": 12308,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-08",
        "developer": "@yanchuanlab (Claude Fable 5.2)",
        "developerEn": "@yanchuanlab (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://snowrealm.yivano.com",
        "originalUrl": "https://x.com/yanchuanlab/status/2129932310640574687",
        "githubUrl": "https://x.com/yanchuanlab",
        "cover": "assets/covers/snow-realm-a-3d.webp",
        "gif": "assets/gifs/snow-realm-a-3d.gif",
        "summary": "坐麋鹿雪橇飞过极光下的雪谷和冰灯园，看烟花秀，再写一句话放成烟花发给朋友；用 Fable 5.2 和 Gemini Neon 做了 12 天",
        "summaryEn": "Fly a reindeer sleigh through a snowy valley under the aurora, watch a fireworks show, and send a wish as fireworks to a friend. Built in 12 days with Fable 5.2 and Gemini Neon.",
        "description": "《雪境 Snow Realm 3D 圣诞小镇》是由 @yanchuanlab 使用 Claude Fable 5.2 制作的网页游戏。坐麋鹿雪橇飞过极光下的雪谷和冰灯园，看烟花秀，再写一句话放成烟花发给朋友；用 Fable 5.2 和 Gemini Neon 做了 12 天",
        "descriptionEn": "Snow Realm — a 3D Christmas town is a browser game created by @yanchuanlab with Claude Fable 5.2. Fly a reindeer sleigh through a snowy valley under the aurora, watch a fireworks show, and send a wish as fireworks to a friend. Built in 12 days with Fable 5.2 and Gemini Neon.",
        "features": [
            "由 @yanchuanlab 使用 Claude Fable 5.2 打造的原生网页游戏",
            "坐麋鹿雪橇飞过极光下的雪谷和冰灯园，看烟花秀，再写一句话放成烟花发给朋友；用 Fable 5.2 和 Gemini Neon 做了 12 天",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @yanchuanlab with Claude Fable 5.2",
            "Fly a reindeer sleigh through a snowy valley under the aurora, watch a fireworks show, and send a wish as fireworks to a friend. Built in 12 days with Fable 5.2 and Gemini Neon.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "handful-island-god",
        "slug": "handful-island-god",
        "title": "Handful 岛屿之神",
        "titleEn": "Handful: Island God",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "_nilni"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "_nilni"
        ],
        "rating": 4.6,
        "ratingCount": 485,
        "plays": "12.3K",
        "playsNum": 12308,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@_nilni (Claude Fable 5.2)",
        "developerEn": "@_nilni (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.aigameshare.com/games/island-god-game?play=1&mode=fullscreen",
        "originalUrl": "https://x.com/_nilni/status/2120639452146250153",
        "githubUrl": "https://x.com/_nilni",
        "cover": "assets/covers/handful-island-god.webp",
        "gif": "assets/gifs/handful-island-god.gif",
        "summary": "你当神，帮小点们找到光",
        "summaryEn": "Play a god and guide the little dots to the light.",
        "description": "《Handful 岛屿之神》是由 @_nilni 使用 Claude Fable 5.2 制作的网页游戏。你当神，帮小点们找到光",
        "descriptionEn": "Handful: Island God is a browser game created by @_nilni with Claude Fable 5.2. Play a god and guide the little dots to the light.",
        "features": [
            "由 @_nilni 使用 Claude Fable 5.2 打造的原生网页游戏",
            "你当神，帮小点们找到光",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @_nilni with Claude Fable 5.2",
            "Play a god and guide the little dots to the light.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "paletterider-cycle-through",
        "slug": "paletterider-cycle-through-famous-paintings",
        "title": "PaletteRider 骑车进名画",
        "titleEn": "PaletteRider — cycle through famous paintings",
        "category": "竞速漂移",
        "categoryEn": "Racing & Speed",
        "categoryId": "racing",
        "tags": [
            "Claude Fable 5.2",
            "竞速漂移",
            "Aashish_Tiwari_"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Racing & Speed",
            "Aashish_Tiwari_"
        ],
        "rating": 4.6,
        "ratingCount": 482,
        "plays": "12.3K",
        "playsNum": 12280,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@Aashish_Tiwari_ (Claude Fable 5.2)",
        "developerEn": "@Aashish_Tiwari_ (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://aashishgtbit.github.io/PaletteRider/",
        "originalUrl": "https://x.com/Aashish_Tiwari_/status/2120963463610880150",
        "githubUrl": "https://x.com/Aashish_Tiwari_",
        "cover": "assets/covers/paletterider-cycle-through.webp",
        "gif": "assets/gifs/paletterider-cycle-through.gif",
        "summary": "骑自行车穿过名画里的城市：克利《城堡与太阳》、梵高《夜晚露天咖啡座》，音乐也是它做的",
        "summaryEn": "Ride a bicycle through cities from Klee's Castle and Sun and Van Gogh's Café Terrace at Night; the music was made by Fable 5.2 too.",
        "description": "《PaletteRider 骑车进名画》是由 @Aashish_Tiwari_ 使用 Claude Fable 5.2 制作的网页游戏。骑自行车穿过名画里的城市：克利《城堡与太阳》、梵高《夜晚露天咖啡座》，音乐也是它做的",
        "descriptionEn": "PaletteRider — cycle through famous paintings is a browser game created by @Aashish_Tiwari_ with Claude Fable 5.2. Ride a bicycle through cities from Klee's Castle and Sun and Van Gogh's Café Terrace at Night; the music was made by Fable 5.2 too.",
        "features": [
            "由 @Aashish_Tiwari_ 使用 Claude Fable 5.2 打造的原生网页游戏",
            "骑自行车穿过名画里的城市：克利《城堡与太阳》、梵高《夜晚露天咖啡座》，音乐也是它做的",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Aashish_Tiwari_ with Claude Fable 5.2",
            "Ride a bicycle through cities from Klee's Castle and Sun and Van Gogh's Café Terrace at Night; the music was made by Fable 5.2 too.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "加速、刹车与转向",
                "actionEn": "Drive & Steer"
            },
            {
                "key": "空格 Space / Shift",
                "action": "漂移 / 加速",
                "actionEn": "Drift / Boost"
            },
            {
                "key": "R 键",
                "action": "重置车辆位置",
                "actionEn": "Reset Vehicle"
            }
        ]
    },
    {
        "id": "room-13",
        "slug": "room-13",
        "title": "13 号教室 Room 13 读悬疑故事学英语",
        "titleEn": "Room 13",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "MartinaBuilds"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "MartinaBuilds"
        ],
        "rating": 4.6,
        "ratingCount": 478,
        "plays": "12.3K",
        "playsNum": 12252,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-20",
        "developer": "@MartinaBuilds (Claude Fable 5.2)",
        "developerEn": "@MartinaBuilds (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://room13.srv1903550.hstgr.cloud",
        "originalUrl": "https://x.com/MartinaBuilds/status/2123424275462053893",
        "githubUrl": "https://x.com/MartinaBuilds",
        "cover": "assets/covers/room-13.webp",
        "gif": "assets/gifs/room-13.gif",
        "summary": "用悬疑对话小说学英语的互动游戏：不认识的词双击就查，句子能翻译，读完做阅读理解闯关",
        "summaryEn": "An interactive game for learning English through mystery stories: double-click any word to look it up, translate sentences, then clear reading quizzes.",
        "description": "《13 号教室 Room 13 读悬疑故事学英语》是由 @MartinaBuilds 使用 Claude Fable 5.2 制作的网页游戏。用悬疑对话小说学英语的互动游戏：不认识的词双击就查，句子能翻译，读完做阅读理解闯关",
        "descriptionEn": "Room 13 is a browser game created by @MartinaBuilds with Claude Fable 5.2. An interactive game for learning English through mystery stories: double-click any word to look it up, translate sentences, then clear reading quizzes.",
        "features": [
            "由 @MartinaBuilds 使用 Claude Fable 5.2 打造的原生网页游戏",
            "用悬疑对话小说学英语的互动游戏：不认识的词双击就查，句子能翻译，读完做阅读理解闯关",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @MartinaBuilds with Claude Fable 5.2",
            "An interactive game for learning English through mystery stories: double-click any word to look it up, translate sentences, then clear reading quizzes.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "geopin-a-daily-geography",
        "slug": "geopin-a-daily-geography-game",
        "title": "GeoPin 每日地理钉图小游戏",
        "titleEn": "GeoPin — a daily geography game",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "devteamdrew"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "devteamdrew"
        ],
        "rating": 4.6,
        "ratingCount": 478,
        "plays": "12.3K",
        "playsNum": 12252,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-12-07",
        "developer": "@devteamdrew (Claude Fable 5.2)",
        "developerEn": "@devteamdrew (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://playgeopin.netlify.app/",
        "originalUrl": "https://x.com/devteamdrew/status/2128545012103418067",
        "githubUrl": "https://x.com/devteamdrew",
        "cover": "assets/covers/geopin-a-daily-geography.webp",
        "gif": "assets/gifs/geopin-a-daily-geography.gif",
        "summary": "每天 10 个城市和国家，在地图上钉出位置，满分 1 万；用 Fable 5.2 做、部署在 Netlify",
        "summaryEn": "Pin 10 cities and countries on the map every day, for up to 10,000 points. Built with Fable 5.2 and hosted on Netlify.",
        "description": "《GeoPin 每日地理钉图小游戏》是由 @devteamdrew 使用 Claude Fable 5.2 制作的网页游戏。每天 10 个城市和国家，在地图上钉出位置，满分 1 万；用 Fable 5.2 做、部署在 Netlify",
        "descriptionEn": "GeoPin — a daily geography game is a browser game created by @devteamdrew with Claude Fable 5.2. Pin 10 cities and countries on the map every day, for up to 10,000 points. Built with Fable 5.2 and hosted on Netlify.",
        "features": [
            "由 @devteamdrew 使用 Claude Fable 5.2 打造的原生网页游戏",
            "每天 10 个城市和国家，在地图上钉出位置，满分 1 万；用 Fable 5.2 做、部署在 Netlify",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @devteamdrew with Claude Fable 5.2",
            "Pin 10 cities and countries on the map every day, for up to 10,000 points. Built with Fable 5.2 and hosted on Netlify.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "napoleon-x-locke",
        "slug": "napoleon-x-locke",
        "title": "Napoleon x Locke 骑飞马走完拿破仑的一生",
        "titleEn": "Napoleon x Locke",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "lockeorca"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "lockeorca"
        ],
        "rating": 4.6,
        "ratingCount": 478,
        "plays": "12.3K",
        "playsNum": 12252,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-19",
        "developer": "@lockeorca (Claude Fable 5.2)",
        "developerEn": "@lockeorca (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://napolehim.com",
        "originalUrl": "https://x.com/lockeorca/status/2123044026152890803",
        "githubUrl": "https://x.com/lockeorca",
        "cover": "assets/covers/napoleon-x-locke.webp",
        "gif": "assets/gifs/napoleon-x-locke.gif",
        "summary": "骑着拿破仑的飞马穿过埃及、意大利、巴黎和圣赫勒拿岛，抢皇冠、戳气球",
        "summaryEn": "Ride Napoleon's winged horse through Egypt, Italy, Paris and Saint Helena. Claim the crown, fly the roadster, pop the balloons.",
        "description": "《Napoleon x Locke 骑飞马走完拿破仑的一生》是由 @lockeorca 使用 Claude Fable 5.2 制作的网页游戏。骑着拿破仑的飞马穿过埃及、意大利、巴黎和圣赫勒拿岛，抢皇冠、戳气球",
        "descriptionEn": "Napoleon x Locke is a browser game created by @lockeorca with Claude Fable 5.2. Ride Napoleon's winged horse through Egypt, Italy, Paris and Saint Helena. Claim the crown, fly the roadster, pop the balloons.",
        "features": [
            "由 @lockeorca 使用 Claude Fable 5.2 打造的原生网页游戏",
            "骑着拿破仑的飞马穿过埃及、意大利、巴黎和圣赫勒拿岛，抢皇冠、戳气球",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @lockeorca with Claude Fable 5.2",
            "Ride Napoleon's winged horse through Egypt, Italy, Paris and Saint Helena. Claim the crown, fly the roadster, pop the balloons.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "cratefall-a-brand-new",
        "slug": "cratefall-a-brand-new-mmo-one-shot-by",
        "title": "CRATEFALL 一次成型的 MMO",
        "titleEn": "CRATEFALL — a brand-new MMO one-shot by Fable 5.2",
        "category": "角色扮演",
        "categoryEn": "RPG & MOBA",
        "categoryId": "rpg",
        "tags": [
            "Claude Fable 5.2",
            "角色扮演",
            "MMO",
            "一次成型",
            "Raynos"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "RPG & MOBA",
            "MMO",
            "One-Shot",
            "Raynos"
        ],
        "rating": 4.6,
        "ratingCount": 472,
        "plays": "12.2K",
        "playsNum": 12196,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-27",
        "developer": "@Raynos (Claude Fable 5.2)",
        "developerEn": "@Raynos (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://raynos.github.io/showcase-zone-clean-room/",
        "originalUrl": "https://x.com/Raynos/status/2126017168613466409",
        "githubUrl": "https://x.com/Raynos",
        "cover": "assets/covers/cratefall-a-brand-new.webp",
        "gif": "assets/gifs/cratefall-a-brand-new.gif",
        "summary": "Fable 5.2 一次成型的全新 MMO，约 18 小时、70 个子 Agent、约 60 小时 Fable 加 40 小时 Opus 的 Agent 工时做出来；浏览器里直接玩",
        "summaryEn": "A brand-new MMO that Fable 5.2 one-shot in about 18 hours, using 70 subagents and roughly 60 Fable plus 40 Opus agent-hours. Plays in the browser.",
        "description": "《CRATEFALL 一次成型的 MMO》是由 @Raynos 使用 Claude Fable 5.2 制作的网页游戏。Fable 5.2 一次成型的全新 MMO，约 18 小时、70 个子 Agent、约 60 小时 Fable 加 40 小时 Opus 的 Agent 工时做出来；浏览器里直接玩",
        "descriptionEn": "CRATEFALL — a brand-new MMO one-shot by Fable 5.2 is a browser game created by @Raynos with Claude Fable 5.2. A brand-new MMO that Fable 5.2 one-shot in about 18 hours, using 70 subagents and roughly 60 Fable plus 40 Opus agent-hours. Plays in the browser.",
        "features": [
            "由 @Raynos 使用 Claude Fable 5.2 打造的原生网页游戏",
            "Fable 5.2 一次成型的全新 MMO，约 18 小时、70 个子 Agent、约 60 小时 Fable 加 40 小时 Opus 的 Agent 工时做出来；浏览器里直接玩",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @Raynos with Claude Fable 5.2",
            "A brand-new MMO that Fable 5.2 one-shot in about 18 hours, using 70 subagents and roughly 60 Fable plus 40 Opus agent-hours. Plays in the browser.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "W A S D / 方向键",
                "action": "移动探索",
                "actionEn": "Move & Explore"
            },
            {
                "key": "鼠标移动 / 点击",
                "action": "视角旋转与交互攻击",
                "actionEn": "Camera & Interact"
            },
            {
                "key": "空格 Space",
                "action": "跳跃 / 确认",
                "actionEn": "Jump / Confirm"
            }
        ]
    },
    {
        "id": "bistro-school",
        "slug": "bistro-school",
        "title": "Bistro School 经营法式小馆",
        "titleEn": "Bistro School",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "3D",
            "WilliamZhu3541"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "3D",
            "WilliamZhu3541"
        ],
        "rating": 4.6,
        "ratingCount": 472,
        "plays": "12.2K",
        "playsNum": 12196,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-21",
        "developer": "@WilliamZhu3541 (Claude Fable 5.2)",
        "developerEn": "@WilliamZhu3541 (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://bistroschool.app/",
        "originalUrl": "https://x.com/WilliamZhu3541/status/2123173309286158597",
        "githubUrl": "https://x.com/WilliamZhu3541",
        "cover": "assets/covers/bistro-school.webp",
        "gif": "assets/gifs/bistro-school.gif",
        "summary": "你有一家米其林一星的法式小馆，周五晚上员工一个接一个带着麻烦来找你，目标是升到三星；3D 餐厅经营游戏",
        "summaryEn": "You own a one-Michelin-star French bistro. On a Friday night your staff bring you one problem at a time, and the goal is three stars. A 3D restaurant game.",
        "description": "《Bistro School 经营法式小馆》是由 @WilliamZhu3541 使用 Claude Fable 5.2 制作的网页游戏。你有一家米其林一星的法式小馆，周五晚上员工一个接一个带着麻烦来找你，目标是升到三星；3D 餐厅经营游戏",
        "descriptionEn": "Bistro School is a browser game created by @WilliamZhu3541 with Claude Fable 5.2. You own a one-Michelin-star French bistro. On a Friday night your staff bring you one problem at a time, and the goal is three stars. A 3D restaurant game.",
        "features": [
            "由 @WilliamZhu3541 使用 Claude Fable 5.2 打造的原生网页游戏",
            "你有一家米其林一星的法式小馆，周五晚上员工一个接一个带着麻烦来找你，目标是升到三星；3D 餐厅经营游戏",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @WilliamZhu3541 with Claude Fable 5.2",
            "You own a one-Michelin-star French bistro. On a Friday night your staff bring you one problem at a time, and the goal is three stars. A 3D restaurant game.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "great-wave",
        "slug": "great-wave",
        "title": "Great Wave 神奈川冲浪",
        "titleEn": "Great Wave",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "_nilni"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "_nilni"
        ],
        "rating": 4.6,
        "ratingCount": 472,
        "plays": "12.2K",
        "playsNum": 12196,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@_nilni (Claude Fable 5.2)",
        "developerEn": "@_nilni (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://www.aigameshare.com/games/great-wave-off-kanagawa?play=1&mode=fullscreen",
        "originalUrl": "https://x.com/_nilni/status/2120797996610994355",
        "githubUrl": "https://x.com/_nilni",
        "cover": "assets/covers/great-wave.webp",
        "gif": "assets/gifs/great-wave.gif",
        "summary": "走进北斋《神奈川冲浪里》，划船躲过风神雷神，去富士山",
        "summaryEn": "Surf into Hokusai's Great Wave, row past the wind and thunder gods toward Mount Fuji.",
        "description": "《Great Wave 神奈川冲浪》是由 @_nilni 使用 Claude Fable 5.2 制作的网页游戏。走进北斋《神奈川冲浪里》，划船躲过风神雷神，去富士山",
        "descriptionEn": "Great Wave is a browser game created by @_nilni with Claude Fable 5.2. Surf into Hokusai's Great Wave, row past the wind and thunder gods toward Mount Fuji.",
        "features": [
            "由 @_nilni 使用 Claude Fable 5.2 打造的原生网页游戏",
            "走进北斋《神奈川冲浪里》，划船躲过风神雷神，去富士山",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @_nilni with Claude Fable 5.2",
            "Surf into Hokusai's Great Wave, row past the wind and thunder gods toward Mount Fuji.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "hello-jello-draggable-jelly",
        "slug": "hello-jello-draggable-jelly-physics",
        "title": "Hello Jello 可以拖着玩的果冻",
        "titleEn": "Hello Jello — draggable jelly physics",
        "category": "休闲治愈",
        "categoryEn": "Casual & Relaxing",
        "categoryId": "casual",
        "tags": [
            "Claude Fable 5.2",
            "休闲治愈",
            "物理引擎",
            "photonstorm"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Casual & Relaxing",
            "Physics",
            "photonstorm"
        ],
        "rating": 4.6,
        "ratingCount": 469,
        "plays": "12.2K",
        "playsNum": 12168,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-18",
        "developer": "@photonstorm (Claude Fable 5.2)",
        "developerEn": "@photonstorm (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://jello.sixfingerpunch.com/",
        "originalUrl": "https://x.com/photonstorm/status/2122879821986627587",
        "githubUrl": "https://x.com/photonstorm",
        "cover": "assets/covers/hello-jello-draggable-jelly.webp",
        "gif": "assets/gifs/hello-jello-draggable-jelly.gif",
        "summary": "超可爱的果冻物理玩具：点住拖动就能拉扯、甩动一群软乎乎的果冻",
        "summaryEn": "A cute jelly physics toy: click and drag to stretch and fling a bunch of wobbly jellies.",
        "description": "《Hello Jello 可以拖着玩的果冻》是由 @photonstorm 使用 Claude Fable 5.2 制作的网页游戏。超可爱的果冻物理玩具：点住拖动就能拉扯、甩动一群软乎乎的果冻",
        "descriptionEn": "Hello Jello — draggable jelly physics is a browser game created by @photonstorm with Claude Fable 5.2. A cute jelly physics toy: click and drag to stretch and fling a bunch of wobbly jellies.",
        "features": [
            "由 @photonstorm 使用 Claude Fable 5.2 打造的原生网页游戏",
            "超可爱的果冻物理玩具：点住拖动就能拉扯、甩动一群软乎乎的果冻",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @photonstorm with Claude Fable 5.2",
            "A cute jelly physics toy: click and drag to stretch and fling a bunch of wobbly jellies.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "鼠标点击 / 拖拽",
                "action": "互动、放置与控制",
                "actionEn": "Click & Drag"
            },
            {
                "key": "W A S D / 方向键",
                "action": "移动或调整视角",
                "actionEn": "Move / Pan"
            }
        ]
    },
    {
        "id": "go-for-launch",
        "slug": "go-for-launch",
        "title": "Go for Launch 从地球到月球驾驶舱",
        "titleEn": "Go for Launch",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "clockendbader"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "clockendbader"
        ],
        "rating": 4.6,
        "ratingCount": 466,
        "plays": "12.1K",
        "playsNum": 12140,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-13",
        "developer": "@clockendbader (Claude Fable 5.2)",
        "developerEn": "@clockendbader (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://clockendbader.github.io/fable-builds/go-for-launch/",
        "originalUrl": "https://x.com/clockendbader/status/2121251400533631304",
        "githubUrl": "https://x.com/clockendbader",
        "cover": "assets/covers/go-for-launch.webp",
        "gif": "assets/gifs/go-for-launch.gif",
        "summary": "一条提示词，1 小时 18 分、约 ¥216；三档难度、实时仪表，无线电里有任务控制中心，声音全是代码生成",
        "summaryEn": "A full cockpit game from Earth to the Moon in one prompt: 1 h 18 min, about $30. Three difficulty levels, live gauges, mission control on the radio; every sound made in code.",
        "description": "《Go for Launch 从地球到月球驾驶舱》是由 @clockendbader 使用 Claude Fable 5.2 制作的网页游戏。一条提示词，1 小时 18 分、约 ¥216；三档难度、实时仪表，无线电里有任务控制中心，声音全是代码生成",
        "descriptionEn": "Go for Launch is a browser game created by @clockendbader with Claude Fable 5.2. A full cockpit game from Earth to the Moon in one prompt: 1 h 18 min, about $30. Three difficulty levels, live gauges, mission control on the radio; every sound made in code.",
        "features": [
            "由 @clockendbader 使用 Claude Fable 5.2 打造的原生网页游戏",
            "一条提示词，1 小时 18 分、约 ¥216；三档难度、实时仪表，无线电里有任务控制中心，声音全是代码生成",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @clockendbader with Claude Fable 5.2",
            "A full cockpit game from Earth to the Moon in one prompt: 1 h 18 min, about $30. Three difficulty levels, live gauges, mission control on the radio; every sound made in code.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    },
    {
        "id": "infall-you-are-the",
        "slug": "infall-you-are-the-black-hole",
        "title": "INFALL 你就是黑洞",
        "titleEn": "INFALL — you are the black hole",
        "category": "经典街机",
        "categoryEn": "Arcade Classics",
        "categoryId": "arcade",
        "tags": [
            "Claude Fable 5.2",
            "经典街机",
            "AugustCastilIo"
        ],
        "tagsEn": [
            "Claude Fable 5.2",
            "Arcade Classics",
            "AugustCastilIo"
        ],
        "rating": 4.6,
        "ratingCount": 462,
        "plays": "12.1K",
        "playsNum": 12112,
        "featured": false,
        "hot": false,
        "isNew": true,
        "releaseDate": "2026-11-14",
        "developer": "@AugustCastilIo (Claude Fable 5.2)",
        "developerEn": "@AugustCastilIo (Claude Fable 5.2)",
        "aiEngine": "Claude Fable 5.2",
        "fileUrl": "https://infall-game.vercel.app",
        "originalUrl": "https://x.com/AugustCastilIo/status/2121350653037756557",
        "githubUrl": "https://x.com/AugustCastilIo",
        "cover": "assets/covers/infall-you-are-the.webp",
        "gif": "assets/gifs/infall-you-are-the.gif",
        "summary": "只说了「放开做，让我大吃一惊」，从点子到代码一次做出",
        "summaryEn": "The only instruction was \"go crazy and blow my mind\"; it went from idea to game in one shot.",
        "description": "《INFALL 你就是黑洞》是由 @AugustCastilIo 使用 Claude Fable 5.2 制作的网页游戏。只说了「放开做，让我大吃一惊」，从点子到代码一次做出",
        "descriptionEn": "INFALL — you are the black hole is a browser game created by @AugustCastilIo with Claude Fable 5.2. The only instruction was \"go crazy and blow my mind\"; it went from idea to game in one shot.",
        "features": [
            "由 @AugustCastilIo 使用 Claude Fable 5.2 打造的原生网页游戏",
            "只说了「放开做，让我大吃一惊」，从点子到代码一次做出",
            "浏览器即开即玩，无需安装插件或客户端"
        ],
        "featuresEn": [
            "Browser-native game crafted by @AugustCastilIo with Claude Fable 5.2",
            "The only instruction was \"go crazy and blow my mind\"; it went from idea to game in one shot.",
            "Instant play directly in the browser with zero downloads"
        ],
        "controls": [
            {
                "key": "方向键 / W A S D",
                "action": "方向控制",
                "actionEn": "Move / Control"
            },
            {
                "key": "鼠标 / 空格 Space",
                "action": "开始与核心动作",
                "actionEn": "Action / Start"
            }
        ]
    }
  ];

  /**
   * Default Cover Image Fallback
   */
  const DEFAULT_COVER = 'assets/covers/default-fallback.svg';

  /**
   * Helper and Query API
   */
  const GAMES_DATA = {
    games: GAMES,
    categories: CATEGORIES,
    defaultCover: DEFAULT_COVER,

    /**
     * Get all games
     * @returns {Array} List of all game objects
     */
    getAll: function () {
      return this.games.slice();
    },

    /**
     * Get game by unique ID
     * @param {string} id
     * @returns {Object|null}
     */
    getById: function (id) {
      if (!id) return null;
      const target = String(id).toLowerCase().trim();
      return this.games.find(g => g.id.toLowerCase() === target || g.slug.toLowerCase() === target) || null;
    },

    /**
     * Get featured game (for hero showcase)
     * @returns {Object}
     */
    getFeatured: function () {
      return this.games.find(g => g.featured) || this.games[0] || null;
    },

    /**
     * Get hot / trending games
     * @returns {Array}
     */
    getHot: function () {
      const hotGames = this.games.filter(g => g.hot);
      return hotGames.length > 0 ? hotGames : this.games.slice();
    },

    /**
     * Get newly added games
     * @returns {Array}
     */
    getNew: function () {
      const newGames = this.games.filter(g => g.isNew);
      return newGames.length > 0 ? newGames : this.games.slice();
    },

    /**
     * Filter games by category id ('all', 'adventure', 'action', etc.)
     * @param {string} categoryId
     * @returns {Array}
     */
    getByCategory: function (categoryId) {
      if (!categoryId || categoryId === 'all') {
        return this.getAll();
      }
      if (categoryId === 'hot') {
        return this.getHot();
      }
      return this.games.filter(g => g.categoryId === categoryId);
    },

    /**
     * Search games by keyword across title, tags, description, category
     * @param {string} query
     * @returns {Array}
     */
    search: function (query) {
      if (!query || typeof query !== 'string') return this.getAll();
      const q = query.toLowerCase().trim();
      if (!q) return this.getAll();

      return this.games.filter(g => {
        return (
          g.title.toLowerCase().includes(q) ||
          g.titleEn.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.categoryEn.toLowerCase().includes(q) ||
          g.tags.some(t => t.toLowerCase().includes(q)) ||
          g.tagsEn.some(t => t.toLowerCase().includes(q)) ||
          g.description.toLowerCase().includes(q) ||
          g.descriptionEn.toLowerCase().includes(q) ||
          g.developer.toLowerCase().includes(q)
        );
      });
    },

    /**
     * Get related games for recommendation carousel
     * @param {string} currentGameId
     * @param {number} limit
     * @returns {Array}
     */
    getRecommendations: function (currentGameId, limit = 4) {
      const filtered = this.games.filter(g => g.id !== currentGameId);
      return filtered.slice(0, limit);
    },

    /**
     * Get list of categories
     * @returns {Array}
     */
    getCategories: function () {
      return this.categories.slice();
    },

    /**
     * Register a new game dynamically at runtime
     * @param {Object} gameObj
     * @returns {boolean}
     */
    addGame: function (gameObj) {
      if (!gameObj || !gameObj.id || !gameObj.title || !gameObj.fileUrl) {
        console.error('Invalid game object. Required fields: id, title, fileUrl');
        return false;
      }
      if (this.getById(gameObj.id)) {
        console.warn('Game with ID ' + gameObj.id + ' already exists. Overwriting.');
        const index = this.games.findIndex(g => g.id === gameObj.id);
        this.games[index] = Object.assign({}, this.games[index], gameObj);
        return true;
      }
      if (!gameObj.cover) {
        gameObj.cover = this.defaultCover;
      }
      this.games.push(gameObj);
      return true;
    }
  };

  // Expose to window globally in browser, or globalThis
  if (typeof window !== 'undefined') {
    window.GAMES_DATA = GAMES_DATA;
  } else if (typeof globalThis !== 'undefined') {
    globalThis.GAMES_DATA = GAMES_DATA;
  }

  // Support CommonJS/Node environments for testing if required
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GAMES_DATA;
  }
})();
