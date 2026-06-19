import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowLeft, ChevronRight } from 'lucide-react';
import { useSubscription } from '@/hooks/useSubscription';
import { base44 } from '@/api/base44Client';

const FREE_LESSON_LIMIT = 3;

const LESSON_CONTENT = {
    1: {
        emoji: '🧭', title: 'Market Orientation', desc: 'Understand where we are in the market cycle.',
        color: '#60a5fa', duration: '10 min', status: 'complete',
        sections: [
            { heading: 'Why Location Matters', body: 'Most people ask "is now a good time to buy?" But that\'s the wrong question. The right question is "where are we in the cycle?" A doctor doesn\'t prescribe medicine before diagnosing the patient. In crypto, your starting position determines everything — what to buy, when to hold, when to protect yourself, and when to wait.' },
            { heading: 'The Four Seasons', body: 'Markets move in seasons. Season 1 is Accumulation — prices are low, boring, most people have given up. Season 2 is Expansion — momentum builds, news turns positive. Season 3 is Euphoria — everyone is talking about it, prices feel unstoppable. Season 4 is Contraction — excitement fades, fear returns. Each season requires a completely different strategy. Acting like it\'s summer when it\'s autumn is how most people lose money.' },
            { heading: 'Reading the Signals', body: 'You don\'t need to predict the future. You need to read the present. Key signals: Who is buying — retail or institutions? What is the narrative — fear or optimism? Where are prices relative to long-term averages — stretched or compressed? None of these signals are perfect alone. Together they paint a picture of where the season is — and that\'s enough to position yourself correctly.' },
            { heading: 'Your One Job Right Now', body: 'Market orientation is not about being right every time. It is about never being completely wrong. If you\'re in early expansion, accumulate and hold. If you\'re in late euphoria, protect and reduce. If you\'re unsure, do nothing and keep learning. The biggest losses in crypto don\'t come from missing opportunities — they come from acting confidently in the wrong season.' },
        ],
    },
    2: {
        emoji: '₿', title: 'What Is Crypto?', desc: 'The honest beginner\'s foundation.',
        color: '#f59e0b', duration: '12 min', status: 'complete',
        sections: [
            { heading: 'The Problem It Solved', body: 'Before you understand what crypto is, understand what it replaced. The traditional financial system requires trust in middlemen — banks, governments, payment processors. Every transaction goes through an institution that can freeze it, charge fees, or deny it. In 2008 that system nearly collapsed. The question someone asked was: what if you could send value directly to another person, anywhere in the world, with no middleman? That question became Bitcoin.' },
            { heading: 'What It Actually Is', body: 'Cryptocurrency is a digital asset that lives on a decentralised network — thousands of computers worldwide, none with central control. No one company owns it. Transactions are recorded on a blockchain — a shared ledger everyone can read, no one can secretly edit, and no single person controls. Bitcoin is one type. Ethereum is another. There are thousands more — most of which are speculative and risky.' },
            { heading: 'What It Is Not', body: 'Crypto is not a get-rich scheme. It is not magic internet money. It is not going away. The underlying technology — moving value without permission or a middleman — is genuinely new and powerful. The noise around it (hype, scams, price speculation) is real too. Your job is to separate the signal from the noise. The signal is the technology. The noise is everything built on top to take money from people who don\'t understand it.' },
            { heading: 'Why This Changes Things', body: 'Historically, access to sophisticated financial tools has been limited to the wealthy. You needed a broker, a bank account, the right passport. Crypto makes certain financial infrastructure open to anyone with a phone and an internet connection. It doesn\'t mean every coin is worth owning — most aren\'t. But it means the category is solving a real problem for real people. This is your foundation. Everything else builds on it.' },
        ],
    },
    3: {
        emoji: '⚙️', title: 'How to Use Crypto in the Market', desc: 'Turn knowledge into structured action.',
        color: '#34d399', duration: '12 min', status: 'complete',
        sections: [
            { heading: 'Knowledge Without Structure Is Noise', body: 'You can understand market cycles and still make every classic mistake — buying at the top, panic selling at the bottom, chasing the next hot coin. Why? Because knowledge alone doesn\'t tell you what to do when prices drop 20% and your phone is full of red. What you need is a structure — a repeatable decision-making process that doesn\'t depend on how you feel in the moment.' },
            { heading: 'The Three Decisions That Matter', body: 'In crypto you really only make three decisions: when to enter, how much to put in, and when to exit. For entry: buy when you understand the asset and have a plan for being wrong. For sizing: never put in more than you can afford to lose entirely. For exit: set your targets before you enter, not after prices move. Decide in advance when you take profits and when you accept a loss and move on.' },
            { heading: 'Dollar-Cost Averaging', body: 'Most beginners try to time the perfect entry. Professionals often don\'t bother. Dollar-cost averaging means buying a fixed amount at regular intervals — say, every month — regardless of price. This removes the emotional weight of "is now the right time?" and ensures you buy at a range of prices over time. It won\'t give you the best possible entry, but it will almost always beat emotional decision-making.' },
            { heading: 'Using the Market, Not Being Used By It', body: 'The market is designed to trigger emotional responses. Every price drop is designed to make you sell. Every spike is designed to make you buy more than you should. Both impulses are usually wrong. Write your plan down. Commit to it before prices move. Review it weekly, calmly, not reactively. The people who win in crypto are not the smartest — they are the most disciplined.' },
        ],
    },
    4: {
        emoji: '🛡️', title: 'Risk & Protection', desc: 'Protect capital before you grow it.',
        color: '#f87171', duration: '10 min', status: 'complete',
        sections: [
            { heading: 'The First Rule Nobody Talks About', body: 'Every serious investor has one rule above all others: don\'t lose the money you can\'t replace. Risk management isn\'t about being fearful — it\'s about ensuring you\'re still in the game five years from now. One bad decision with too much money can wipe out years of correct decisions. Protection isn\'t a limitation on your returns — it\'s what makes long-term returns possible.' },
            { heading: 'Sizing Your Positions', body: 'How much you put into any single asset is one of the most important decisions you\'ll make — and most beginners never think about it. No single position should represent money you couldn\'t financially survive losing entirely. For most people starting out, keeping crypto to 5-15% of overall savings makes sense. Within crypto, two or three quality assets reduces the risk of any single project taking everything down.' },
            { heading: 'The Dangers of Leverage', body: 'Leverage means borrowing money to invest more than you own. Platforms offer 2x, 5x, even 100x leverage. A 10% move against you with 10x leverage wipes your entire position. Most leveraged positions in crypto end in liquidation. The platform wins on liquidations. You do not need leverage to build wealth in crypto — you need patience. Avoid it entirely until you have years of real experience.' },
            { heading: 'What to Do When It Goes Wrong', body: 'At some point a position will go against you. This is not if — it is when. Set a floor before you enter: "If this drops X%, I exit." Stick to it without negotiation. Holding a losing position hoping it comes back is how small losses become catastrophic ones. The goal is never to be right on every trade. The goal is to still have capital when the next real opportunity arrives.' },
        ],
    },
    5: {
        emoji: '🌐', title: 'Crypto Landscape', desc: 'Know what you\'re navigating.',
        color: '#818cf8', duration: '14 min', status: 'available',
        sections: [
            { heading: 'Not All Crypto Is Bitcoin', body: 'Bitcoin is one asset in a category of thousands. Bitcoin is the original — digital scarcity, a store of value, the most decentralised and secure. Ethereum is the infrastructure layer — smart contracts, decentralised apps, the backbone of most of the crypto economy. Layer 2 networks, stablecoins, DeFi, and thousands of altcoins all sit within this ecosystem. Some solve real problems. Most do not.' },
            { heading: 'How to Evaluate an Asset', body: 'Before buying any crypto ask five questions. One: what problem does it solve — if you can\'t answer in one sentence, red flag. Two: who is building it and what\'s their track record. Three: is there real adoption — actual users, actual transactions. Four: what are the tokenomics — who holds the supply. Five: what is the competition. Better alternatives already existing is a serious problem for any project.' },
            { heading: 'Bitcoin, Ethereum, Everything Else', body: 'Think of Bitcoin as gold — a store of value, conservative, extremely secure. Think of Ethereum as commercial real estate — infrastructure that other applications are built on. Everything else sits on a spectrum from genuine innovation to outright fraud. Most altcoins follow Bitcoin and Ethereum in price direction. Very few survive multiple market cycles. If you\'re new, starting with Bitcoin and Ethereum gives you real exposure without the specific risks of smaller projects.' },
            { heading: 'Stablecoins and Their Role', body: 'Stablecoins are crypto assets pegged to a stable value — usually the US dollar. USDC and USDT are the most common. They let you stay in the crypto ecosystem while moving out of volatile assets. After taking profits or during a downturn, stablecoins mean you stay positioned to re-enter without the friction of moving back to a bank. They are not risk-free, but for the right use case they are a valuable tool.' },
        ],
    },
    6: {
        emoji: '🔗', title: 'Putting It All Together', desc: 'Build your personal foundation system.',
        color: '#2dd4bf', duration: '12 min', status: 'available',
        sections: [
            { heading: 'What a Personal System Looks Like', body: 'Most people in crypto react. They buy when friends are excited. They sell when prices drop. A personal system is the opposite — a set of pre-made decisions you follow regardless of what the market is doing. It doesn\'t need to be complex. It needs to be consistent. Your system is built from cycle awareness, risk rules, entry and exit criteria, and your long-term vision.' },
            { heading: 'Your Four Anchors', body: 'Every personal system needs four anchors. One: your cycle position — what phase is the market in right now. Two: your allocation — what percentage of your wealth is in crypto and is it within your tolerance. Three: your watch list — which assets you\'re monitoring and why. Four: your review rhythm — when do you sit down calmly to assess. Weekly is ideal. Daily is too reactive. Monthly is too slow.' },
            { heading: 'Writing It Down', body: 'A system that exists only in your head is not a system — it\'s a set of intentions. Intentions collapse under pressure. Write your rules down. A simple one-page reference you can read in two minutes. Your entry criteria. Your exit criteria. Your position sizes. When you\'re in a moment of fear or excitement, you don\'t have to think. You just read the page and follow it.' },
            { heading: 'The System Evolves', body: 'Your system today will not be your system in two years. As you gain experience and live through market cycles, your rules will sharpen. The trap is changing your system in the middle of a trade because something scared you. Update your system during calm periods, based on what you\'ve genuinely learned. Never mid-panic. Never mid-euphoria. The discipline to only update when calm is itself one of the most important rules you can follow.' },
        ],
    },
    7: {
        emoji: '📋', title: 'Build Your First Plan', desc: 'Turn understanding into a simple personal strategy.',
        color: '#22c55e', duration: '10 min', status: 'complete',
        sections: [
            { heading: 'Why Most People Never Plan', body: 'Planning feels unnecessary when prices are going up. It feels paralysing when prices are going down. So most people never do it — they just react. The result is a series of emotional decisions that lead to buying high, selling low, and wondering why. A plan is what separates investing from gambling — not because it guarantees outcomes, but because it forces you to think clearly before the emotional pressure starts.' },
            { heading: 'What Goes Into a Plan', body: 'Your first plan needs five things. One: the asset and why you believe in it. Two: your entry price or range. Three: your position size and why that amount is right for you. Four: your profit targets — at what prices you take money off the table. Five: your exit floor — the price at which you accept a loss and move on. One page. Five decisions made in advance before the market gives you a reason to panic.' },
            { heading: 'The Pre-Decision Advantage', body: 'The best decisions in investing are made before the pressure starts. When Bitcoin drops 30% your emotions will tell you to sell. When it doubles in a week they\'ll tell you to buy more. Both impulses are usually wrong. The plan you made when calm and clear-headed is almost always better than the decision you make under emotional pressure. Make your choices before the market gives you a reason to make the wrong ones.' },
            { heading: 'Reviewing and Committing', body: 'Once your plan is written, commit to it for at least 90 days. Review monthly. Ask: does my original reasoning still hold? Have the fundamentals changed, or just the price? If your reasoning stands, hold the plan. If something genuinely material has changed — not just price, but the actual thesis — update accordingly. The plan is not a cage. It is a compass.' },
        ],
    },
    8: {
        emoji: '🧠', title: 'Execute Without Emotion', desc: 'Master discipline. Follow your plan. Win in any market condition.',
        color: '#a78bfa', duration: '15 min', status: 'progress', pct: 67,
        sections: [
            { heading: 'The Problem With Emotion', body: 'You have a plan. You know what to do. And then the market moves sharply and everything you planned feels wrong. This is not a flaw in your character — it is a feature of how human psychology interacts with uncertainty and money. Fear of loss is neurologically stronger than the pleasure of gain. When prices drop, the brain generates the same stress response as a physical threat. Your emotions are not your enemy — but they should not be your decision-maker.' },
            { heading: 'The Execution Gap', body: 'The execution gap is the distance between what you know you should do and what you actually do. Most people in crypto have a significant gap. They know they shouldn\'t panic sell. They do anyway. Closing the execution gap is not about willpower — it\'s about systems. Pre-made rules and written commitments do more to close the execution gap than motivation ever will. Willpower is finite. Systems are not.' },
            { heading: 'The Pre-Decision Checklist', body: 'Before acting on any impulse — to buy, sell, or change your allocation — ask four questions. One: is this in my plan? Two: has anything fundamentally changed, or just the price? Three: am I acting from data or emotion? Four: if this goes wrong, can I live with the outcome? If you can\'t answer all four clearly and calmly, wait 24 hours. Most decisions that feel urgent do not feel urgent a day later.' },
            { heading: 'Discipline Is a Skill', body: 'Discipline is not something you have or don\'t have. It is a skill you build by practising small acts of structure every day. Follow your plan on the small things — position size, review schedule, not checking prices more than once a day. Each small act of discipline makes the next one easier. Over time you build a track record your own mind trusts. That trust is what lets you hold through volatility without panic.' },
        ],
    },
    9: {
        emoji: '💰', title: 'Manage Your Profits', desc: 'Protect what you earn. Grow what you keep.',
        color: '#fbbf24', duration: '12 min', status: 'available',
        sections: [
            { heading: 'The Problem With Paper Profits', body: 'Watching a number go up is not the same as having money. Until you sell, your profit is theoretical. The history of crypto is full of people who watched portfolios of hundreds of thousands go to near zero because they never took any off the table. Managing profits is not about being negative on the asset — it is about being honest that you entered to build real wealth, and real wealth has to be realised at some point.' },
            { heading: 'The Partial Exit Strategy', body: 'Rather than trying to sell at the exact top — which is nearly impossible — set a series of price targets at which you sell portions of your position. For example: sell 20% at 2x your entry, another 20% at 3x, hold the remaining 60% for a longer target. This captures real profits at multiple points, reduces emotional attachment to the remaining position, and lowers your effective risk because you\'ve already recovered part of your initial investment.' },
            { heading: 'What to Do With Profits', body: 'Taking profits is only half the equation. Moving profits into stablecoins keeps you liquid and positioned. Moving them into a separate account removes the temptation to reinvest at the top. A portion to actual cash outside of crypto builds the real-world wealth that crypto is supposed to create. The worst version of profit management is cycling all gains back into new positions during euphoria. That\'s giving the market its money back.' },
            { heading: 'The Psychological Side', body: 'There is a specific pain that comes from watching an asset go higher after you sold. If you sold at 3x and it went to 10x, it can feel like failure. It is not. You made three times your money. The goal was never to catch the absolute top — it was to build wealth. A partial exit at 3x that you actually executed is worth infinitely more than a perfect theoretical exit at 10x that you never took.' },
        ],
    },
    10: {
        emoji: '⚠️', title: 'Avoid Scams & Bad Projects', desc: 'Spot red flags before they cost you money.',
        color: '#f87171', duration: '10 min', status: 'available',
        sections: [
            { heading: 'Why Scams Thrive in Crypto', body: 'Crypto is a high-value, lightly regulated environment where money moves fast and anonymously. Scammers are sophisticated, patient, and have studied what makes people trust and act. They use the language of the industry and the psychology of greed and FOMO. You cannot rely on looking for something that "seems like a scam" — the best ones don\'t. You need a framework for evaluation that works regardless of how polished the presentation is.' },
            { heading: 'The Red Flag Checklist', body: 'Before investing in any project check for: Anonymous or unverifiable team — no real people means no accountability. Guaranteed returns — no legitimate investment guarantees anything. Urgency and exclusivity — "only 24 hours left" is a sales tactic, not an investment signal. No clear use case — if the pitch is about price going up rather than what the technology does, it\'s speculation at best. Celebrity endorsements — celebrities are paid to promote things. That is not due diligence.' },
            { heading: 'Protecting Your Wallet', body: 'Your seed phrase — the 12 or 24 words that access your crypto wallet — is the most sensitive information you own. No legitimate platform, exchange, support team, or person will ever ask for it. Ever. If anyone asks for your seed phrase, stop the conversation immediately. Store it offline, never digitally, never in photos or notes. Hardware wallets are the gold standard for securing significant holdings.' },
            { heading: 'When In Doubt, Do Nothing', body: 'The most underrated move in crypto is choosing not to act. When something seems exciting but you don\'t fully understand it — wait. When the pressure to decide is high — wait. When everyone says it\'s obvious — wait. The market will always have opportunities. A missed opportunity costs you a potential gain. A bad investment costs you real money you actually had. The cost of being wrong far outweighs the cost of being cautious.' },
        ],
    },
    11: {
        emoji: '🌅', title: 'Think Long-Term', desc: 'Build wealth with patience, not pressure.',
        color: '#60a5fa', duration: '12 min', status: 'locked',
        sections: [
            { heading: 'Why Short-Term Thinking Loses', body: 'The majority of people who lose money in crypto are not unlucky — they are short-term thinkers in a long-term game. They check prices daily, react to weekly headlines, measure success by the last 30 days. But crypto\'s value is created across cycles that span years. The people who built real wealth in Bitcoin didn\'t do it by trading perfectly. They did it by holding through the boring parts, the scary parts, and the parts where everyone else gave up.' },
            { heading: 'Volatility Is the Price of Entry', body: 'Bitcoin has dropped 80% from its highs multiple times. Every single time, it eventually recovered and set new highs. Short-term volatility is not evidence that crypto is failing — it is the normal behaviour of an early-stage asset class. The question is not "why is it volatile?" The question is "do I believe in where this is going over 5-10 years?" If yes, short-term drops are not disasters — they are discounts.' },
            { heading: 'Compounding Your Knowledge', body: 'Most people focus on compounding capital. The smarter play early is compounding your knowledge. Every lesson, every market cycle observed, every mistake analysed makes your next decision better. The investor you are in three years — with a full cycle of experience and refined judgment — will make far better decisions than you can today. This is why protecting your capital now matters so much. You need to still be in the game in three years.' },
            { heading: 'Defining Long-Term for You', body: '"Long-term" is not the same for everyone. What matters is that you define it clearly for yourself — not based on influencers or impatience, but based on your actual goals and timeline. Write it down: "I am investing in crypto with a minimum horizon of X years. I will not measure success before that point." This single commitment will save you from more bad decisions than any amount of market research.' },
        ],
    },
    12: {
        emoji: '💎', title: 'Build Generational Wealth', desc: 'Create something that outlives you.',
        color: '#c084fc', duration: '14 min', status: 'locked',
        sections: [
            { heading: 'Beyond Personal Gain', body: 'Most crypto conversations focus on individual returns. But the most significant opportunity is larger than that. For the first time in history it is possible to build, store, and transfer wealth without requiring permission from a bank or government. For families who have historically been excluded from wealth-building systems — by geography, by systemic barriers, or simply by lack of access — this represents something genuinely new. Generational wealth isn\'t about being rich. It\'s about breaking cycles.' },
            { heading: 'The Principles of Lasting Wealth', body: 'Lasting wealth is built slowly, not quickly. It prioritises preservation over speculation. It is documented and transferable, not locked in one person\'s head. It is diversified, not concentrated in one bet. And it is built with a plan that survives the builder — meaning the people who come after you can understand it, access it, and continue building it. Crypto can be a powerful component of this, but works best as part of a broader strategy.' },
            { heading: 'Teaching the Next Generation', body: 'One of the most valuable things you can do with what you\'re learning is share it — not by pushing people into speculative investments, but by building financial literacy. Teaching younger family members how money works, how inflation erodes savings, why scarcity has value, and how to think long-term is worth more than any single investment you could make for them. The goal isn\'t to hand someone a wallet with Bitcoin. It\'s to give them the understanding to build their own.' },
            { heading: 'The Infrastructure Being Built Now', body: 'The infrastructure being developed in crypto today — blockchain settlement, tokenised assets, programmable money — is the foundation of the next generation\'s financial system. You don\'t need to understand all of it. You just need to know it is real, it is being built by serious people, and it will change how wealth is created over the next 20-30 years. Being early to a genuine shift — and having the patience to hold through the noise — is how generational wealth is created. You\'re already doing the work. Keep going.' },
        ],
    },
};

export default function LessonModal({ lessonNum, onClose }) {
    const [sectionIdx, setSectionIdx] = useState(0);
    const lesson = LESSON_CONTENT[lessonNum];
    const { isPro, isLoggedIn, loading } = useSubscription();

    // Lock background scroll
    useEffect(() => {
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = original; };
    }, []);

    if (!lesson) return null;

    const hasFullAccess = !loading && isLoggedIn && isPro;
    // Access-locked: lesson is beyond free limit AND user doesn't have full access
    const isAccessLocked = !hasFullAccess && lessonNum > FREE_LESSON_LIMIT;
    // Content-locked: hardcoded as locked in the lesson data (sequential lock)
    const isContentLocked = lesson.status === 'locked' && !isAccessLocked;
    const isLocked = isAccessLocked || isContentLocked;
    const color = lesson.color;
    const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

    return (
        <AnimatePresence>
            <motion.div
                key="lesson-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 9999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(0,0,0,0.78)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    fontFamily: ff,
                    boxSizing: 'border-box',
                }}
                onClick={onClose}
            >
                <motion.div
                    key="lesson-card"
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                    transition={{ type: 'spring', damping: 30, stiffness: 320 }}
                    onClick={e => e.stopPropagation()}
                    style={{
                        width: '100%',
                        maxWidth: 560,
                        maxHeight: 'calc(100dvh - 32px)',
                        display: 'flex',
                        flexDirection: 'column',
                        background: '#0a0b1d',
                        border: `1px solid ${color}28`,
                        borderRadius: '1.5rem',
                        boxShadow: `0 0 80px ${color}18, 0 32px 80px rgba(0,0,0,0.8)`,
                        overflow: 'hidden',
                    }}
                >
                    {/* ── Sticky Header ── */}
                    <div style={{
                        padding: '1.25rem 1.25rem 1rem',
                        borderBottom: '1px solid rgba(255,255,255,0.07)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        flexShrink: 0,
                        background: '#0a0b1d',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                            <div style={{
                                width: 46, height: 46, borderRadius: '0.875rem',
                                background: `${color}18`, border: `1px solid ${color}35`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.4rem', flexShrink: 0,
                            }}>
                                {isLocked ? '🔒' : lesson.emoji}
                            </div>
                            <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color, textTransform: 'uppercase', marginBottom: '0.15rem' }}>
                                    Lesson #{lessonNum}
                                </div>
                                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{lesson.title}</div>
                                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)', marginTop: '0.1rem' }}>{lesson.duration} read</div>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            style={{
                                width: 32, height: 32, borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'rgba(255,255,255,0.55)', flexShrink: 0,
                            }}
                        >
                            <X size={15} />
                        </button>
                    </div>

                    {/* ── Scrollable Body ── */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        overscrollBehavior: 'contain',
                        padding: '1.25rem',
                        paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
                        WebkitOverflowScrolling: 'touch',
                    }}>
                        {/* ── Access lock: not signed in or not Pro ── */}
                        {isAccessLocked ? (
                            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔒</div>
                                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>
                                    {isLoggedIn ? 'Pro lesson' : 'Sign in to continue'}
                                </div>
                                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                                    {isLoggedIn
                                        ? 'This lesson is part of the Pro curriculum. Upgrade to unlock all 12 lessons, the full dashboard, and market tools.'
                                        : 'Lessons 1–3 are free. Sign in with a Pro account to access all 12 lessons and the full Untangled platform.'}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'center' }}>
                                    <button
                                        onClick={() => isLoggedIn ? window.location.href = '/ChoosePlan' : base44.auth.redirectToLogin(window.location.href)}
                                        style={{
                                            padding: '0.75rem 2rem', borderRadius: '0.75rem',
                                            background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
                                            border: 'none', color: 'white',
                                            fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
                                            boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
                                        }}
                                    >
                                        {isLoggedIn ? 'Upgrade to Pro' : 'Sign In'}
                                    </button>
                                    <button onClick={onClose} style={{
                                        padding: '0.55rem 1.25rem', borderRadius: '0.65rem',
                                        background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                                        color: 'rgba(255,255,255,0.4)', fontWeight: 500, fontSize: '0.82rem', cursor: 'pointer',
                                    }}>
                                        Back to free lessons
                                    </button>
                                </div>
                            </div>
                        ) : isContentLocked ? (
                            /* ── Sequential content lock ── */
                            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔒</div>
                                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>This lesson is locked</div>
                                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                                    Complete the previous lessons first to unlock this one. Your learning builds progressively — each lesson prepares you for the next.
                                </div>
                                <button onClick={onClose} style={{
                                    padding: '0.7rem 1.5rem', borderRadius: '0.75rem',
                                    background: `${color}18`, border: `1px solid ${color}35`,
                                    color, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                                }}>
                                    Return to Lessons
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Status bar */}
                                {lesson.status === 'progress' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                        <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 999, overflow: 'hidden' }}>
                                            <div style={{ width: `${lesson.pct}%`, height: '100%', background: `linear-gradient(90deg,#5b21b6,${color})`, borderRadius: 999 }} />
                                        </div>
                                        <span style={{ fontSize: '0.7rem', color, fontWeight: 600, flexShrink: 0 }}>{lesson.pct}% complete</span>
                                    </div>
                                )}
                                {lesson.status === 'complete' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '0.75rem', padding: '0.6rem 0.875rem' }}>
                                        <CheckCircle2 size={14} color="#22c55e" />
                                        <span style={{ fontSize: '0.78rem', color: '#22c55e', fontWeight: 600 }}>You completed this lesson</span>
                                    </div>
                                )}

                                {/* Section tabs */}
                                <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: 2 }}>
                                    {lesson.sections.map((s, i) => (
                                        <button key={i} onClick={() => setSectionIdx(i)} style={{
                                            flexShrink: 0, padding: '0.38rem 0.75rem', borderRadius: '0.5rem',
                                            background: sectionIdx === i ? `${color}20` : 'rgba(255,255,255,0.04)',
                                            border: sectionIdx === i ? `1px solid ${color}50` : '1px solid rgba(255,255,255,0.07)',
                                            color: sectionIdx === i ? color : 'rgba(255,255,255,0.4)',
                                            fontSize: '0.72rem', fontWeight: sectionIdx === i ? 700 : 400,
                                            cursor: 'pointer', fontFamily: ff,
                                            whiteSpace: 'nowrap',
                                        }}>
                                            {i + 1}. {s.heading.split(' ').slice(0, 3).join(' ')}
                                        </button>
                                    ))}
                                </div>

                                {/* Section content */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={sectionIdx}
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.16 }}
                                        style={{
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(255,255,255,0.07)',
                                            borderRadius: '1rem',
                                            padding: '1.25rem',
                                            marginBottom: '1rem',
                                        }}
                                    >
                                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color, marginBottom: '0.75rem' }}>
                                            {lesson.sections[sectionIdx].heading}
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.86rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                                            {lesson.sections[sectionIdx].body}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Nav buttons */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <button
                                        onClick={() => setSectionIdx(Math.max(0, sectionIdx - 1))}
                                        disabled={sectionIdx === 0}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '0.35rem',
                                            padding: '0.55rem 0.875rem', borderRadius: '0.65rem',
                                            background: 'transparent', border: '1px solid rgba(255,255,255,0.08)',
                                            color: sectionIdx === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.55)',
                                            fontSize: '0.78rem', cursor: sectionIdx === 0 ? 'not-allowed' : 'pointer', fontFamily: ff,
                                        }}
                                    >
                                        <ArrowLeft size={13} /> Previous
                                    </button>
                                    {sectionIdx < lesson.sections.length - 1 ? (
                                        <button
                                            onClick={() => setSectionIdx(sectionIdx + 1)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '0.35rem',
                                                padding: '0.55rem 1rem', borderRadius: '0.65rem',
                                                background: `${color}20`, border: `1px solid ${color}40`,
                                                color, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', fontFamily: ff,
                                            }}
                                        >
                                            Next Section <ChevronRight size={13} />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={onClose}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '0.35rem',
                                                padding: '0.55rem 1rem', borderRadius: '0.65rem',
                                                background: `linear-gradient(135deg,${color},${color}aa)`,
                                                border: 'none', color: '#0a0a0f',
                                                fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', fontFamily: ff,
                                            }}
                                        >
                                            <CheckCircle2 size={13} /> Complete
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}