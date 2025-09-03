// Neynar API integration for Farcaster Frame interactions

export interface FrameValidationResult {
  valid: boolean;
  fid?: number;
  username?: string;
  displayName?: string;
  profilePictureUrl?: string;
}

export async function validateFrameMessage(
  frameMessage: any
): Promise<FrameValidationResult> {
  try {
    const response = await fetch('https://api.neynar.com/v2/farcaster/frame/validate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api_key': process.env.NEYNAR_API_KEY!,
      },
      body: JSON.stringify(frameMessage),
    });

    if (!response.ok) {
      throw new Error('Frame validation failed');
    }

    const data = await response.json();
    
    return {
      valid: data.valid,
      fid: data.action?.interactor?.fid,
      username: data.action?.interactor?.username,
      displayName: data.action?.interactor?.display_name,
      profilePictureUrl: data.action?.interactor?.pfp_url,
    };
  } catch (error) {
    console.error('Error validating frame message:', error);
    return { valid: false };
  }
}

export async function getCastInfo(castHash: string) {
  try {
    const response = await fetch(`https://api.neynar.com/v2/farcaster/cast?identifier=${castHash}`, {
      headers: {
        'api_key': process.env.NEYNAR_API_KEY!,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cast info');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching cast info:', error);
    return null;
  }
}
