import { useState, useEffect, useRef } from "react";

const ALL_QUESTIONS = [
  // 音楽・エンタメ系
  "最近のヒット曲を聴いて「メロディが弱い」と感じることが多い",
  "最近のアイドルやアーティストの顔と名前が一致しないことが増えた",
  "TikTokの流行はよくわからないし、分かろうともしていない",
  "昔の曲の方が「本物の音楽」だと思う",
  "カラオケで自分が知らない曲ばかりになってきた",
  "最近のドラマや映画は昔より面白くないと感じる",
  "サブスクより手元にCDやDVDがある安心感を大切にしている",
  "YouTuberを「タレントとは違う」と思ってしまう",
  "ゲーム実況を見て楽しんでいる人の気持ちがわからない",
  "アニメは子供向けだと思っている",

  // 言語・コミュニケーション系
  "「メロい」「ビジュ」など新しい言葉を聞くと揚げ足を取りたくなる",
  "若者言葉を使うのが恥ずかしいというより、なんか違うと感じる",
  "メールの書き出しは「お世話になっております」から始めるべきだと思う",
  "LINEのスタンプだけで返信されると雑に扱われた気がする",
  "絵文字を多用するのは幼稚だと思ってしまう",
  "句読点のない文章を読むと落ち着かない",
  "若者が話す「〜じゃないですか？」という言い回しが気になる",
  "電話よりメール、メールよりLINEという文化になじめない",
  "「ヤバい」という言葉を肯定的に使うことに違和感がある",
  "誤字脱字に対して必要以上に気になってしまう",

  // 仕事・社会観系
  "スマホの出現によって若者の思考力が下がったと思う",
  "最近の若者は打たれ弱いと感じる",
  "就職活動の面接では礼儀正しさが最重要だと思う",
  "有給を気軽に取る若者に対してモヤっとする",
  "飲み会には参加してこそ社会人だと思う",
  "仕事は石の上にも三年、続けることが大事だと思う",
  "会議では年長者が先に発言するのが自然だと感じる",
  "若者が早退や休みを取りやすい環境に違和感を覚える",
  "新人は率先して掃除や雑用をやるべきだと思う",
  "プレゼンの資料は手書きよりPCの方が劣ると感じることがある",

  // テクノロジー系
  "スマホの画面が大きくなりすぎて使いにくいと感じる",
  "キャッシュレス決済より現金の方が安心する",
  "SNSで自分の食事を公開する意味がわからない",
  "AIに仕事を奪われると心配している（本気で）",
  "ネットで知り合った人と実際に会うのは危険だと思う",
  "オンラインより対面でないと本当のコミュニケーションではないと思う",
  "電子書籍より紙の本の方が「ちゃんと読んでいる」気がする",
  "スマホを見ながら歩く若者にイライラする",
  "パスワードをメモ帳に書いて保管している",
  "地図アプリより地図を読める方が偉いと思う",

  // 価値観・ライフスタイル系
  "流行っているものに対してまず「なぜ？」と理由を考えてしまう",
  "若者のファッションがどれも同じに見える",
  "タトゥーを入れている人に対して少しマイナスイメージを持つ",
  "親への連絡は電話でするべきだと思う",
  "食事中はスマホを置くべきだと思う",
  "運動会では順位をつけるべきだと思う",
  "最近の子供は外で遊ばないと心配になる",
  "ファストフードは食事として少し軽く見てしまう",
  "若者が実家に長く住むことを甘えだと感じる",
  "冠婚葬祭では服装・礼儀を厳守すべきだと強く思う",

  // 自己認識系
  "若い人の会話についていけないことが増えた",
  "昔はもっと社会全体に活気があったと感じる",
  "最近の映画や本の登場人物に共感しにくくなった",
  "「自分が若い頃は…」と言いたくなることが増えた",
  "若者に意見を求められると内心「まだ早い」と思う",
  "最近の流行を追うのが面倒になってきた",
  "自分が理解できないものを「くだらない」と一言で片付けることがある",
  "後輩や部下に「昔は～だった」と話したことが最近ある",
  "健康の話題が自然と増えてきた",
  "時間の流れが年々速く感じるようになった",
];

const ROHAI_TYPES = [
  {
    name: "説教老害",
    emoji: "📢",
    range: [75, 100],
    desc: "「若い頃はな…」が口癖。経験を語ることが義務だと思っている。",
    color: "#FF6B6B",
  },
  {
    name: "懐古老害",
    emoji: "📼",
    range: [65, 85],
    desc: "昔は良かった星人。現在の全てと過去を比べて過去に軍配を上げる。",
    color: "#FF8E53",
  },
  {
    name: "テック拒否老害",
    emoji: "🖥️",
    range: [55, 80],
    desc: "スマホもSNSも「そんなもの」とひとくくり。アナログ信仰が強い。",
    color: "#FFB347",
  },
  {
    name: "言葉警察老害",
    emoji: "🚨",
    range: [50, 75],
    desc: "新語・略語を見ては「日本語の乱れ」と嘆く自称国語守護者。",
    color: "#FFDD57",
  },
  {
    name: "若造り老害",
    emoji: "💅",
    range: [30, 60],
    desc: "流行を追う努力はするが、少しズレている。本人は気づいていない。",
    color: "#A8E6CF",
  },
  {
    name: "比較老害",
    emoji: "⚖️",
    range: [45, 70],
    desc: "「自分の時代は〇〇だった」を枕詞に全てを語る比較の達人。",
    color: "#88D8B0",
  },
  {
    name: "常識押しつけ老害",
    emoji: "📋",
    range: [60, 85],
    desc: "自分の「常識」が全人類共通だと信じて疑わない。",
    color: "#85C1E9",
  },
  {
    name: "省エネ老害",
    emoji: "😴",
    range: [20, 45],
    desc: "新しいことを学ぶ気力が薄れている。「もうわからなくていい」派。",
    color: "#BB8FCE",
  },
  {
    name: "ほぼ無害老害",
    emoji: "🌸",
    range: [0, 30],
    desc: "老害要素は少ないが、確かに片鱗はある。まだ大丈夫な部類。",
    color: "#F8BBD9",
  },
  {
    name: "隠れ老害",
    emoji: "🎭",
    range: [35, 65],
    desc: "表面はフラットだが、心の中では「最近の若者は…」がちらついている。",
    color: "#FFDAB9",
  },
];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getType(score) {
  const candidates = ROHAI_TYPES.filter(
    (t) => score >= t.range[0] && score <= t.range[1]
  );
  if (candidates.length === 0) return ROHAI_TYPES[8];
  return candidates[Math.floor(Math.random() * candidates.length)];
}

const QUESTION_COUNT = 20;

export default function App() {
  const [phase, setPhase] = useState("start"); // start | quiz | result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(null);
  const [rohaiType, setRohaiType] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [countDisplay, setCountDisplay] = useState(0);
  const counterRef = useRef(null);

  function startQuiz() {
    const picked = shuffle(ALL_QUESTIONS).slice(0, QUESTION_COUNT);
    setQuestions(picked);
    setCurrent(0);
    setAnswers([]);
    setPhase("quiz");
  }

  function answer(val) {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      const newAnswers = [...answers, val];
      if (current + 1 >= QUESTION_COUNT) {
        const yesCount = newAnswers.filter(Boolean).length;
        const baseScore = Math.round((yesCount / QUESTION_COUNT) * 100);
        const noise = Math.floor(Math.random() * 16) - 8;
        const finalScore = Math.max(0, Math.min(100, baseScore + noise));
        setScore(finalScore);
        setRohaiType(getType(finalScore));
        setAnswers(newAnswers);
        setPhase("result");
      } else {
        setAnswers(newAnswers);
        setCurrent(current + 1);
      }
      setAnimating(false);
    }, 300);
  }

  useEffect(() => {
    if (phase === "result" && score !== null) {
      setCountDisplay(0);
      let start = 0;
      const step = Math.ceil(score / 40);
      counterRef.current = setInterval(() => {
        start += step;
        if (start >= score) {
          setCountDisplay(score);
          clearInterval(counterRef.current);
        } else {
          setCountDisplay(start);
        }
      }, 30);
    }
    return () => clearInterval(counterRef.current);
  }, [phase, score]);

  const progress = ((current) / QUESTION_COUNT) * 100;

  return (
    <div style={styles.bg}>
      {/* Decorative blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />

      <div style={styles.card}>
        {phase === "start" && <StartScreen onStart={startQuiz} />}
        {phase === "quiz" && (
          <QuizScreen
            question={questions[current]}
            current={current}
            total={QUESTION_COUNT}
            progress={progress}
            onAnswer={answer}
            animating={animating}
          />
        )}
        {phase === "result" && (
          <ResultScreen
            score={score}
            countDisplay={countDisplay}
            rohaiType={rohaiType}
            onRetry={startQuiz}
          />
        )}
      </div>
    </div>
  );
}

function StartScreen({ onStart }) {
  return (
    <div style={styles.center}>
      <div style={styles.titleEmoji}>👴</div>
      <h1 style={styles.mainTitle}>老害チェッカー</h1>
      <p style={styles.subtitle}>あなたの中に眠る<br />老害度を診断します</p>
      <div style={styles.tagRow}>
        <span style={styles.tag}>全20問</span>
        <span style={styles.tag}>約3分</span>
        <span style={styles.tag}>正直に答えてね</span>
      </div>
      <p style={styles.note}>「はい」か「いいえ」で答えるだけ！</p>
      <button style={styles.startBtn} onClick={onStart}>
        診断スタート ▶
      </button>
    </div>
  );
}

function QuizScreen({ question, current, total, progress, onAnswer, animating }) {
  return (
    <div style={styles.quizWrap}>
      <div style={styles.progressBarBg}>
        <div style={{ ...styles.progressBarFill, width: `${progress}%` }} />
      </div>
      <p style={styles.qCounter}>
        <span style={styles.qNum}>{current + 1}</span>
        <span style={styles.qTotal}> / {total}</span>
      </p>
      <div style={{ ...styles.questionBox, opacity: animating ? 0 : 1, transition: "opacity 0.3s" }}>
        <p style={styles.questionText}>{question}</p>
      </div>
      <div style={styles.btnRow}>
        <button
          style={{ ...styles.answerBtn, ...styles.yesBtn }}
          onClick={() => onAnswer(true)}
          disabled={animating}
        >
          <span style={styles.btnEmoji}>✋</span>
          <span style={styles.btnLabel}>はい</span>
        </button>
        <button
          style={{ ...styles.answerBtn, ...styles.noBtn }}
          onClick={() => onAnswer(false)}
          disabled={animating}
        >
          <span style={styles.btnEmoji}>🙅</span>
          <span style={styles.btnLabel}>いいえ</span>
        </button>
      </div>
    </div>
  );
}

function ResultScreen({ score, countDisplay, rohaiType, onRetry }) {
  const color = rohaiType?.color || "#FF6B6B";
  const getComment = (s) => {
    if (s >= 80) return "れっきとした老害です。自覚を持ちましょう！";
    if (s >= 60) return "老害予備軍です。気をつけて！";
    if (s >= 40) return "老害の素質があります。まだ間に合う！";
    if (s >= 20) return "比較的セーフ。でも油断禁物！";
    return "老害成分はほぼなし！フレッシュです🌱";
  };

  return (
    <div style={styles.resultWrap}>
      <p style={styles.resultLabel}>あなたの老害度</p>
      <div style={{ ...styles.scoreCircle, borderColor: color, boxShadow: `0 0 40px ${color}88` }}>
        <span style={{ ...styles.scoreNum, color }}>{countDisplay}</span>
        <span style={{ ...styles.scorePct, color }}>%</span>
      </div>
      <p style={styles.resultComment}>{getComment(score)}</p>

      <div style={{ ...styles.typeCard, borderColor: color, background: `${color}22` }}>
        <p style={styles.typeLabel}>あなたのタイプ</p>
        <div style={styles.typeRow}>
          <span style={styles.typeEmoji}>{rohaiType?.emoji}</span>
          <span style={{ ...styles.typeName, color }}>{rohaiType?.name}</span>
        </div>
        <p style={styles.typeDesc}>{rohaiType?.desc}</p>
      </div>

      <button style={styles.retryBtn} onClick={onRetry}>
        もう一度診断する 🔄
      </button>
      <p style={styles.footer}>※結果はランダム要素を含みます。笑って受け取ってください😊</p>
    </div>
  );
}

const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 30%, #ffd1dc 60%, #c1e1ff 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Hiragino Maru Gothic ProN', 'Noto Sans JP', sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
    boxSizing: "border-box",
  },
  blob1: {
    position: "fixed", top: "-80px", left: "-80px",
    width: "300px", height: "300px",
    borderRadius: "50%",
    background: "rgba(255,182,193,0.4)",
    filter: "blur(60px)", zIndex: 0,
  },
  blob2: {
    position: "fixed", bottom: "-100px", right: "-60px",
    width: "350px", height: "350px",
    borderRadius: "50%",
    background: "rgba(173,216,230,0.4)",
    filter: "blur(70px)", zIndex: 0,
  },
  blob3: {
    position: "fixed", top: "40%", left: "60%",
    width: "200px", height: "200px",
    borderRadius: "50%",
    background: "rgba(255,255,150,0.3)",
    filter: "blur(50px)", zIndex: 0,
  },
  card: {
    background: "rgba(255,255,255,0.82)",
    backdropFilter: "blur(16px)",
    borderRadius: "32px",
    padding: "36px 28px",
    maxWidth: "480px",
    width: "100%",
    boxShadow: "0 8px 40px rgba(255,140,100,0.18), 0 2px 8px rgba(0,0,0,0.06)",
    position: "relative",
    zIndex: 1,
  },
  center: {
    textAlign: "center",
  },
  titleEmoji: {
    fontSize: "72px",
    lineHeight: 1,
    marginBottom: "8px",
    display: "block",
    animation: "bounce 2s infinite",
  },
  mainTitle: {
    fontSize: "36px",
    fontWeight: "900",
    margin: "0 0 8px",
    background: "linear-gradient(90deg, #ff7043, #e91e8c, #9c27b0)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "2px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#888",
    lineHeight: 1.8,
    margin: "0 0 20px",
  },
  tagRow: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "16px",
  },
  tag: {
    background: "linear-gradient(135deg, #fce4ec, #ffd1dc)",
    color: "#d81b60",
    borderRadius: "20px",
    padding: "4px 14px",
    fontSize: "13px",
    fontWeight: "700",
    border: "1px solid #f48fb1",
  },
  note: {
    fontSize: "14px",
    color: "#aaa",
    marginBottom: "28px",
  },
  startBtn: {
    background: "linear-gradient(135deg, #ff6f61, #e91e8c)",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    padding: "16px 44px",
    fontSize: "18px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 6px 24px rgba(233,30,140,0.35)",
    transition: "transform 0.15s, box-shadow 0.15s",
    letterSpacing: "1px",
  },
  quizWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  progressBarBg: {
    background: "#f0e6ff",
    borderRadius: "99px",
    height: "10px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #ff6f61, #e91e8c, #9c27b0)",
    borderRadius: "99px",
    transition: "width 0.4s ease",
  },
  qCounter: {
    textAlign: "center",
    margin: 0,
  },
  qNum: {
    fontSize: "28px",
    fontWeight: "900",
    color: "#e91e8c",
  },
  qTotal: {
    fontSize: "18px",
    color: "#bbb",
  },
  questionBox: {
    background: "linear-gradient(135deg, #fff9f0, #fff0f5)",
    borderRadius: "20px",
    padding: "24px 20px",
    border: "2px solid #ffd1dc",
    minHeight: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  questionText: {
    fontSize: "16px",
    lineHeight: "1.9",
    color: "#444",
    margin: 0,
    textAlign: "center",
    fontWeight: "600",
  },
  btnRow: {
    display: "flex",
    gap: "16px",
  },
  answerBtn: {
    flex: 1,
    border: "none",
    borderRadius: "20px",
    padding: "18px 12px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    transition: "transform 0.15s, box-shadow 0.15s",
    fontFamily: "inherit",
  },
  yesBtn: {
    background: "linear-gradient(135deg, #ff9a9e, #ff6b6b)",
    boxShadow: "0 4px 16px rgba(255,107,107,0.35)",
    color: "#fff",
  },
  noBtn: {
    background: "linear-gradient(135deg, #a8edea, #6ec6ff)",
    boxShadow: "0 4px 16px rgba(110,198,255,0.35)",
    color: "#fff",
  },
  btnEmoji: {
    fontSize: "32px",
  },
  btnLabel: {
    fontSize: "18px",
    fontWeight: "800",
    letterSpacing: "2px",
  },
  resultWrap: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
  },
  resultLabel: {
    fontSize: "14px",
    color: "#aaa",
    fontWeight: "700",
    letterSpacing: "3px",
    margin: 0,
  },
  scoreCircle: {
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    border: "6px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.9)",
    position: "relative",
  },
  scoreNum: {
    fontSize: "64px",
    fontWeight: "900",
    lineHeight: 1,
  },
  scorePct: {
    fontSize: "24px",
    fontWeight: "700",
    alignSelf: "flex-end",
    marginBottom: "12px",
  },
  resultComment: {
    fontSize: "15px",
    color: "#666",
    margin: 0,
    fontWeight: "600",
  },
  typeCard: {
    width: "100%",
    borderRadius: "20px",
    border: "2px solid",
    padding: "16px 20px",
    textAlign: "center",
    boxSizing: "border-box",
  },
  typeLabel: {
    fontSize: "12px",
    color: "#aaa",
    letterSpacing: "2px",
    margin: "0 0 8px",
    fontWeight: "700",
  },
  typeRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "8px",
  },
  typeEmoji: {
    fontSize: "36px",
  },
  typeName: {
    fontSize: "24px",
    fontWeight: "900",
    letterSpacing: "1px",
  },
  typeDesc: {
    fontSize: "14px",
    color: "#666",
    lineHeight: 1.7,
    margin: 0,
  },
  retryBtn: {
    background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
    color: "#c0392b",
    border: "2px solid #fcb69f",
    borderRadius: "50px",
    padding: "14px 36px",
    fontSize: "15px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(252,182,159,0.4)",
    fontFamily: "inherit",
    letterSpacing: "1px",
  },
  footer: {
    fontSize: "11px",
    color: "#ccc",
    margin: 0,
  },
};
