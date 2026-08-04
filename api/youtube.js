const ytdl = require('@distube/ytdl-core');

module.exports = async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ success: false, message: 'Parameter url tidak ditemukan.' });
  }

  let valid = false;
  try {
    valid = ytdl.validateURL(url);
  } catch (e) {
    valid = false;
  }

  if (!valid) {
    return res.status(400).json({ success: false, message: 'Link YouTube tidak valid.' });
  }

  try {
    const info = await ytdl.getInfo(url);
    const details = info.videoDetails;

    // pilih format progresif (video+audio jadi satu) kualitas terbaik yang tersedia
    const videoFormat = ytdl.chooseFormat(info.formats, {
      quality: 'highest',
      filter: (f) => f.hasVideo && f.hasAudio
    });

    if (!videoFormat) {
      throw new Error('Format video tidak ditemukan untuk link ini.');
    }

    const thumb = details.thumbnails && details.thumbnails.length
      ? details.thumbnails[details.thumbnails.length - 1].url
      : '';

    return res.status(200).json({
      success: true,
      title: details.title || 'Tanpa judul',
      thumbnail: thumb,
      author: (details.author && details.author.name) || details.ownerChannelName || 'unknown',
      duration: Number(details.lengthSeconds) || 0,
      views: Number(details.viewCount) || 0,
      video: videoFormat.url,
      audio: '/api/youtube-audio?url=' + encodeURIComponent(url)
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil data video. Pastikan link benar dan video bersifat publik.'
    });
  }
};
