import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const cryptoLessons = [
    {
        id: 'what_is_crypto',
        title: 'What Is Cryptocurrency? (Plain English)',
        content: `Think of cryptocurrency like digital cash that lives on the internet.

Regular money (dollars, euros) is physical. You can hold it. Banks store it. Governments control it.

Cryptocurrency is different. It exists only as digital code. No one person or institution controls it. It works through mathematics and computer networks.

Here's the simplest way to understand it:

**Traditional Money:**
- Banks keep track of who has what
- You trust the bank to be honest
- The bank can freeze your account
- Government can print more money

**Cryptocurrency:**
- A network of computers keeps track of who has what
- Everyone can verify the records are accurate
- No one can freeze your access (if you hold the keys)
- The rules are set in code, not by people

The first and most famous cryptocurrency is Bitcoin. It was created in 2009 as a response to the 2008 financial crisis, when banks failed and people lost trust in traditional financial institutions.

Think of Bitcoin as digital gold—limited in supply, hard to create, and valuable because people agree it's valuable.`,
        keyTakeaway: 'Cryptocurrency is digital money that works without banks or governments controlling it.'
    },
    {
        id: 'centralized_vs_decentralized',
        title: 'Centralized vs Decentralized (The Core Difference)',
        content: `This is the most important concept in crypto. Everything else builds on this.

**CENTRALIZED** = One Entity in Control

Think of your bank. One company. One database. One set of people making decisions.

Examples:
- Your bank account (the bank controls it)
- Facebook (Facebook owns all the data)
- A traditional company (CEO makes final decisions)

If something goes wrong with the central authority, everything breaks. Bank goes bankrupt? Your money is at risk. Company gets hacked? All customer data is exposed.

**DECENTRALIZED** = No Single Point of Control

Instead of one company running everything, thousands of independent computers work together.

Think of it like this:
- Centralized = One person holding all the maps
- Decentralized = Everyone has a copy of the map

In Bitcoin:
- No single company runs it
- Thousands of computers around the world maintain it
- No CEO can change the rules
- No government can shut it down

**Why This Matters:**

When systems are centralized, you have to trust one entity. When they fail, the whole system fails.

When systems are decentralized, you don't need to trust any single entity. The network itself enforces the rules through mathematics and code.

**Real Example:**

2008 Financial Crisis = Centralized system failure
→ Banks made bad decisions
→ Government had to bail them out
→ Regular people paid the price

Bitcoin = Decentralized alternative
→ No bank can make bad decisions with your Bitcoin
→ No government can print more Bitcoin
→ The code enforces the rules, not people`,
        keyTakeaway: 'Centralized means one entity controls everything. Decentralized means no single entity has control—the network maintains itself.'
    },
    {
        id: 'blockchain',
        title: 'What Is a Blockchain? (Without the Jargon)',
        content: `A blockchain is just a list of records that everyone can see and no one can cheat.

**Think of it like a notebook that:**
- Everyone has a copy of
- Gets updated every 10 minutes (for Bitcoin)
- Shows every transaction ever made
- Can never be erased or changed

**How It Works (Simple Version):**

1. **Someone makes a transaction**
   "Alice sends 1 Bitcoin to Bob"

2. **Computers verify it's legitimate**
   "Does Alice actually have 1 Bitcoin to send?"

3. **Transaction gets added to a "block"**
   Like adding a new page to the notebook

4. **Block gets added to the "chain"**
   The new page is stapled permanently to all previous pages

5. **Everyone's copy updates**
   All computers now have this transaction recorded

**Why "Blockchain"?**

Each new set of transactions is a "block."
These blocks are linked together in a "chain."
Hence: Blockchain.

**Why Can't You Cheat?**

To change one transaction, you'd have to:
- Change it on thousands of computers simultaneously
- Re-do all the mathematical work that went into every block after it
- Do this faster than the rest of the network is adding new blocks

It's mathematically impossible. The energy required would cost more than anything you could steal.

**The Big Idea:**

For the first time in history, we have a way to transfer value over the internet without needing a trusted middleman to verify the transaction.

You don't need a bank to confirm you paid someone. The blockchain is the proof.`,
        keyTakeaway: 'A blockchain is a public record book that everyone can see, no one controls, and no one can fake.'
    },
    {
        id: 'bitcoin_vs_ethereum',
        title: 'Bitcoin vs Ethereum (Two Different Tools)',
        content: `Bitcoin and Ethereum are both cryptocurrencies, but they were built for different purposes.

**BITCOIN = Digital Money**

Created: 2009
Purpose: Be an alternative to government-issued money

Think of Bitcoin like digital gold:
- Limited supply (only 21 million will ever exist)
- Designed to hold value
- Simple: Send money from A to B
- That's basically all it does

Bitcoin doesn't try to do everything. It just tries to be really good at being money that no government can print more of or control.

**ETHEREUM = Programmable Money + Smart Contracts**

Created: 2015
Purpose: Build applications that run without companies controlling them

Ethereum is more like a computer that runs on a blockchain.

Yes, it has its own cryptocurrency (called Ether or ETH), but that's just the fuel. The real innovation is what you can build on top of it.

**Smart Contracts = Self-Executing Agreements**

A smart contract is code that automatically executes when conditions are met.

Example without crypto:
"If my sports team wins, pay Bob $100"
→ You need someone to verify the team won and manually pay Bob

Example with smart contract:
"If sports team wins, automatically send Bob $100"
→ The code checks the result and executes automatically
→ No middleman needed

**What This Enables:**

- Decentralized Finance (DeFi): Lending, borrowing, trading without banks
- NFTs: Proving ownership of digital items
- DAOs: Organizations run by code instead of executives
- Decentralized Apps: Apps that run without companies controlling them

**Bitcoin vs Ethereum Summary:**

Bitcoin: "I want money that governments can't control or print more of"
Ethereum: "I want to build applications that companies can't control or shut down"

Both are valuable. They just serve different purposes.`,
        keyTakeaway: 'Bitcoin is digital money. Ethereum is a platform for building decentralized applications.'
    },
    {
        id: 'wallets_and_keys',
        title: 'Wallets, Private Keys, and "Not Your Keys, Not Your Coins"',
        content: `In traditional finance, the bank holds your money and gives you a password to access it.

In crypto, YOU hold your money directly. But this means you need to understand how ownership actually works.

**YOUR CRYPTO WALLET**

A wallet isn't like a physical wallet. Nothing is "stored" in it.

Your wallet is really just:
- A public address (like your email address)
- A private key (like your password, but way more important)

**PUBLIC ADDRESS = Where People Send You Money**

Think of it like your home address. Anyone can see it. Anyone can send you mail there. It's public.

Example: bc1q3j2k4m6n7p8q9r0s1t2u3v4w5x6y7z8

You can share this freely. No risk.

**PRIVATE KEY = Proves You Own What's at That Address**

Think of it like the key to your house. Whoever has this key controls everything at that address.

This is usually a string of random words or characters.

**THE CRITICAL RULE: "Not Your Keys, Not Your Coins"**

If someone else holds your private key, they own your crypto—not you.

**Two Ways to Hold Crypto:**

1. **Self-Custody (You Hold the Keys)**
   - Your private key, your wallet
   - No one can freeze your access
   - No one can take it from you
   - But: If you lose the key, it's gone forever

2. **Exchange Custody (Company Holds the Keys)**
   - Company like Coinbase holds the keys
   - Easier and more familiar
   - But: They can freeze your account
   - If they go bankrupt, you might lose everything
   - You're trusting them like you trust a bank

**What "Seed Phrase" Means:**

When you create a wallet, you get 12 or 24 random words:

"apple brave canyon digital elephant fortune garden harbor island jungle kangaroo lemon..."

This is your private key in human-readable form.

**If someone gets these words, they own your crypto.**
**If you lose these words, your crypto is gone forever.**

No customer service can help you. No reset button exists.

**The Responsibility Trade-Off:**

Traditional banks: They hold your money, you trust them, they can help if you forget your password.

Crypto self-custody: You hold your money, you trust no one, but you're responsible for security.

Many people use a mix:
- Small amounts on exchanges (convenience)
- Large amounts in self-custody (true ownership)`,
        keyTakeaway: 'Your private key is your ownership proof. Whoever controls the key controls the crypto. No exceptions.'
    },
    {
        id: 'why_crypto_matters',
        title: 'Why Does Any of This Matter? (The Bigger Picture)',
        content: `Cryptocurrency isn't just about making money or speculation. It's about redesigning how financial systems work.

**THE PROBLEMS WITH TRADITIONAL FINANCE:**

1. **Gatekeepers Everywhere**
   - Need bank approval to get an account
   - Need credit score to get a loan
   - Banks decide who can participate

2. **Single Points of Failure**
   - Bank goes bankrupt? Your money is at risk
   - Government freezes assets? You're locked out
   - Payment processor bans you? You can't do business

3. **Inflation Erodes Savings**
   - Governments print money when convenient
   - Your savings lose purchasing power
   - No limit to how much money can be created

4. **Financial Exclusion**
   - 1.7 billion people worldwide have no bank account
   - Can't receive payments, can't save safely
   - Locked out of the global economy

**WHAT CRYPTO PROVIDES:**

1. **No Gatekeepers**
   - Anyone with internet can use crypto
   - No approval needed
   - No one can stop you

2. **No Single Point of Failure**
   - Decentralized networks keep running
   - No company can shut it down
   - No government can unilaterally control it

3. **Predictable Supply**
   - Bitcoin has 21 million coin limit
   - Can't print more when it's convenient
   - Protects against inflation by design

4. **Financial Inclusion**
   - Only need a phone and internet
   - Can participate in global economy
   - Especially valuable in countries with unstable currencies

**REAL WORLD USE CASES:**

**Argentina (High Inflation):**
People use Bitcoin to protect savings when their currency loses 50%+ value annually.

**Ukraine (Wartime):**
When banking systems failed, people used crypto to receive donations and move money.

**Venezuela (Currency Collapse):**
When the bolivar became worthless, people used crypto for everyday transactions.

**Remittances:**
Sending money to family in another country costs 6-7% with traditional services. With crypto: Less than 1%.

**THE PHILOSOPHICAL SHIFT:**

Traditional finance asks: "Who do you trust?"
Cryptocurrency asks: "What if you didn't have to trust anyone?"

It's not perfect. It's early. But it's an alternative to a system that failed in 2008 and has many of the same vulnerabilities today.

**NOT ABOUT GETTING RICH QUICK:**

The real value isn't speculation. It's optionality.

Having a backup financial system that doesn't depend on the same institutions that caused the last crisis.

Having a way to store value that no government can print away.

Having access to financial services that no company can deny you.

Whether you use crypto or not, understanding it matters because it's rebuilding the financial infrastructure of the internet age.`,
        keyTakeaway: 'Crypto provides an alternative financial system that no single entity controls, no one can shut down, and anyone can access.'
    },
    {
        id: 'common_terms',
        title: 'Common Crypto Terms (Translation Guide)',
        content: `**HODL**
= Hold On for Dear Life
= Don't panic sell during market drops
(Originally a typo of "hold" that became a meme)

**FOMO**
= Fear Of Missing Out
= Buying because you see prices rising and don't want to miss gains
(Usually leads to buying at the top)

**FUD**
= Fear, Uncertainty, and Doubt
= Negative news or rumors that cause panic selling

**DeFi**
= Decentralized Finance
= Financial services (lending, borrowing, trading) without banks or intermediaries

**Gas Fees**
= Transaction costs on Ethereum
= You pay "gas" to have your transaction processed
= Varies based on network demand

**Staking**
= Locking up crypto to help secure the network
= In return, you earn rewards (like interest)
= Like putting money in a high-yield savings account

**Mining**
= Using computers to verify transactions and secure the network
= Miners get rewarded with new cryptocurrency
= Bitcoin uses mining; Ethereum moved away from it

**Altcoin**
= Any cryptocurrency that isn't Bitcoin
= "Alternative coin"

**Stablecoin**
= Cryptocurrency designed to maintain stable value
= Usually pegged to US dollar (1 coin = $1)
= Examples: USDC, USDT, DAI

**Exchange**
= Platform where you buy/sell crypto
= Like a stock market for cryptocurrency
= Examples: Coinbase, Binance, Kraken

**DEX (Decentralized Exchange)**
= Exchange with no company running it
= Trades happen directly between users
= No need to trust a central company

**NFT (Non-Fungible Token)**
= Proof of ownership for digital items
= "Non-fungible" = unique, can't be swapped equally
= Like a deed to a house, but for digital stuff

**Whale**
= Someone who owns large amounts of crypto
= Can influence prices with big trades

**REKT**
= "Wrecked"
= Lost a lot of money on a bad trade

**To the Moon**
= Price going way up
= Overly optimistic price predictions

**DAO (Decentralized Autonomous Organization)**
= Organization run by code and voting, not executives
= Members vote on decisions
= No traditional hierarchy

**Cold Wallet**
= Offline storage for crypto
= Most secure option
= Like keeping cash in a safe

**Hot Wallet**
= Online wallet
= More convenient but less secure
= Like keeping cash in your regular wallet

**Smart Contract**
= Self-executing code on blockchain
= Automatically enforces agreement terms
= No intermediary needed`,
        keyTakeaway: 'Crypto has its own language. Most terms sound complicated but represent simple concepts once translated.'
    }
];

export default function CryptoFundamentals() {
    const [currentLesson, setCurrentLesson] = useState(0);
    const [completedLessons, setCompletedLessons] = useState([]);
    const queryClient = useQueryClient();

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    const { data: learningProfile } = useQuery({
        queryKey: ['learningProfile', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserLearningProfile.filter({ user_email: user.email });
            if (results.length === 0) {
                return await base44.entities.UserLearningProfile.create({
                    user_email: user.email,
                    interests: [],
                    struggles: [],
                    completed_modules: [],
                    time_spent_per_topic: {}
                });
            }
            return results[0];
        },
        enabled: !!user
    });

    const updateLearningProfileMutation = useMutation({
        mutationFn: async (data) => {
            return await base44.entities.UserLearningProfile.update(learningProfile.id, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['learningProfile'] });
        }
    });

    const handleCompleteLesson = () => {
        const lessonId = cryptoLessons[currentLesson].id;
        
        if (!completedLessons.includes(lessonId)) {
            setCompletedLessons([...completedLessons, lessonId]);
            
            if (learningProfile) {
                const updatedModules = [...(learningProfile.completed_modules || []), lessonId];
                updateLearningProfileMutation.mutate({
                    completed_modules: updatedModules,
                    last_active_date: new Date().toISOString()
                });
            }
        }

        if (currentLesson < cryptoLessons.length - 1) {
            setCurrentLesson(currentLesson + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const lesson = cryptoLessons[currentLesson];
    const progress = ((currentLesson + 1) / cryptoLessons.length) * 100;

    return (
        <div className="min-h-screen bg-cosmic-navy px-6 py-12 md:py-20">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        to={createPageUrl('ProDashboard')}
                        className="text-muted hover:text-golden transition-colors flex items-center gap-2 text-sm mb-6"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Link>
                    
                    <h1 className="text-3xl md:text-4xl font-light text-light mb-4">
                        Crypto Fundamentals
                    </h1>
                    <p className="text-muted text-lg">
                        Everything explained in plain English
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-muted">
                                Lesson {currentLesson + 1} of {cryptoLessons.length}
                            </span>
                            <span className="text-sm text-golden">
                                {Math.round(progress)}% Complete
                            </span>
                        </div>
                        <div className="w-full h-2 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-golden"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>
                </div>

                {/* Lesson Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentLesson}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-cosmic-navy-light rounded-2xl p-8 md:p-12 border border-cosmic"
                    >
                        <h2 className="text-2xl md:text-3xl font-light text-light mb-8">
                            {lesson.title}
                        </h2>

                        <div className="prose prose-invert max-w-none mb-8">
                            {lesson.content.split('\n\n').map((paragraph, idx) => {
                                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                                    return (
                                        <h3 key={idx} className="text-xl font-medium text-golden mt-6 mb-3">
                                            {paragraph.replace(/\*\*/g, '')}
                                        </h3>
                                    );
                                }
                                
                                return (
                                    <p key={idx} className="text-lg text-muted leading-relaxed mb-4">
                                        {paragraph.split('\n').map((line, lineIdx) => {
                                            if (line.startsWith('- ')) {
                                                return (
                                                    <span key={lineIdx} className="block ml-4">
                                                        • {line.substring(2)}
                                                    </span>
                                                );
                                            }
                                            if (line.includes('**')) {
                                                const parts = line.split('**');
                                                return (
                                                    <span key={lineIdx}>
                                                        {parts.map((part, i) => 
                                                            i % 2 === 1 ? <strong key={i} className="text-light">{part}</strong> : part
                                                        )}
                                                        {lineIdx < paragraph.split('\n').length - 1 && <br />}
                                                    </span>
                                                );
                                            }
                                            return (
                                                <span key={lineIdx}>
                                                    {line}
                                                    {lineIdx < paragraph.split('\n').length - 1 && <br />}
                                                </span>
                                            );
                                        })}
                                    </p>
                                );
                            })}
                        </div>

                        {/* Key Takeaway */}
                        <div className="bg-cosmic-navy rounded-xl p-6 border border-golden/20">
                            <div className="flex items-start gap-3">
                                <div className="w-1 h-full bg-golden rounded-full" />
                                <div>
                                    <div className="text-golden text-sm font-medium mb-2">
                                        KEY TAKEAWAY
                                    </div>
                                    <p className="text-light text-lg">
                                        {lesson.keyTakeaway}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between items-center mt-8">
                            <button
                                onClick={() => {
                                    if (currentLesson > 0) {
                                        setCurrentLesson(currentLesson - 1);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                }}
                                disabled={currentLesson === 0}
                                className="text-muted hover:text-golden transition-colors text-sm disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>

                            <Button 
                                onClick={handleCompleteLesson}
                                className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl"
                            >
                                {currentLesson === cryptoLessons.length - 1 ? 'Complete Module' : 'Next Lesson'}
                                <ChevronRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Lesson Navigation */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {cryptoLessons.map((lessonItem, idx) => (
                        <button
                            key={lessonItem.id}
                            onClick={() => {
                                setCurrentLesson(idx);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`p-3 rounded-lg border transition-all text-left ${
                                idx === currentLesson
                                    ? 'border-golden bg-golden/10 text-golden'
                                    : completedLessons.includes(lessonItem.id)
                                    ? 'border-green-500/30 bg-green-500/5 text-green-400'
                                    : 'border-cosmic bg-cosmic-navy-light text-muted hover:border-golden/30'
                            }`}
                        >
                            <div className="text-xs mb-1">Lesson {idx + 1}</div>
                            <div className="text-sm font-medium">{lessonItem.title.split('(')[0].trim()}</div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}