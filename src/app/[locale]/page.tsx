'use client'

import { useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'

type Locale = 'en' | 'ar' | 'zh' | 'hi'

const LOCALE_COPY: Record<
  Locale,
  {
    badge: string
    subtitle: string
    exploreSkills: string
    deployAgent: string
    cards: ReadonlyArray<{ href: string; label: string; desc: string; code: string }>
  }
> = {
  en: {
    badge: 'LIVE EDGE WORKER',
    subtitle:
      "The Agent Economy's Operating System. Build, deploy, and monetize AI agents on Pi Network. 60M users. 18M KYC. Native payments.",
    exploreSkills: 'Explore Skills',
    deployAgent: 'Deploy Agent',
    cards: [
      { href: 'https://axiomid.app/claim', label: 'PAI-VAI', desc: 'Identity & Passports', code: 'ID' },
      { href: 'https://axiomid.app/pai/try', label: 'PAI-TRY', desc: 'Agent Playground', code: 'TRY' },
      { href: 'https://skills.axiomid.app', label: 'PAI-BUY', desc: 'Skills Marketplace', code: 'BUY' },
      { href: 'https://travel.axiomid.app', label: 'PAI-FLY', desc: 'Agentic Travel', code: 'FLY' },
      { href: 'https://axiomid.app/pai/new', label: 'PAI-NEW', desc: 'Truth-Scored News', code: 'NEW' },
      { href: 'https://axiomid.app/leaderboard', label: 'PAI-HAI', desc: 'Trust Layer', code: 'HAI' },
    ],
  },
  ar: {
    badge: 'عامل حافة مباشر',
    subtitle:
      'نظام تشغيل اقتصاد الوكلاء. ابنِ وانشر وحقق الدخل من وكلاء الذكاء الاصطناعي على شبكة Pi. 60 مليون مستخدم و18 مليون موثق بـ KYC.',
    exploreSkills: 'استكشف المهارات',
    deployAgent: 'انشر وكيلك',
    cards: [
      { href: 'https://axiomid.app/claim', label: 'PAI-VAI', desc: 'الهوية وجوازات السفر', code: 'ID' },
      { href: 'https://axiomid.app/pai/try', label: 'PAI-TRY', desc: 'ساحة تجربة الوكلاء', code: 'TRY' },
      { href: 'https://skills.axiomid.app', label: 'PAI-BUY', desc: 'سوق المهارات', code: 'BUY' },
      { href: 'https://travel.axiomid.app', label: 'PAI-FLY', desc: 'السفر الوكيلي', code: 'FLY' },
      { href: 'https://axiomid.app/pai/new', label: 'PAI-NEW', desc: 'أخبار موثّقة الدقة', code: 'NEW' },
      { href: 'https://axiomid.app/leaderboard', label: 'PAI-HAI', desc: 'طبقة الثقة', code: 'HAI' },
    ],
  },
  zh: {
    badge: '实时边缘节点',
    subtitle: '智能体经济操作系统。在 Pi Network 上构建、部署并变现 AI 智能体。6000 万用户，1800 万 KYC，原生支付。',
    exploreSkills: '探索技能',
    deployAgent: '部署智能体',
    cards: [
      { href: 'https://axiomid.app/claim', label: 'PAI-VAI', desc: '身份与数字护照', code: 'ID' },
      { href: 'https://axiomid.app/pai/try', label: 'PAI-TRY', desc: '智能体实验室', code: 'TRY' },
      { href: 'https://skills.axiomid.app', label: 'PAI-BUY', desc: '技能市场', code: 'BUY' },
      { href: 'https://travel.axiomid.app', label: 'PAI-FLY', desc: '智能体旅行', code: 'FLY' },
      { href: 'https://axiomid.app/pai/new', label: 'PAI-NEW', desc: '可信度新闻', code: 'NEW' },
      { href: 'https://axiomid.app/leaderboard', label: 'PAI-HAI', desc: '信任层', code: 'HAI' },
    ],
  },
  hi: {
    badge: 'लाइव एज वर्कर',
    subtitle: 'एजेंट अर्थव्यवस्था का ऑपरेटिंग सिस्टम। Pi Network पर AI एजेंट बनाएं, तैनात करें और मुद्रीकृत करें।',
    exploreSkills: 'कौशल देखें',
    deployAgent: 'एजेंट तैनात करें',
    cards: [
      { href: 'https://axiomid.app/claim', label: 'PAI-VAI', desc: 'पहचान और पासपोर्ट', code: 'ID' },
      { href: 'https://axiomid.app/pai/try', label: 'PAI-TRY', desc: 'एजेंट प्लेग्राउंड', code: 'TRY' },
      { href: 'https://skills.axiomid.app', label: 'PAI-BUY', desc: 'कौशल मार्केटप्लेस', code: 'BUY' },
      { href: 'https://travel.axiomid.app', label: 'PAI-FLY', desc: 'एजेंटिक यात्रा', code: 'FLY' },
      { href: 'https://axiomid.app/pai/new', label: 'PAI-NEW', desc: 'सत्य-स्कोर समाचार', code: 'NEW' },
      { href: 'https://axiomid.app/leaderboard', label: 'PAI-HAI', desc: 'विश्वास परत', code: 'HAI' },
    ],
  },
}

function resolveLocale(raw: unknown): Locale {
  if (raw === 'ar' || raw === 'zh' || raw === 'hi' || raw === 'en') return raw
  return 'en'
}

export default function LocalePage() {
  const params = useParams()
  const locale = resolveLocale(params?.locale)
  const copy = LOCALE_COPY[locale]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let cancelled = false
    let threeRafId = 0
    let particleRafId = 0
    let cleanupThree: (() => void) | null = null

    void import('three').then((THREE) => {
      if (cancelled) return
      const canvas = canvasRef.current
      if (!canvas) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)

      const directionalLight = new THREE.DirectionalLight(0x00f2fe, 1)
      directionalLight.position.set(5, 5, 5)
      scene.add(directionalLight)

      const geometry = new THREE.IcosahedronGeometry(1, 0)
      const material = new THREE.MeshStandardMaterial({
        color: 0x00f2fe,
        metalness: 0.3,
        roughness: 0.4,
        wireframe: true,
        transparent: true,
        opacity: 0.6,
      })

      const meshes: InstanceType<typeof THREE.Mesh>[] = []
      for (let i = 0; i < 15; i++) {
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20 - 10,
        )
        mesh.rotation.set(Math.random(), Math.random(), Math.random())
        mesh.scale.setScalar(Math.random() * 0.5 + 0.2)
        scene.add(mesh)
        meshes.push(mesh)
      }

      camera.position.z = 15

      const animate = () => {
        if (cancelled) return
        threeRafId = requestAnimationFrame(animate)
        meshes.forEach((mesh, i) => {
          mesh.rotation.x += 0.001 * (i + 1)
          mesh.rotation.y += 0.002 * (i + 1)
          mesh.position.y += Math.sin(Date.now() * 0.001 + i) * 0.002
        })
        renderer.render(scene, camera)
      }
      animate()

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', handleResize)

      cleanupThree = () => {
        cancelAnimationFrame(threeRafId)
        window.removeEventListener('resize', handleResize)
        geometry.dispose()
        material.dispose()
        renderer.dispose()
      }
    })

    const particlesCanvas = particlesRef.current
    if (particlesCanvas) {
      const ctx = particlesCanvas.getContext('2d')
      if (ctx) {
        particlesCanvas.width = particlesCanvas.offsetWidth
        particlesCanvas.height = particlesCanvas.offsetHeight

        const particles = Array.from({ length: 50 }, () => ({
          x: Math.random() * particlesCanvas.width,
          y: Math.random() * particlesCanvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        }))

        const animateParticles = () => {
          if (cancelled) return
          ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height)

          particles.forEach((p) => {
            p.x += p.speedX
            p.y += p.speedY
            if (p.x < 0) p.x = particlesCanvas.width
            if (p.x > particlesCanvas.width) p.x = 0
            if (p.y < 0) p.y = particlesCanvas.height
            if (p.y > particlesCanvas.height) p.y = 0

            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(0, 242, 254, ${p.opacity})`
            ctx.fill()
          })

          particleRafId = requestAnimationFrame(animateParticles)
        }
        animateParticles()
      }
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(threeRafId)
      cancelAnimationFrame(particleRafId)
      cleanupThree?.()
    }
  }, [])

  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[var(--canvas)] relative overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />
      <canvas ref={particlesRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }} />

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="max-w-4xl w-full text-center space-y-8 py-20">
          <header className="space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono bg-emerald-950/50 text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
              {copy.badge}
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white">
              PAI <span className="text-emerald-400">Universe</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {copy.subtitle}
            </p>
          </header>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://skills.axiomid.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:from-cyan-400 hover:to-emerald-400 transition-all duration-200 shadow-lg shadow-cyan-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copy.exploreSkills}
            </a>
            <a
              href="https://axiomid.app/claim"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base bg-slate-800/50 border border-slate-700 text-white hover:bg-slate-700/50 hover:border-slate-600 transition-all duration-200 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {copy.deployAgent}
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700">60M+ Pioneers</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700">18M+ KYC</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700">Zero Gas</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700">W3C DID</span>
          </div>

          <nav className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto pt-8" aria-label="PAI portals">
            {copy.cards.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/50 transition-all duration-300 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-mono font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 mb-3">
                  {item.code}
                </span>
                <h3 className="font-semibold text-lg text-white mb-1">{item.label}</h3>
                <p className="text-sm text-slate-300">{item.desc}</p>
              </a>
            ))}
          </nav>
        </div>
      </main>
    </div>
  )
}
