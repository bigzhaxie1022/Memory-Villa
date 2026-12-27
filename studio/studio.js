;(() => {
  const $ = id => document.getElementById(id)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const [before, sample, after] = JSON.parse($('bundle').textContent)
  $('bundle').remove()
  locale.bind({
    "礼物制作室 · Memory Villa": "Gift Studio · Memory Villa",
    "礼物制作室": "Gift Studio",
    "打开此前导出的礼物继续编辑": "Edit a previously exported gift",
    "打开礼物": "Open gift",
    "试玩": "Playtest",
    "导出礼物": "Export gift",
    "制作步骤": "Gift setup",
    "寄给谁": "Greeting",
    "旅行相册": "Photos",
    "书房来信": "Letters",
    "门锁问答": "Door puzzles",
    "背景音乐": "Music",
    "KTV 点歌": "Karaoke",
    "从一封信开始": "Start with a letter",
    "写下你们的名字，信箱、书房和片尾会一起更新。": "Your names will appear in the mailbox, the study and the credits.",
    "收信人": "To",
    "寄信人": "From",
    "礼物标题": "Gift title",
    "纪念日": "Anniversary",
    "首页副标题": "Subtitle",
    "红信箱里的欢迎语": "Welcome note in the red mailbox",
    "称呼和署名自动添加。示例入户题会问岛名，改写时请记得留线索或换题。": "We add the greeting and signature. The front door quiz asks for the island’s name. Keep that clue or change the question.",
    "把旅行挂上墙": "A wall of memories",
    "最多 20 张，空位保留风铃岛明信片。走廊展示前五张。": "Add up to 20 photos. Postcards fill the gaps. The first five photos also appear in the hall.",
    "＋　选择照片": "＋　Choose photos",
    "也可以拖到这里 · JPG / PNG / WebP": "or drop them here · JPG / PNG / WebP",
    "自动等比缩至最长边 1600 像素以内，保留完整画面。点击星标，选作书桌相框和电脑封面。": "Photos keep their proportions and are resized to fit within 1600 px. Star one for the desk frame and computer screen.",
    "给未来的两封信": "Two letters for later",
    "一封放在书桌上，另一封藏在相框背面。称呼和落款会自动补上。": "Leave one on the desk and hide the other behind a photo. We add the greeting and signature.",
    "书桌上的信": "On the desk",
    "相框背面": "Behind the photo",
    "标题": "Title",
    "正文": "Letter",
    "每封最多 420 字、24 行。长信可在游戏里放大阅读。": "Up to 420 characters and 24 lines each. Zoom in to read in the game.",
    "只有你们知道的答案": "Answers only you know",
    "完整故事会依次出题。快速参观可以直接进入所有房间。": "Solve these in order in Full Story. Quick Tour opens every room.",
    "入户门": "Front door",
    "健身房": "Gym",
    "＋ 填空题": "＋ Write-in",
    "＋ 选择题": "＋ Multiple choice",
    "给岛上留一首歌": "A song for the island",
    "这首背景音乐随礼物一起打包。听力题和节奏游戏使用各自的声音。": "Your gift includes this background track. The listening puzzle and rhythm game have their own audio.",
    "岛上的钢琴曲《等你回家》": "Island piano · Waiting for You",
    "自己的 MP3": "My MP3",
    "选择本地 MP3": "Choose an MP3",
    "不使用背景音乐": "No background music",
    "请选有权分享的音乐。MP3 最大 30 MB，会原样打包，包括文件中的标签信息。": "Choose music you can share. We include the whole MP3 (up to 30 MB), including its metadata.",
    "在影音室唱一首歌": "Karaoke night",
    "选择带人声的 MP3，游戏会播放原唱，跟着节拍按方向键。它和别墅的背景音乐可以分别设置。": "Import an MP3 with vocals and play along with the arrow keys. This song is independent of the background music.",
    "＋ 导入歌曲": "＋ Import song",
    "换回《等你回家》": "Restore Waiting for You",
    "挑战长度": "Play length",
    "精选 50 秒": "50-second clip",
    "整首歌": "Full song",
    "难度": "Difficulty",
    "简单": "Easy",
    "中等": "Medium",
    "困难": "Hard",
    "标准 · 75 分过关": "Standard · Pass at 75",
    "轻松 · 60 分过关": "Easy · Pass at 60",
    "片段起点": "Clip start",
    "按键时机": "Note timing",
    "音符比歌声慢，就往左调。快了就往右调。自动谱只用单键，遇到自由速度或清唱时，建议先试听。": "Slide left if the notes arrive late, right if early. Auto charts use single taps. Preview songs with a loose beat or solo vocals.",
    "支持 12 秒到 10 分钟、最大 30 MB 的 MP3。选片段也会打包完整原曲和文件标签。请使用有权分享的音乐。": "MP3 only, 12 seconds to 10 minutes, up to 30 MB. Even a clip includes the entire file and its metadata. Use music you can share.",
    "← 上一步": "← Back",
    "下一步 →": "Next →",
    "红信箱": "Red mailbox",
    "●　即时预览": "●　Live preview",
    "风铃岛书房": "Windbell Island study",
    "箭头到达红线时按键": "Press when the arrow reaches the red line",
    "试听": "Listen",
    "试听进度": "Playback position",
    "直接试玩 KTV →": "Play karaoke →",
    "仅在本机处理，不自动保存。导出的 HTML 可在这里重新打开。礼物里的照片、文字、答案和音乐都能被提取。": "Everything stays on this device. No autosave. Reopen an exported HTML here to edit it. Photos, text, answers and music can be extracted from the file.",
    "试玩中 · 进度与正式礼物分开": "Playtest · Separate save",
    "返回制作室　×": "Back to studio　×",
    "把这封信带走": "Take your letter home",
    "只需发送导出的 HTML 文件。请确认收件人可以查看其中的全部素材和答案。": "Send just the HTML file. Make sure the recipient may see all the materials and answers inside.",
    "继续编辑": "Keep editing",
    "保存 HTML": "Save HTML"
  }, 'zh', 'memory-villa-studio-language')
  const fields = all('[data-key]')
  const doors = all('[data-door]')
  const steps = all('[data-step]')
  const sections = all('section')
  const previews = ['mailPreview','photoPreview','letterPreview','quizPreview','musicPreview','songPreview']
  const names = () => [localText('红信箱','Red mailbox'),localText('餐厅旅行墙','Travel wall'),localText('书房来信','Study letters'),localText('过关答案','Answer key'),localText('试听','Listen'),localText('节拍预览','Beat preview')]
  let data = structuredClone(sample)
  let step = 0, letter = 'desk', door = 'villa-lock', customMusic = ''
  let busy = false, dirty = false, noticeTimer, wallVersion = 0

  function node(tag, text) {
    const el = document.createElement(tag)
    if (text !== undefined) el.textContent = text
    return el
  }
  function note(message, error = false) {
    clearTimeout(noticeTimer)
    $('status').textContent = message
    $('status').className = error ? 'error' : ''
    $('status').hidden = false
    noticeTimer = setTimeout(() => $('status').hidden = true, 4800)
  }
  async function processFiles(message, work) {
    if (busy) return
    busy = true
    const controls = all('header button:enabled, main button:enabled, main input:enabled, main textarea:enabled, main select:enabled')
    controls.forEach(e => e.disabled = true)
    note(message)
    try {
      await work()
    } catch (e) {
      note(e.message, true)
    } finally {
      controls.forEach(e => e.disabled = false)
      busy = false
    }
  }
  function filePicker(id, work) {
    $(id).onchange = () => {
      const files = Array.from($(id).files)
      $(id).value = ''
      if (files.length) work(files)
    }
  }

  function mail() {
    $('when').textContent = data.date.replaceAll('-', ' . ')
    $('coverTitle').textContent = data.title
    $('welcomeText').textContent = data.recipient + localText('，', ',\n') + data.welcome
    $('sign').textContent = '—— ' + data.sender
  }
  function stationery() {
    all('[data-letter]').forEach(b => {
      const active = b.dataset.letter === letter
      b.setAttribute('aria-pressed', active)
      $(b.dataset.letter).hidden = !active
    })
    $('letterPreview').replaceChildren(letterCanvas(data, data[letter+'Title'], data[letter+'Text']))
  }
  function show(i) {
    $('listen').pause()
    player.pause()
    $('status').hidden = true
    step = i
    steps.forEach((button, j) => {
      if (j === i) button.setAttribute('aria-current','step')
      else button.removeAttribute('aria-current')
      sections[j].hidden = $(previews[j]).hidden = i !== j
    })
    $('previewTitle').textContent = names()[i]
    $('prev').hidden = i === 0
    updateNext()
    ;[mail, photos, stationery, quiz, music, karaoke][i]()
    window.scrollTo(0,0)
  }
  function updateNext() {
    const i = step
    $('next').textContent = i === steps.length-1 ? localText('导出礼物 ↓','Export gift ↓') : localText('下一步　','Next · ') + steps[i+1].lastChild.textContent + ' →'
  }
  steps.forEach((button,i) => button.onclick = () => show(i))
  $('prev').onclick = () => show(step-1)
  $('next').onclick = () => step === steps.length-1 ? confirmExport() : show(step+1)
  all('[data-letter]').forEach(b => b.onclick = () => {
    letter = b.dataset.letter
    stationery()
    $('letterPreview').scrollTop = 0
  })
  fields.forEach(el => el.oninput = () => {
    const key = el.dataset.key
    data.templateFields = data.templateFields.filter(field => field !== key)
    data[key] = el.value
    if (key === 'sender') locale.apply(data)
    dirty = true
    if (step === 0) mail()
    else stationery()
  })

  // Preview the very same texture that will be placed on the living-room wall.
  async function wall() {
    const version = ++wallVersion
    const canvas = journeys()
    try {
      await drawTravelWall(canvas, travelCards(data.photos))
      if (version === wallVersion) $('wall').replaceChildren(canvas)
    } catch {
      note(localText('照片无法显示，请移除后重新选择。','Photo unavailable. Remove it and select it again.'),true)
    }
  }
  function textField(value, label, limit, update) {
    const input = node('input')
    input.value = value
    input.maxLength = limit
    input.setAttribute('aria-label', label)
    input.placeholder = label
    input.oninput = () => { dirty = true; update(input.value) }
    return input
  }
  function action(label, title, run, disabled = false) {
    const b = node('button',label)
    b.title = title
    b.setAttribute('aria-label',title)
    b.disabled = disabled
    b.onclick = () => { dirty = true; run() }
    return b
  }
  function photos(redraw = true) {
    const items = data.photos
    const featured = items[data.frameIndex]
    $('photos').replaceChildren()
    $('counter').textContent = items.length + localText(' / 20 张照片　·　',' / 20 photos　·　') + (20-items.length) + localText(' 张明信片',' postcards')
    items.forEach((item,i) => {
      const row = node('div')
      row.className = 'photoRow'
      const pic = node('img')
      pic.src = item.image
      pic.alt = localText('照片 ','Photo ') + (i+1)
      const select = action(featured === item ? '★' : '☆', localText('用作书桌相框','Use in desk frame'), () => {
        data.frameIndex = i
        photos(false)
      })
      select.setAttribute('aria-pressed',featured === item)
      const move = target => {
        items.splice(i,1)
        if (target !== null) items.splice(target,0,item)
        data.frameIndex = Math.max(0,items.indexOf(featured))
        photos()
      }
      row.append(pic, textField(item.name,localText('照片标题','Photo title'),24,v => { delete item.autoName; item.name = v }), select,
        action('↑',localText('上移','Move up'),() => move(i-1),i===0),
        action('↓',localText('下移','Move down'),() => move(i+1),i===items.length-1),
        action('×',localText('移除照片','Remove photo'),() => move(null)))
      $('photos').append(row)
    })
    if (redraw) wall()
  }
  async function compress(file) {
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error()
    const image = await createImageBitmap(file)
    try {
      const scale = Math.min(1,1600/Math.max(image.width,image.height))
      const g = art(Math.max(1,Math.round(image.width*scale)),Math.max(1,Math.round(image.height*scale)),'white')
      g.imageSmoothingQuality = 'high'
      g.drawImage(image,0,0,g.canvas.width,g.canvas.height)
      return g.canvas.toDataURL('image/jpeg',.88)
    } finally { image.close() }
  }
  function addPhotos(files) {
    if (files.length + data.photos.length > 20) return note(localText('相册还可放 ','Remaining slots — ') + (20-data.photos.length) + localText(' 张，请减少所选照片。','. Select fewer photos.'),true)
    processFiles(localText('正在整理照片…','Preparing photos…'),async () => {
      let failed = 0
      for (const file of files) {
        try {
          const image = await compress(file)
          const autoName = data.photos.length+1
          data.photos.push({name:locale.photoName(autoName),autoName,image})
          dirty = true
        } catch { failed++ }
      }
      photos()
      note(localText('已加入 ','Added ') + (files.length-failed) + localText(' 张照片',' photos') + (failed ? localText('，有 ','. Unreadable files — ') + failed + localText(' 张无法读取，请换用 JPG、PNG 或 WebP。','. Choose JPG, PNG or WebP.') : localText('。','.')),failed>0)
    })
  }
  $('pick').onclick = () => $('files').click()
  filePicker('files',addPhotos)
  window.ondragover = e => e.preventDefault()
  window.ondrop = e => {
    e.preventDefault()
    if (step === 1 && !busy && !document.querySelector('dialog[open]') && e.dataTransfer.files.length) addPhotos(Array.from(e.dataTransfer.files))
  }

  const questions = () => data.questions[door].questions
  function answers() {
    $('quizPreview').replaceChildren()
    questions().forEach((q,i) => {
      const choice = q.type === 'choice'
      const text = choice ? 'ABCD'[q.answer]+' · '+q.options[q.answer] : q.answer
      $('quizPreview').append(node('p',(i+1)+localText('．','. ')+q.q),node('small', localText('答案　','Answer　')+(text || localText('待填写','Not set'))))
    })
  }
  function quiz() {
    doors.forEach(b => b.setAttribute('aria-pressed',b.dataset.door === door))
    const list = questions()
    $('quiz').replaceChildren()
    list.forEach((q,i) => {
      const box = node('fieldset')
      box.addEventListener('input', () => { delete q.template },true)
      const title = q.audio ? localText('听力题','Listening') : q.type === 'fill' ? localText('填空题','Write-in') : localText('选择题','Multiple choice')
      const remove = action(localText('移除','Remove'),localText('移除第 ','Remove question ')+(i+1)+localText(' 题',''),() => {list.splice(i,1); quiz()},list.length===1)
      remove.className = 'remove'
      box.append(node('legend',(i+1)+'　'+title),remove)
      box.append(textField(q.q,localText('题目','Question'),80,v => {q.q=v; answers()}))
      if (q.type === 'fill') {
        const label = node('label',q.audio ? localText('答案（固定播放三声风铃）','Answer (three chimes)') : localText('答案','Answer'))
        label.append(textField(q.answer,localText('填空答案','Write-in answer'),30,v => {q.answer=v; answers()}))
        box.append(label)
      } else {
        box.append(node('p',localText('点选正确答案','Select the correct answer')))
        q.options.forEach((value,j) => {
          const label = node('label','ABCD'[j])
          label.className = 'answer'
          const radio = node('input')
          radio.type = 'radio'
          radio.name = 'answer'+i
          radio.checked = q.answer === j
          radio.setAttribute('aria-label',localText('正确选项 ','Correct option ')+'ABCD'[j])
          radio.onchange = () => {delete q.template; dirty=true; q.answer=j; answers()}
          label.prepend(radio)
          label.append(textField(value,localText('选项 ','Option ')+'ABCD'[j],24,v => {q.options[j]=v; answers()}))
          box.append(label)
        })
      }
      $('quiz').append(box)
    })
    answers()
  }
  doors.forEach(b => b.onclick = () => { door=b.dataset.door; quiz(); $('quizPreview').scrollTop=0 })
  function addQuestion(type) {
    questions().push(type === 'fill' ? {type,q:'',answer:''} : {type,q:'',answer:0,options:['','','','']})
    dirty=true
    quiz()
    $('quiz').lastElementChild.querySelector('input').focus()
  }
  $('addChoice').onclick = () => addQuestion('choice')
  $('addFill').onclick = () => addQuestion('fill')

  const audioPrefix = 'data:audio/mpeg;base64,'
  const mode = () => !data.music ? 'none' : data.music === sample.music ? 'original' : 'custom'
  const tracks = () => ({none:localText('无背景音乐','No background music'),original:localText('等你回家','Waiting for You'),custom:localText('自选 MP3','Your MP3')})
  function music() {
    all('[name=mode]').forEach(input => input.checked = input.value === mode())
    $('trackTitle').textContent = tracks()[mode()]
    const audio = $('listen')
    audio.pause()
    audio.hidden = !data.music
    if (data.music) audio.src = data.music
    else { audio.removeAttribute('src'); audio.load() }
  }
  all('[name=mode]').forEach(input => input.onchange = () => {
    if (input.value === 'custom' && !customMusic) {
      music()
      $('track').click()
      return
    }
    data.music = {original:sample.music,none:'',custom:customMusic}[input.value]
    dirty = true
    music()
  })
  function checkTrack(src) {
    return new Promise((resolve,reject) => {
      const audio = new Audio()
      audio.preload = 'metadata'
      audio.onloadedmetadata = () => resolve(audio.duration)
      audio.onerror = () => reject(Error(localText('这首音乐无法播放，请选择有效的 MP3。','Cannot play this track. Choose a valid MP3.')))
      audio.src = src
    })
  }
  $('chooseTrack').onclick = () => $('track').click()
  filePicker('track',([file]) => processFiles(localText('正在检查音乐…','Checking music…'),async () => {
    const src = await readMP3(file)
    await checkTrack(src)
    data.music = customMusic = src
    dirty = true
    music()
    note(localText('音乐已加入，可以在右侧试听。','Track added. Listen on the right.'))
  }))

  // The uploaded recording is kept intact. Decode a lower-rate working copy
  // for analysis only. The game needs the selected times, not this analyser.
  const player = new Audio()
  const pianoNotes = {...JSON.parse($('pianoLevels').textContent), medium:sample.pianoChart.notes}
  const pianoButtons = all('[data-piano]')
  const pianoLevel = value => value === 'easy' || value === 'hard' ? value : 'medium'
  const pianoChart = value => ({...sample.pianoChart, notes:pianoNotes[pianoLevel(value)]})
  const currentSong = () => data.ktv || {...pianoChart(data.pianoLevel), src:sample.music, from:0, offset:0}
  player.preload = 'metadata'
  const timeLabel = seconds => Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')
  let peaks = [], animation
  function readMP3(file) {
    if (!file.size || !/\.mp3$/i.test(file.name) || file.size>30*1024*1024)
      throw Error(localText('请选择不超过 30 MB 的 MP3。','Choose an MP3 up to 30 MB.'))
    return new Promise((resolve,reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(audioPrefix + reader.result.split(',')[1])
      reader.onerror = () => reject(Error(localText('无法读取音乐。','Cannot read the audio file.')))
      reader.readAsDataURL(file)
    })
  }
  async function analyseSong(src,settings) {
    if (!media(src,audioPrefix) || src.length>audioPrefix.length+40*1024*1024) throw Error(localText('无法识别这首歌。','Unknown audio format.'))
    const duration = await checkTrack(src)
    if (!Number.isFinite(duration) || duration<12 || duration>600.1) throw Error(localText('请选 12 秒到 10 分钟的歌曲。','Choose a song between 12 seconds and 10 minutes.'))
    const raw = atob(src.slice(audioPrefix.length))
    const bytes = new Uint8Array(raw.length)
    for (let i=0; i<bytes.length; i++) bytes[i]=raw.charCodeAt(i)
    const context = new OfflineAudioContext(2,1,Rhythm.rate)
    let buffer
    try { buffer = await context.decodeAudioData(bytes.buffer) }
    catch { throw Error(localText('解码失败，请换一份能在浏览器里播放的 MP3。','Cannot decode this MP3. Choose one your browser can play.')) }
    const found=Rhythm.analyse(buffer)
    const full=duration<=50 || (settings ? settings.full===true : duration<=60)
    const start=Number.isInteger(settings?.start) && settings.start>=0 && settings.start<=duration-50
      ? settings.start : Rhythm.bestStart(found,duration)
    const offset=Number.isInteger(settings?.offset) && Math.abs(settings.offset)<=250 ? settings.offset : 0
    const song={src,duration,full,start,easy:settings?.easy===true,offset}
    arrange(song,found)
    if (!playable(song)) throw Error(localText('这段音乐里清晰的拍点太少，请换一首鼓点更明显的歌。','Too few clear beats. Try a song with a stronger pulse.'))
    return {song,found}
  }
  function arrange(song,found) {
    song.from = song.full ? 0 : song.start
    song.length = song.full ? song.duration : 50
    song.notes = Rhythm.chart(found,song.from,song.length,song.easy)
  }
  function playable(song) {
    return song.notes.length >= Math.max(5,Math.floor(song.length*.28))
  }
  function syncSong(song,found) {
    player.pause()
    peaks=found
    const track=song || {src:sample.music,from:0}
    player.volume=1
    player.src=track.src
    player.currentTime=track.from
  }
  $('pickSong').onclick = () => $('songFile').click()
  filePicker('songFile',([file]) => processFiles(localText('正在分析歌曲里的重音和节拍…','Finding the beat…'),async () => {
    player.pause()
    const {song,found}=await analyseSong(await readMP3(file))
    data.ktv=song
    syncSong(song,found)
    dirty=true
    karaoke()
    note(localText('已生成谱面。试听时，箭头到达红线就是按键时机。','Chart ready. Press when each arrow reaches the red line.'))
  }))
  $('resetSong').onclick = () => {
    delete data.ktv
    syncSong(null,[])
    dirty=true
    karaoke()
  }
  pianoButtons.forEach(button => button.onclick = () => {
    if (pianoLevel(data.pianoLevel) === button.dataset.piano) return
    data.pianoLevel=button.dataset.piano
    dirty=true
    karaoke()
  })
  function karaoke() {
    const song=currentSong()
    $('pianoSettings').hidden=!!data.ktv
    $('songSettings').hidden=$('resetSong').hidden=!data.ktv
    $('songPlayer').hidden=false
    if (!data.ktv) {
      const holds=song.notes.filter(n=>n.dur).length
      const level=pianoLevel(data.pianoLevel)
      for (const button of pianoButtons) {
        const active=button.dataset.piano===level
        button.setAttribute('aria-pressed',active)
        if (active) $('songBadge').textContent=localText('《等你回家》 · ','Waiting for You · ')+button.textContent
      }
      $('songHint').textContent=localText('倒数三声后开始。','Start after three beeps. ')+holds+
        (level==='hard'
          ? localText(' 个长音。按住上排长音时，用另一个方向键接下排短音。80 分过关。',' holds. Hold the upper notes while tapping the lower ones with another key. Score 80 to pass.')
          : localText(' 个长音要按住，直到尾巴越过红线。80 分过关。',' holds. Keep the key down until the tail clears the red line. Score 80 to pass.'))
    } else {
      $('segment').value=song.full ? 'full' : 'clip'
      $('segment').firstElementChild.disabled=song.duration<=50
      $('level').value=song.easy ? 'easy' : 'normal'
      $('clipLabel').hidden=song.full
      $('clipStart').max=Math.max(0,Math.floor(song.duration-50))
      $('clipStart').value=song.start
      $('clipTime').textContent=timeLabel(song.from)+' – '+timeLabel(song.from+song.length)
      $('offset').value=song.offset
      $('offsetText').textContent=!song.offset ? localText('跟随原曲','Original timing') : (song.offset<0?localText('提前 ','Earlier by '):localText('延后 ','Later by '))+Math.abs(song.offset)+localText(' 毫秒',' ms')
      $('songBadge').textContent=localText('自动谱 · ','Auto · ')+(song.easy?localText('轻松','Easy'):localText('标准','Standard'))+' · '+(song.full?localText('整首','Full song'):localText('片段','Clip'))
      $('songHint').textContent=playable(song) ? localText('箭头到达红线时，按下对应方向键。','Press the matching arrow key at the red line.') : localText('清晰的拍点太少，请换个片段或恢复原版。','Too few clear beats. Choose another clip or restore the original.')
    }
    $('songStats').textContent=timeLabel(Math.round(song.length))+' · '+song.notes.length+localText(' 个音符',' notes')
    $('seekSong').max=song.length
    progress()
  }
  function progress() {
    cancelAnimationFrame(animation)
    const song=currentSong()
    const elapsed=Math.max(0,player.currentTime-song.from)
    if(song.fade) player.volume=Math.max(0,Math.min(1,(song.length-elapsed)/song.fade))
    if (elapsed>=song.length && !player.paused) player.pause()
    $('hearSong').textContent=player.paused ? localText('试听','Listen') : localText('暂停','Pause')
    $('seekSong').value=elapsed
    $('songTime').textContent=timeLabel(elapsed>=song.length ? Math.round(song.length) : elapsed)
    const g=$('scoreLine').getContext('2d')
    g.fillStyle='#24473e'
    g.fillRect(0,0,680,120)
    g.fillStyle='#f58d76'
    g.fillRect(118,0,5,120)
    g.font='bold 46px Arial'
    g.textAlign='center'
    g.textBaseline='middle'
    const split=!data.ktv && data.pianoLevel==='hard'
    for (const {time,lane,dur=0} of song.notes) {
      const dt=time + song.offset/1000 - elapsed
      if (dt+dur<-.8) continue
      if (dt>3.2) break
      const x=120+dt*196
      const y=split ? (dur ? 32 : 85) : 58
      const tail=x+dur*196
      if (dur && tail>=120) {
        g.strokeStyle='#f4c37e'
        g.lineWidth=10
        g.lineCap='round'
        g.beginPath()
        g.moveTo(Math.max(x,120)+16,y)
        g.lineTo(Math.max(tail,Math.max(x,120)+16),y)
        g.stroke()
      }
      g.fillStyle=(dt<=.1 && dt+dur>=-.1) ? '#ffd488' : dt<0 ? '#8daba1' : '#fff6db'
      g.fillText({left:'←',right:'→',up:'↑',down:'↓'}[lane],dur && tail>=120 ? Math.max(x,120) : x,y)
    }
    if (!player.paused) animation=requestAnimationFrame(progress)
  }
  player.onpause=player.onplay=player.onseeked=progress
  $('hearSong').onclick = async () => {
    if (!player.paused) return player.pause()
    const song=currentSong()
    if (player.ended || player.currentTime<song.from || player.currentTime>=song.from+song.length-.05)
      player.currentTime=song.from
    try { await player.play() } catch { note(localText('无法试听，请重新选择歌曲。','Playback failed. Choose your song again.'),true) }
  }
  $('seekSong').oninput = e => {player.currentTime=currentSong().from+Number(e.target.value);progress()}
  for (const id of ['segment','level','clipStart','offset']) {
    $(id).oninput = () => {
      const song=data.ktv
      song.full=$('segment').value==='full'
      song.start=Number($('clipStart').value)
      song.easy=$('level').value==='easy'
      song.offset=Number($('offset').value)
      if (id!=='offset') arrange(song,peaks)
      if (id==='clipStart' || id==='segment') player.currentTime=song.from
      dirty=true
      karaoke()
    }
  }

  // Copy only the versioned content fields. Ignore scripts, previous save IDs,
  // paths and any other attributes present in the file chosen for re-editing.
  const validText = (v,n) => typeof v === 'string' && v.length <= n && v.trim().length > 0
  function media(value,prefix) {
    return typeof value === 'string' && value.startsWith(prefix) &&
      /^[A-Za-z0-9+/]+=*$/.test(value.slice(prefix.length))
  }
  function content(source) {
    if (source?.version !== 1) throw Error(localText('请选择此版本制作室导出的礼物。','Choose an HTML file exported from Gift Studio.'))
    const result = {version:1}
    for (const input of fields) {
      const key = input.dataset.key
      const value = source[key]
      const invalid = () => { throw Error(localText('请检查「','Check “')+input.parentElement.firstChild.textContent+localText('」的内容。','”.')) }
      if (key === 'date') {
        const test = input.cloneNode()
        test.value = value
        if (typeof value !== 'string' || !test.validity.valid || !/^\d{4}-\d\d-\d\d$/.test(value)) invalid()
      } else if (!validText(value,input.maxLength) || (input.tagName === 'INPUT' && /[\r\n]/.test(value))) invalid()
      if (key.endsWith('Text') && value.split('\n').length>24) throw Error(localText('请将书房里的每封信控制在 24 行内。','Keep each study letter within 24 lines.'))
      result[key] = value
    }
    if (!Array.isArray(source.photos) || source.photos.length>20) throw Error(localText('相册最多放 20 张照片。','You can add up to 20 photos.'))
    result.photos = source.photos.map((p,i) => {
      if (!validText(p?.name,24) || !media(p.image,'data:image/jpeg;base64,')) throw Error(localText('请检查第 ','Check photo ')+(i+1)+localText(' 张照片和标题。',' and its title.'))
      return {name:p.name,image:p.image}
    })
    const idx = source.frameIndex
    if (!Number.isInteger(idx) || idx < 0 || idx >= Math.max(1,result.photos.length)) throw Error(localText('请重新选择相框照片。','Select a photo for the frame again.'))
    result.frameIndex = idx
    result.questions = {}
    for (const button of doors) {
      const id = button.dataset.door
      const list = source.questions?.[id]?.questions
      if (!Array.isArray(list) || !list.length) throw Error(localText('每道门至少需要一道题。','Each door needs at least one question.'))
      result.questions[id] = {questions:list.map((item,i) => {
        const error = Error(localText('请检查','Check ')+button.textContent+localText('第 ',' question ')+(i+1)+localText(' 题的题目、选项和答案。',' and its answers.'))
        if (!validText(item?.q,80)) throw error
        const {q,type,options,answer} = item
        if (type === 'fill' && validText(answer,30)) return item.audio === true ? {type,q,answer,audio:true} : {type,q,answer}
        if (type !== 'choice' || !Array.isArray(options) || options.length !== 4 ||
            !options.every(v => validText(v,24)) || ![0,1,2,3].includes(answer)) throw error
        if (new Set(options.map(v => v.trim())).size !== 4) throw Error(button.textContent+localText('第 ',' question ')+(i+1)+localText(' 题有重复选项。',' has duplicate options.'))
        return {type,q,options,answer}
      })}
    }
    if (source.music !== '' && !media(source.music,audioPrefix)) throw Error(localText('请重新选择音乐。','Choose the music again.'))
    result.music = source.music
    result.pianoLevel = pianoLevel(source.pianoLevel)
    locale.keepLinks(source, result)
    return result
  }
  function load(value) {
    data = value
    locale.apply(data)
    customMusic = mode() === 'custom' ? data.music : ''
    letter = 'desk'
    door = 'villa-lock'
    fields.forEach(el => el.value = data[el.dataset.key])
    dirty = false
    show(0)
  }
  $('open').onclick = () => $('import').click()
  filePicker('import',([file]) => processFiles(localText('正在读取礼物…','Opening gift…'),async () => {
    const html = await file.text()
    const marker = '<script id="villa-gift" type="application/json">'
    const index = html.indexOf(marker)
    const end = html.indexOf('</scr'+'ipt>',index)
    let value, analysis
    try {
      if (index<0 || end<0) throw Error()
      const source = JSON.parse(html.slice(index+marker.length,end))
      value = content(source)
      if (source.ktv) {
        analysis=await analyseSong(source.ktv.src,source.ktv)
        value.ktv=analysis.song
      }
      for (const photo of value.photos) {
        const image = new Image()
        image.src = photo.image
        await image.decode()
        if (Math.max(image.naturalWidth,image.naturalHeight)>1600) throw Error()
      }
      if (value.music) await checkTrack(value.music)
    } catch {
      throw Error(localText('无法打开。请选择本制作室导出的完整 HTML 礼物。','Cannot open this file. Choose a complete HTML gift from Gift Studio.'))
    }
    if (dirty && !confirm(localText('打开这份礼物会替换当前尚未导出的修改。继续吗？','Replace unsaved changes with this gift?'))) return note(localText('已保留当前修改。','Your changes were kept.'))
    syncSong(value.ktv,analysis?.found || [])
    locale.set(value.lang)
    load(value)
    music()
    note(localText('已打开，可以继续编辑。','Gift opened. You can keep editing.'))
  }))

  function pack(trySong=false) {
    const gift = content(data)
    if (data.ktv) {
      if (!playable(data.ktv)) throw Error(localText('KTV 片段拍点太少，请调整起点、换歌或恢复原版。','Too few beats. Adjust the start, change songs or restore the original.'))
      gift.ktv=data.ktv
    } else {
      gift.pianoChart = pianoChart(gift.pianoLevel)
      // An alternate or silent room must not replace the default karaoke track.
      if (gift.music !== sample.music) gift.pianoChart.src = sample.music
    }
    if (trySong) gift.previewKtv=true
    gift.saveId = crypto.randomUUID()
    const json = JSON.stringify(gift).replaceAll('<','\\u003c')
    return new Blob([before,json,after],{type:'text/html;charset=utf-8'})
  }
  let trialURL, pending
  $('play').onclick = () => trial(false)
  $('trySong').onclick = () => trial(true)
  function trial(trySong) {
    try {
      trialURL = URL.createObjectURL(pack(trySong))
      player.pause()
      $('listen').pause()
      const frame = node('iframe')
      frame.title = localText('试玩礼物','Playtest gift')
      frame.src = trialURL
      $('trial').append(frame)
      $('trial').showModal()
      frame.focus()
    } catch (e) { note(e.message,true) }
  }
  $('back').onclick = () => $('trial').close()
  $('trial').onclose = () => {
    $('trial').querySelector('iframe')?.remove()
    URL.revokeObjectURL(trialURL)
  }
  function confirmExport() {
    try {
      player.pause()
      pending = pack()
      $('summary').textContent = localText('送给 ','For ')+data.recipient+'　·　'+data.photos.length+localText(' 张照片　·　',' photos　·　')+tracks()[mode()]+(data.ktv?localText('　·　含 KTV 完整 MP3','　·　Full karaoke MP3 included'):'')+localText('　·　约 ','　·　About ')+(pending.size/1e6).toFixed(1)+' MB'
      $('confirmExport').showModal()
    } catch (e) { note(e.message,true) }
  }
  $('export').onclick = confirmExport
  $('cancel').onclick = () => $('confirmExport').close()
  $('confirmExport').onclose = () => pending = null
  $('download').onclick = () => {
    const a = node('a')
    const url = URL.createObjectURL(pending)
    a.href = url
    a.download = 'Memory-Villa-' + data.title.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim() + '.html'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url),60000)
    $('confirmExport').close()
    dirty = false
    note(localText('请在浏览器下载记录中确认保存。以后还能用“打开礼物”继续修改。','Check your browser’s downloads. Use Open gift to edit this file again.'))
  }
  window.addEventListener('beforeunload',e => {
    if (dirty) { e.preventDefault(); e.returnValue = true }
  })
  $('studioLanguage').onclick = () => {
    if (busy) return
    locale.set(locale.en ? 'zh' : 'en', true)
    locale.apply(data)
    fields.forEach(el => el.value = data[el.dataset.key])
    $('status').hidden = true
    $('previewTitle').textContent = names()[step]
    updateNext()
    if (step === 4) $('trackTitle').textContent = tracks()[mode()]
    else [mail, () => photos(false), stationery, quiz, null, karaoke][step]()
  }
  syncSong(null,[])
  load(data)
})()
