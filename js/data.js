/* ==========================================================
   Exhibition data
   All poster images: chineseposters.net (IISH / Stefan R. Landsberger
   collections), reproduced for non-commercial educational use.
   ========================================================== */

const POSTER_BASE = "https://chineseposters.net/posters/";

const POSTERS = [
  { id: "c32-472", year: 1953, date: "Nov. 1953", title: "The first female tractor driver Liang Jun",
    designer: "Dong Tianye", tags: ["labor", "machines", "models"],
    note: "From the series \"Model Women of New China.\" Liang Jun (1930–2020) became one of the PRC's first female tractor drivers and a national model." },
  { id: "e15-945", year: 1953, date: "Mar. 1953", title: "The New China has given women the opportunity of serving the nation boundlessly and liberally!",
    tags: ["labor", "models"],
    note: "An early statement of the promise: liberation comes through joining the productive workforce." },
  { id: "e12-370", year: 1953, date: "Jul. 1953", title: "We have the right to vote and to be elected",
    tags: ["politics"],
    note: "Made for the elections of the first peasants' and workers' councils. The woman proudly holds up her voter registration card." },
  { id: "e39-153", year: 1954, date: "May 1954", title: "Let mother be at ease to do a good job in production (The children are in day care)",
    designer: "Xin Liliang", tags: ["home"],
    note: "Day care frees mothers to work just like fathers. The collection's curators note that fathers are evidently not expected to do any household chores." },
  { id: "d25-307", year: 1954, date: "Sep. 1954", title: "Sending our daughter to tractor school",
    tags: ["machines", "home"],
    note: "A father brings his daughter to tractor school in a horse-drawn cart. The family itself approves of her new role." },
  { id: "e15-941", year: 1958, date: "Dec. 1958", title: "Iron Girl – Qiu San'e",
    designer: "Wu Jue", tags: ["models", "labor"],
    note: "A picture-story of one \"steel-and-iron girl\" (gangtie guniang) from the Great Leap Forward. The ideal existed years before Dazhai made it famous." },
  { id: "e12-710", year: 1959, date: "Feb. 1959", title: "Long live working women",
    tags: ["labor"],
    note: "A Great Leap Forward celebration of women as laborers." },
  { id: "e15-828", year: 1960, date: "Aug. 1960", title: "Mama comes on a tractor",
    tags: ["machines", "home"],
    note: "Motherhood and machinery in one frame. The tractor is a Czechoslovak Zetor 25K. As the collection's \"Working Women\" essay notes, in reality the tractor operator usually was a man." },
  { id: "e13-904", year: 1962, date: "Jul. 1962", title: "Women's militia",
    tags: ["militia"],
    note: "Women under arms. The women's militia was another arena where women were shown taking on traditionally male roles." },
  { id: "e15-377", year: 1972, date: "ca. 1972", title: "Productive labor is the most glorious, women can also become heroes, giving birth to boys or girls is all the same…",
    tags: ["labor", "home", "politics"],
    note: "Published by a municipal family-planning committee. Women's heroism at work is tied directly to state birth policy." },
  { id: "e16-104", year: 1974, date: "1974", title: "Criticize \"regarding men as superior to women\" and do well at family planning",
    tags: ["politics", "home"],
    note: "The text at top right quotes the famous slogan: \"Times have changed, men and women are the same.\"" },
  { id: "e37-186", year: 1974, date: "Jul. 1974", title: "Female bridge workers",
    tags: ["labor"],
    note: "Women in heavy construction, a classic Iron Girl setting." },
  { id: "e15-342", year: 1974, date: "Oct. 1974", title: "Mountain flowers shine red on the new women",
    tags: ["labor", "models"],
    note: "The Chinese title plays on \"half the sky\" (banbian tian)." },
  { id: "e15-205", year: 1975, date: "Mar. 1975", title: "Realize marrying late and birth control to liberate the labor power of women",
    tags: ["home", "politics"],
    note: "The title states the logic plainly: fewer, later births free up women's labor power for production." },
  { id: "e16-108", year: 1975, date: "Jul. 1975", title: "Women hold up half the sky, they force mountains and rivers to change colors",
    designer: "Wang Dawei", tags: ["labor", "models"],
    note: "A night-shift stonecutter beneath a banner reading \"In agriculture, learn from Dazhai.\" This is the archetypal Iron Girl image." },
  { id: "e13-427", year: 1975, date: "Aug. 1975", title: "Bombard the \"Classic of Women\"",
    designer: "Feng Youkang", tags: ["politics"],
    note: "From the campaign to \"Criticize Lin Biao, Criticize Confucius\" (1973–76). The Classic of Women, an old conduct book for girls, is attacked as feudal." },
  { id: "e17-220", year: 1975, date: "Nov. 1975", title: "Woman's shock brigade",
    designer: "Fu Changshun & Li Hongfei", tags: ["politics", "labor"],
    note: "Women paste up a wall newspaper headed \"Women hold up half the sky\" while painting the slogan \"Criticize the teachings of Confucius and Mencius.\"" },
  { id: "e15-708", year: 1976, date: "Apr. 1976", title: "Working women are a great revolutionary force",
    tags: ["labor", "politics"],
    note: "Published in Shanxi, the home province of Dazhai." },
  { id: "e15-537", year: 1976, date: "Dec. 1976", title: "Unite and struggle to study Dazhai, strive with great effort and great changes for a bumper harvest",
    tags: ["labor"],
    note: "The Learn from Dazhai campaign continued briefly after Mao's death." },
  { id: "e15-865", year: 1977, date: "Oct. 1977", title: "I ride the Iron Bull to transplant spring rice",
    tags: ["machines"],
    note: "The \"Iron Bull\" is the tractor. The tractor girl remained a stock figure." },
  { id: "e12-726", year: 1978, date: "Aug. 1978", title: "In the new Long March, give full play to women holding up half the sky",
    tags: ["politics", "labor"],
    note: "After Mao, \"half the sky\" was redirected toward the Four Modernizations." },
  { id: "e18-136", year: 1979, date: "Oct. 1979", title: "Mama is glorious",
    tags: ["home", "models"],
    note: "Mom is drawn as a stereotypical female cadre: short-sleeved blouse, wristwatch and shoulder bag. The heroine is a mother again." },
  { id: "e13-276", year: 1983, date: "1983", title: "Care for comrades, respect the teacher and love the student, strive for domestic peace, unite with the neighbourhood",
    tags: ["home"],
    note: "A workers' code of conduct. \"Domestic peace\" returns as a civic virtue." },
  { id: "e13-257", year: 1984, date: "Feb. 1984", title: "Protect the legal rights and interests of women and children",
    tags: ["politics", "home"],
    note: "By the 1980s, women appear as a group to be protected, often paired with children, rather than as heroic laborers." }
];

const TAGS = {
  all: "All",
  labor: "Heavy labor",
  machines: "Machines",
  models: "Model women",
  militia: "Militia",
  home: "Home & family",
  politics: "Politics & campaigns"
};

/* ---------- The Lenses feature (poster e16-108) ----------
   Hotspot positions are percentages of the image box. */
const LENSES = {
  state: {
    label: "The State",
    kicker: "What the poster wants you to see",
    body: `<p>Posters like this were produced in very large print runs as models to imitate. The message is simple: under socialism, a woman can do <em>anything</em> a man can, including splitting rock by lamplight to remake the landscape.</p>
           <p>But "the state" was not one voice. Wang Zheng shows that feminists inside the Party-state, such as the editors of <em>Women of China</em>, deliberately pictured women breaking gender barriers at work as part of a project of women's "double liberation" from gender and class oppression.</p>
           <p>The caption borrows the slogan attributed to Mao, <strong>"Women hold up half the sky,"</strong> and the banner behind her points to the national model village of Dazhai, home of the original Iron Girls.</p>`,
    spots: [
      { x: 36, y: 13, t: "The raised hammer", d: "Strength and action. She is in mid-strike, not posing." },
      { x: 18, y: 41, t: "\"In agriculture, learn from Dazhai\"", d: "The banner links her to the nationwide campaign that made Dazhai's Iron Girls famous after 1964." },
      { x: 50, y: 92, t: "The caption", d: "\"Women hold up half the sky, they force mountains and rivers to change colors.\"" }
    ]
  },
  critique: {
    label: "The Critique",
    kicker: "Equality measured by a male yardstick?",
    body: `<p>Many feminist scholars argue that the Iron Girl ideal defined equality as <strong>women doing men's work</strong>. It rarely asked men to share women's work. Most Chinese women in fact stayed in traditionally "female" fields such as textiles, and housework never appears in images like this.</p>
           <p>Accounts of the movement also describe work that exceeded many women's physical capacity, with lasting physical and gynecological harm.</p>`,
    spots: [
      { x: 12, y: 58, t: "The man in the corner", d: "He is smaller and placed behind her. The poster reverses the usual hierarchy, but only inside the workplace." },
      { x: 80, y: 18, t: "Working through the night", d: "Floodlit night shifts were celebrated. Who did the cooking, sewing and childcare afterwards?" },
      { x: 37, y: 58, t: "The chisel", d: "Heavy stonework by hand was exactly the kind of labor critics later said damaged women's health." }
    ]
  },
  memory: {
    label: "Lived Memory",
    kicker: "What women remembered",
    body: `<p>Oral histories complicate both the poster and its critics. In Gail Hershatter's interviews with 72 rural women in Shaanxi, women dated their lives by marriages, births and deaths rather than by political campaigns, so "campaign time" and "household time" ran side by side.</p>
           <p>Their stories include <strong>disputes over unequal work points</strong>, field labor and the household routines that followed it, alongside moments of pride.</p>`,
    spots: [
      { x: 56, y: 23, t: "Her calm smile", d: "The poster shows no fatigue. Memoirs and interviews remember both exhaustion and pride." }
    ]
  },
  empowerment: {
    label: "Empowerment",
    kicker: "A door that had been closed",
    body: `<p>For some women the Iron Girl model was genuinely liberating. It gave them recognition, public roles, leadership (Guo Fenglian led Dazhai's Iron Girls as a teenager and later headed the village), and entry into work that had been closed to them.</p>
           <p>Some, like the memoirist Rae Yang, described the experience as empowering, and later writing was even nostalgic for a time when gender barriers at work could be crossed. As Wang Zheng argues, the meaning of "Iron Girls" changed drastically after Mao, from a symbol of <strong>"double liberation"</strong> to one of women's <strong>"masculinization."</strong></p>`,
    spots: [
      { x: 55, y: 30, t: "Center of the frame", d: "The young woman, not a male cadre, is the hero of this picture." },
      { x: 85, y: 55, t: "A remade landscape", d: "Her labor literally reshapes the world, a public and visible kind of value." }
    ]
  }
};

/* ---------- Reflection responses ---------- */
const VERDICTS = [
  { max: 20, title: "Mostly a burden",
    text: "That reading has strong support: masculine standards, health costs and a second shift at home. But consider Guo Fenglian, or the women who later felt nostalgic for the chance to cross gender barriers at work. Would they recognize themselves in your answer?" },
  { max: 40, title: "More burden than liberation",
    text: "You see costs outweighing gains. Notice, though, that the harshest dismissals of the Iron Girls came in the 1980s, when the state was promoting femininity and domesticity again. Critiques have politics too." },
  { max: 60, title: "Both at once",
    text: "This is where many historians now land. The campaign opened doors and set impossible standards at the same time, and the same woman could feel proud and exhausted. Holding both is not fence-sitting. It reflects the evidence." },
  { max: 80, title: "More liberation than burden",
    text: "You see real gains in recognition and opportunity. But remember the poster never shows the evening's housework, and work points were often unequal. Whose experience might your answer leave out?" },
  { max: 100, title: "Mostly empowerment",
    text: "For some women it truly was. Remember, though, that most women never became tractor drivers or Iron Girls, and many paid a physical price. How representative were the women in the posters?" }
];
