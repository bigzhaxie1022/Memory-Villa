window.AlbumQuizzes = gift.questions

// Studio prepares custom tracks. The stock chart shares the piano recording
// with the room unless the author chose different (or no) ambient music.
const karaokeTrack = gift.ktv || gift.pianoChart
window.AlbumMinigamesData = {
  rhythm: {
    approachMs: 2400,
    judgeWindowMs: karaokeTrack.easy ? 245 : 200,
    perfectWindowMs: 100,
    passScore: gift.ktv ? (karaokeTrack.easy ? 60 : 75) : 80,
    wrongPenalty: 1,
    bgmUrl: karaokeTrack.src || gift.music,
    bgmStartSeconds: karaokeTrack.from || 0,
    durationMs: karaokeTrack.length * 1000,
    fadeMs: (karaokeTrack.fade || 0) * 1000,
    noteOffsetMs: karaokeTrack.offset || 0,
    notes: karaokeTrack.notes
  }
}
