import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Leaderboard from '@/models/Leaderboard';

function getDemoLeaderboards() {
  const now = new Date();

  return [
    {
      _id: 'demo-bitmrys-weekly-race',
      bonusId: 'demo-betify',
      bonusName: 'Betify Weekly Race',
      bonusLogo: '/images/logos/betifylogo.svg',
      bonusUrl: '/betify',
      name: 'Betify Weekly Race',
      duration: 7,
      startDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000),
      prizes: {
        first: 2500,
        second: 1250,
        third: 750,
        rank4: 500,
        rank5: 350,
        rank6: 250,
        rank7: 200,
        rank8: 150,
        rank9: 100,
        rank10: 75,
      },
      prizeText: 'DEMO DATA - ALL PRIZES ARE IN CREDITS *',
      topThree: [
        { rank: 1, username: 'LuckyLion', wagered: 48250.65 },
        { rank: 2, username: 'CashNova', wagered: 41990.2 },
        { rank: 3, username: 'SpinStorm', wagered: 37740.15 },
      ],
      challengers: [
        { rank: 4, username: 'NightChip', wagered: 32980.55 },
        { rank: 5, username: 'GoldRush', wagered: 30125.8 },
        { rank: 6, username: 'AceRiver', wagered: 28740.1 },
        { rank: 7, username: 'JackPotter', wagered: 26110.75 },
        { rank: 8, username: 'MintMode', wagered: 24990.45 },
        { rank: 9, username: 'VoltVegas', wagered: 23240.3 },
        { rank: 10, username: 'CloudWin', wagered: 21875.95 },
      ],
      active: true,
      order: 0,
      isDemo: true,
    },
    {
      _id: 'demo-crypto-climb',
      bonusId: 'demo-eldoah',
      bonusName: 'Eldoah High Roller Sprint',
      bonusLogo: '/images/logos/eldoah.png',
      bonusUrl: '/eldoah',
      name: 'Eldoah High Roller Sprint',
      duration: 5,
      startDate: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000),
      prizes: {
        first: 5000,
        second: 2500,
        third: 1200,
        rank4: 800,
        rank5: 500,
        rank6: 350,
        rank7: 250,
        rank8: 175,
        rank9: 125,
        rank10: 100,
      },
      prizeText: 'DEMO DATA - ALL PRIZES ARE IN CREDITS *',
      topThree: [
        { rank: 1, username: 'CryptoKing', wagered: 91350.4 },
        { rank: 2, username: 'MegaMira', wagered: 84420.7 },
        { rank: 3, username: 'BlazeBet', wagered: 79200.25 },
      ],
      challengers: [
        { rank: 4, username: 'RushRoyale', wagered: 74510.55 },
        { rank: 5, username: 'TurboTom', wagered: 69995.4 },
        { rank: 6, username: 'NeonNick', wagered: 65580.35 },
        { rank: 7, username: 'PixelPunter', wagered: 61125.2 },
        { rank: 8, username: 'FrostFox', wagered: 58420.8 },
        { rank: 9, username: 'RogueRoll', wagered: 56310.65 },
        { rank: 10, username: 'DailyDub', wagered: 52100.1 },
      ],
      active: true,
      order: 1,
      isDemo: true,
    },
  ];
}

// GET - Get all active leaderboards (public endpoint)
export async function GET() {
  try {
    await connectDB();

    const now = new Date();

    // Get active leaderboards that haven't ended yet
    const leaderboards = await Leaderboard.find({
      active: true,
      endDate: { $gte: now }
    }).sort({ order: 1, createdAt: -1 });

    if (leaderboards.length === 0) {
      return NextResponse.json({ success: true, data: getDemoLeaderboards() });
    }

    return NextResponse.json({ success: true, data: leaderboards });
  } catch (error) {
    console.error('Error fetching public leaderboards:', error);

    return NextResponse.json({
      success: true,
      data: getDemoLeaderboards(),
    });
  }
}
