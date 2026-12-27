'use strict'
// Only original labels are bound, before any user content is displayed.
const locale = (() => {
  const samples = @@samples@@
  const bindings = []
  let english = false, preference
  const text = (zh, en) => english ? en : zh
  const code = () => text('zh','en')
  function bind(labels, fallback, key) {
    labels['署名与许可 · Credits'] = 'Credits & licenses'
    preference = key
    let initial = fallback
    try { initial = localStorage.getItem(key) || fallback } catch {}
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT)
    for (let node; (node = walker.nextNode());) {
      if (node.parentElement.matches('script,style,pre')) continue
      const zh = node.data, key = zh.trim()
      if (Object.hasOwn(labels,key))
        bindings.push(() => node.data = text(zh,zh.replace(key,labels[key])))
    }
    for (const el of document.querySelectorAll('[title],[aria-label],[alt]')) {
      for (const attr of ['title','aria-label','alt']) {
        const zh = el.getAttribute(attr)
        if (Object.hasOwn(labels,zh)) bindings.push(() => el.setAttribute(attr,text(zh,labels[zh])))
      }
    }
    set(initial)
  }
  function set(value, remember=false) {
    english = value === 'en'
    document.documentElement.lang = text('zh-CN','en')
    for (const update of bindings) update()
    for (const b of document.querySelectorAll('[data-language]')) {
      b.textContent = text('English','中文')
      b.lang = text('en','zh-CN')
      b.title = text('Switch to English','切换到中文')
    }
    if (remember) try { localStorage.setItem(preference,code()) } catch {}
  }
  // Only fields still linked to the example change languages. Edits detach
  // that field or question, even if the author typed the original wording.
  const fields = Object.keys(samples.en).filter(k => k !== 'questions')
  function example(id, index, lang, sender) {
    const q = structuredClone(samples[lang].questions[id].questions[index])
    if (!q) return
    if (id === 'villa-lock' && q.answer === samples[lang].sender) q.answer = sender
    q.template = index
    return q
  }
  function photoName(number, lang = code()) {
    return (lang === 'en' ? 'Memory ' : '回忆 ') + String(number).padStart(2,'0')
  }
  function apply(data) {
    data.lang = code()
    for (const photo of data.photos) {
      if (photo.autoName) photo.name = photoName(photo.autoName)
    }
    for (const key of fields)
      if (data.templateFields?.includes(key)) data[key] = samples[code()][key]
    for (const [id, group] of Object.entries(data.questions)) {
      group.questions.forEach((q,i) => {
        if (Number.isInteger(q.template)) {
          const next = example(id,q.template,code(),data.sender)
          if (next) group.questions[i] = next
        }
      })
    }
  }
  function keepLinks(source, result) {
    const lang = result.lang = source.lang === 'en' ? 'en' : 'zh'
    result.photos.forEach((p,i) => {
      const n = source.photos[i].autoName
      if (Number.isInteger(n) && n>0 && n<=20 && p.name===photoName(n,lang)) p.autoName = n
    })
    result.templateFields = fields.filter(k => Array.isArray(source.templateFields)
      && source.templateFields.includes(k) && source[k] === samples[lang][k])
    for (const [id, group] of Object.entries(result.questions)) {
      group.questions.forEach((q,i) => {
        const n = source.questions[id].questions[i].template
        if (!Number.isInteger(n)) return
        const ref = example(id,n,lang,result.sender)
        if (ref && q.type === ref.type && q.q === ref.q && q.answer === ref.answer &&
            q.audio === ref.audio && JSON.stringify(q.options) === JSON.stringify(ref.options)) q.template = n
      })
    }
  }
  return {text, bind, set, code, apply, keepLinks, photoName, get en(){return english}}
})()
const localText = locale.text
