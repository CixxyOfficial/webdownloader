const ytdl = require('@distube/ytdl-core');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');

ffmpeg.setFfmpegPath(ffmpegPath);

module.exports = async (req, res) => {
  const { url } = req.query;

  let valid = false;
  try {
    valid = url && ytdl.validateURL(url);
  } catch (e) {
    valid = false;
  }

  if (!valid) {
    return res.status(400).json({ success: false, message: 'Link YouTube tidak valid.' });
  }

  try {
    const info = await ytdl.getInfo(url);
    const safeTitle = (info.videoDetails.title || 'audio')
      .replace(/[^a-z0-9]+/gi, '_')
      .slice(0, 60);

    const audioStream = ytdl.downloadFromInfo(info, { quality: 'highestaudio' });

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Disposition', `attachment; filename="${safeTitle}.mp3"`);

    ffmpeg(audioStream)
      .audioBitrate(128)
      .format('mp3')
      .on('error', (err) => {
        console.error('ffmpeg error:', err.message);
        if (!res.headersSent) {
          res.status(500).json({ success: false, message: 'Gagal memproses audio.' });
        } else {
          res.end();
        }
      })
      .pipe(res, { end: true });
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: 'Gagal memproses audio.' });
    }
  }
};
