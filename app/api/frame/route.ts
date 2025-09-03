import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Verify the frame signature (implement Neynar verification)
    // This is a simplified example - in production, verify the signature
    
    const { untrustedData } = body;
    const { buttonIndex, castId, fid } = untrustedData;
    
    // Handle different button interactions
    if (buttonIndex === 1) {
      // Like & Tip button pressed
      return new NextResponse(
        `<!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/tip-processing" />
            <meta property="fc:frame:button:1" content="View Transaction" />
            <meta property="fc:frame:button:1:action" content="link" />
            <meta property="fc:frame:button:1:target" content="https://basescan.org" />
          </head>
        </html>`,
        {
          status: 200,
          headers: { 'Content-Type': 'text/html' },
        }
      );
    }
    
    return new NextResponse('Invalid request', { status: 400 });
  } catch (error) {
    console.error('Frame API error:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}

export async function GET() {
  // Return initial frame
  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/image" />
        <meta property="fc:frame:button:1" content="Like & Tip 0.01 ETH" />
        <meta property="fc:frame:button:2" content="Stats" />
        <meta property="og:title" content="LikeLoot - Tip Creators" />
        <meta property="og:description" content="Tip creators for every like you give" />
      </head>
    </html>`,
    {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    }
  );
}
