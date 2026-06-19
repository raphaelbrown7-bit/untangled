import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { useSubscription } from '@/hooks/useSubscription';
import { base44 } from '@/api/base44Client';
import ContextualResources from '@/components/learn/ContextualResources';
import ImmersiveLessonModal from '@/components/learn/ImmersiveLessonModal';

const FREE_LESSON_LIMIT = 3; // lessons 1–3 are free

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

const LESSONS = [
  {
    num: 1, title: 'Market Orientation', sub: 'Understand where we are in the market cycle.',
    tags: ['Cycles', 'Awareness'], status: 'complete', readTime: '8 min read', emoji: '🧭',
    content: [
      {
        heading: 'Why You Need to Know Where You Are Before You Do Anything Else',
        body: `Imagine getting in your car to drive somewhere you've never been. You punch the destination into the GPS, but there's a problem — the GPS doesn't know your starting point. It can't plot a route without one. That's exactly what it's like to invest in crypto without first understanding where the market is right now.

Most people skip this step entirely. They see a friend posting gains, they Google "how to buy Bitcoin," and they're in — without any sense of whether they're walking in at a reasonable point or at the absolute peak of a frenzy. That single mistake — buying at the wrong stage of the cycle — is responsible for more lost money than almost any other error beginners make.

Understanding market orientation doesn't require charts, technical analysis, or a finance degree. It requires you to answer one simple question: "Based on everything I can observe, where are we in the cycle right now?" That question — and its answer — should come before any purchase decision. Before any plan. Before anything.`
      },
      {
        heading: 'Markets Move in Seasons — And Every Season Has a Different Playbook',
        body: `Think of the market like the four seasons. Each one has a different feel, different rules, and requires a completely different response.

Spring (Accumulation): Prices have fallen a long time. Most people have given up and stopped paying attention. News headlines are quiet or negative. This is actually one of the best environments to be quietly, patiently adding to positions — because assets are cheap and the panic has passed. The problem is it feels awful because nothing is happening yet.

Summer (Expansion): Things start to pick up. Prices begin rising. A few news stories appear. People who left start paying attention again. Volume on exchanges increases. This is a phase where thoughtful investing can do very well — you're early enough to benefit from the growth but the hysteria hasn't arrived yet.

Autumn (Euphoria): This is the dangerous season. Everyone is talking about crypto. Taxis, barbershops, dinner tables. Prices feel like they can only go up. Influencers are calling for impossible targets. New projects launch daily and they all seem to be "going to the moon." This is the phase where most beginners pile in — because it's when it feels the most exciting. But it's also when the risk is highest, because the cycle is running out of runway.

Winter (Contraction): The music stops. Prices fall, sometimes dramatically. Headlines turn negative. People who bought in autumn are hurting badly. A lot of projects die. This phase feels terrible to live through — but it's also the one that sets up the next Spring. Winter isn't failure. It's a reset.

The critical insight here is not just what the seasons are — it's that what works in one season actively backfires in another. A strategy that made you money in Summer could destroy you if applied in Autumn. Knowing which season you're in doesn't just inform your decisions — it protects you from making the exact wrong move at the exact wrong time.`
      },
      {
        heading: 'Simple Signals Anyone Can Read — No Expertise Required',
        body: `You don't need a Bloomberg terminal to get a general sense of where the market is. You just need to be observant and honest about what you're seeing.

The "taxi driver test": If your taxi driver, your dentist, your aunt who never talks about money, or your coworker who knows nothing about finance is suddenly telling you about a crypto they heard about — that's a strong signal you're in late cycle territory. Not a guarantee, but a serious warning sign worth respecting.

Media coverage: When crypto is dominating front pages and mainstream TV, it's typically later in the cycle. When it's nowhere to be found, when the only coverage is about how it failed or died — that's often closer to the beginning.

How long has this run been going: If prices have already gone up 3x, 5x, 10x from their recent lows, you're likely not early anymore. That doesn't mean it can't go higher. But the math of risk has shifted dramatically. Buying after a big run-up means you're buying from people who are already sitting on profits — and those people will eventually sell.

Your own emotional response: If you're genuinely excited, feeling FOMO (fear of missing out), or feeling like you'll regret it forever if you don't buy now — pause. That emotional pull is often a sign you're reacting to the cycle rather than reasoning about it. The best buying opportunities never feel exciting in the moment. They feel boring, uncomfortable, even scary.

None of these signals is definitive on its own. But combined, they give you a picture. And that picture is the starting point for everything else.`
      },
      {
        heading: 'What to Do With This Knowledge — Practical Steps',
        body: `Once you have a sense of where you are in the cycle, the question becomes: now what? Here's how it maps to action.

If it seems like Spring or early Summer: This is generally a more favourable environment for beginning or adding to positions. Risk is comparatively lower (though never zero). If you have a plan, this is a reasonable window to execute it. Don't wait for certainty — Spring never announces itself with a banner.

If it seems like mid-to-late Summer: Still viable, but you should be sizing your positions more carefully. Don't bet the house. A steady, small, regular buying approach works well here. The gains may feel slower than buying all at once, but you're protected if the market stalls.

If it feels like Autumn (euphoria is in the air): This is the time for your most disciplined behaviour. Don't increase position sizes. Don't chase new projects because they're trending. If you already have gains, this is when you should be thinking about taking some of them off the table — not adding more. The temptation to do the opposite will be enormous.

If it feels like Winter: Don't panic. If you've sized your positions correctly, a Winter is survivable. It's also a time to study, learn, and prepare for Spring. The people who do well in the next cycle are usually the ones who spent the previous Winter getting better — not crying over losses.

One final rule worth writing down: when you genuinely cannot tell what season it is — when the signals are mixed and the picture is unclear — that ambiguity is itself a signal to move slowly and carefully. The market will always offer another opportunity. The capital you protect now is the capital you'll deploy at the right time later.`
      },
      {
        heading: 'The Most Important Rule: Don\'t Act Blindly',
        body: `You don't need to perfectly call the top or bottom of any cycle. Nobody does that consistently — not professional fund managers, not analysts, not the people on YouTube who claim they do. What you need is a general honest assessment of where things stand, so that you're not flying completely blind.

The investors who consistently do well in crypto are not the ones with the best predictions. They're the ones who are never surprised by what the market is doing — because they've already thought through what's likely in each scenario and what they'll do. They've asked "if prices drop 40% from here, what do I do?" before prices drop. They've asked "if they double from here, how do I behave?" before the doubling happens.

Market orientation is the first tool in that preparation. Before you make a single purchase, before you build a plan, before you pick an asset — know the season. It won't eliminate risk. Nothing does. But it will ensure you're never acting without at least one crucial piece of context. And in a market designed to confuse and excite you into poor decisions, that clarity is worth more than almost any other edge.`
      },
    ]
  },
  {
    num: 2, title: 'What Is Crypto?', sub: 'The honest beginner\'s foundation.',
    tags: ['Basics', 'Foundation'], status: 'complete', readTime: '8 min read', emoji: '₿',
    content: [
      {
        heading: 'Start With the Problem It Was Designed to Solve',
        body: `To understand crypto, you first need to understand the problem it was built to fix. And that problem is simpler than most people realise.

Think about the last time you sent money to someone. Maybe you used your bank's app, PayPal, or a wire transfer. Whatever method you used, there was an invisible third party sitting in the middle — processing the transaction, approving it, keeping a record of it, taking a fee, and holding the power to block or reverse it if they decided to.

That might seem fine — and most of the time, for most people in stable countries, it is. But zoom out. There are roughly 1.4 billion adults in the world who don't have a bank account. They can't easily send money internationally. They can't store value in a trusted institution. They can't participate in the modern financial system because it requires them to have documents, addresses, credit histories, and geographic luck that they don't have.

Even for people who do have bank accounts, the system has its problems. Banks can freeze your account. International transfers can take days and cost significant fees. Central governments can inflate currencies, eroding savings that people worked decades to build. In 2008, the entire global financial system nearly collapsed because of decisions made by institutions that most regular people had no say in — and those regular people paid the price.

Bitcoin was created in 2009, one year after that crisis, with a radical idea: what if we could remove the middleman entirely? What if people could send value directly to each other — like sending an email — without needing a bank to approve it, hold it, or charge for it?`
      },
      {
        heading: 'What Crypto Actually Is — In Plain English',
        body: `Crypto is digital money that nobody owns or controls. That's the simplest possible description — and it's the one that matters most.

Here's what it means in practice. Traditional money exists because a government or central bank says it does. The value of a dollar is backed by trust in the US government. If that trust collapses, the currency collapses. We've seen this happen repeatedly throughout history — hyperinflation in Weimar Germany, Zimbabwe, Venezuela, and elsewhere.

Crypto exists differently. It runs on something called a blockchain — a continuously growing list of records (called blocks) that are linked together and secured using cryptography. Here's the key: that blockchain isn't stored in one place. It's copied and maintained simultaneously on thousands of computers all over the world. No single person, company, or government controls it. If you tried to shut it down, you'd have to shut down every single one of those thousands of computers, in every country, at the same time. It's practically impossible.

Think of the blockchain like a shared Google spreadsheet — except nobody owns the Google account. Everyone can see every transaction that's ever been made. Nobody can secretly change a past record without every other participant in the network immediately knowing. That transparency and that resistance to tampering is what makes it trustworthy.

Bitcoin was the first and is the most well-established. It was designed specifically to be a store of value — digital gold. Ethereum came later and added programmability: you can build entire applications on top of it, not just send money. From there, thousands of other cryptocurrencies have emerged — some solving real problems, many purely speculative, some outright fraudulent. Knowing which category something falls into is a critical skill you'll develop as you go deeper.`
      },
      {
        heading: 'What Crypto Is NOT — Getting Honest About the Hype',
        body: `Because so much confusion surrounds this space, it's worth being equally clear about what crypto is not.

It is not a guaranteed way to make money. The history of crypto is full of stories of people who made extraordinary gains — but it's equally full of stories of people who lost everything. For every person who bought Bitcoin at $5,000 and sold at $60,000, there's someone who bought at $60,000 and is still waiting. The assets are real. The returns are not guaranteed.

It is not untraceable crime money. This is a common misconception from early media coverage. In reality, blockchain transactions are more transparent than cash — every transaction is permanently and publicly recorded. Law enforcement has become increasingly sophisticated at tracing crypto transactions, and major exchanges are required by law in most countries to verify their users' identities.

It is not a fad that will disappear. The technology is real and it's being adopted at serious scale. Major banks are building on blockchain infrastructure. Visa and Mastercard are integrating it into their networks. Countries are experimenting with digital versions of their own currencies built on similar principles. Whatever you think of the speculative side of crypto, the underlying technology is becoming part of the permanent fabric of global finance.

It is not something you need to go all-in on. This is perhaps the most practically important clarification. You do not need to invest your life savings, quit your job, or become obsessed with crypto to benefit from understanding it. A thoughtful, measured engagement with the space — starting small, learning as you go — is not just acceptable, it's the smartest way in.`
      },
      {
        heading: 'Why This Actually Matters for Regular People',
        body: `Here's the thing that often gets lost in all the noise about prices and gains: the reason crypto matters for ordinary people has very little to do with making quick money.

In the past, building wealth through investing required access to systems that excluded most people. A brokerage account. A minimum investment. A financial advisor. The right country, the right income, the right documentation. The history of wealth accumulation is largely a history of access — those who had access to good financial infrastructure built wealth; those who didn't, couldn't.

Crypto represents the first time in history that the entry barrier to holding and growing assets is essentially zero. Anyone with a smartphone and an internet connection — anywhere in the world — can participate. No broker required. No bank required. No permission from any institution. You hold your own assets, you make your own decisions, and nobody can freeze your account or inflate away your savings without you having a say.

That's not a trivial thing. That's a genuinely new capability for humanity. And while most of the headlines focus on price movements, this underlying shift — toward individual financial sovereignty — is the deeper story worth paying attention to.

For you, practically speaking, this means that what you're learning isn't just "how to buy Bitcoin." It's a new literacy. A way of understanding and participating in a financial system that is becoming increasingly important, that will affect future generations profoundly, and that — understood correctly — can be a genuine tool for building stability and wealth over time. That's the foundation everything else in this curriculum builds on.`
      },
      {
        heading: 'A Brief Honest Map of the Space',
        body: `You'll hear a lot of terms thrown around in crypto. Here's a no-nonsense breakdown of the landscape so you can orient yourself without being overwhelmed.

Bitcoin (BTC): The original. Created in 2009. Designed as a digital store of value with a fixed supply of 21 million coins — no more will ever be created. It's the most widely held, most institutionally accepted, and most tested crypto asset in existence. If crypto is a country, Bitcoin is its capital.

Ethereum (ETH): The second largest. Think of it as the operating system of the crypto world. Most apps, financial tools, NFT platforms, and decentralised services are built on Ethereum. It's more complex than Bitcoin and more volatile, but it has enormous real-world utility.

Stablecoins (USDC, USDT): A type of crypto designed to always equal $1. They don't rise or fall with the market. They're useful for holding value inside the crypto system without exposure to price swings.

Altcoins: Everything else. Thousands of them exist. Some have genuine innovation behind them. Many are copies or experiments. Some are outright scams. The further down the list you go from Bitcoin and Ethereum, the more research you need to do before considering investing.

DeFi (Decentralised Finance): Applications that replicate traditional financial services — lending, borrowing, trading — but with no central authority. High potential, high complexity, high risk for beginners.

NFTs (Non-Fungible Tokens): Digital ownership certificates for unique items. The 2021-22 hype cycle gave these a bad reputation, but the underlying concept — provable digital ownership — has legitimate long-term applications.

You don't need to be an expert in all of these right now. But knowing they exist, and where they fit in the overall picture, means you won't be caught off guard when you encounter them.`
      },
    ]
  },
  {
    num: 3, title: 'How to Use Crypto in the Market', sub: 'Turn knowledge into structured action.',
    tags: ['Strategy', 'Action'], status: 'complete', readTime: '8 min read', emoji: '⚙️',
    content: [
      {
        heading: 'The Gap Between Knowing and Actually Doing',
        body: `You could spend six months reading everything ever written about crypto. You could watch hundreds of hours of educational content. You could follow every analyst and understand every concept. And then the market drops 30% in a week and all of that knowledge evaporates — replaced by a knot in your stomach and an urgent desire to do something.

This is the gap between knowing and doing. And it's the reason most well-informed people still make terrible decisions in markets. Information doesn't protect you from bad decisions. Processes do.

A process is different from knowledge. Knowledge is "I understand that markets are cyclical and pullbacks are normal." A process is "When my position drops by 25%, I will do X — not think about it, not reconsider it, not ask my friend what they think. I will do X, because I decided that ahead of time." The process is what you execute when the emotion hits. The knowledge is just the background context.

This lesson is about building that process. Not a complicated one — you'll refine it over time. But a simple, written, honest framework for how you'll actually engage with this market. Because engaging without a process is just gambling with extra steps.`
      },
      {
        heading: 'Three Decisions That Define Every Investment',
        body: `Every interaction with the crypto market comes down to three decisions: when to buy, how much to put in, and when to sell. Most people handle all three poorly. Let's break down how to do each well.

When to buy: The first rule is to never buy something you don't understand. If you can't explain, in plain language, what a crypto project does and why it has value — that's not an investment, it's a lottery ticket. The second rule is to only buy when you've already decided what you'll do if it falls. If your answer to "what if this drops 40%?" is "I don't know, hope for the best" — you're not ready to buy yet. Clarity about downside scenarios is a prerequisite for entry, not an afterthought.

How much to put in: The golden rule here is deceptively simple: only invest money you'd be genuinely okay never seeing again. Not money you can technically afford to lose but would be devastated by. Money you could lose completely and still sleep well, still pay your bills, still pursue your life normally. This isn't pessimism — it's calibration. Because crypto does occasionally go to zero for some assets, and being emotionally prepared for that reality changes how you behave in every scenario short of it.

When to sell: This is where most people fail. They have vague plans like "I'll sell when it goes high enough." That's not a plan — that's wishful thinking. A real plan includes specific price targets: "I'll sell 25% of my position at 2x, another 25% at 3x, and decide the rest based on what I know at that point." Setting these before you buy — when you're calm — is infinitely more reliable than trying to make the decision in the middle of a frenzied market.`
      },
      {
        heading: 'The Strategy Most Beginners Should Start With: Dollar-Cost Averaging',
        body: `Here's a truth that takes most people a long time to accept: nobody consistently buys at the perfect price. Not retail investors. Not professionals. Not hedge funds with billions in resources and armies of analysts. Trying to time the market perfectly is a game almost everyone loses.

There's a better approach for beginners that sidesteps the timing problem entirely. It's called dollar-cost averaging (DCA), and it works like this: instead of trying to find the perfect moment to buy, you buy a fixed amount at a fixed interval — say, $50 every two weeks, or $100 every month — regardless of what the price is doing.

When the price is high, your fixed dollar amount buys fewer units. When the price is low, it buys more. Over time, your average purchase price levels out to something reasonable — neither the peak nor the trough, but somewhere sensibly in between. You stop trying to be clever about timing and just commit to the process.

The psychological benefit is equally valuable. You remove the anxiety of "should I buy now or wait?" because the decision is already made. You buy on Tuesday. Always. Same amount. Done. You stop watching the price constantly looking for signals because the signals don't matter to your strategy. This consistency — boring as it sounds — is one of the most reliable paths for beginners to accumulate crypto positions over time without catastrophic timing mistakes.

DCA works best for assets you genuinely believe in for the long term — Bitcoin being the most obvious choice. It's not designed for speculative micro-cap projects where the fundamentals can change overnight. Pick your asset carefully, set your schedule, commit to it for at least six to twelve months, and then evaluate.`
      },
      {
        heading: 'How to Not Be Played By the Market\'s Emotional Design',
        body: `Here's something important that most financial education skips: the market is, in a very real sense, designed to provoke emotional reactions that lead to bad decisions. Not by any single conspiracy — but by the collective behaviour of millions of participants, each of whom is also subject to the same emotional pressures.

When prices fall sharply, the atmosphere in the market shifts to fear. News stories appear about collapse and failure. Social media fills with people declaring it's over. The emotional pressure on every holder is to sell — to get out before it gets worse. This is typically the worst possible time to sell. Yet it's when the most selling happens.

When prices rise sharply, the atmosphere shifts to greed and FOMO. Friends are posting profits. Channels are full of targets and predictions. New projects seem to appear every day, all of them promising massive returns. The emotional pressure is to buy more, diversify into riskier things, maybe even borrow to increase your exposure. This is typically the worst possible time to do most of those things. Yet it's when the most buying from retail investors happens.

Notice the pattern: the market tends to provoke the most buying when prices are highest and the most selling when prices are lowest. This is the opposite of rational behaviour — buy low, sell high — but it's what emotions produce in markets.

The antidote is not to become emotionless. It's to make your decisions before the emotional moments arrive. Your plan, written in a calm moment, is smarter than your reaction in a pressured one. That's not a platitude — it's the foundational principle of disciplined investing. Write your plan. Refer to it when the market tries to override it. The market's mood is not your boss.`
      },
      {
        heading: 'Building Your First Action Framework — Step by Step',
        body: `Let's make this concrete. Here's a simple framework you can actually build and use.

Step 1 — Decide your total exposure: Before you buy anything, decide the maximum percentage of your savings you're willing to put into crypto. A common starting range for beginners is 5–10%. Set this limit and commit to it as a hard ceiling, not a guideline.

Step 2 — Choose your starting asset: For first-time investors, Bitcoin is the most rational starting point. It's the most established, most understood, and most institutionally backed. You can expand from there once you're comfortable.

Step 3 — Set your buying schedule: If you're starting with DCA, decide how much and how often. Write it down. Set a calendar reminder if needed. Make it as automatic as possible.

Step 4 — Set your targets before you buy: At what price will you take some profit? At what point will you decide the investment isn't working and exit? Even rough numbers are better than none. Revisit and refine them, but have them.

Step 5 — Set a review date, not a daily check: Decide you'll evaluate your positions once a week, or once a month. Checking prices daily almost never leads to better decisions and almost always leads to more anxiety and more impulsive actions.

Step 6 — Write all of this down: A plan you haven't written doesn't really exist. When prices move dramatically, you won't remember your calm logic from weeks ago. A single page with your rules is your anchor when the market tries to untangle you.

This framework isn't complex. It doesn't require expertise. It requires honesty and commitment. And those two things, consistently applied, are worth more than any market insight you'll ever come across.`
      },
    ]
  },
  {
    num: 4, title: 'Risk & Protection', sub: 'Protect capital before you grow it.',
    tags: ['Risk', 'Protection'], status: 'complete', readTime: '8 min read', emoji: '🛡️',
    content: [
      {
        heading: 'The Most Important Rule You\'ll Ever Read in Investing',
        body: `There's a rule in investing that sounds obvious until you really understand it: never invest money you cannot afford to lose. Not as a comfortable guideline. Not as a caveat on a disclaimer. As the first, most important, non-negotiable foundation of every decision you make in crypto.

Here's why it matters so deeply — and it goes beyond just the financial pain of losing money.

When you invest money you actually can't afford to lose — rent money, emergency money, money you need for bills or family — you change how you make decisions. You become emotionally fragile. Every price drop feels catastrophic because it is. You can't hold through a normal correction because the pressure of needing that money is too great. So you sell at the worst possible time. Then you watch it recover without you. Then you buy back in when it feels safer — which is usually after a big run-up, so you're buying expensive. And the cycle repeats: sell low, buy high, lose money.

This isn't a personality flaw. It's what happens to anyone under real financial pressure. The fix isn't willpower — it's not putting yourself in that position in the first place. Invest only from a position of genuine security: emergency fund in place, bills covered, no high-interest debt, no financial obligation that could be jeopardised by market movement. From that position, crypto becomes a rational long-term play. Without it, it's a source of chronic stress with poor odds.`
      },
      {
        heading: 'Position Sizing: How Much Is Actually the Right Amount?',
        body: `One of the most frequently searched questions from beginner investors is some version of: "how much should I put into crypto?" The answer varies by individual situation, but there are principled frameworks that help.

The 5–15% rule: For most people who are new to crypto, a reasonable starting range is 5–15% of their total investable savings. Not 5–15% of your entire net worth — specifically your investable savings, meaning money beyond your emergency fund and any near-term financial obligations. Within that range, where you land depends on your risk tolerance, your belief in the long-term thesis, and your stage of life.

Within your crypto allocation, concentration adds risk. If you put your entire crypto budget into one small altcoin, you're one bad announcement, one technical failure, or one exit scam away from losing everything in that bucket. Spreading across two or three assets — starting with the most established ones — provides meaningful protection without diluting the opportunity.

A useful mental test: imagine your entire crypto investment dropped to zero tomorrow. Not halved — zero. How would you actually feel and how would your life actually be affected? If the honest answer is "devastated and seriously harmed financially," your position is too large. If the honest answer is "I'd be disappointed and annoyed but I'd be okay," you're in a reasonable zone.

As you gain experience, as you understand the space better, and as your financial situation improves, you can revisit your allocation. But starting small and growing carefully is far superior to starting large and being forced into bad decisions by oversized exposure.`
      },
      {
        heading: 'Understanding Leverage — And Why You Should Avoid It Until You\'re Expert',
        body: `In crypto markets, many platforms offer something called leverage — the ability to borrow money to amplify your position. A 5x leveraged position means you're controlling $500 worth of crypto for every $100 you actually put in. It sounds appealing, especially when you're watching prices go up.

Here's what actually happens.

Leverage amplifies everything symmetrically — including losses. If you use 5x leverage and your position moves against you by just 20%, your entire $100 is gone. You're liquidated. The platform keeps it. There's no time to recover, no chance to hold and wait for a bounce. You're out.

In a market as volatile as crypto — where 20–30% moves in a single day are not unusual — leverage isn't just risky. It's a near-guarantee of eventually being wiped out if you use it repeatedly. Studies of retail trading data consistently show that the vast majority of retail traders using leverage lose money. Not some of them — most of them. The ones who profit are typically professional traders with sophisticated systems, years of experience, and risk management infrastructure that individual retail investors simply don't have.

For beginners — and for most intermediate investors — leverage has no place in a healthy crypto strategy. The potential upside of unlevered crypto is already extraordinary by historical standards. Adding leverage to chase even more return while multiplying the downside risk is one of the most reliably destructive things you can do with money. Avoid it. When you're genuinely expert and deeply experienced, you can revisit the question. Until then: unlevered, patient investing always wins over the long run.`
      },
      {
        heading: 'How to Handle a Position That\'s Going Against You',
        body: `Every investor — without exception — has positions that go wrong. The question isn't whether it will happen. It's how you'll respond when it does.

The most common and most costly mistake is what's called "hoping." A position drops 20%, 30%, 40%, and instead of following a predetermined exit rule, the investor tells themselves "it'll come back." Sometimes it does. But often, the same reasoning that led to the drop continues — the project has a real problem, or the market has shifted — and the position keeps falling. The small, manageable loss that could have been cut at 25% becomes an 80% loss that genuinely changes the investor's financial situation.

Before you make any investment, set what's called a stop-loss level in your mind — a price at which you accept that the thesis isn't playing out and exit. This isn't a formal order you have to place; it's a commitment you make to yourself. "If this falls below X, I'm out." The key is deciding this before you're in the trade — before you're emotionally attached to the position.

Once you've set it, honour it. The emotional resistance to accepting a loss is one of the most powerful forces in investing. It feels wrong to sell something that's already fallen — it feels like you're "locking in" the loss. But the loss is already real the moment the price moved. What you're actually deciding is whether to limit it or let it grow.

A small, accepted, honoured loss is recoverable. It's disappointing but survivable. You learn from it, adjust your process, and deploy your remaining capital in better opportunities. A stubbornly held loss that grows to 80% or 90% can permanently damage both your finances and your relationship with investing. One of the most valuable things you can build as an investor is the discipline to be wrong gracefully.`
      },
      {
        heading: 'Security: The Risks You Might Not Be Thinking About',
        body: `In traditional finance, if someone hacks your bank account, there are protections. Your bank can reverse fraudulent transactions. Government insurance covers deposits up to certain limits. There are systems of recourse.

In crypto, those protections largely don't exist. If someone gains access to your funds and moves them, those transactions are permanent and irreversible. There's no customer service line that can get it back. This is the other side of the "no middleman" coin — the same feature that gives you financial sovereignty also means the responsibility for security sits entirely with you.

The most important security concept for every crypto holder to understand is the seed phrase (also called a recovery phrase). When you set up a non-custodial wallet — one where you actually hold your own crypto rather than leaving it on an exchange — you're given 12 or 24 random words. Those words are the master key to everything in that wallet. Anyone who has them can take everything. No encryption, no two-factor authentication, no password stands between them and your funds if they have the seed phrase.

The rules around seed phrase security are absolute: never photograph it. Never store it digitally. Never type it into any website, app, or form that asks for it. Write it on paper and store that paper somewhere genuinely safe. And understand this clearly — no legitimate company, exchange, project, wallet provider, or person will ever ask you for your seed phrase. If someone does, stop immediately. It is 100% of the time a scam.

For significant amounts, hardware wallets — physical devices that store your crypto keys offline — provide an additional layer of protection. They're not mandatory for small positions, but for anything that represents meaningful wealth, they're worth the small investment.

Start safe. Stay safe. The technical sophistication of your investment strategy matters far less than whether you still have access to your funds.`
      },
    ]
  },
  {
    num: 5, title: 'Crypto Landscape', sub: 'Know what you\'re navigating.',
    tags: ['Landscape', 'Research'], status: 'available', readTime: '8 min read', emoji: '🌐',
    content: [
      {
        heading: 'Why "Crypto" Is Not One Thing',
        body: `Saying you invest in "crypto" is a bit like saying you invest in "companies." It's technically true, but it tells you almost nothing about what you actually hold, what the risks are, or what you can reasonably expect. The crypto landscape is vast, varied, and spans a spectrum from genuinely transformative technology to obvious fraud — sometimes both in the same day.

Understanding this landscape isn't just useful for making investment decisions. It's essential for having conversations, evaluating news, recognising opportunities, and — critically — spotting when someone is trying to take advantage of your lack of familiarity.

When most people hear "crypto," they think of Bitcoin. But Bitcoin represents only one of thousands of different crypto assets. It's the most recognised, most established, and most valuable — but understanding the broader ecosystem means understanding what else is out there, how these different assets relate to each other, and how to evaluate them with a discerning eye.

The good news is that you don't need to understand all of them deeply. You need a framework — a way of categorising and evaluating what you encounter — so that when someone pitches you on the next big project, you have the tools to assess it intelligently rather than just reacting to excitement.`
      },
      {
        heading: 'Bitcoin, Ethereum, and Everything Else — The Three-Tier Framework',
        body: `A simple, useful way to think about the crypto landscape is in three tiers.

Tier 1 — Bitcoin: Bitcoin is genuinely unique. It has a fixed supply of 21 million coins, hardcoded into its protocol and impossible to change without the consensus of the entire network. No government can print more. No company controls it. It's been running for over 15 years, has survived repeated crashes, regulatory attacks, exchange failures, and constant predictions of its death — and it has always recovered. Major institutions, publicly traded companies, pension funds, and sovereign wealth funds now hold it. It's not perfect, but it's the closest thing the crypto world has to a "safe haven" asset. Think of it as digital gold.

Tier 2 — Ethereum and established Layer-1s: Ethereum is the backbone of most of what we call the "crypto ecosystem" — NFTs, decentralised finance, stablecoins, and the majority of applications built on blockchain all run on or interact with Ethereum. Beyond Ethereum, a handful of other established networks — Solana, Avalanche, and others — compete for users and developers. These are real, established networks with significant usage and deep technical communities. They're more complex and volatile than Bitcoin, but they're not speculative in the way most altcoins are.

Tier 3 — Everything else: This is a vast category containing thousands of projects. Some are genuinely innovative and building real things. Many are copies of better projects. Some are outright scams built from the start to extract money from investors. The problem for beginners is that these three types can look identical on the surface. All of them have polished websites, enthusiastic communities, and compelling roadmaps. Distinguishing real innovation from elaborate fiction requires time, experience, and the research framework we'll cover next.`
      },
      {
        heading: 'Five Questions to Ask Before Putting Money Into Anything',
        body: `Before putting money into any crypto project — regardless of how excited you are, how many people are talking about it, or how much it has already moved up — ask these five questions. Honest answers will filter out the majority of bad investments.

One: What does it actually do? Not in marketing language — in plain terms. "It's a decentralised smart contract platform enabling seamless cross-chain interoperability" is not an answer. "It helps banks settle international payments faster and cheaper" is an answer. If you can't find a simple, honest explanation of the problem it solves and how, that's a warning sign.

Two: Who built it and are they accountable? Can you find the founders' names, professional histories, and public track records? Do they appear at conferences, have LinkedIn profiles, have built things before? Anonymous teams aren't automatically disqualifying — Bitcoin's creator, Satoshi Nakamoto, is still unknown — but anonymous teams with bold promises and no track record deserve extra scepticism.

Three: Is anyone actually using it? Great ideas are plentiful. Products people actually use are valuable. Check on-chain data (publicly available on blockchain explorers) for real transaction volumes, active addresses, and genuine usage. A project with a $500 million market cap and 200 daily active users has a problem.

Four: How is the supply distributed? Who holds the majority of this coin? If a small group of insiders, founders, or early investors hold 40–60% of the total supply, they can — and statistically often do — sell into any price increases, collapsing the price for everyone else. Healthy projects have broadly distributed supply with clear vesting schedules that prevent insider dumping.

Five: Does anything better already exist? If the project is solving a problem that Bitcoin, Ethereum, or another established player already solves — what is the specific advantage this one offers? Does it actually deliver that advantage? Being a second or third-mover into a crowded space with no clear differentiation is not a compelling investment thesis.`
      },
      {
        heading: 'Stablecoins — The Bridge Between Crypto and Calm',
        body: `Stablecoins deserve their own discussion because they serve a function that many beginners don't appreciate until they've been through a market downturn.

A stablecoin is a type of cryptocurrency designed to maintain a constant value — almost always $1. The most widely used stablecoins are USDC (issued by Circle) and USDT (issued by Tether). Unlike Bitcoin or Ethereum, they don't rise or fall with market sentiment. One USDC is always worth approximately $1, whether the rest of the market is crashing or surging.

Why do they matter? They let you stay "inside" the crypto ecosystem — maintaining access to exchanges, DeFi platforms, and other on-chain opportunities — without being exposed to the volatility of price-moving assets. 

Here's a practical example: imagine you've been holding Bitcoin and it's doubled in value. You want to take some profit — but you're not sure if you want to convert fully back to dollars in your bank account, and you know that would take a few days. Instead, you can swap your Bitcoin profit into USDC in seconds, on-chain. The value is locked at $1. If Bitcoin crashes tomorrow, your profits are protected. If Bitcoin keeps rising, you can swap back in just as quickly.

Stablecoins aren't risk-free — some have failed to maintain their peg under extreme conditions (most notably the collapse of TerraUSD in 2022, which wiped out billions). But established, audited stablecoins like USDC are backed by real dollar reserves and have maintained their value reliably through multiple market cycles. For any active participant in the crypto market, understanding how to use stablecoins as a volatility buffer is a genuinely useful skill.`
      },
      {
        heading: 'How to Research Without Getting Lost in the Noise',
        body: `The crypto internet is, bluntly, an extraordinary noise machine. Influencers, telegram groups, Reddit threads, Twitter (X) accounts — all of them are simultaneously generating signal and noise in roughly equal measure. Learning to distinguish the two is a skill that takes time, but here are principles that help.

Primary sources over secondary commentary: Go to the project's actual website. Read the whitepaper (the document that explains the technology, the economics, and the vision). Look at the GitHub repository if one exists — an active codebase is a sign of genuine development; an empty or stagnant one is a warning. These primary sources can't be faked as easily as social media posts.

On-chain data tells the truth: Blockchain activity is public and verifiable. Tools like Etherscan, Glassnode, CryptoQuant, and Dune Analytics let you see actual usage data — how many transactions are happening, who's moving coins, whether whale wallets are accumulating or distributing. This data is harder to manipulate than marketing materials.

Treat price performance as one data point, not the data point: A coin that has gone up 500% recently is not automatically a good investment. Sometimes it means it's been discovered and is genuinely valuable. Often it means a pump has occurred and you're looking at the tail end of it. Past performance tells you what happened; it doesn't tell you what will happen.

Follow people who explain their reasoning: Anyone can make a price prediction. Very few people explain transparently why they believe what they believe, what would change their mind, and what their track record of predictions looks like. If someone in crypto can't explain their thesis in plain language without hiding behind jargon or hype — that's a signal about the quality of their thinking.

Your best protection as a beginner is simplicity: stick to well-established assets, learn deeply before branching out, and treat any urgent-sounding opportunity with heightened scepticism. The opportunities in crypto aren't going anywhere. Take your time.`
      },
    ]
  },
  {
    num: 6, title: 'Putting It All Together', sub: 'Build your personal foundation system.',
    tags: ['System', 'Foundation'], status: 'available', readTime: '8 min read', emoji: '🔗',
    content: [
      {
        heading: 'Why Having a System Matters More Than Having Good Information',
        body: `Think back to the last major market crash you heard about. Whether it was the 2020 COVID crash, the 2022 crypto bear market, or any other significant downturn — the pattern is always the same. People who had a system survived it and often came out ahead. People who were winging it made emotional decisions they later regretted.

Here's the paradox: the information about what to do was available to everyone. You could read everywhere that markets are cyclical, that crashes are temporary, that holding through downturns is typically the right move for long-term investors. The information was not the problem. The lack of a personal system that made that information actionable was.

A system is different from information. Information says "downturns are normal and temporary." A system says "when my portfolio drops by 30%, I do not sell anything. I review my position sizes once a month. I refer to my written investment plan. I do not make additional decisions until 48 hours after any significant market movement." See the difference? One is a piece of knowledge. The other is a set of instructions for how to behave in a specific situation before that situation arrives.

Most people in crypto react. They see prices move and they respond to the movement. A system means you stop reacting and start executing. You don't have to figure out what to do in the moment because you've already figured it out. That's not just better for your finances — it's better for your mental health.`
      },
      {
        heading: 'The Four Pillars of a Personal Investment System',
        body: `A personal investment system doesn't need to be sophisticated. In fact, the best ones are simple enough to review and follow in five minutes. Here are the four things yours needs to contain.

Pillar 1 — Market Assessment Protocol: How and when do you check what the market is doing? This doesn't mean checking prices constantly. It means: once a week (or whatever cadence you choose), you take ten minutes to honestly assess where you think the cycle is and whether it changes anything about your plan. If the answer is usually "no," you've built a good plan. If every week you're reconsidering everything, your plan isn't solid enough yet.

Pillar 2 — Position Clarity: You should know, at any moment, exactly what you hold, why you hold it, what percentage of your savings each position represents, and what would have to change for you to exit it. Not vaguely — specifically. If you can't answer "why do I own this?" clearly and concisely, that's a problem worth fixing before the market forces you to think about it.

Pillar 3 — Decision Rules: These are your "if/then" statements. If Bitcoin drops 25% from my purchase price, I will do X. If Ethereum doubles from current levels, I will do Y. These are written, specific, decided in advance. They are not negotiated in the middle of price action. They are not subject to what a friend or influencer says in the moment. They exist because past-you — who was calm and thinking clearly — made better decisions than present-you will when emotions are running hot.

Pillar 4 — Review Schedule: When do you formally sit down and assess your positions and your plan? Not daily (that just creates anxiety without improving decisions). Weekly or monthly is usually right. The review is structured: has anything changed about the assets I hold? Are my position sizes still within the limits I set? Is my overall allocation still within my tolerance? If everything checks out, you close the laptop and go live your life. The review ends the temptation to tinker.`
      },
      {
        heading: 'Write It Down — Why This Isn\'t Optional',
        body: `A system that exists only in your head isn't a system. It's an intention. And intentions evaporate under pressure.

When Bitcoin drops 40% in a week, you will not remember — not clearly, not reliably — the calm reasoning you did three weeks ago when you decided to hold through corrections of up to 50%. What you will feel is fear, urgency, and social pressure (because everyone around you will be panicking). In that environment, a plan you remember hazily is as useful as no plan at all.

A written plan is different. You can physically read the words you wrote when you were calm. You can see "I decided I would hold unless the fundamentals changed" in your own handwriting. That specificity and tangibility is what creates actual discipline in live market conditions.

Your written plan doesn't need to be long. A single page is fine. It should answer: what am I invested in? Why? What are my profit targets? At what point do I consider I was wrong and exit? What percentage of my total savings is in crypto? When do I review? That's it. Those questions, answered honestly and concisely, create the framework you'll be grateful for during every challenging market period.

Keep it simple enough to read in under two minutes. That's the test. If it takes 20 minutes to parse, you won't reach for it in a moment of stress. Make it readable. Make it honest. Make it specific. Then keep it somewhere you can access it immediately when you need it — which will be exactly the times you're least inclined to look for it.`
      },
      {
        heading: 'Common Mistakes People Make Without a System',
        body: `It's helpful to see the patterns that emerge when people invest without a structured approach. These aren't rare edge cases — they're the standard experience of the vast majority of retail crypto investors who approach the market without a plan.

The perpetual re-entry mistake: Prices drop, so they sell. Prices recover, they buy back in at higher prices. Prices drop again, they sell again. Every cycle they lose a little more. Without a written exit strategy decided in advance, selling at the wrong time feels rational in the moment — it always "makes sense" when you're doing it.

The position-size creep: They start with a small, sensible allocation — say 8% of savings. Then they make some gains. They feel confident. They add more. The gains are paper profits, so they reinvest those too. Six months later they have 40% of their savings in crypto and they're one bad week away from a genuinely life-disrupting loss. Without hard limits decided in advance, position sizes always grow toward excess during good times.

The research rabbit hole without action: They spend months reading, watching, learning — but never establish a clear framework for when they'll enter, so they never enter. The market does what markets do (goes up for a while) and suddenly they feel like they've missed it. So they rush in impulsively — at exactly the worst time — just to feel like they're participating. Planning without commitment produces worse outcomes than just starting with a clear system.

The social contagion effect: A friend makes money. They ask for tips. They follow the friend's next pick. The friend got lucky and doesn't have a real system either. Both of them lose money on the next bet. Without your own researched, personal system, you'll always be tempted to piggyback on others who seem to know more than you — and in crypto, apparent confidence is rarely correlated with actual expertise.`
      },
      {
        heading: 'Your System Will Improve — But Start Imperfect, Start Now',
        body: `Here's the most important thing to understand about building a personal investment system: it will not be perfect when you start. And that's completely fine.

Your first written plan will be rough. Your position sizes might be off. Your price targets will be guesses more than estimates. Your review cadence won't feel natural yet. You'll have uncertainty about almost everything. All of that is normal. None of it is a reason to delay.

Because the value of a system isn't that it's perfect. It's that it exists. A rough plan beats no plan. A simple set of rules beats improvising. Even a system with several flaws is better than reacting emotionally to every market movement with no structure at all. You'll refine it as you go.

The refinement process itself is valuable. When you live through your first market correction with a plan in place, you'll learn things about your own psychology — how much volatility you can actually tolerate, whether your rules held up, where your reasoning was wrong. That first-hand experience, with a framework to evaluate it against, is how you improve. You're not just building a system. You're building yourself as an investor.

Set a date. This week. Write your first plan. It's one page. It's imperfect. It exists. That's the beginning. Everything else builds from there.`
      },
    ]
  },
  {
    num: 7, title: 'Build Your First Plan', sub: 'Turn understanding into a simple personal strategy.',
    tags: ['Plan', 'Structure'], status: 'complete', readTime: '8 min read', emoji: '📋',
    content: [
      {
        heading: 'Why Most People Never Make a Plan — and What It Costs Them',
        body: `There's a predictable pattern among investors who lose money repeatedly in crypto. They aren't necessarily unintelligent or uninformed. They're planless. They operate on instinct and impulse, responding to whatever the market serves up in any given moment. When that approach gets tested — and it always gets tested — it falls apart.

There are two common reasons people skip the planning stage. The first is that when things are going well, planning seems unnecessary. Prices are rising, everything is working, why bother with all that structured thinking? The second is that when things are going badly, planning seems impossible. There's too much stress, too much uncertainty — "I'll figure it out once things calm down." But things never calm down long enough. The market moves constantly, and the spaces between intense moments are shorter than they seem.

So the planning never happens. And without a plan, every decision gets made reactively — which means it gets made under emotional pressure, which means it's statistically unlikely to be your best thinking.

The investors who build wealth through multiple cycles aren't necessarily smarter. They planned. They made their decisions when they could think clearly, wrote them down, and then executed those decisions when the market made clear thinking difficult. That's the entire advantage. It's not mysterious. But it requires deliberate effort up front — and most people don't make that effort until after a major loss teaches them why it matters.`
      },
      {
        heading: 'What a Real Investment Plan Contains',
        body: `A good personal investment plan doesn't need to be long, complicated, or filled with financial jargon. What it needs to be is honest, specific, and complete. Here's what that means in practice.

The asset: What specifically are you buying and why? This requires you to actually understand the thing you're investing in. Not just "everyone is buying it" or "I saw it trending." You should be able to write a few sentences about what it does, why you think it has long-term value, and what evidence supports that view. If you can't write those sentences, you don't yet have enough basis to invest.

Your entry conditions: Under what conditions will you buy? Will you DCA in regularly regardless of price? Or will you wait for specific price levels or market conditions? There's no single right answer — but there should be an answer. "I'll buy when I feel like it" is not an entry condition. "I'll invest $100 every first Monday of the month regardless of price" is.

Your position size: Exactly how much — in absolute dollars and as a percentage of your savings — will you invest? This number should be set before you start, not expanded as gains come in or panic sell as losses arrive. Set the number. Write it. Treat it as a commitment.

Your profit targets: At what price points will you take some or all of your profit? Setting multiple targets — 2x, 3x, 5x — and deciding what percentage you'll sell at each one is far more realistic than trying to call the top and exit in one move. Most people who hold all the way to the peak hold all the way back down too. Laddered profit-taking protects against that.

Your loss limit: At what point do you accept that this investment isn't working as planned and exit? This is uncomfortable to think about before a position goes wrong. It's essential to think about precisely because of that discomfort. Set it now, while you're calm, so you don't have to negotiate with yourself about it later when the emotion is real.`
      },
      {
        heading: 'The Power of Deciding in Advance',
        body: `Here's a simple thought experiment that illustrates why planning in advance is so powerful.

You buy Bitcoin at $40,000. You have no plan. You're optimistic and excited. Two months later it's at $28,000 — down 30%. Your gut says something has gone deeply wrong. Your social feeds are full of panic. You sell. Bitcoin subsequently recovers to $70,000. You missed the entire move and took a 30% loss.

Now replay the scenario with a plan. You buy Bitcoin at $40,000. Your written plan says you believe in a multi-year thesis, so you'll hold unless the fundamental story changes, and you'll only add at predetermined levels. Bitcoin drops to $28,000. You check your plan. Your plan says this is within the range of normal volatility you anticipated and no action is required. You're uncomfortable but you hold. Bitcoin recovers to $70,000. You sell 30% at your first target.

Same market. Same information. Completely different outcome — not because the plan was magic, but because the plan replaced a reactive decision made under pressure with a pre-decided decision made under calm.

This is the entire value of planning in advance. It doesn't require you to predict the future. It requires you to think clearly about a range of scenarios before they happen, so that when they happen you're executing rather than improvising. Your calm, planning-mode self is almost certainly smarter than your panicked, reactive-mode self. Give your future self the gift of a pre-made decision.`
      },
      {
        heading: 'Making Your Plan Realistic — And Then Committing to It',
        body: `One of the most common planning mistakes is making a plan that sounds great on paper but doesn't account for your actual emotional makeup.

You might write "I'll hold through 50% drops without selling." But have you actually experienced a 50% drop? If you haven't, you may not know that watching $10,000 become $5,000 feels completely different from reading about that scenario abstractly. Overestimating your emotional resilience leads to plans you won't follow when tested.

Be honest in your planning. How much of a drop would genuinely unsettle you? That number — not the aspirational number — is the one to put in your loss limit. Would you really be comfortable with your entire crypto allocation dropping 40%? If not, don't write a plan that assumes you would be — write one that matches who you actually are, then let that inform your position size.

Similarly, be honest about your time horizon. "Long-term" means something different to a 25-year-old than to a 60-year-old. It means something different for someone with stable income versus someone who might need liquid capital in two years. Write down your actual time horizon and make sure the rest of your plan is consistent with it. A plan built on accurate self-knowledge is one you'll actually follow. A plan built on aspiration is one you'll abandon the first time it gets uncomfortable.

Once you've built it honestly, commit to it for at least three months. Not because three months is magic — but because any plan needs enough time to be tested by real market conditions before you can evaluate it fairly. One week is not enough data. Give it time, note what works and what doesn't, and then update it thoughtfully.`
      },
      {
        heading: 'When to Review and Revise Your Plan',
        body: `A plan that never changes is rigid. A plan that changes constantly isn't really a plan at all. The question is how to tell the difference between a thoughtful revision and an emotional reaction dressed up as a revision.

The test is simple: are you changing your plan because the facts about the investment have genuinely changed, or are you changing it because of how you feel about recent price movement?

If a project you invested in has had a security breach, a key team member left under suspicious circumstances, or a better competing product has launched and captured the market — those are genuine changes that warrant revisiting your thesis. Update your plan accordingly.

If the price dropped 20% and you're scared — that's not a fact change. That's an emotional response to market volatility, which you should have anticipated in your original plan. Changing your rules because of that is not a revision; it's abandonment.

Review your plan on a fixed schedule — once a month is a good starting cadence. During that review, ask honest questions: has anything meaningful changed about what I'm holding? Am I within my position size limits? Has my financial situation changed in a way that affects my risk tolerance? Are my original reasons for the investment still intact?

If yes to that last question — if the reason you invested is still valid — stay the course. If something genuinely has changed, update with clear reasoning that you document. Future you should be able to look at the revision history and understand exactly why each change was made. That documentation is part of the discipline. It keeps you honest.`
      },
    ]
  },
  {
    num: 8, title: 'Execute Without Emotion', sub: 'Master discipline. Follow your plan. Win in any condition.',
    tags: ['Discipline', 'Execution', 'Mindset'], status: 'progress', pct: 67, readTime: '8 min read', emoji: '🧠',
    content: [
      {
        heading: 'Why Intelligence Alone Won\'t Save You in a Moving Market',
        body: `Let's establish something counterintuitive: being smart does not protect you from making bad investment decisions. In fact, sometimes it makes things worse. Smart people are often better at constructing convincing post-hoc justifications for decisions they've already made emotionally. They talk themselves into holding a crashing position, or chasing a surging one, and they do it using clever-sounding reasoning that actually just masks a gut reaction.

The academic research on this is extensive and sobering. Across many studies, high financial knowledge and intelligence correlate only weakly with better investment outcomes. What correlates strongly is emotional discipline — the ability to stick to a process during periods of market stress or excitement. Investors who had and followed written plans outperformed those who didn't, across virtually every market environment studied.

This is uncomfortable to hear because it means that learning more isn't enough. You can become fluent in all 12 lessons in this curriculum and still make terrible decisions if you haven't also developed the capacity to act according to your plan when it feels wrong to do so. The market is specifically designed — by the aggregate emotional behaviour of millions of other people — to make your plan feel wrong at exactly the moments when following it would benefit you most.`
      },
      {
        heading: 'The Anatomy of a Bad Decision in Real Time',
        body: `Understanding how bad investment decisions happen — in real time, step by step — is one of the most useful things you can study. Not because it makes you immune, but because recognising the pattern is the first step to interrupting it.

It usually starts with an unexpected market move. Prices drop sharply, or they spike dramatically. Your immediate physical response is a shot of adrenaline — a stress response your brain has inherited from millions of years of evolution. Your heart rate increases slightly. Your focus narrows. You check your portfolio balance repeatedly. Each check reinforces the emotional state.

Then comes the narrative: your brain starts building an explanation. In a crash, it might be "this is different from before, this time it's really going to zero." In a spike, it might be "this is the beginning of a massive rally, I should put more in before I miss it." These narratives feel like analysis. They're not. They're emotional states dressed in logical clothing.

Then comes the urgency: "I need to do something. I need to act now, before it gets worse / before I miss it." This urgency is almost always false. Markets very rarely have genuine situations that require a decision within minutes. The urgency is created by the emotional state, not by the market reality.

Then comes the action — usually the wrong one. Selling in a panic. Buying in a frenzy. Both are typical outcomes of this sequence.

The interruption points are several: recognising that adrenaline is affecting your thinking, checking your written plan before doing anything, applying a mandatory waiting period (even 24 hours breaks most bad decision cycles), and asking whether you're acting on information or on feeling. Any one of these interruptions, consistently applied, will save you a significant amount of money over a lifetime of investing.`
      },
      {
        heading: 'Practical Tools for Staying Disciplined',
        body: `Discipline in investing isn't just a character trait you either have or don't. It's a practice supported by specific habits and structures. Here are the most effective ones.

The 24-hour rule: Before executing any unplanned investment decision — any decision not already specified in your written plan — wait 24 hours. The decision that feels urgent right now rarely requires immediate action. If it still makes sense tomorrow, and your plan supports it, then execute. If tomorrow it feels less compelling, you've avoided a reactive mistake. This single rule will save most people significant money over time.

Portfolio check frequency: Pick a number of times per day you'll check your portfolio. For most people, once is enough. For many, once every few days is actually optimal. Frequent checking doesn't give you better information — it just amplifies emotional noise. If you're checking 20 times a day, you're not getting useful data; you're feeding a stress response. Reduce check frequency and you'll find your decision-making noticeably improves.

The written pre-commitment: Before any major position, write down: why you're entering, what would change your mind, what your target is, and what your exit is. This "pre-mortem" exercise — imagining the ways this could go wrong before committing — has been shown in research to improve decision quality significantly. It also gives you something to refer to when things get uncertain.

The "is this in my plan?" question: Before any action — any buy, sell, or reallocation — ask explicitly: "Is this in my plan?" If yes, proceed. If no, apply the 24-hour rule. Simple questions are better than complex frameworks in live market conditions. One question, reliably asked, is better than a sophisticated analysis you'll skip when emotions are high.`
      },
      {
        heading: 'The Specific Challenge of Winning — Managing Greed',
        body: `Most educational content about investment psychology focuses on fear — how to stay disciplined when things are going badly. But greed deserves equal attention, because it causes an enormous amount of damage that often doesn't get discussed.

When things are going well — when your portfolio is up significantly, when your picks are working, when your friends are impressed and asking for tips — the psychological pressure shifts. Now the threat isn't fear of losing; it's fear of not winning enough. FOMO arrives. You start eyeing bigger positions, riskier projects, leverage options that didn't interest you before. You feel like you have an edge, like you've figured it out.

This is the market at its most seductive and most dangerous. Peak confidence in retail investors tends to coincide with peak market risk. The feeling of being good at this is most intense right before a correction.

The discipline required here is different from the discipline of holding through a crash. Here you need to: resist increasing position sizes beyond your plan limits, stick to your profit-taking rules rather than letting gains ride indefinitely, ignore the temptation to "diversify" into speculative projects because everything seems to be working, and maintain the perspective that market conditions — not your brilliance — may be the primary driver of your current success.

Taking money off the table when things are going well is psychologically the hardest thing to do in investing. It always feels like you're leaving money on the table. And sometimes you are — you'll sell and then watch it go higher. That's fine. A gain secured is a gain secured. The alternative — never selling because it could always go higher — is how people turn $500,000 portfolios back into $50,000 ones.`
      },
      {
        heading: 'Discipline Compounds — The Long-Term View',
        body: `Here's the most encouraging thing about developing investment discipline: it builds on itself. Every time you follow your plan when it feels wrong to, you build evidence that you can do it again. Every time you resist a reactive decision and it turns out to be the right call, your confidence in the process grows. The process gets easier not because the market gets less volatile — it doesn't — but because you get better at trusting the framework you've built.

Think of it like physical fitness. The first time you go to the gym, everything is hard and uncomfortable. Three months in, you still get challenged, but you know the rhythm, you trust the process, and you show up consistently even when you don't feel like it. A year in, the habits are established and the results are visible. Investment discipline works the same way.

The people who build real wealth through multiple market cycles aren't extraordinary people with special psychological gifts. They're people who built habits, made processes, stuck to them through the uncomfortable moments, and improved gradually over time. The market rewards consistency over brilliance consistently.

Start small. Follow your plan even when it feels wrong. Build the evidence of your own reliability. As you do, you'll find that the emotional volatility of the market has less and less power over your decision-making — not because you stop feeling it, but because you've built a stronger framework to act from than the emotion alone. That's the entire game. And it's a game that patient, disciplined people consistently win.`
      },
    ]
  },
  {
    num: 9, title: 'Manage Your Profits', sub: 'Protect what you earn. Grow what you keep.',
    tags: ['Profits', 'Capital'], status: 'available', readTime: '8 min read', emoji: '💰',
    content: [
      {
        heading: 'The Most Dangerous Number in Investing: Your Unrealised Gain',
        body: `Here is a scenario that has played out thousands of times in crypto markets. Someone buys Bitcoin at $10,000. It goes to $60,000. They're sitting on a 6x gain — genuinely life-changing money if taken. Their friends are congratulating them. They feel brilliant. They decide to hold for $100,000 because why not? Bitcoin falls back to $20,000. They wait. It falls to $15,000. They finally sell, exhausted and defeated, up only 50% from where they started after riding 6x.

The failure in this story isn't greedy stupidity — it's something much more human. An unrealised gain feels like money you have, but it isn't. It's a number on a screen that the market can revise downward at any time. The emotional experience of having it and the financial reality of having it are completely different things. And the gap between those two realities is where a huge proportion of crypto losses actually happen.

Understanding this clearly — really feeling it, not just knowing it abstractly — is the foundation of good profit management. The number on your screen is potential, not possession. Converting some of it into actual secured wealth at regular intervals is how potential becomes real.`
      },
      {
        heading: 'Why Nobody Sells at the Top — and What to Do Instead',
        body: `Here's a universal truth of markets: nobody consistently sells at the top. Not you. Not professional traders. Not hedge funds. The top of any market cycle is only visible in hindsight. At the time it's happening, the momentum feels like it could continue indefinitely — because it has been continuing, and nothing in the immediate environment signals that it's about to stop.

This means that any strategy built on "I'll sell when it reaches the top" is a strategy built on an impossible requirement. You can't execute a plan that requires information you can't have.

The rational alternative is laddered profit-taking — selling portions of your position at multiple predetermined price levels. Here's a simple example. You bought Bitcoin at $30,000 with $3,000 (0.1 BTC). Your laddered profit plan might look like this: sell 20% at $60,000 (securing $600, a 100% gain on that portion), sell another 20% at $90,000 (securing $900), and decide what to do with the remaining 60% at a higher threshold or keep it as a long-term hold.

This approach has several advantages. You're taking real gains — not paper ones — at multiple points, so you benefit from rises regardless of whether they continue. You never sell everything at once, so you're never completely out if the move continues. You set the targets before the move happens, so you're executing a pre-decided plan rather than making an emotional decision during a frenzy. And psychologically, securing gains along the way makes it emotionally easier to hold the remainder — because you've already won something real.`
      },
      {
        heading: 'What to Do With the Profits You Take',
        body: `Taking profits is only half the equation. The other half is what you do with the money once you've taken it. And this is where a surprising number of people make avoidable mistakes.

The most common one: cycle profits straight back into crypto. Prices are rising, everything feels good, so you take some gains from Bitcoin and immediately deploy them into the next exciting altcoin. Repeat several times during a bull market. Then the market turns, everything drops simultaneously, and you discover that recycling profits within the same volatile asset class didn't actually protect anything — you just moved gains from one risky bucket to another.

A genuinely protective profit-management approach involves moving money across risk categories, not just across crypto assets. Here's a practical framework.

When you take profits: put a portion into stablecoins (preserves value within the crypto ecosystem, ready to redeploy in a down market), put a portion into a savings account or money market fund (completely outside crypto, real stability), and keep a portion as actual spendable cash in your life — a holiday, paying down debt, whatever genuinely improves your material situation.

That last category — actually spending some crypto profits on your real life — is psychologically important. It makes the gains concrete and real. It grounds your investing in actual benefit rather than just accumulating larger numbers. It also reduces the risk of the "number on a screen" trap — if you've already used some of the gains, you're less likely to agonise over missing the absolute peak of the remainder.`
      },
      {
        heading: 'Tax: The Part Everyone Ignores Until It Hurts',
        body: `Nobody likes thinking about taxes. In crypto, ignoring them is a particularly expensive mistake.

In most jurisdictions, selling crypto for a gain is a taxable event — you owe tax on the profit. The specific rules vary by country, and this isn't tax advice, but the general principle applies broadly: if you made a profit and you sold, you likely owe something to the tax authorities.

The problem is that many people in crypto manage their profits without any awareness of the tax implications, and then receive a surprise bill at tax time that is significantly larger than they anticipated — sometimes requiring them to sell assets that have since fallen in price to cover the liability.

What to do about this: Keep records of every transaction from the start. Most exchanges provide transaction histories you can export. Know your country's rules regarding crypto gains — are they taxed as income, as capital gains, and at what rate? If you're taking significant profits, speak to a tax professional before the end of the financial year. And as a general rule, don't spend 100% of your crypto gains without setting aside a portion for potential tax liability. A reasonable starting assumption for many jurisdictions is 20–30% of gains held in reserve for taxes, though this varies widely.

This isn't exciting. It's also not optional. The investors who manage crypto successfully over the long term treat tax as a built-in cost of profiting — not as an unpleasant surprise at the end of the year.`
      },
      {
        heading: 'Handling the Feeling of "I Sold Too Early"',
        body: `This is one of the most common — and most useless — emotional experiences in investing. You sell at 3x. The asset goes to 5x. It feels like failure. Like you left money on the table. Like you made the wrong decision. You might even think "I should have held longer" and update your strategy toward holding longer in the future — which is exactly the wrong lesson to absorb.

Let's reframe this honestly. You made three times your money. That is an extraordinary return by any objective measure. The fact that it subsequently went higher doesn't retroactively make your decision wrong. You made the decision that matched your plan, secured a real gain, and protected yourself from the alternative scenario where it didn't go to 5x — where it went to 0.5x after your 3x mark.

The comparison to "what it could have been" is a cognitive trap with no bottom. There will always be a version of events where you could have made more. Chasing that ghost means forever being dissatisfied with actual wins. It also pulls your strategy toward holding everything indefinitely — which, in crypto especially, is a strategy that works brilliantly in hindsight after a giant run-up and catastrophically in every other scenario.

Measure your success against your plan, not against the theoretical maximum. If you executed your plan, that's a win — regardless of what the price did afterward. That discipline — that commitment to measuring success by process rather than by outcome — is one of the highest-leverage mindset shifts available to any investor. It keeps your strategy rational and your psychology stable. Both of those things compound over time into genuinely better results.`
      },
    ]
  },
  {
    num: 10, title: 'Avoid Scams & Bad Projects', sub: 'Spot red flags before they cost you money.',
    tags: ['Safety', 'Research'], status: 'available', readTime: '8 min read', emoji: '⚠️',
    content: [
      {
        heading: 'Why Crypto Attracts More Scams Than Almost Anywhere Else',
        body: `In any environment where money moves quickly, where transactions are irreversible, where the technology is complex enough to confuse most people, and where the regulatory framework is still catching up — scammers will thrive. Crypto checks all four boxes simultaneously. The result is an ecosystem that contains some of the most legitimate and transformative technology of the past 30 years, sitting side-by-side with some of the most sophisticated and destructive financial fraud ever devised.

Understanding this isn't reason to avoid crypto. It's reason to approach it the way you'd approach any high-stakes environment: with knowledge, preparation, and a healthy degree of scepticism toward anything that sounds too good to be true.

The people running crypto scams are, in many cases, genuinely skilled. They use the right language. They build technically convincing websites. They create the appearance of community and endorsement. They know that most of their targets are new to the space and don't yet know what "normal" looks like — which is exactly the gap they exploit. A checklist and a set of clear red flags aren't just useful in crypto — they're essential. Gut instinct is not sufficient protection in an environment specifically designed to trick it.`
      },
      {
        heading: 'The Most Common Scam Types and How They Work',
        body: `Knowing the categories of scams makes them much harder to fall for. Here are the most prevalent ones.

Rug pulls: A team creates a new project, generates hype, attracts investment — then disappears with the funds, leaving investors holding worthless tokens. Warning signs: anonymous team, no locked liquidity (meaning nothing prevents founders from withdrawing), sudden explosive growth driven entirely by marketing rather than utility, and unrealistic promises.

Pump and dump: A group (sometimes organised, sometimes spontaneous) buys a low-liquidity coin, drives the price up dramatically through coordinated buying and promotion, attracts retail investors seeing the spike, then sells everything into the new buyers, leaving them holding worthless assets as the price collapses. Warning signs: sudden 100%+ price moves in low-profile coins, aggressive social media campaigns promoting the coin, Telegram groups with coordinated buying signals.

Phishing: Fake websites, emails, and social media accounts impersonating legitimate exchanges, wallets, or projects. They capture your login credentials or seed phrase. Warning signs: URLs that are slightly wrong (coinbase.com vs coinbbase.com), unsolicited messages directing you to "verify your account" or "claim your airdrop," pop-up windows asking for wallet connection on unfamiliar sites.

Social engineering / romance scams: A scammer builds a relationship with the target over weeks or months — sometimes posing as a romantic interest, sometimes as a successful trader or mentor. They gain trust, then introduce a "guaranteed" investment opportunity. By the time the target realises it's a scam, they've invested significant amounts. Warning signs: online relationships that progress quickly, promises of returns that are consistently "too good to be true," pressure to invest before a "limited window" closes.

Fake airdrops and giveaways: "Send 1 ETH and receive 2 ETH back." Elon Musk, Vitalik Buterin, or another famous figure is "giving away crypto." You need to "verify your wallet" by sending a small amount first. None of this is ever real. Warning signs: any scenario where you're asked to send crypto to receive more crypto. Always.`
      },
      {
        heading: 'A Checklist: Red Flags to Look For Every Single Time',
        body: `Before putting any money into any project — no matter how excited you are, how much social proof surrounds it, or how much urgency seems to exist — run through this checklist.

Are the people behind it real, named, and verifiable? Do they have LinkedIn profiles, conference talks, academic backgrounds, or professional histories you can verify? Anonymous teams creating new financial products are a serious red flag. Bitcoin's anonymous creator is the exception that has spent 15 years proving itself — not a template for new projects.

Do they promise guaranteed returns? There are no guaranteed returns in investing. Anyone who promises them is either lying or is operating a Ponzi scheme, where early investors are paid using later investors' money. This applies regardless of how it's framed — "guaranteed 15% monthly returns," "algorithmic trading that never loses," "insured principal." If the return is guaranteed, the scam is certain.

Is there artificial urgency? Countdown timers. "Only 100 spots left." "This offer expires tonight." "Don't miss this window." These are sales tactics borrowed from the most aggressive and least ethical corners of the marketing world. Legitimate investment opportunities do not need to manufacture urgency. The market will always have more opportunities.

Is the pitch about price instead of product? If the entire case for a crypto project is "it's going to go up a lot" without a compelling explanation of what problem it solves and why the solution is good — you're looking at speculation, not investment. The price going up is a possible outcome of the project succeeding. It's not a reason to invest.

Were you contacted or did you seek it out? Legitimate investments do not come to you via unsolicited DMs, cold emails, or aggressive social media outreach. If someone you don't know is urgently trying to tell you about an investment opportunity — stop. That dynamic alone is a red flag regardless of everything else.`
      },
      {
        heading: 'Your Seed Phrase: The Most Important Security Concept in Crypto',
        body: `When you set up a non-custodial crypto wallet — a wallet where you actually hold your own assets rather than leaving them on an exchange — you're given a seed phrase. It's a sequence of 12 or 24 random words, generated during wallet setup. These words are not arbitrary. They are a cryptographic representation of the private key that controls everything in your wallet.

Here is the absolute rule, the one that must be internalised fully: anyone who has your seed phrase has complete, irrevocable access to every asset in your wallet. There is no override. There is no customer support. There is no bank to call. If someone has your seed phrase and moves your funds, those funds are gone forever.

Given this, the rule about sharing is equally absolute: you never share your seed phrase with anyone, under any circumstances, for any reason. This is not nuanced. There are no exceptions. No legitimate wallet provider, exchange, customer support team, technical advisor, project team member, or person you trust needs your seed phrase for any legitimate purpose. If anyone asks — regardless of the story, the urgency, or the apparent legitimacy — it is a scam. Full stop.

How to store your seed phrase safely: Write it down by hand on paper. Make at least two copies. Store them in separate physical locations — a safe, a filing cabinet, a trusted family member's location. Do not photograph it. Do not type it into any app or website. Do not save it in your phone's notes or cloud storage. Do not email it to yourself. Physical paper in a physically secure location is the correct storage method. It's not glamorous. It works.

For larger amounts of crypto, hardware wallets — physical devices like Ledger or Trezor — add another layer of protection. They store your private keys in hardware that's never connected directly to the internet, making them resistant to most software-based attacks.`
      },
      {
        heading: 'The Most Underrated Protective Move: Comfortable Inaction',
        body: `The crypto world moves fast and loudly. There's always something exciting happening, something you're apparently about to miss, some urgent opportunity that's closing in the next 24 hours. The social environment of crypto — especially online — creates a constant pressure to be doing something. Buying, trading, exploring new protocols, following new projects.

In that environment, the deliberate choice to do nothing is one of the most powerful tools available to you. Not because inaction is always right — it isn't. But because the overwhelming majority of "urgent" opportunities in crypto are not actually urgent, and many of them are actively harmful.

Here's a practical rule: if you don't fully understand something, don't invest in it yet. If someone is pressuring you to decide quickly, that pressure is a reason to slow down, not speed up. If an opportunity looks so good that it seems almost too good — that feeling is important information, not an irrational obstacle to override.

Waiting costs you potential gains sometimes. It never costs you your principal. A missed opportunity is disappointing. A lost investment is materially harmful. Given that asymmetry, patience is not passivity — it's one of the best-performing strategies available to anyone who applies it consistently.

The crypto market will continue to offer opportunities for years and decades. You're not on a one-time train that's leaving forever. There will always be another entry point, another project worth studying, another market cycle to participate in thoughtfully. The calm, patient investor who waits for genuine understanding and genuine conviction before acting will, over time, consistently outperform the reactive investor chasing every new thing. Trust the process of learning. Take the time it requires. The market rewards preparation far more reliably than it rewards urgency.`
      },
    ]
  },
  {
    num: 11, title: 'Think Long-Term', sub: 'Build wealth with patience, not pressure.',
    tags: ['Wealth', 'Patience'], status: 'locked', readTime: '8 min read', emoji: '🌅',
    content: [
      {
        heading: 'Why Most People Lose — and It\'s Almost Never About Bad Luck',
        body: `There's a comforting story that a lot of people tell themselves when they lose money in crypto: it was bad luck. The timing was wrong. The market moved unexpectedly. An event they couldn't have predicted caused the crash. Sometimes these things are true — unpredictable events do happen. But they're not the primary cause of most losses.

The primary cause of most losses in crypto is time horizon mismatch. It looks like this: a person buys crypto because they believe in the long-term potential. But then they measure their success or failure over weeks or months. When the market drops over a month, they panic and sell — even though their stated thesis was about years, not months. The emotional experience of short-term volatility overwhelms the intellectual commitment to a long-term thesis.

The assets that built the most wealth for the most people in crypto's history — principally Bitcoin — did so not through clever trading, but through holding through multiple cycles that included catastrophic-looking drawdowns. Bitcoin fell 80%+ from its 2017 high before recovering and going on to be worth ten times more. People who held through that drawdown and didn't check prices constantly, who gave the thesis the time it required, were rewarded enormously. People who sold at the bottom because the short-term pain was unbearable — most of them missed the entire recovery.

The lesson is almost offensively simple: decide your time horizon honestly, ensure your position size lets you actually live with short-term volatility, and then give your thesis the time it deserves to prove itself. Almost everything else is secondary.`
      },
      {
        heading: 'Price Drops Are Normal, Expected, and Often Healthy',
        body: `Bitcoin has declined by more than 50% from its peak multiple times in its history. It's declined by more than 80% multiple times. After each of those declines, it subsequently recovered and — eventually — surpassed its previous highs. This pattern has repeated over 15 years across multiple economic environments, regulatory challenges, exchange collapses, and technological crises.

Understanding this is crucial, because most people experience a 30% or 40% drawdown as a fundamental disaster — evidence that something has gone terminally wrong. For crypto markets, a 30% drawdown is not unusual. A 50% drawdown is within the normal expected range of behaviour. An 80% drawdown has happened before and may happen again. None of these are automatically terminal.

Think about it through a different lens. If you owned a rental property and the housing market went through a rough patch — prices fell 30% for two years — you probably wouldn't immediately sell the property. You'd assess whether the fundamental reasons you bought it (location, rental income potential, long-term area development) were still intact. If they were, you'd hold, ride out the cycle, and wait for the market to recover.

Crypto, at the asset level, deserves the same thinking. The question during a drawdown is not "should I panic?" The question is "have the fundamental reasons I bought this changed?" If the answer is no — if Bitcoin's scarcity model is still intact, if Ethereum's network activity is still growing, if the long-term thesis is still valid — then a lower price is not a reason to sell. It's potentially a reason to add, if your position sizing allows it. The drawdown is the price of staying in an asset class with long-term potential. It's not a sign you've failed.`
      },
      {
        heading: 'The Time Value of Understanding',
        body: `While most conversations about building wealth focus on compounding returns, there's another kind of compounding that's equally important and rarely discussed: compounding understanding.

Every market cycle you live through teaches you things that can't be learned from books. The first time prices drop 40% and you navigate it according to your plan, you learn that you can handle it — that the emotional experience is survivable and manageable. The second time it happens, you're better. The third time, it's almost routine. Your decision-making improves not because you have more information, but because you have more experience — and experience in markets is genuinely irreplaceable.

Similarly, every research deep-dive you do on a project, every whitepaper you work through, every market cycle you observe — these all build a foundation of pattern recognition and judgment that isn't available to beginners, no matter how intelligent they are. It simply takes time to accumulate. And the people who outperform most in crypto over multi-decade time horizons aren't usually the ones who found the cleverest trades. They're the ones who stayed in the game long enough to be genuinely good at it.

This is why protecting your capital, especially early in your investing journey, matters so much. It's not just about the money. It's about staying in the game long enough to develop the understanding that makes you genuinely good at it. A catastrophic loss early — caused by overleveraging, chasing a scam, or panic-selling and then buying back at a terrible time — doesn't just cost you financially. It can cost you the years of experience that follow. The investors who start small, survive their first cycles, protect their capital through downturns, and gradually build both wealth and competence — those are consistently the ones with the best outcomes over 10- and 20-year horizons.`
      },
      {
        heading: 'Define What Long-Term Means for You — Specifically',
        body: `"Long-term" is one of the most used and least defined phrases in investing. It means completely different things depending on who's saying it. For a venture capital fund, long-term might mean 10 years. For a day trader who held something for three months, long-term might mean "I didn't sell in the first week." For the purposes of building real wealth through an emerging asset class like crypto, long-term should be measured in years — a minimum of three to five, and ideally longer.

But the right time horizon for you specifically depends on your life circumstances. A 28-year-old with stable income and no major near-term financial obligations can genuinely think in terms of 10+ years. A 55-year-old approaching retirement with specific income needs cannot ignore liquidity requirements. What's right for someone else may not be right for you.

The process: sit down and honestly assess when you might need access to this money. If the answer is "potentially in two years for a house deposit," then crypto — with its extreme short-term volatility — is not the right place for that specific bucket of money. If the answer is "I don't need this money for at least seven years and I can genuinely hold through downturns without material life impact," then a long-term crypto position is rational.

Write down your timeline. Something like: "I'm treating this crypto position as a seven-year investment minimum. I won't judge its success or failure before that date. I'll review the thesis annually, but I won't make exit decisions based on year-over-year price performance." That written commitment — specific, honest, realistic for your life — is one of the most valuable things you can create. It protects you from making short-term decisions with long-term money. And that protection is worth more than any market prediction.`
      },
      {
        heading: 'Patience as a Competitive Advantage',
        body: `In most competitive fields, the resources available to large institutional players dwarf what individual investors have. Hedge funds have teams of analysts, advanced technology, direct market access, and information advantages. Competing with them on execution speed, data analysis, or short-term trading is essentially futile for individual investors.

But patience is a resource that institutions often don't have. Hedge funds are judged on quarterly performance. They face redemption pressure from investors who leave during down periods. They can't hold through multi-year drawdowns the way a private individual can. They're constrained by mandates, client expectations, and fund structures that force shorter-term thinking even when longer-term thinking would produce better returns.

An individual investor with a stable life situation and a genuine long-term horizon has an edge that no institutional player can replicate: the ability to be patient without career consequence. You don't get fired for holding through a rough year. You don't lose your job if your portfolio is down this quarter. You can wait — as long as your financial position genuinely allows for it — for the thesis to prove itself.

That patience, applied correctly, is one of the few genuine advantages available to retail investors over institutional ones. The challenge is actually using it. Most retail investors don't — they trade too frequently, get scared out of positions too easily, and chase recent performance too enthusiastically. The ones who do use it — who genuinely sit quietly with well-researched positions through market turbulence and give their thesis years to develop — are the ones who most consistently build significant wealth. Not through cleverness. Through patience. Which is available to everyone, costs nothing, and yet is extraordinarily rare.`
      },
    ]
  },
  {
    num: 12, title: 'Build Generational Wealth', sub: 'Create something that outlives you.',
    tags: ['Legacy', 'Family'], status: 'locked', readTime: '8 min read', emoji: '💎',
    content: [
      {
        heading: 'A Bigger Opportunity Than Most People Realise',
        body: `The conversation about crypto most often centres on individual price movements, trading gains, and short-term market cycles. But step back from that frame and a bigger picture comes into view — one that's arguably more significant than any individual profit.

For most of human history, access to wealth-building infrastructure was gated. You needed a bank account, a brokerage relationship, a minimum capital threshold, citizenship in the right country, and often just the right social and professional networks. Billions of people were structurally excluded from the systems that could grow wealth across generations.

Crypto represents the first time in history that financial participation — truly open access to a global asset class, to programmable money, to decentralised financial services — is available to anyone with a smartphone and an internet connection. No bank required. No broker required. No government permission. No minimum balance. The barrier is knowledge and judgment — and those things can be learned.

This isn't naive optimism. It's an accurate description of what the technology makes possible. And it matters for generational wealth because the families who understand and engage with it thoughtfully — who learn the rules of this new system early, who build positions carefully, who teach the knowledge to those who come after them — are positioned to benefit from a genuinely historic shift in how wealth is created, held, and transferred.`
      },
      {
        heading: 'What Makes Wealth Actually Last Across Generations',
        body: `Generational wealth is one of those concepts that sounds straightforward until you look at the data. Most inherited wealth does not persist. Studies suggest that approximately 70% of wealthy families lose their wealth by the second generation, and 90% by the third. This isn't primarily about markets or bad luck — it's about the failure to transfer the knowledge and values that created the wealth alongside the wealth itself.

Wealth that endures has a few things in common. It's built slowly and carefully rather than through a single lucky windfall. It's spread across multiple asset types — property, equities, cash equivalents, and potentially crypto — rather than concentrated in one bet. It's documented and understood by the next generation, not hidden or assumed. And it's accompanied by genuine financial literacy passed to the people who will eventually steward it.

Crypto can absolutely be a component of multi-generational wealth — particularly if the long-term thesis about digital scarcity, decentralised infrastructure, and programmable money proves out, which current trajectories suggest it will. But as with every other asset class, concentration risk applies. No single asset — including Bitcoin — should ever represent the entirety of a wealth-building strategy. The role of crypto in a generational portfolio is as a high-potential component within a diversified structure, not as an all-in bet.

The practical implication: build your crypto position thoughtfully, take profits into more stable asset classes over time, maintain appropriate documentation of what you hold and how to access it, and ensure that the people close to you aren't left guessing about what exists or how to access it if something happens to you. Good financial planning — wills, beneficiary designations, clear records — is part of building something that lasts.`
      },
      {
        heading: 'The Infrastructure Being Built Right Now Will Shape the Next Generation',
        body: `We're currently living through a period in crypto that historians may eventually describe as the infrastructure phase — the equivalent of the 1990s internet, when the underlying technology that would eventually power everything was being built, before most people understood what it would become.

What's being built right now: systems for settling financial transactions at a fraction of current cost and time. Protocols for programmable contracts that execute automatically without intermediaries. Infrastructure for tokenising real-world assets — real estate, art, commodities, equities — making them divisible and globally tradeable in ways that don't currently exist. Central bank digital currencies. Payment rails that could eventually make international transfers as fast and cheap as sending a text message.

None of this is fully built yet. Much of it is in early or experimental stages. But the trajectory is clear: the financial system of 2040 will look significantly different from the financial system of 2024, and blockchain technology will be meaningfully embedded in it. The companies and institutions building on this infrastructure are taking it seriously — and so are the governments that are simultaneously trying to regulate and adopt it.

For anyone thinking in generational terms, this context matters. Understanding this technology now — even at a basic level — places you ahead of the majority of people who will eventually need to engage with it. The knowledge you're building, the experience you're gaining, the judgment you're developing — all of it becomes more valuable, not less, as the infrastructure matures and reaches broader adoption.`
      },
      {
        heading: 'What You Can Pass On That\'s More Valuable Than Money',
        body: `Here's the deepest truth in this lesson, and arguably in this entire curriculum: the most powerful thing you can give to the next generation isn't a crypto wallet with funds in it. It's genuine financial understanding.

Money without understanding is fragile. It can be lost to bad decisions, to manipulation, to simple mismanagement. Understanding without money is recoverable — someone who knows how wealth is built can always rebuild from nothing. The combination — understanding and some capital to deploy it — is genuinely powerful across generations.

What does "financial understanding" actually mean? It means knowing that markets move in cycles and that panic in downturns is usually the wrong response. It means understanding that what you don't lose is as valuable as what you gain. It means being able to evaluate an investment opportunity with honest scepticism. It means understanding compound growth — how small regular contributions accumulate over decades into significant wealth. It means knowing the difference between an asset (something that puts money in your pocket) and a liability (something that takes it out). These concepts aren't advanced — but they're also not widely understood, even among educated adults.

Teaching someone younger — a child, a sibling, a younger relative — these principles is an act of genuine wealth transfer, regardless of what your current financial position is. The person who grows up understanding money is equipped to build wealth from any starting point. The person who doesn't — even if they start with a large inheritance — is vulnerable.

Start that education early. Be honest about mistakes as well as successes. Teach through conversations about real situations, not just theory. The understanding you pass on will compound in ways that no investment account can fully replicate.`
      },
      {
        heading: 'You\'re Already Early — and That Actually Matters',
        body: `One final thought worth sitting with: the fact that you're here, working through this material, puts you genuinely ahead of the majority of the population — not just in knowledge, but in the habits of thinking and the framework for decision-making that this kind of learning builds.

The people who benefit most from any technology shift are not always the ones who arrive first. More often, they're the ones who arrive early enough to learn properly — to build genuine understanding before the mainstream rush makes it noisy, expensive, and harder to see clearly. That's roughly where we are in crypto's development: past the purely speculative early days, but before broad mainstream integration. Early enough to learn well. Late enough that much of the infrastructure exists and the technology has proven resilience.

What you do with this position matters. Not in terms of any single investment decision — markets are unpredictable and no one lesson will make or break your financial life. But in terms of the ongoing commitment to continue learning, to apply the principles carefully, to make thoughtful decisions over time, and to carry this knowledge into how you raise the next generation.

The infrastructure being built in crypto today is the financial foundation that future generations will interact with as naturally as we use email and mobile banking today. The people who helped build that foundation — who held positions thoughtfully, contributed to the ecosystem's growth, and modelled rational long-term thinking in a space prone to extremes — will look back at this period the way people who understood the internet in 1998 look back at that era.

You're already doing the work. Keep going. The compounding of knowledge, of discipline, and of time — those three things, consistently applied — are what generational wealth is actually made of.`
      },
    ]
  },
];

function StatusBadge({ status }) {
  if (status === 'complete') return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '2px 7px', borderRadius: 99 }}>
      <CheckCircle2 size={10} /> Done
    </span>
  );
  if (status === 'progress') return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#a78bfa', background: 'rgba(167,139,250,0.1)', padding: '2px 7px', borderRadius: 99 }}>
      ● Active
    </span>
  );
  if (status === 'available') return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#60a5fa', background: 'rgba(96,165,250,0.1)', padding: '2px 7px', borderRadius: 99 }}>
      <Circle size={9} /> Next
    </span>
  );
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#4b5563', background: 'rgba(75,85,99,0.1)', padding: '2px 7px', borderRadius: 99 }}>
      <Lock size={9} /> Locked
    </span>
  );
}

function LessonArticle({ lesson, index, isAccessLocked, onOpen }) {
  const [expanded, setExpanded] = useState(lesson.status === 'progress');
  const isLocked = lesson.status === 'locked' || isAccessLocked;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      style={{
        background: 'rgba(10,10,22,0.6)',
        backdropFilter: 'blur(8px)',
        border: lesson.status === 'progress'
          ? '1px solid rgba(124,58,237,0.4)'
          : '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        overflow: 'hidden',
        opacity: isLocked ? 0.5 : 1,
        boxShadow: lesson.status === 'progress' ? '0 0 20px rgba(124,58,237,0.12)' : 'none',
      }}
    >
      {/* Header — always visible, click to expand */}
      <button
        onClick={() => { if (!isLocked) { setExpanded(v => !v); onOpen(lesson); } }}
        style={{
          width: '100%', textAlign: 'left', background: 'none', border: 'none',
          padding: '16px 18px', cursor: isLocked ? 'default' : 'pointer',
          display: 'flex', alignItems: 'flex-start', gap: 14,
        }}
      >
        {/* Number + Emoji */}
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 2 }}>
          <div style={{ fontSize: 22 }}>{lesson.emoji}</div>
          <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(167,139,250,0.5)', letterSpacing: '0.05em' }}>
            {String(lesson.num).padStart(2, '0')}
          </div>
        </div>

        {/* Title block */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{lesson.title}</div>
            <div style={{ flexShrink: 0 }}><StatusBadge status={lesson.status} /></div>
          </div>
          <div style={{ fontSize: 11, color: '#9ca3af', lineHeight: 1.4, marginBottom: 6 }}>{lesson.sub}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 10, color: '#6b7280' }}>{lesson.readTime}</span>
            {lesson.tags.map(t => (
              <span key={t} style={{ fontSize: 9, fontWeight: 600, color: '#a78bfa', background: 'rgba(167,139,250,0.08)', padding: '2px 6px', borderRadius: 99, letterSpacing: '0.04em' }}>
                {t}
              </span>
            ))}
          </div>
          {/* Progress bar for in-progress */}
          {lesson.status === 'progress' && (
            <div style={{ marginTop: 8, height: 2.5, background: '#1e1e3f', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }} animate={{ width: `${lesson.pct}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                style={{ height: '100%', background: '#7c3aed', boxShadow: '0 0 6px rgba(124,58,237,0.7)' }}
              />
            </div>
          )}
        </div>

        {/* Expand chevron or access lock icon */}
        {!isLocked && (
          <div style={{ flexShrink: 0, color: '#4b5563', paddingTop: 4 }}>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </div>
        )}
        {isAccessLocked && (
          <div style={{ flexShrink: 0, paddingTop: 4 }}>
            <Lock size={14} color="rgba(139,92,246,0.6)" />
          </div>
        )}
      </button>

      {/* Article body */}
      <AnimatePresence initial={false}>
        {expanded && !isLocked && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 18px 20px 18px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {lesson.content.map((section, i) => (
                <div key={i} style={{ marginTop: 20 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#c4b5fd', marginBottom: 6, letterSpacing: '0.01em' }}>
                    {section.heading}
                  </div>
                  <p style={{ fontSize: 13, color: '#d1d5db', lineHeight: 1.85, margin: 0, whiteSpace: 'pre-line' }}>
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export { LESSONS };

export default function LearnTab() {
  const completedCount = LESSONS.filter(l => l.status === 'complete').length;
  const { isPro, isLoggedIn, loading } = useSubscription();
  const [activeLesson, setActiveLesson] = useState(null);

  // Free users (logged-in free tier OR not logged in) can only access first FREE_LESSON_LIMIT lessons
  const hasFullAccess = !loading && isLoggedIn && isPro;

  return (
    <div style={{ fontFamily: ff, color: 'white', background: 'transparent' }}>
      <AnimatePresence>
        {activeLesson && <ImmersiveLessonModal lesson={activeLesson} onClose={() => setActiveLesson(null)} />}
      </AnimatePresence>

      {/* ── Header ── */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', color: '#a78bfa', marginBottom: 6 }}>CURRICULUM</div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: 'white', margin: 0 }}>12 Lessons</h2>
          <span style={{ fontSize: 11, color: '#6b7280' }}>{completedCount} of 12 complete</span>
        </div>
        {/* Progress bar */}
        <div style={{ marginTop: 10, height: 3, background: '#1e1e3f', borderRadius: 2, overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / 12) * 100}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #7c3aed, #10b981)', boxShadow: '0 0 8px rgba(124,58,237,0.5)' }}
          />
        </div>
      </div>

      {/* ── Free preview notice ── */}
      {!hasFullAccess && !loading && (
        <div style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.22)',
          borderRadius: 12,
          padding: '12px 14px',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
        }}>
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa' }}>Free Preview</span>
            <span style={{ fontSize: 11, color: '#6b7280', marginLeft: 6 }}>Lessons 1–3 available · Upgrade for all 12</span>
          </div>
          <button
            onClick={() => isLoggedIn ? window.location.href = '/ChoosePlan' : window.location.href = '/login'}
            style={{
              padding: '5px 12px', borderRadius: 8,
              background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
              border: 'none', color: 'white', fontSize: 11, fontWeight: 700, cursor: 'pointer',
            }}
          >
            {isLoggedIn ? 'Upgrade to Pro' : 'Sign In'}
          </button>
        </div>
      )}

      {/* ── Lesson articles ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {LESSONS.map((lesson, i) => {
          const isAccessLocked = !hasFullAccess && lesson.num > FREE_LESSON_LIMIT;
          return (
            <LessonArticle key={lesson.num} lesson={lesson} index={i} isAccessLocked={isAccessLocked} onOpen={setActiveLesson} />
          );
        })}
      </div>

      {/* ── Contextual Resources (market-synced) ── */}
      <div style={{ marginTop: 24 }}>
        <ContextualResources />
      </div>

    </div>
  );
}