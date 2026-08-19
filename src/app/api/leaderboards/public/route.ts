import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Leaderboard from '@/models/Leaderboard';

function getDemoLeaderboards() {
  const now = new Date();

  return [
    {
      _id: 'demo-melbet-weekly-race',
      bonusId: 'demo-melbet',
      bonusName: 'Melbet',
      bonusLogo: '/images/logos/melbet.png',
      bonusUrl: 'https://melbet.com',
      name: 'Melbet',
      duration: 7,
      startDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000 + 11 * 60 * 60 * 1000),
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
      prizeText: 'ALL PRIZES ARE IN CREDITS *',
      topThree: [
        { rank: 1, username: 'LuckyLion', wagered: 187420.65 },
        { rank: 2, username: 'CashNova', wagered: 94815.2 },
        { rank: 3, username: 'SpinStorm', wagered: 51340.8 },
      ],
      challengers: [
        { rank: 4, username: 'NightChip', wagered: 28775.45 },
        { rank: 5, username: 'GoldRush', wagered: 16890.1 },
        { rank: 6, username: 'AceRiver', wagered: 11240.55 },
        { rank: 7, username: 'JackPotter', wagered: 7812.3 },
        { rank: 8, username: 'MintMode', wagered: 5445.75 },
        { rank: 9, username: 'VoltVegas', wagered: 3218.4 },
        { rank: 10, username: 'CloudWin', wagered: 1847.9 },
      ],
      active: true,
      order: 0,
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

    const melbetBoard = leaderboards.find((lb) =>
      /melbet/i.test(lb.name) || /melbet/i.test(lb.bonusName || '')
    );

    return NextResponse.json({ success: true, data: [melbetBoard || leaderboards[0]] });
  } catch (error) {
    console.error('Error fetching public leaderboards:', error);

    return NextResponse.json({
      success: true,
      data: getDemoLeaderboards(),
    });
  }
}
