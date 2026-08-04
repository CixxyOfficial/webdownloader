// Vercel Serverless Function: /api/download?url=<tiktok_url>
// Mengambil data video TikTok (tanpa watermark) lewat endpoint publik tikwm.com

export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ success: false, message: 'Parameter "url" wajib diisi.' });
  }

  try {
    const apiRes = await fetch('https://www.tikwm.com/api/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ url, hd: '1' }),
    });

    const json = await apiRes.json();

    if (json.code !== 0 || !json.data) {
      return res.status(422).json({
        success: false,
        message: 'Link tidak valid atau video tidak ditemukan.',
      });
    }

    const d = json.data;

    return res.status(200).json({
      success: true,
      title: d.title,
      video: d.hdplay || d.play,
      audio: d.music,
      author: {
        username: d.author?.unique_id || 'unknown',
        avatar: d.author?.avatar || '',
      },
      stats: {
        plays: d.play_count,
        likes: d.digg_count,
        comments: d.comment_count,
        shares: d.share_count,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server: ' + err.message,
    });
  }
}
