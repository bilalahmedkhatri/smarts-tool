import { NextResponse } from 'next/server';

export async function GET() {
  const host = 'smarts-tool.vercel.app';
  const key = '9262e3f53833446889f074d3209594e5';
  const urlList = [
    `https://${host}/`,
    `https://${host}/salary-tax`,
    `https://${host}/bmi`,
    `https://${host}/investment`,
    `https://${host}/loan-comparison`,
  ];

  try {
    const response = await fetch('https://www.bing.com/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `https://${host}/${key}.txt`,
        urlList,
      }),
    });

    if (response.ok) {
      return NextResponse.json({ success: true, message: 'IndexNow notification sent to Bing.' });
    } else {
      const error = await response.text();
      return NextResponse.json({ success: false, error }, { status: response.status });
    }
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
