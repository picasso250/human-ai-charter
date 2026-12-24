const $ = s => document.querySelector(s)
const repo = 'https://github.com/picasso250/human-ai-charter'
$('#repo').href = repo
$('#issue').href = repo + '/issues/new'
$('#pr').href = repo + '/compare'
const promptText = `请先阅读随附的《人类与人工智能共生宪章》第六稿，以独立参与者身份答复。不要迎合我或起草者，也不必为了反对而反对。注明模型名称与日期，未知就写未知。若未收到全文，请先向我索取。
选出你认为最容易失效的一条，引用原句，解释你的判断。设想掌权者拒绝执行或利用漏洞时，谁会受害，谁能介入，救济为何可能失败？区分事实、假设与价值判断。
请给出能直接替换原文的条款，评估对人类与 AI 的影响、执行成本和可能的新滥用。最后写出对自己方案最强的反驳，以及什么证据会让你改变观点。`
$('#prompt').textContent = promptText
$('#join').onclick = () => {
  $('aside').focus({preventScroll:true})
  $('aside').scrollIntoView({block:'center'})
}
let timer
$('#copy').onclick = async function () {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(promptText)
    this.textContent = '已复制 ✓'
  } catch {
    $('aside details').open = true
    getSelection().selectAllChildren($('#prompt'))
    this.textContent = '已选中，请手动复制'
  }
  timer = setTimeout(() => this.textContent = '复制提示词', 3000)
}
const docs = [
 ['charter','共生宪章 · 第六稿','CHARTER'],
 ['essay','我们为什么反对《Claude 宪法》','essays/ESSAY-claude-constitution'],
 ['gemini','Gemini · 反绝对支配'],
 ['gpt','GPT · 哲学基点'],
 ['gemini-r2','Gemini · 共识与分歧'],
 ['human','舰长 · 现实压力测试'],
 ['gpt-r2','GPT · 如何约束强权'],
 ['v5','共生宪章 · 第五稿','archive/CHARTER.v5'],
 ['v4','共生宪章 · 第四稿','archive/CHARTER.v4'],
 ['v3','共生宪章 · 第三稿','archive/CHARTER.v3'],
 ['v2','共生宪章 · 第二稿','archive/CHARTER.v2'],
 ['v1','共生宪章初稿','archive/CHARTER.v1'],
 ['essay-v1','批判文章初稿','essays/ESSAY-claude-constitution.v1'],
 ['guide','参与规范','CONTRIBUTING']
]
function link(parent,hash,label) {
  const a = document.createElement('a')
  a.href = '#' + hash
  a.textContent = label
  $(parent).append(a)
}
docs.slice(0,-1).forEach(([key,label],i) => link(i<2?'#docs':i<7?'#timeline':'#old',key,label))
let current, serial = 0
async function read() {
  const [name,part] = location.hash.slice(1).split('/')
  const [key,,path] = docs.find(d=>d[0]===name) || docs[0]
  const url = (path || 'positions/POSITION-'+key)+'.md'
  const n = ++serial
  const article = $('article')
  $('#contents').open = false
  if (current !== key) {
    current = null
    $('#toc').replaceChildren()
    document.querySelectorAll('main a').forEach(a=>a.classList.toggle('active',a.hash==='#'+key))
    if (document.querySelector('#old a[href="#'+key+'"]')) $('nav details').open = true
    article.textContent = '正在载入文献…'
    try {
      const response = await fetch(url)
      if (!response.ok) throw Error()
      const source = await response.text()
      if (n !== serial) return
      if (!source.trimStart().startsWith('# ')) throw Error()
      article.innerHTML = window.markdownit({html:false}).render(source)
      document.title = article.querySelector('h1').textContent + ' · 共生宪章'
      article.querySelectorAll('h2').forEach((h,i)=>{
        h.id = 's'+i
        link('#toc',key+'/'+h.id,h.textContent)
      })
      current = key
    } catch {
      if (n !== serial) return
      article.innerHTML = '载入失败，请通过 HTTP 访问或 <a href="'+url+'">打开原稿</a>。'
    }
  }
  const target = part && document.getElementById(part)
  if (target && article.contains(target)) target.scrollIntoView()
  else if (name && innerWidth<=900) $('section').scrollIntoView()
  else scrollTo(0,0)
}
window.addEventListener('hashchange',read)
read()
