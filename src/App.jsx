import { useState, useRef } from 'react'

const ACCOUNTS = [
  { id: 'sleep', name: '睡眠官', desc: '睡眠场景专属，护颈助眠', icon: '🌙' },
  { id: 'rental', name: '租房版', desc: '租房族专属，高性价比', icon: '🏠' },
  { id: 'recommend', name: '推荐官', desc: '全品类好物，品质推荐', icon: '✨' },
]

const CATEGORIES = ['被芯', '枕芯', '床品套件', '床褥', '毛毯', '浴巾']

function ResultBlock({ item, itemIndex, copied, copyToClipboard, prefix, onUpdate, onRegenerate }) {
  const [showRegenerateModal, setShowRegenerateModal] = useState(false)
  const [regenerateFeedback, setRegenerateFeedback] = useState('')
  const [regenerating, setRegenerating] = useState(false)

  const title = item.title || ''
  const body = item.body || ''
  const tags = item.tags || []
  const accountName = item.accountName || ''
  const accountId = item.accountId || 'recommend'
  const p = (k) => `${prefix}${k}`

  const handleRegenerate = async () => {
    setRegenerating(true)
    try {
      await onRegenerate(itemIndex, regenerateFeedback)
      setShowRegenerateModal(false)
      setRegenerateFeedback('')
    } finally {
      setRegenerating(false)
    }
  }

  const tagsText = Array.isArray(tags) ? tags.join('\n') : ''
  const parseTags = (text) =>
    text
      .split(/[\n\s]+/)
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => (t.startsWith('#') ? t : `#${t}`))

  return (
    <div className="border-t border-brand-200/60 pt-6 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between mb-3">
        {accountName && (
          <div className="text-sm font-medium text-brand-600">{accountName}</div>
        )}
        <button
          onClick={() => setShowRegenerateModal(true)}
          className="text-sm text-brand-600 hover:text-brand-700 px-3 py-1.5 rounded-lg hover:bg-brand-100/80 transition-colors flex items-center gap-1.5"
          type="button"
        >
          <span>🔄</span> 重新生成
        </button>
      </div>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-brand-700">标题</label>
            <button
              onClick={() => copyToClipboard(title, p('title'))}
              className="text-xs text-brand-600 hover:text-brand-700"
            >
              {copied === p('title') ? '已复制' : '复制'}
            </button>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => onUpdate(itemIndex, { ...item, title: e.target.value })}
            className="input-soft text-brand-800 font-medium"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-brand-700">正文</label>
            <button
              onClick={() => copyToClipboard(body, p('body'))}
              className="text-xs text-brand-600 hover:text-brand-700"
            >
              {copied === p('body') ? '已复制' : '复制'}
            </button>
          </div>
          <textarea
            value={body}
            onChange={(e) => onUpdate(itemIndex, { ...item, body: e.target.value })}
            rows={8}
            className="input-soft text-brand-800 whitespace-pre-wrap leading-relaxed resize-y"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-brand-700">标签（每行一个，或空格分隔）</label>
            <button
              onClick={() => copyToClipboard(tags.join(' '), p('tags'))}
              className="text-xs text-brand-600 hover:text-brand-700"
            >
              {copied === p('tags') ? '已复制' : '复制'}
            </button>
          </div>
          <textarea
            value={tagsText}
            onChange={(e) => onUpdate(itemIndex, { ...item, tags: parseTags(e.target.value) })}
            placeholder="每行一个标签，如 #海澜之家家居 #睡眠好物"
            rows={4}
            className="input-soft text-brand-800 resize-none"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-lg bg-xhs-red/10 text-xhs-red text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 重新生成弹窗 */}
      {showRegenerateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="card-soft p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-brand-800 mb-2">重新生成文案</h3>
            <p className="text-sm text-brand-600 mb-4">
              可选：说明对当前文案不满意的地方或希望调整的方向，AI 将据此优化
            </p>
            <textarea
              value={regenerateFeedback}
              onChange={(e) => setRegenerateFeedback(e.target.value)}
              placeholder="例如：标题太长了、正文语气不够温柔、希望更突出护颈卖点、标签需要增加季节相关..."
              rows={4}
              className="input-soft mb-4"
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => { setShowRegenerateModal(false); setRegenerateFeedback('') }}
                className="px-4 py-2 rounded-xl border border-brand-300 text-brand-700 hover:bg-brand-50"
                type="button"
              >
                取消
              </button>
              <button
                onClick={handleRegenerate}
                disabled={regenerating}
                className="btn-primary px-4 py-2 disabled:opacity-50"
                type="button"
              >
                {regenerating ? '生成中...' : '确认重新生成'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [accounts, setAccounts] = useState(['recommend'])
  const [category, setCategory] = useState('床品套件')
  const [productName, setProductName] = useState('')
  const [features, setFeatures] = useState('')
  const [sellingPoints, setSellingPoints] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [scene, setScene] = useState('')
  const [season, setSeason] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(null)
  const resultRef = useRef(null)

  const toggleAccount = (id) => {
    setAccounts((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev
        return prev.filter((a) => a !== id)
      }
      return [...prev, id]
    })
  }

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 1500)
  }

  const resultList = Array.isArray(result) ? result : (result ? [result] : [])

  const handleUpdateItem = (idx, updatedItem) => {
    setResult((prev) => {
      const list = Array.isArray(prev) ? prev : [prev]
      const next = [...list]
      next[idx] = updatedItem
      return next
    })
  }

  const handleRegenerate = async (itemIndex, feedback) => {
    const item = resultList[itemIndex]
    if (!item) return
    const acc = item.accountId || 'recommend'
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accounts: [acc],
          category,
          productName,
          features,
          sellingPoints,
          targetAudience: targetAudience || undefined,
          scene: scene || undefined,
          season: season || undefined,
          regenerateFeedback: feedback,
          previousTitle: item.title,
          previousBody: item.body,
          previousTags: item.tags || [],
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || data.error || '生成失败')
      const newItem = data.data
      const updated = Array.isArray(newItem) ? newItem[0] : newItem
      handleUpdateItem(itemIndex, { ...item, ...updated })
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = async () => {
    const selectedAccounts = accounts.length > 0 ? accounts : ['recommend']
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accounts: selectedAccounts,
          category,
          productName,
          features,
          sellingPoints,
          targetAudience: targetAudience || undefined,
          scene: scene || undefined,
          season: season || undefined,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || data.error || '生成失败')
      const dataResult = data.data
      setResult(Array.isArray(dataResult) ? dataResult : [dataResult])
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10 relative">
          <button
            onClick={() => window.location.reload()}
            className="absolute right-0 top-0 text-sm text-brand-600 hover:text-brand-700 px-3 py-1.5 rounded-lg hover:bg-brand-100/80 transition-colors"
            type="button"
          >
            刷新页面
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-800 tracking-tight">
            海澜之家家居
          </h1>
          <p className="text-brand-600 mt-1 text-lg">小红书文案智能体</p>
          <p className="text-brand-500/80 text-sm mt-2">简约舒适 · 品质生活 · 国民品牌</p>
        </header>

        {/* Form Card */}
        <div className="card-soft p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-semibold text-brand-800 mb-4">选择账号 & 填写产品信息</h2>

          {/* 账号选择（多选） */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-brand-700 mb-2">运营账号（可多选）</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACCOUNTS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => toggleAccount(a.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    accounts.includes(a.id)
                      ? 'border-brand-500 bg-brand-50 text-brand-800'
                      : 'border-brand-200/60 bg-white/50 hover:border-brand-300'
                  }`}
                >
                  <span className="text-xl">{a.icon}</span>
                  <div className="font-medium mt-1 flex items-center gap-2">
                    {a.name}
                    {accounts.includes(a.id) && (
                      <span className="text-xs text-brand-600 bg-brand-200/50 px-1.5 py-0.5 rounded">已选</span>
                    )}
                  </div>
                  <div className="text-xs text-brand-600 mt-0.5">{a.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 品类 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-700 mb-2">产品品类</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-soft"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* 产品名称 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-700 mb-2">产品名称</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="如：精梳棉四件套、记忆绵护颈枕"
              className="input-soft"
            />
          </div>

          {/* 核心卖点 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-700 mb-2">核心卖点</label>
            <input
              type="text"
              value={sellingPoints}
              onChange={(e) => setSellingPoints(e.target.value)}
              placeholder="如：护颈、透气、高性价比、易收纳"
              className="input-soft"
            />
          </div>

          {/* 适用人群 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-700 mb-2">适用人群</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="如：通勤人群、失眠党、租房族、宝妈、白领"
              className="input-soft"
            />
          </div>

          {/* 产品特点 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-700 mb-2">产品特点 / 材质工艺</label>
            <textarea
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="如：40支精梳棉、活性印染、母婴级A类、可机洗"
              rows={3}
              className="input-soft resize-none"
            />
          </div>

          {/* 场景 & 季节 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">使用场景（选填）</label>
              <input
                type="text"
                value={scene}
                onChange={(e) => setScene(e.target.value)}
                placeholder="如：主卧、儿童房、租房小户型"
                className="input-soft"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">季节/节点（选填）</label>
              <input
                type="text"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                placeholder="如：春季、换季、新品上新"
                className="input-soft"
              />
            </div>
          </div>

          {/* 生成按钮 */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="btn-primary w-full sm:w-auto sm:px-12"
            type="button"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                生成中...
              </span>
            ) : (
              '生成小红书文案'
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Result - 直接展示在页面下方 */}
        <div ref={resultRef} className="scroll-mt-6">
          {resultList.length > 0 && (
            <div className="card-soft p-6 sm:p-8 space-y-6">
              <h2 className="text-lg font-semibold text-brand-800">生成结果</h2>

              {resultList.map((item, idx) => (
                <ResultBlock
                  key={item.accountName || item.accountId || idx}
                  item={item}
                  itemIndex={idx}
                  copied={copied}
                  copyToClipboard={copyToClipboard}
                  prefix={`${idx}-`}
                  onUpdate={handleUpdateItem}
                  onRegenerate={handleRegenerate}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
