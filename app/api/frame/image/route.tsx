import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    return new ImageResponse(
      (
        <div
          style={{
            background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            fontFamily: 'system-ui',
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              padding: '48px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <h1 style={{ 
              fontSize: '48px', 
              color: 'white', 
              margin: '0 0 16px 0',
              fontWeight: 'bold'
            }}>
              LikeLoot
            </h1>
            <p style={{ 
              fontSize: '24px', 
              color: 'rgba(255, 255, 255, 0.8)', 
              margin: '0 0 32px 0',
              textAlign: 'center',
              maxWidth: '600px'
            }}>
              A Farcaster Frame that allows users to tip creators with a simple 'like' action
            </p>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: 'rgba(0, 0, 0, 0.2)',
              padding: '20px 32px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#10B981',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                ❤️
              </div>
              <span style={{ color: 'white', fontSize: '20px' }}>
                Tip: 0.01 ETH
              </span>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    console.error('Error generating image:', error);
    return new Response('Failed to generate image', { status: 500 });
  }
}
