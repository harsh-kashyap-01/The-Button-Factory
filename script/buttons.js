
let buttons = {


  // ==========================================
  // 1. NEON & CYBERPUNK (1-15)
  // ==========================================
  neonCyberBlue: {
    html: "CYBER_BLUE",
    css: `background: #030712;\ncolor: #38bdf8;\nborder: 2px solid #38bdf8;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px rgba(56, 189, 248, 0.6);\ncursor: pointer;`
  },
  neonCyberPurple: {
    html: "VOID_WALKER",
    css: `background: #090514;\ncolor: #a855f7;\nborder: 2px solid #a855f7;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px rgba(168, 85, 247, 0.6);\ncursor: pointer;`
  },
  neonCyberPink: {
    html: "OVERCHARGE",
    css: `background: #14030c;\ncolor: #ec4899;\nborder: 2px solid #ec4899;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px rgba(236, 72, 153, 0.6);\ncursor: pointer;`
  },
  neonCyberGreen: {
    html: "TOXIC_PULSE",
    css: `background: #021408;\ncolor: #22c55e;\nborder: 2px solid #22c55e;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px rgba(34, 197, 94, 0.6);\ncursor: pointer;`
  },
  neonCyberYellow: {
    html: "RAD_OUT",
    css: `background: #141102;\ncolor: #eab308;\nborder: 2px solid #eab308;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px rgba(234, 179, 8, 0.6);\ncursor: pointer;`
  },
  cyberDoubleCyan: {
    html: "DUAL_PHASE",
    css: `background: #000000;\ncolor: #06b6d4;\nborder: 3px double #06b6d4;\npadding: 10px 26px;\nfont-weight: 800;\nletter-spacing: 1px;\ncursor: pointer;`
  },
  cyberCutRed: {
    html: "OVERRIDE_X",
    css: `background: #dc2626;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);\nfont-weight: 900;\ncursor: pointer;`
  },
  cyberCutEmerald: {
    html: "SYS_ONLINE",
    css: `background: #059669;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));\nfont-weight: 900;\ncursor: pointer;`
  },
  cyberGlassBorder: {
    html: "HOLO_INTERFACE",
    css: `background: rgba(14, 165, 233, 0.08);\ncolor: #38bdf8;\nborder: 1px solid rgba(56, 189, 248, 0.5);\npadding: 12px 28px;\nbox-shadow: inset 0 0 12px rgba(56, 189, 248, 0.2);\nletter-spacing: 1px;\ncursor: pointer;`
  },
  cyberTerminalDark: {
    html: "cat ./launch.sh",
    css: `background: #1e1e2e;\ncolor: #a6e3a1;\nborder: 1px solid #313244;\npadding: 10px 22px;\nfont-family: monospace;\nfont-size: 14px;\ncursor: pointer;`
  },
  cyberDottedGlow: {
    html: "GRID_NODE",
    css: `background: #0f172a;\ncolor: #38bdf8;\nborder: 2px dotted #0284c7;\npadding: 10px 24px;\nfont-weight: 700;\nbox-shadow: 0 0 10px rgba(56, 189, 248, 0.3);\ncursor: pointer;`
  },
  cyberPillGlow: {
    html: "PLASMA CORE",
    css: `background: #020617;\ncolor: #f43f5e;\nborder: 1px solid #f43f5e;\npadding: 12px 32px;\nborder-radius: 999px;\nbox-shadow: 0 0 15px rgba(244, 63, 94, 0.5);\ncursor: pointer;`
  },
  cyberScanline: {
    html: "SCANNING...",
    css: `background: #000000;\ncolor: #a855f7;\nborder: 1px solid #a855f7;\npadding: 12px 28px;\nfont-weight: 800;\nletter-spacing: 2px;\nbox-shadow: 0 0 8px rgba(168, 85, 247, 0.4);\ncursor: pointer;`
  },
  cyberBrutalOrange: {
    html: "SECTOR_9",
    css: `background: #f97316;\ncolor: #000000;\nborder: 2px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  cyberLaserEdge: {
    html: "LASER_BEAM",
    css: `background: transparent;\ncolor: #22d3ee;\nborder: 2px solid #22d3ee;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: inset 0 0 10px #22d3ee, 0 0 10px #22d3ee;\ncursor: pointer;`
  },

  // ==========================================
  // 2. GLASSMORPHISM & FROSTED UI (16-30)
  // ==========================================
  glassFrostedDarkSlate: {
    html: "Glass Slate",
    css: `background: rgba(30, 41, 59, 0.6);\nbackdrop-filter: blur(12px);\nborder: 1px solid rgba(255, 255, 255, 0.12);\ncolor: #f8fafc;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },
  glassFrostedUltraClear: {
    html: "Glass Pure",
    css: `background: rgba(255, 255, 255, 0.2);\nbackdrop-filter: blur(16px);\nborder: 1px solid rgba(255, 255, 255, 0.4);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },
  glassSkyBlueTint: {
    html: "Glass Sky",
    css: `background: rgba(56, 189, 248, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(56, 189, 248, 0.3);\ncolor: #bae6fd;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassEmeraldTint: {
    html: "Glass Mint",
    css: `background: rgba(16, 185, 129, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(16, 185, 129, 0.3);\ncolor: #a7f3d0;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassPurpleTint: {
    html: "Glass Violet",
    css: `background: rgba(168, 85, 247, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(168, 85, 247, 0.3);\ncolor: #ddd6fe;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassRoseTint: {
    html: "Glass Rose",
    css: `background: rgba(244, 63, 94, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(244, 63, 94, 0.3);\ncolor: #fecdd3;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassAmberTint: {
    html: "Glass Gold",
    css: `background: rgba(245, 158, 11, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(245, 158, 11, 0.3);\ncolor: #fef3c7;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassIndigoTint: {
    html: "Glass Indigo",
    css: `background: rgba(99, 102, 241, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(99, 102, 241, 0.3);\ncolor: #c7d2fe;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassCapsuleFrosted: {
    html: "Glass Capsule",
    css: `background: rgba(255, 255, 255, 0.08);\nbackdrop-filter: blur(12px);\nborder: 1px solid rgba(255, 255, 255, 0.2);\ncolor: #ffffff;\npadding: 12px 32px;\nborder-radius: 999px;\ncursor: pointer;`
  },
  glassSquareSharpEdge: {
    html: "Glass Tile",
    css: `background: rgba(255, 255, 255, 0.05);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncolor: #e2e8f0;\npadding: 12px 28px;\nborder-radius: 2px;\ncursor: pointer;`
  },
  glassElevatedShadow: {
    html: "Glass Float",
    css: `background: rgba(255, 255, 255, 0.12);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(255, 255, 255, 0.25);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\ncursor: pointer;`
  },
  glassNeonCyanSpark: {
    html: "Glass Spark",
    css: `background: rgba(6, 182, 212, 0.1);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(6, 182, 212, 0.5);\ncolor: #22d3ee;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 0 0 15px rgba(6, 182, 212, 0.25);\ncursor: pointer;`
  },
  glassGradientSoft: {
    html: "Glass Overlay",
    css: `background: linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06));\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(255,255,255,0.25);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassSubtleBorder: {
    html: "Glass Subtle",
    css: `background: rgba(255, 255, 255, 0.03);\nbackdrop-filter: blur(6px);\nborder: 1px solid rgba(255, 255, 255, 0.12);\ncolor: #cbd5e1;\npadding: 10px 24px;\nborder-radius: 6px;\ncursor: pointer;`
  },
  glassDeepObsidian: {
    html: "Deep Frost",
    css: `background: rgba(15, 23, 42, 0.8);\nbackdrop-filter: blur(24px);\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncolor: #f1f5f9;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },

  // ==========================================
  // 3. 3D & TACTILE PUSH BUTTONS (31-45)
  // ==========================================
  push3DGreenEmerald: {
    html: "CONFIRM 3D",
    css: `background: #10b981;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #047857;\ncursor: pointer;`
  },
  push3DBlueRoyal: {
    html: "SUBMIT 3D",
    css: `background: #2563eb;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #1d4ed8;\ncursor: pointer;`
  },
  push3DRedDanger: {
    html: "DELETE 3D",
    css: `background: #dc2626;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #991b1b;\ncursor: pointer;`
  },
  push3DPurpleViolet: {
    html: "UPGRADE 3D",
    css: `background: #9333ea;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #6b21a8;\ncursor: pointer;`
  },
  push3DYellowAmber: {
    html: "WARNING 3D",
    css: `background: #d97706;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #92400e;\ncursor: pointer;`
  },
  push3DPillCyan: {
    html: "LAUNCH PILL",
    css: `background: #0891b2;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nborder-radius: 999px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #155e75;\ncursor: pointer;`
  },
  neumorphInsetSoftLight: {
    html: "Soft Inset",
    css: `background: #f1f5f9;\ncolor: #334155;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: inset 3px 3px 6px #cbd5e1, inset -3px -3px 6px #ffffff;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphOutsetRaisedLight: {
    html: "Soft Raised",
    css: `background: #f1f5f9;\ncolor: #334155;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 6px 6px 12px #cbd5e1, -6px -6px 12px #ffffff;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphInsetDarkSlate: {
    html: "Inset Dark",
    css: `background: #0f172a;\ncolor: #38bdf8;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: inset 3px 3px 6px #020617, inset -3px -3px 6px #1e293b;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphOutsetDarkSlate: {
    html: "Raised Dark",
    css: `background: #0f172a;\ncolor: #f8fafc;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 6px 6px 12px #020617, -6px -6px 12px #1e293b;\nfont-weight: 600;\ncursor: pointer;`
  },
  clayBubbleRose: {
    html: "Clay Bubble",
    css: `background: #e11d48;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.25), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  clayBubbleIndigo: {
    html: "Clay Indigo",
    css: `background: #4f46e5;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.25), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  clayBubbleTeal: {
    html: "Clay Teal",
    css: `background: #0d9488;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.25), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  tactileSlateBlock: {
    html: "Tactile Block",
    css: `background: #334155;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 4px;\nbox-shadow: 0 4px 0 #0f172a;\nfont-weight: 700;\ncursor: pointer;`
  },
  elevatedWhiteClean: {
    html: "Elevated Clean",
    css: `background: #ffffff;\ncolor: #0f172a;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 4. RETRO & BRUTALIST STYLES (46-60)
  // ==========================================
  brutalistYellowPop: {
    html: "BRUTAL_YEL",
    css: `background: #eab308;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistCyanPop: {
    html: "BRUTAL_CYN",
    css: `background: #06b6d4;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistPinkPop: {
    html: "BRUTAL_PNK",
    css: `background: #ec4899;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistGreenPop: {
    html: "BRUTAL_GRN",
    css: `background: #22c55e;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistWhitePop: {
    html: "BRUTAL_WHT",
    css: `background: #ffffff;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistPillPurple: {
    html: "POP CAPSULE",
    css: `background: #9333ea;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 32px;\nborder-radius: 999px;\nfont-weight: 900;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  pixel8BitRed: {
    html: "START GAME",
    css: `background: #dc2626;\ncolor: #ffffff;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  pixel8BitYellow: {
    html: "INSERT COIN",
    css: `background: #ca8a04;\ncolor: #000000;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  synthwavePinkGlow: {
    html: "SYNTH WAVE",
    css: `background: #1e1b4b;\ncolor: #f472b6;\nborder: 2px solid #f472b6;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 12px #f472b6;\ncursor: pointer;`
  },
  vintageCreamBadge: {
    html: "Vintage Touch",
    css: `background: #fef3c7;\ncolor: #78350f;\nborder: 2px solid #b45309;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 700;\ncursor: pointer;`
  },
  memphisPopBlueBox: {
    html: "POP ART!",
    css: `background: #2563eb;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #facc15;\ncursor: pointer;`
  },
  comicDashedSticker: {
    html: "EXPLODE ★",
    css: `background: #e11d48;\ncolor: #ffffff;\nborder: 2px dashed #ffffff;\npadding: 10px 24px;\nborder-radius: 50px;\nfont-weight: 800;\ncursor: pointer;`
  },
  retroDottedCyan: {
    html: "DOT MATRIX",
    css: `background: #020617;\ncolor: #38bdf8;\nborder: 2px dotted #0284c7;\npadding: 10px 24px;\nfont-weight: 600;\ncursor: pointer;`
  },
  brutalistPurplePop: {
    html: "BRUTAL_PRP",
    css: `background: #7e22ce;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  pixel8BitGreen: {
    html: "LEVEL UP ↑",
    css: `background: #16a34a;\ncolor: #ffffff;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },

  // ==========================================
  // 5. CALL TO ACTION (CTA) & GRADIENTS (61-75)
  // ==========================================
  ctaSunsetGradient: {
    html: "Get Started Now",
    css: `background: linear-gradient(135deg, #ff7e5f, #feb47b);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(255,126,95,0.4);\ncursor: pointer;`
  },
  ctaPurplePinkGradient: {
    html: "Upgrade Pro ⚡",
    css: `background: linear-gradient(135deg, #9333ea, #db2777);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(147,51,234,0.4);\ncursor: pointer;`
  },
  ctaOceanGradient: {
    html: "Launch Project 🚀",
    css: `background: linear-gradient(135deg, #0891b2, #2563eb);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(8,145,178,0.4);\ncursor: pointer;`
  },
  ctaEmeraldGradient: {
    html: "Download Free",
    css: `background: linear-gradient(135deg, #059669, #10b981);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(5,150,105,0.4);\ncursor: pointer;`
  },
  ctaFieryGradient: {
    html: "Claim Access",
    css: `background: linear-gradient(135deg, #dc2626, #ea580c);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(220,38,38,0.4);\ncursor: pointer;`
  },
  ctaOrangeBuyNow: {
    html: "Buy Now - $29",
    css: `background: #ea580c;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 8px;\nfont-weight: 800;\nfont-size: 15px;\nbox-shadow: 0 4px 12px rgba(234,88,12,0.35);\ncursor: pointer;`
  },
  ctaGoldCheckout: {
    html: "Checkout 💳",
    css: `background: linear-gradient(180deg, #eab308, #ca8a04);\ncolor: #422006;\nborder: 1px solid #854d0e;\npadding: 14px 32px;\nborder-radius: 6px;\nfont-weight: 800;\ncursor: pointer;`
  },
  ctaGreenAddCart: {
    html: "Add To Cart 🛒",
    css: `background: #15803d;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 12px rgba(21,128,61,0.35);\ncursor: pointer;`
  },
  ctaBluePillPrimary: {
    html: "Start Free Trial",
    css: `background: #1d4ed8;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 999px;\nfont-weight: 700;\nbox-shadow: 0 4px 14px rgba(29,78,216,0.4);\ncursor: pointer;`
  },
  ctaCyanPillGlow: {
    html: "Explore Features ➔",
    css: `background: #0e7490;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 999px;\nfont-weight: 700;\nbox-shadow: 0 0 20px rgba(14,116,144,0.5);\ncursor: pointer;`
  },
  ctaDarkGoldLuxury: {
    html: "Join VIP Waitlist",
    css: `background: #020617;\ncolor: #fef08a;\nborder: 1px solid #ca8a04;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\ncursor: pointer;`
  },
  ctaDiscordBrand: {
    html: "Join Discord Community",
    css: `background: #5865f2;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  ctaGitHubDarkBrand: {
    html: "★ Star on GitHub",
    css: `background: #181717;\ncolor: #ffffff;\nborder: 1px solid #30363d;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 600;\ncursor: pointer;`
  },
  ctaSubscribeRedBrand: {
    html: "SUBSCRIBE NOW",
    css: `background: #b91c1c;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 4px;\nfont-weight: 800;\nletter-spacing: 1px;\ncursor: pointer;`
  },
  ctaAppStoreDarkBrand: {
    html: "Download on App Store",
    css: `background: #000000;\ncolor: #ffffff;\nborder: 1px solid #27272a;\npadding: 12px 26px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 6. MINIMAL & OUTLINE VARIATIONS (76-90)
  // ==========================================
  minimalWhiteSlateBorder: {
    html: "Clean Outline",
    css: `background: transparent;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalCyanOutline: {
    html: "Cyan Outline",
    css: `background: transparent;\ncolor: #06b6d4;\nborder: 1px solid #06b6d4;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalEmeraldOutline: {
    html: "Mint Outline",
    css: `background: transparent;\ncolor: #10b981;\nborder: 1px solid #10b981;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalPurpleOutline: {
    html: "Purple Outline",
    css: `background: transparent;\ncolor: #a855f7;\nborder: 1px solid #a855f7;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalRoseOutline: {
    html: "Rose Outline",
    css: `background: transparent;\ncolor: #f43f5e;\nborder: 1px solid #f43f5e;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalDashedFileDrop: {
    html: "+ Drag & Drop File",
    css: `background: transparent;\ncolor: #64748b;\nborder: 2px dashed #334155;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalTextUnderlineLink: {
    html: "Read Documentation ➔",
    css: `background: transparent;\ncolor: #0284c7;\nborder: none;\npadding: 8px 12px;\nfont-weight: 600;\nborder-bottom: 2px solid #0284c7;\ncursor: pointer;`
  },
  minimalFlatDarkSlate: {
    html: "Flat Dark Tile",
    css: `background: #0f172a;\ncolor: #94a3b8;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalGhostSoftText: {
    html: "Ghost Soft",
    css: `background: transparent;\ncolor: #64748b;\nborder: none;\npadding: 10px 20px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalPillBorderClean: {
    html: "Pill Outline",
    css: `background: transparent;\ncolor: #e2e8f0;\nborder: 1px solid #475569;\npadding: 10px 26px;\nborder-radius: 999px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalAmberOutline: {
    html: "Amber Outline",
    css: `background: transparent;\ncolor: #f59e0b;\nborder: 1px solid #f59e0b;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalIndigoOutline: {
    html: "Indigo Outline",
    css: `background: transparent;\ncolor: #6366f1;\nborder: 1px solid #6366f1;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalSlateGhost: {
    html: "Cancel Action",
    css: `background: transparent;\ncolor: #f1f5f9;\nborder: 1px solid #1e293b;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalSoftBadgeGray: {
    html: "v2.4.0-beta",
    css: `background: #1e293b;\ncolor: #94a3b8;\nborder: none;\npadding: 6px 14px;\nborder-radius: 6px;\nfont-size: 12px;\nfont-family: monospace;\ncursor: pointer;`
  },
  minimalDashedPurpleDrop: {
    html: "+ Upload Media",
    css: `background: transparent;\ncolor: #c084fc;\nborder: 2px dashed #7e22ce;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 500;\ncursor: pointer;`
  },

  // ==========================================
  // 7. CREATIVE GEOMETRIC CLIPS & BADGES (91-105)
  // ==========================================
  clipChevronForward: {
    html: "PROCEED ➔",
    css: `background: #4338ca;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipRhombusCyan: {
    html: "RHOMBUS",
    css: `background: #0369a1;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipOctagonEmerald: {
    html: "OCTA_PASS",
    css: `background: #047857;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipDiamondAmber: {
    html: "DIAMOND CUT",
    css: `background: #a16207;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(15px 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 15px 100%, 0 50%);\nfont-weight: 900;\ncursor: pointer;`
  },
  clipSlantedFireRed: {
    html: "SPEED_RUN",
    css: `background: #b91c1c;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\ntransform: skewX(-12deg);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipHexagonNodeTeal: {
    html: "HEXA_NODE",
    css: `background: #0f766e;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipTrapezoidBlue: {
    html: "TRAPEZOID",
    css: `background: #1d4ed8;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipParallelOrangeSkew: {
    html: "PARALLEL",
    css: `background: #c2410c;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\ntransform: skewX(12deg);\nfont-weight: 800;\ncursor: pointer;`
  },
  statusBadgeSuccess: {
    html: "✔ Verified",
    css: `background: #064e3b;\ncolor: #34d399;\nborder: 1px solid #059669;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusBadgeWarning: {
    html: "⚠ Pending",
    css: `background: #451a03;\ncolor: #fbbf24;\nborder: 1px solid #b45309;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusBadgeDanger: {
    html: "✖ Failed",
    css: `background: #450a0a;\ncolor: #fca5a5;\nborder: 1px solid #b91c1c;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusBadgeInfo: {
    html: "ℹ System Info",
    css: `background: #0c4a6e;\ncolor: #7dd3fc;\nborder: 1px solid #0284c7;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  tagPillWeb3: {
    html: "# BLOCKCHAIN",
    css: `background: #312e81;\ncolor: #a5b4fc;\nborder: 1px solid #4338ca;\npadding: 6px 16px;\nborder-radius: 999px;\nfont-size: 12px;\nfont-weight: bold;\ncursor: pointer;`
  },
  tagPillLive: {
    html: "● STREAMING",
    css: `background: #881337;\ncolor: #fecdd3;\nborder: 1px solid #e11d48;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 800;\ncursor: pointer;`
  },
  badgeCountNotifications: {
    html: "Alerts [5]",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 10px 20px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  }
  ,


    roundedPrimary: {
    html: "Rounded Blue",
    css: `background: #2563eb;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 999px;\ncursor: pointer;\nfont-weight: 600;\ntransition: 0.2s;\nhover: { background: #1d4ed8; }`
  },
  pillOutline: {
    html: "Pill Outline",
    css: `background: transparent;\ncolor: #38bdf8;\nborder: 2px solid #38bdf8;\npadding: 10px 26px;\nborder-radius: 999px;\ncursor: pointer;\nfont-weight: 600;\ntransition: 0.3s;\nhover: { background: #38bdf8; color: #0f172a; }`
  },
  softPill: {
    html: "Soft Pastel",
    css: `background: #f0fdf4;\ncolor: #16a34a;\nborder: 1px solid #bbf7d0;\npadding: 12px 28px;\nborder-radius: 999px;\ncursor: pointer;\nfont-weight: 600;\ntransition: 0.2s;\nhover: { background: #dcfce7; }`
  },
  darkPill: {
    html: "Midnight Pill",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 12px 28px;\nborder-radius: 999px;\ncursor: pointer;\nfont-weight: 500;`
  },
  capsuleIcon: {
    html: "Explore ➔",
    css: `background: #000000;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nborder-radius: 50px;\ncursor: pointer;\nfont-size: 14px;\nletter-spacing: 1px;`
  },

  // ==========================================
  // 2. GRADIENT VARIATIONS
  // ==========================================
  sunsetGradient: {
    html: "Sunset Glow",
    css: `background: linear-gradient(135deg, #ff7e5f, #feb47b);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 4px 15px rgba(255, 126, 95, 0.4);`
  },
  purplePink: {
    html: "Cyber Pink",
    css: `background: linear-gradient(135deg, #a855f7, #ec4899);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\ntransition: transform 0.2s;\nhover: { transform: scale(1.05); }`
  },
  oceanBreeze: {
    html: "Ocean Blue",
    css: `background: linear-gradient(135deg, #06b6d4, #3b82f6);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 4px 14px rgba(6, 182, 212, 0.4);`
  },
  emeraldGradient: {
    html: "Mint Emerald",
    css: `background: linear-gradient(135deg, #10b981, #059669);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);`
  },
  cosmicPurple: {
    html: "Deep Space",
    css: `background: linear-gradient(135deg, #6366f1, #8b5cf6, #d946ef);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;`
  },

  // ==========================================
  // 3. NEON & GLOW EFFECTS
  // ==========================================
  neonCyan: {
    html: "Neon Blue",
    css: `background: transparent;\ncolor: #00f0ff;\nborder: 2px solid #00f0ff;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: bold;\ntext-shadow: 0 0 8px #00f0ff;\nbox-shadow: 0 0 10px rgba(0, 240, 255, 0.5);`
  },
  neonGreen: {
    html: "Matrix Green",
    css: `background: #000000;\ncolor: #39ff14;\nborder: 1px solid #39ff14;\npadding: 12px 28px;\nborder-radius: 4px;\ncursor: pointer;\nbox-shadow: 0 0 15px rgba(57, 255, 20, 0.4);`
  },
  neonPurple: {
    html: "Ultra Violet",
    css: `background: transparent;\ncolor: #bd00ff;\nborder: 2px solid #bd00ff;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nbox-shadow: 0 0 15px rgba(189, 0, 255, 0.6);`
  },
  neonRedAlert: {
    html: "Laser Red",
    css: `background: #180000;\ncolor: #ff0055;\nborder: 2px solid #ff0055;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nbox-shadow: 0 0 12px #ff0055;`
  },

  // ==========================================
  // 4. 3D & PUSH BUTTONS
  // ==========================================
  pushGreen: {
    html: "Push Me",
    css: `background: #22c55e;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: bold;\nbox-shadow: 0 6px 0 #15803d;\ncursor: pointer;\nactive: { transform: translateY(4px); box-shadow: 0 2px 0 #15803d; }`
  },
  pushYellow: {
    html: "Warning",
    css: `background: #eab308;\ncolor: #422006;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: bold;\nbox-shadow: 0 6px 0 #a16207;\ncursor: pointer;\nactive: { transform: translateY(4px); box-shadow: 0 2px 0 #a16207; }`
  },
  pushDark: {
    html: "Game Controller",
    css: `background: #334155;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: bold;\nbox-shadow: 0 6px 0 #0f172a;\ncursor: pointer;`
  },
  pushRedDanger: {
    html: "LAUNCH",
    css: `background: #ef4444;\ncolor: white;\nborder: none;\npadding: 14px 32px;\nborder-radius: 50px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #991b1b;\ncursor: pointer;`
  },

  // ==========================================
  // 5. GLASSMORPHISM
  // ==========================================
  glassLight: {
    html: "Glass Frosted",
    css: `background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2); color: white; padding: 12px 28px; border-radius: 12px; cursor: pointer;`
  },
  glassDark: {
    html: "Dark Glass",
    css: `background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); color: #f1f5f9; padding: 12px 28px; border-radius: 10px; cursor: pointer;`
  },
  glassBorder: {
    html: "Glass Accent",
    css: `background: rgba(56, 189, 248, 0.05); backdrop-filter: blur(8px); border: 1px solid rgba(56, 189, 248, 0.3); color: #38bdf8; padding: 12px 28px; border-radius: 8px; cursor: pointer;`
  },

  // ==========================================
  // 6. RETRO & PIXEL ART
  // ==========================================
  retro8Bit: {
    html: "START GAME",
    css: `background: #ff5555;\ncolor: #ffffff;\nborder: 4px solid #000000;\npadding: 10px 20px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0px #000000;\ncursor: pointer;`
  },
  retroArcadeYellow: {
    html: "INSERT COIN",
    css: `background: #ffcc00;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: 900;\nbox-shadow: 4px 4px 0px #000000;\ncursor: pointer;`
  },
  retroCyanBlock: {
    html: "PRESS START",
    css: `background: #00ffff;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 10px 24px;\nfont-weight: bold;\nbox-shadow: 5px 5px 0px #000000;\ncursor: pointer;`
  },

  // ==========================================
  // 7. MINIMAL & MODERN FLAT
  // ==========================================
  minimalWhite: {
    html: "Clean Modern",
    css: `background: #ffffff;\ncolor: #0f172a;\nborder: 1px solid #e2e8f0;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 500;\nbox-shadow: 0 1px 2px rgba(0,0,0,0.05);`
  },
  minimalBlack: {
    html: "Monochrome",
    css: `background: #09090b;\ncolor: #fafafa;\nborder: 1px solid #27272a;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 500;`
  },
  flatGhost: {
    html: "Ghost Subtle",
    css: `background: transparent;\ncolor: #64748b;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 500;\nhover: { background: #f1f5f9; color: #0f172a; }`
  },
  borderDashed: {
    html: "Upload File +",
    css: `background: transparent;\ncolor: #64748b;\nborder: 2px dashed #cbd5e1;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 500;`
  },

  // ==========================================
  // 8. SHADOW & GLOW EFFECTS
  // ==========================================
  softShadow: {
    html: "Soft Shadow",
    css: `background: #ffffff;\ncolor: #475569;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);`
  },
  coloredShadowBlue: {
    html: "Floating Blue",
    css: `background: #3b82f6;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.5);`
  },
  coloredShadowPurple: {
    html: "Floating Glow",
    css: `background: #8b5cf6;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;\nfont-weight: 600;\nbox-shadow: 0 10px 20px -5px rgba(139, 92, 246, 0.5);`
  },

  // ==========================================
  // 9. CYBERPUNK & ADVANCED UI
  // ==========================================
  cyberCutCorner: {
    html: "CYBER_01",
    css: `background: #e11d48;\ncolor: white;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);\ncursor: pointer;\nfont-weight: bold;\nletter-spacing: 2px;`
  },
  cyberYellow: {
    html: "PROTOCOL V2",
    css: `background: #facc15;\ncolor: #000000;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px));\ncursor: pointer;\nfont-weight: 900;`
  },
  cyberBorderOnly: {
    html: "SYSTEM READY",
    css: `background: transparent;\ncolor: #22d3ee;\nborder: 1px solid #22d3ee;\npadding: 12px 28px;\nclip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);\ncursor: pointer;`
  },

  // ==========================================
  // 10. ACTION & STATUS BUTTONS
  // ==========================================
  successGreen: {
    html: "✓ Confirmed",
    css: `background: #16a34a;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 600;`
  },
  dangerDestructive: {
    html: "Delete Account",
    css: `background: #dc2626;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 600;`
  },
  warningAmber: {
    html: "⚠ Caution",
    css: `background: #d97706;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;\nfont-weight: 600;`
  },
  infoSlate: {
    html: "View Details",
    css: `background: #0f172a;\ncolor: #94a3b8;\nborder: 1px solid #1e293b;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: pointer;`
  },

  // ==========================================
  // 11. E-COMMERCE & CALL TO ACTION (CTA)
  // ==========================================
  addToCart: {
    html: "Add to Cart 🛒",
    css: `background: #ff6b00;\ncolor: white;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\ncursor: pointer;\nbox-shadow: 0 4px 12px rgba(255, 107, 0, 0.3);`
  },
  checkoutGold: {
    html: "Proceed to Checkout",
    css: `background: linear-gradient(180deg, #ffd700, #e6b800);\ncolor: #1a1a1a;\nborder: 1px solid #b39200;\npadding: 14px 32px;\nborder-radius: 6px;\nfont-weight: bold;\ncursor: pointer;`
  },
  downloadBadge: {
    html: "Download Free",
    css: `background: #2563eb;\ncolor: white;\nborder: none;\npadding: 14px 32px;\nborder-radius: 50px;\nfont-weight: bold;\ncursor: pointer;\nbox-shadow: 0 8px 16px rgba(37, 99, 235, 0.3);`
  },

  // ==========================================
  // 12. SPECIALTY & MISCELLANEOUS
  // ==========================================
  neumorphicLight: {
    html: "Soft Inset",
    css: `background: #e0e5ec;\ncolor: #4d5b7c;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff;\ncursor: pointer;\nfont-weight: 600;`
  },
  neumorphicDark: {
    html: "Dark Inset",
    css: `background: #18191c;\ncolor: #8a99ad;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 5px 5px 10px #101113, -5px -5px 10px #202125;\ncursor: pointer;`
  },
  gradientBorder: {
    html: "Gradient Border",
    css: `background: #0f172a;\ncolor: white;\npadding: 12px 28px;\nborder-radius: 8px;\nborder: 2px solid transparent;\nbackground-image: linear-gradient(#0f172a, #0f172a), linear-gradient(90deg, #ec4899, #8b5cf6);\nbackground-origin: border-box;\nbackground-clip: padding-box, border-box;\ncursor: pointer;`
  },
  glowingPulse: {
    html: "Pulsing Glow",
    css: `background: #10b981;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 50px;\nfont-weight: bold;\ncursor: pointer;\nbox-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);`
  },
  outlineThick: {
    html: "Heavy Outline",
    css: `background: transparent;\ncolor: #0f172a;\nborder: 3px solid #0f172a;\npadding: 10px 26px;\nborder-radius: 4px;\nfont-weight: 800;\ncursor: pointer;`
  }
    ,
glow:{
    html:"Glow",
    css:`
    background:#ff006e;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    box-shadow:0 0 20px #ff006e;
    cursor:pointer;
    `
},

gradient:{
    html:"Gradient",
    css:`
    background:linear-gradient(90deg,#7F5AF0,#2CB67D);
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

danger:{
    html:"Delete",
    css:`
    background:#ef4444;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

success:{
    html:"Success",
    css:`
    background:#22c55e;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

outline:{
    html:"Outline",
    css:`
    background:transparent;
    color:#7F5AF0;
    border:2px solid #7F5AF0;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

dark:{
    html:"Dark",
    css:`
    background:#111827;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

warning:{
    html:"Warning",
    css:`
    background:#f59e0b;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
},

rounded:{
    html:"Rounded",
    css:`
    background:#2563eb;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:999px;
    cursor:pointer;
    `
},

shadow:{
    html:"Shadow",
    css:`
    background:white;
    color:black;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    box-shadow:0 10px 25px rgba(0,0,0,.25);
    cursor:pointer;
    `
},

pink:{
    html:"Pink",
    css:`
    background:#ec4899;
    color:white;
    border:none;
    padding:12px 28px;
    border-radius:8px;
    cursor:pointer;
    `
}

,

underlineSlide: {
    html: "Hover Underline",
    css: `background: transparent;\ncolor: #f8fafc;\nborder: none;\npadding: 10px 16px;\nfont-size: 15px;\ncursor: pointer;\nborder-bottom: 2px solid #38bdf8;`
  },
  dotIndicator: {
    html: "● Status Active",
    css: `background: #1e293b;\ncolor: #38bdf8;\nborder: 1px solid #334155;\npadding: 10px 20px;\nborder-radius: 20px;\nfont-size: 14px;\ncursor: pointer;`
  },
  textArrow: {
    html: "Learn More →",
    css: `background: transparent;\ncolor: #a855f7;\nborder: none;\nfont-weight: 600;\nfont-size: 16px;\ncursor: pointer;\nletter-spacing: 0.5px;`
  },
  borderedClean: {
    html: "Minimal Square",
    css: `background: transparent;\ncolor: #e2e8f0;\nborder: 1px solid #475569;\npadding: 10px 24px;\nfont-weight: 500;\ncursor: pointer;`
  },
  softBadge: {
    html: "Tag Button",
    css: `background: #334155;\ncolor: #94a3b8;\nborder: none;\npadding: 6px 16px;\nborder-radius: 12px;\nfont-size: 13px;\ncursor: pointer;`
  },

  // ==========================================
  // 2. RETRO & MEMPHIS VIBES (6-10)
  // ==========================================
  memphisPop: {
    html: "POP UP!",
    css: `background: #ff007f;\ncolor: #ffffff;\nborder: 3px solid #000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 6px 6px 0px #00e5ff;\ncursor: pointer;`
  },
  brutalistYellow: {
    html: "RAW_STYLE",
    css: `background: #facc15;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 30px;\nfont-weight: 800;\nbox-shadow: 4px 4px 0px #000000;\ncursor: pointer;`
  },
  pastelRetro: {
    html: "Soft Vintage",
    css: `background: #fef08a;\ncolor: #854d0e;\nborder: 2px solid #ca8a04;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 700;\nbox-shadow: 3px 3px 0px #ca8a04;\ncursor: pointer;`
  },
  synthwavePink: {
    html: "RETRO RUNNER",
    css: `background: #180e29;\ncolor: #ff2a85;\nborder: 2px solid #ff2a85;\npadding: 12px 28px;\nfont-weight: 800;\ntext-transform: uppercase;\nbox-shadow: 0 0 10px #ff2a85;\ncursor: pointer;`
  },
  comicBoom: {
    html: "BOOM!",
    css: `background: #ef4444;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 10px 26px;\nborder-radius: 50px;\nfont-weight: 900;\nbox-shadow: 4px 4px 0px #000000;\ncursor: pointer;`
  },

  // ==========================================
  // 3. GLOW, NEON & CYBER (11-15)
  // ==========================================
  cyberYellowCut: {
    html: "SYS_OVERRIDE",
    css: `background: #eab308;\ncolor: #000000;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px);\nfont-weight: 900;\ncursor: pointer;`
  },
  neonPinkOutline: {
    html: "PINK NEON",
    css: `background: transparent;\ncolor: #ff007f;\nborder: 2px solid #ff007f;\npadding: 12px 28px;\nborder-radius: 4px;\nfont-weight: bold;\nbox-shadow: inset 0 0 10px rgba(255,0,127,0.3), 0 0 10px rgba(255,0,127,0.5);\ncursor: pointer;`
  },
  toxicGreenGlow: {
    html: "TOXIC DATA",
    css: `background: #052e16;\ncolor: #22c55e;\nborder: 1px solid #22c55e;\npadding: 12px 28px;\nborder-radius: 6px;\nbox-shadow: 0 0 15px rgba(34,197,94,0.4);\ncursor: pointer;`
  },
  laserPurple: {
    html: "LASER BEAM",
    css: `background: #2e1065;\ncolor: #a855f7;\nborder: 2px solid #a855f7;\npadding: 12px 28px;\nborder-radius: 8px;\nbox-shadow: 0 0 12px #a855f7;\ncursor: pointer;`
  },
  hologramBlue: {
    html: "HOLOGRAM",
    css: `background: rgba(14, 165, 233, 0.15);\ncolor: #38bdf8;\nborder: 1px solid #38bdf8;\npadding: 12px 28px;\nborder-radius: 4px;\nletter-spacing: 2px;\ncursor: pointer;`
  },

  // ==========================================
  // 4. SOFT NEUMORPHISM & TACTILE (16-20)
  // ==========================================
  softSoftWhite: {
    html: "Soft Press",
    css: `background: #e2e8f0;\ncolor: #334155;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 5px 5px 10px #cbd5e1, -5px -5px 10px #ffffff;\ncursor: pointer;\nfont-weight: 600;`
  },
  darkInsetValue: {
    html: "Inset Dark",
    css: `background: #0f172a;\ncolor: #38bdf8;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: inset 2px 2px 5px #020617, inset -2px -2px 5px #1e293b;\ncursor: pointer;`
  },
  claymorphism: {
    html: "Clay Button",
    css: `background: #f43f5e;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.2), inset 4px 4px 8px rgba(255,255,255,0.4), 0 10px 20px rgba(244,63,94,0.3);\ncursor: pointer;`
  },
  pill3dGreen: {
    html: "Pill Push",
    css: `background: #10b981;\ncolor: white;\nborder: none;\npadding: 12px 30px;\nborder-radius: 999px;\nbox-shadow: 0 5px 0 #047857;\ncursor: pointer;\nfont-weight: 700;`
  },
  raisedSquare: {
    html: "Elevated",
    css: `background: #3b82f6;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\nbox-shadow: 0 4px 0 #1d4ed8;\ncursor: pointer;\nfont-weight: 600;`
  },

  // ==========================================
  // 5. GRADIENTS & MULTI-COLOR (21-25)
  // ==========================================
  auroraGradient: {
    html: "Aurora Borealis",
    css: `background: linear-gradient(135deg, #00c6ff, #0072ff);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  mangoGradient: {
    html: "Mango Pop",
    css: `background: linear-gradient(135deg, #ffe000, #799f0c);\ncolor: #1a1a1a;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 700;\ncursor: pointer;`
  },
  lavaGradient: {
    html: "Lava Flame",
    css: `background: linear-gradient(135deg, #f12711, #f5af19);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: bold;\ncursor: pointer;`
  },
  grapejuice: {
    html: "Sweet Grape",
    css: `background: linear-gradient(135deg, #e100ff, #7f00ff);\ncolor: white;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  darkGoldGradient: {
    html: "VIP Premium",
    css: `background: linear-gradient(135deg, #bf953f, #fcf6ba, #b38728);\ncolor: #000000;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\nfont-weight: 800;\ncursor: pointer;`
  },

  // ==========================================
  // 6. GLASSMORPHISM VARIANTS (26-30)
  // ==========================================
  frostedEmerald: {
    html: "Glass Emerald",
    css: `background: rgba(16, 185, 129, 0.2);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(16, 185, 129, 0.4);\ncolor: #34d399;\npadding: 12px 28px;\nborder-radius: 12px;\ncursor: pointer;`
  },
  frostedViolet: {
    html: "Glass Purple",
    css: `background: rgba(139, 92, 246, 0.2);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(139, 92, 246, 0.3);\ncolor: #c084fc;\npadding: 12px 28px;\nborder-radius: 12px;\ncursor: pointer;`
  },
  frostedAmber: {
    html: "Glass Warning",
    css: `background: rgba(245, 158, 11, 0.2);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(245, 158, 11, 0.4);\ncolor: #fbbf24;\npadding: 12px 28px;\nborder-radius: 12px;\ncursor: pointer;`
  },
  darkGlassPill: {
    html: "Glass Capsule",
    css: `background: rgba(255, 255, 255, 0.05);\nbackdrop-filter: blur(12px);\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncolor: #f8fafc;\npadding: 12px 30px;\nborder-radius: 999px;\ncursor: pointer;`
  },
  tintedRedGlass: {
    html: "Glass Danger",
    css: `background: rgba(239, 68, 68, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(239, 68, 68, 0.3);\ncolor: #fca5a5;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },

  // ==========================================
  // 7. E-COMMERCE & SOCIAL CTA (31-35)
  // ==========================================
  buyNowOrange: {
    html: "BUY NOW ⚡",
    css: `background: #f97316;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 6px;\nfont-weight: 800;\nfont-size: 15px;\ncursor: pointer;`
  },
  addToWishlist: {
    html: "♥ Add to Wishlist",
    css: `background: #fff1f2;\ncolor: #e11d48;\nborder: 1px solid #fecdd3;\npadding: 10px 22px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  discordStyle: {
    html: "Join Discord",
    css: `background: #5865f2;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  githubStyle: {
    html: "Star on GitHub ★",
    css: `background: #24292e;\ncolor: #ffffff;\nborder: 1px solid #444c56;\npadding: 10px 22px;\nborder-radius: 6px;\nfont-weight: 600;\ncursor: pointer;`
  },
  subscribeRed: {
    html: "SUBSCRIBE",
    css: `background: #cc0000;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 2px;\nfont-weight: bold;\nletter-spacing: 1px;\ncursor: pointer;`
  },

  // ==========================================
  // 8. DASHBOARD & UI STATES (36-40)
  // ==========================================
  filterActive: {
    html: "Active Filter ✕",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: none;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 14px;\ncursor: pointer;`
  },
  disabledState: {
    html: "Unavailable",
    css: `background: #334155;\ncolor: #64748b;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: not-allowed;\nopacity: 0.6;`
  },
  loadingSpinner: {
    html: "Loading...",
    css: `background: #1e293b;\ncolor: #38bdf8;\nborder: 1px solid #38bdf8;\npadding: 12px 28px;\nborder-radius: 6px;\ncursor: wait;`
  },
  badgeCount: {
    html: "Notifications (3)",
    css: `background: #475569;\ncolor: #f8fafc;\nborder: none;\npadding: 10px 20px;\nborder-radius: 8px;\nfont-weight: 500;\ncursor: pointer;`
  },
  saveDraft: {
    html: "Save Draft",
    css: `background: transparent;\ncolor: #94a3b8;\nborder: 1px dashed #64748b;\npadding: 10px 24px;\nborder-radius: 6px;\ncursor: pointer;`
  },

  // ==========================================
  // 9. BORDER EFFECTS & OUTLINES (41-45)
  // ==========================================
  dashedHover: {
    html: "Drop Area",
    css: `background: rgba(255,255,255,0.02);\ncolor: #38bdf8;\nborder: 2px dashed #0284c7;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  doubleBorder: {
    html: "Double Line",
    css: `background: #0f172a;\ncolor: #ffffff;\nborder: 4px double #38bdf8;\npadding: 10px 24px;\nfont-weight: 600;\ncursor: pointer;`
  },
  glowingBorderOnly: {
    html: "Neon Edge",
    css: `background: transparent;\ncolor: #22d3ee;\nborder: 2px solid #22d3ee;\npadding: 12px 28px;\nborder-radius: 6px;\nbox-shadow: 0 0 8px #22d3ee;\ncursor: pointer;`
  },
  thickOutlineBlock: {
    html: "BLOCK OUTLINE",
    css: `background: transparent;\ncolor: #f8fafc;\nborder: 3px solid #f8fafc;\npadding: 10px 26px;\nfont-weight: 800;\ncursor: pointer;`
  },
  softOutlineRounded: {
    html: "Soft Border",
    css: `background: transparent;\ncolor: #a855f7;\nborder: 2px solid #a855f7;\npadding: 10px 26px;\nborder-radius: 50px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 10. CREATIVE & GEOMETRIC (46-50)
  // ==========================================
  skewedSpeed: {
    html: "FAST FORWARD",
    css: `background: #dc2626;\ncolor: white;\nborder: none;\npadding: 12px 30px;\ntransform: skewX(-15deg);\nfont-weight: 800;\ncursor: pointer;`
  },
  rhombusBadge: {
    html: "DIAMOND",
    css: `background: #0284c7;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%);\nfont-weight: 700;\ncursor: pointer;`
  },
  octagonalShield: {
    html: "SHIELD PASS",
    css: `background: #15803d;\ncolor: white;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px);\ncursor: pointer;`
  },
  softGradientPill: {
    html: "Sunset Pill",
    css: `background: linear-gradient(90deg, #ff7e5f, #feb47b);\ncolor: white;\nborder: none;\npadding: 12px 32px;\nborder-radius: 999px;\nfont-weight: 600;\ncursor: pointer;`
  },
  glowingCyanPill: {
    html: "Glow Capsule",
    css: `background: #06b6d4;\ncolor: white;\nborder: none;\npadding: 12px 32px;\nborder-radius: 999px;\nbox-shadow: 0 0 20px rgba(6, 182, 212, 0.6);\nfont-weight: 600;\ncursor: pointer;`
  }
  ,

  cyberTerminalGreen: {
    html: "> EXECUTE_RUN",
    css: `background: #0d1117;\ncolor: #2ea043;\nborder: 1px solid #3fb950;\npadding: 10px 24px;\nfont-family: monospace;\nfont-weight: 700;\nbox-shadow: 0 0 10px rgba(46,160,67,0.3);\ncursor: pointer;`
  },
  neonOrangeGlow: {
    html: "AMBER IGNITE",
    css: `background: #1a0f00;\ncolor: #ff9900;\nborder: 2px solid #ff9900;\npadding: 12px 28px;\nborder-radius: 6px;\nfont-weight: 800;\nbox-shadow: 0 0 12px #ff9900;\ncursor: pointer;`
  },
  holoMagenta: {
    html: "NEURAL LINK",
    css: `background: rgba(217, 70, 239, 0.12);\ncolor: #f472b6;\nborder: 1px solid #e879f9;\npadding: 12px 28px;\nborder-radius: 4px;\nletter-spacing: 1.5px;\nbackdrop-filter: blur(4px);\ncursor: pointer;`
  },
  glitchVibeRed: {
    html: "ERROR 404",
    css: `background: #000000;\ncolor: #ff0055;\nborder: 2px solid #ff0055;\npadding: 10px 24px;\nfont-weight: 900;\nbox-shadow: -3px 3px 0 #00ffff;\ncursor: pointer;`
  },
  synthGridViolet: {
    html: "OVERDRIVE",
    css: `background: linear-gradient(180deg, #3b0764, #1e1b4b);\ncolor: #c084fc;\nborder: 1px solid #a855f7;\npadding: 12px 30px;\nborder-radius: 8px;\nbox-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);\ncursor: pointer;`
  },

  // ==========================================
  // 2. RETRO, BRUTALIST & POP ART (6-10)
  // ==========================================
  brutalistMint: {
    html: "CLICK HERE!",
    css: `background: #6ee7b7;\ncolor: #064e3b;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0px #000000;\ncursor: pointer;`
  },
  popArtOrange: {
    html: "EXPLODE",
    css: `background: #ff5722;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 10px 28px;\nborder-radius: 12px;\nfont-weight: 800;\nbox-shadow: 4px 4px 0px #ffeb3b;\ncursor: pointer;`
  },
  pixelBlueBox: {
    html: "STAGE 01",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: 4px solid #000000;\npadding: 8px 20px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0px #000000;\ncursor: pointer;`
  },
  vintageCream: {
    html: "Classic Touch",
    css: `background: #fef3c7;\ncolor: #78350f;\nborder: 2px solid #d97706;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 700;\ncursor: pointer;`
  },
  stickerBadge: {
    html: "NEW RELEASE ★",
    css: `background: #a855f7;\ncolor: #ffffff;\nborder: 2px dashed #ffffff;\npadding: 10px 22px;\nborder-radius: 50px;\nfont-weight: 700;\ncursor: pointer;`
  },

  // ==========================================
  // 3. GRADIENT VARIANTS & GLOWS (11-15)
  // ==========================================
  cosmicNebula: {
    html: "Starlight Glow",
    css: `background: linear-gradient(135deg, #4f46e5, #7c3aed, #db2777);\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nborder-radius: 10px;\nfont-weight: 600;\nbox-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);\ncursor: pointer;`
  },
  citrusFresh: {
    html: "Citrus Lime",
    css: `background: linear-gradient(135deg, #84cc16, #10b981);\ncolor: #052e16;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 700;\ncursor: pointer;`
  },
  bloodOrange: {
    html: "Inferno Pass",
    css: `background: linear-gradient(135deg, #dc2626, #ea580c);\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 12px rgba(220, 38, 38, 0.35);\ncursor: pointer;`
  },
  midnightOcean: {
    html: "Deep Trench",
    css: `background: linear-gradient(135deg, #0f172a, #1e3a8a);\ncolor: #38bdf8;\nborder: 1px solid #1d4ed8;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  softPeach: {
    html: "Peach Breeze",
    css: `background: linear-gradient(135deg, #fbcfe8, #fef08a);\ncolor: #831843;\nborder: none;\npadding: 12px 28px;\nborder-radius: 50px;\nfont-weight: 700;\ncursor: pointer;`
  },

  // ==========================================
  // 4. GLASSMORPHISM & FROST (16-20)
  // ==========================================
  glassSkyBlue: {
    html: "Glass Aero",
    css: `background: rgba(56, 189, 248, 0.15);\nbackdrop-filter: blur(12px);\nborder: 1px solid rgba(56, 189, 248, 0.3);\ncolor: #e0f2fe;\npadding: 12px 28px;\nborder-radius: 12px;\ncursor: pointer;`
  },
  glassWhitePill: {
    html: "Frosted Capsule",
    css: `background: rgba(255, 255, 255, 0.12);\nbackdrop-filter: blur(16px);\nborder: 1px solid rgba(255, 255, 255, 0.25);\ncolor: #ffffff;\npadding: 12px 32px;\nborder-radius: 999px;\ncursor: pointer;`
  },
  glassNeonPink: {
    html: "Glass Orchid",
    css: `background: rgba(236, 72, 153, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(236, 72, 153, 0.4);\ncolor: #fbcfe8;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },
  darkGlassGold: {
    html: "Luxury Glass",
    css: `background: rgba(202, 138, 4, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(234, 179, 8, 0.4);\ncolor: #fef08a;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassMinimalBorder: {
    html: "Glass Clean",
    css: `background: rgba(255, 255, 255, 0.03);\nbackdrop-filter: blur(6px);\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncolor: #cbd5e1;\npadding: 10px 24px;\nborder-radius: 6px;\ncursor: pointer;`
  },

  // ==========================================
  // 5. TACTILE, 3D & NEUMORPHIC (21-25)
  // ==========================================
  pushIndigo3D: {
    html: "PRESS START",
    css: `background: #6366f1;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #3730a3;\ncursor: pointer;`
  },
  softNeumorphismDarkBlue: {
    html: "Inset Soft",
    css: `background: #1e293b;\ncolor: #38bdf8;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 6px 6px 12px #0f172a, -6px -6px 12px #2d3d54;\ncursor: pointer;`
  },
  pushMintGreen: {
    html: "Action Push",
    css: `background: #10b981;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 5px 0 #047857;\ncursor: pointer;`
  },
  raisedWhiteCard: {
    html: "Floating Card",
    css: `background: #ffffff;\ncolor: #1e293b;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 0 10px 20px rgba(0,0,0,0.12);\nfont-weight: 600;\ncursor: pointer;`
  },
  clayPurpleBubble: {
    html: "Clay Bubble",
    css: `background: #8b5cf6;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 50px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.25), inset 4px 4px 8px rgba(255,255,255,0.3);\nfont-weight: 700;\ncursor: pointer;`
  },

  // ==========================================
  // 6. E-COMMERCE & CONVERSION CTA (26-30)
  // ==========================================
  fastCheckoutGreen: {
    html: "Instant Pay 💳",
    css: `background: #22c55e;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 800;\nfont-size: 15px;\nbox-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);\ncursor: pointer;`
  },
  claimOfferGold: {
    html: "Claim 50% Off 🎁",
    css: `background: linear-gradient(135deg, #eab308, #ca8a04);\ncolor: #422006;\nborder: none;\npadding: 14px 32px;\nborder-radius: 50px;\nfont-weight: 800;\ncursor: pointer;`
  },
  downloadAppStore: {
    html: "App Store ",
    css: `background: #000000;\ncolor: #ffffff;\nborder: 1px solid #333333;\npadding: 12px 26px;\nborder-radius: 10px;\nfont-weight: 600;\ncursor: pointer;`
  },
  newsletterSubscribe: {
    html: "Join Newsletter",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\nfont-weight: 700;\nletter-spacing: 0.5px;\ncursor: pointer;`
  },
  quickAddToCart: {
    html: "+ Quick Add",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: 1px solid #475569;\npadding: 10px 22px;\nborder-radius: 6px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 7. MINIMAL, OUTLINE & FLAT (31-35)
  // ==========================================
  ghostAccentBorder: {
    html: "Outline Cyan",
    css: `background: transparent;\ncolor: #06b6d4;\nborder: 2px solid #06b6d4;\npadding: 10px 24px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  minimalSlatePill: {
    html: "Slate Capsule",
    css: `background: #334155;\ncolor: #f1f5f9;\nborder: none;\npadding: 10px 24px;\nborder-radius: 999px;\nfont-size: 14px;\ncursor: pointer;`
  },
  flatDangerSquare: {
    html: "CANCEL",
    css: `background: #ef4444;\ncolor: #ffffff;\nborder: none;\npadding: 10px 24px;\nfont-weight: 700;\nletter-spacing: 1px;\ncursor: pointer;`
  },
  softDisabledGrey: {
    html: "Locked Feature",
    css: `background: #1e293b;\ncolor: #475569;\nborder: 1px solid #334155;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: not-allowed;`
  },
  borderDashedCyan: {
    html: "+ Create Custom",
    css: `background: transparent;\ncolor: #38bdf8;\nborder: 2px dashed #0284c7;\npadding: 10px 24px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 8. BADGES, TAGS & STATUS BUTTONS (36-40)
  // ==========================================
  statusVerified: {
    html: "✔ Account Verified",
    css: `background: #064e3b;\ncolor: #34d399;\nborder: 1px solid #059669;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusPending: {
    html: "⏳ In Review",
    css: `background: #451a03;\ncolor: #fbbf24;\nborder: 1px solid #b45309;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  pillCategoryTag: {
    html: "# WEB3 UI",
    css: `background: #2e1065;\ncolor: #c084fc;\nborder: 1px solid #7e22ce;\npadding: 6px 16px;\nborder-radius: 999px;\nfont-size: 12px;\nfont-weight: bold;\ncursor: pointer;`
  },
  liveIndicator: {
    html: "● LIVE NOW",
    css: `background: #7f1d1d;\ncolor: #fca5a5;\nborder: 1px solid #dc2626;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 800;\ncursor: pointer;`
  },
  counterBadge: {
    html: "Inbox [12]",
    css: `background: #0f172a;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 10px 20px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 9. SHADOW, GLOW & ELEVATED (41-45)
  // ==========================================
  glowingAmberPill: {
    html: "Amber Spark",
    css: `background: #f59e0b;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nborder-radius: 999px;\nbox-shadow: 0 0 18px rgba(245, 158, 11, 0.6);\nfont-weight: 700;\ncursor: pointer;`
  },
  floatingEmeraldShadow: {
    html: "Elevated Mint",
    css: `background: #10b981;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nbox-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.5);\nfont-weight: 600;\ncursor: pointer;`
  },
  darkElevation: {
    html: "Midnight Elevated",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 12px 28px;\nborder-radius: 8px;\nbox-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);\ncursor: pointer;`
  },
  pinkGlowFloating: {
    html: "Neon Glow Pop",
    css: `background: #ec4899;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nbox-shadow: 0 10px 20px -5px rgba(236, 72, 153, 0.5);\nfont-weight: 700;\ncursor: pointer;`
  },
  softShadowWhite: {
    html: "Pure Soft",
    css: `background: #ffffff;\ncolor: #0f172a;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nbox-shadow: 0 4px 14px rgba(0,0,0,0.08);\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 10. CREATIVE GEOMETRICS & CLIPS (46-50)
  // ==========================================
  cyberInvertedCut: {
    html: "PROTOCOL_09",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%);\nfont-weight: bold;\ncursor: pointer;`
  },
  chevronRightAction: {
    html: "CONTINUE ➔",
    css: `background: #6366f1;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%);\nfont-weight: 800;\ncursor: pointer;`
  },
  diamondEdgeYellow: {
    html: "VIP ACCESS",
    css: `background: #eab308;\ncolor: #000000;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(15px 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 15px 100%, 0 50%);\nfont-weight: 900;\ncursor: pointer;`
  },
  slantedDarkRed: {
    html: "SPEED RUN",
    css: `background: #991b1b;\ncolor: #ffffff;\nborder: 2px solid #ef4444;\npadding: 12px 30px;\ntransform: skewX(-12deg);\nfont-weight: 800;\ncursor: pointer;`
  },
  hexagonPill: {
    html: "HEX_NODE",
    css: `background: #0d9488;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%);\nfont-weight: 700;\ncursor: pointer;`
  }
  ,

  
  // ==========================================
  // 1. NEON & CYBERPUNK (1-15)
  // ==========================================
  cyberNeonCyan: {
    html: "CYBER_CYAN",
    css: `background: #000000;\ncolor: #00f0ff;\nborder: 2px solid #00f0ff;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 15px #00f0ff;\ncursor: pointer;`
  },
  cyberNeonLime: {
    html: "MATRIX_RUN",
    css: `background: #051a05;\ncolor: #00ff66;\nborder: 1px solid #00ff66;\npadding: 12px 28px;\nfont-weight: 700;\nbox-shadow: 0 0 12px rgba(0,255,102,0.5);\ncursor: pointer;`
  },
  cyberNeonMagenta: {
    html: "OVERRIDE",
    css: `background: #1a001a;\ncolor: #ff00aa;\nborder: 2px solid #ff00aa;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 14px #ff00aa;\ncursor: pointer;`
  },
  cyberNeonYellow: {
    html: "HAZARD_DATA",
    css: `background: #1a1a00;\ncolor: #ffee00;\nborder: 2px solid #ffee00;\npadding: 12px 28px;\nfont-weight: 800;\nbox-shadow: 0 0 10px #ffee00;\ncursor: pointer;`
  },
  cyberNeonRed: {
    html: "CRITICAL_ERR",
    css: `background: #200000;\ncolor: #ff2244;\nborder: 2px solid #ff2244;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 0 0 15px #ff2244;\ncursor: pointer;`
  },
  cyberHoloPurple: {
    html: "HOLO_NODE",
    css: `background: rgba(168, 85, 247, 0.1);\ncolor: #d8b4fe;\nborder: 1px solid #a855f7;\npadding: 12px 28px;\nletter-spacing: 2px;\nbox-shadow: inset 0 0 10px #a855f7;\ncursor: pointer;`
  },
  cyberHoloBlue: {
    html: "GRID_CONNECT",
    css: `background: rgba(56, 189, 248, 0.1);\ncolor: #7dd3fc;\nborder: 1px solid #38bdf8;\npadding: 12px 28px;\nletter-spacing: 2px;\nbox-shadow: inset 0 0 10px #38bdf8;\ncursor: pointer;`
  },
  cyberDoubleLine: {
    html: "DUAL_CORE",
    css: `background: #09090b;\ncolor: #22d3ee;\nborder: 3px double #22d3ee;\npadding: 10px 24px;\nfont-weight: 800;\ncursor: pointer;`
  },
  cyberCornerCutCyan: {
    html: "SHIELD_ON",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);\nfont-weight: 800;\ncursor: pointer;`
  },
  cyberCornerCutOrange: {
    html: "FUEL_PULSE",
    css: `background: #ea580c;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));\nfont-weight: 800;\ncursor: pointer;`
  },
  cyberBarcodeTheme: {
    html: "SCAN_CODE ❚❙❘",
    css: `background: #111827;\ncolor: #f3f4f6;\nborder: 1px solid #4b5563;\npadding: 10px 22px;\nfont-family: monospace;\nletter-spacing: 1px;\ncursor: pointer;`
  },
  cyberGlowPill: {
    html: "PLASMA CAPSULE",
    css: `background: #000000;\ncolor: #38bdf8;\nborder: 1px solid #38bdf8;\npadding: 12px 32px;\nborder-radius: 999px;\nbox-shadow: 0 0 15px rgba(56, 189, 248, 0.6);\ncursor: pointer;`
  },
  cyberGlitchStyle: {
    html: "SYSTEM_ERR//",
    css: `background: #ff0055;\ncolor: #000000;\nborder: none;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: -4px 4px 0 #00ffff;\ncursor: pointer;`
  },
  cyberSoftTerminal: {
    html: "$ npm start",
    css: `background: #1e1e1e;\ncolor: #4ec9b0;\nborder: 1px solid #3c3c3c;\npadding: 10px 24px;\nfont-family: monospace;\nfont-size: 14px;\ncursor: pointer;`
  },
  cyberPulseEdge: {
    html: "PULSE_SIGNAL",
    css: `background: #020617;\ncolor: #10b981;\nborder: 1px solid #10b981;\npadding: 12px 28px;\nborder-radius: 4px;\nbox-shadow: 0 0 10px rgba(16, 185, 129, 0.4);\ncursor: pointer;`
  },

  // ==========================================
  // 2. GLASSMORPHISM & FROSTED UI (16-30)
  // ==========================================
  glassFrostedDark: {
    html: "Frosted Obsidian",
    css: `background: rgba(15, 23, 42, 0.6);\nbackdrop-filter: blur(12px);\nborder: 1px solid rgba(255, 255, 255, 0.1);\ncolor: #f8fafc;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },
  glassFrostedLight: {
    html: "Frosted Ice",
    css: `background: rgba(255, 255, 255, 0.15);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(255, 255, 255, 0.3);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },
  glassCyanBlur: {
    html: "Glass Cyan",
    css: `background: rgba(6, 182, 212, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(6, 182, 212, 0.35);\ncolor: #22d3ee;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassEmeraldBlur: {
    html: "Glass Mint",
    css: `background: rgba(16, 185, 129, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(16, 185, 129, 0.35);\ncolor: #34d399;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassPurpleBlur: {
    html: "Glass Orchid",
    css: `background: rgba(168, 85, 247, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(168, 85, 247, 0.35);\ncolor: #c084fc;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassPinkBlur: {
    html: "Glass Rose",
    css: `background: rgba(244, 63, 94, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(244, 63, 94, 0.35);\ncolor: #fb7185;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassAmberBlur: {
    html: "Glass Amber",
    css: `background: rgba(245, 158, 11, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(245, 158, 11, 0.35);\ncolor: #fbbf24;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassIndigoBlur: {
    html: "Glass Indigo",
    css: `background: rgba(99, 102, 241, 0.15);\nbackdrop-filter: blur(8px);\nborder: 1px solid rgba(99, 102, 241, 0.35);\ncolor: #818cf8;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassCapsulePill: {
    html: "Glass Capsule",
    css: `background: rgba(255, 255, 255, 0.08);\nbackdrop-filter: blur(14px);\nborder: 1px solid rgba(255, 255, 255, 0.2);\ncolor: #ffffff;\npadding: 12px 32px;\nborder-radius: 999px;\ncursor: pointer;`
  },
  glassSquareSharp: {
    html: "Glass Tile",
    css: `background: rgba(255, 255, 255, 0.05);\nbackdrop-filter: blur(6px);\nborder: 1px solid rgba(255, 255, 255, 0.15);\ncolor: #e2e8f0;\npadding: 12px 28px;\nborder-radius: 2px;\ncursor: pointer;`
  },
  glassCardShadow: {
    html: "Glass Float",
    css: `background: rgba(255, 255, 255, 0.1);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(255, 255, 255, 0.2);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);\ncursor: pointer;`
  },
  glassGlowAccent: {
    html: "Glass Spark",
    css: `background: rgba(56, 189, 248, 0.08);\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(56, 189, 248, 0.5);\ncolor: #38bdf8;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 0 0 15px rgba(56, 189, 248, 0.2);\ncursor: pointer;`
  },
  glassGradientFill: {
    html: "Glass Overlay",
    css: `background: linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05));\nbackdrop-filter: blur(10px);\nborder: 1px solid rgba(255,255,255,0.2);\ncolor: #ffffff;\npadding: 12px 28px;\nborder-radius: 8px;\ncursor: pointer;`
  },
  glassMinimalOutline: {
    html: "Glass Subtle",
    css: `background: rgba(255, 255, 255, 0.02);\nbackdrop-filter: blur(4px);\nborder: 1px solid rgba(255, 255, 255, 0.1);\ncolor: #cbd5e1;\npadding: 10px 24px;\nborder-radius: 6px;\ncursor: pointer;`
  },
  glassHeavyBlur: {
    html: "Deep Frost",
    css: `background: rgba(15, 23, 42, 0.75);\nbackdrop-filter: blur(20px);\nborder: 1px solid rgba(255, 255, 255, 0.12);\ncolor: #f1f5f9;\npadding: 12px 28px;\nborder-radius: 10px;\ncursor: pointer;`
  },

  // ==========================================
  // 3. 3D, TACTILE & NEUMORPHIC (31-45)
  // ==========================================
  push3DGreen: {
    html: "PUSH START",
    css: `background: #22c55e;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #15803d;\ncursor: pointer;`
  },
  push3DBlue: {
    html: "CONFIRM 3D",
    css: `background: #3b82f6;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #1d4ed8;\ncursor: pointer;`
  },
  push3DRed: {
    html: "DANGER PUSH",
    css: `background: #ef4444;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #b91c1c;\ncursor: pointer;`
  },
  push3DPurple: {
    html: "ACTION PUSH",
    css: `background: #a855f7;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #7e22ce;\ncursor: pointer;`
  },
  push3DYellow: {
    html: "WARNING 3D",
    css: `background: #eab308;\ncolor: #422006;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #a16207;\ncursor: pointer;`
  },
  push3DPillGreen: {
    html: "PILL PUSH",
    css: `background: #10b981;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nborder-radius: 999px;\nfont-weight: 800;\nbox-shadow: 0 6px 0 #047857;\ncursor: pointer;`
  },
  neumorphismLightInset: {
    html: "Soft Inset Light",
    css: `background: #e2e8f0;\ncolor: #334155;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: inset 3px 3px 6px #cbd5e1, inset -3px -3px 6px #ffffff;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphismLightOutset: {
    html: "Soft Raised Light",
    css: `background: #e2e8f0;\ncolor: #334155;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 6px 6px 12px #cbd5e1, -6px -6px 12px #ffffff;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphismDarkInset: {
    html: "Soft Inset Dark",
    css: `background: #1e293b;\ncolor: #38bdf8;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: inset 3px 3px 6px #0f172a, inset -3px -3px 6px #2d3d54;\nfont-weight: 600;\ncursor: pointer;`
  },
  neumorphismDarkOutset: {
    html: "Soft Raised Dark",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: none;\npadding: 12px 28px;\nborder-radius: 12px;\nbox-shadow: 6px 6px 12px #0f172a, -6px -6px 12px #2d3d54;\nfont-weight: 600;\ncursor: pointer;`
  },
  claymorphicPink: {
    html: "Clay Bubble Pink",
    css: `background: #f43f5e;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.2), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  claymorphicBlue: {
    html: "Clay Bubble Blue",
    css: `background: #3b82f6;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.2), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  claymorphicPurple: {
    html: "Clay Bubble Violet",
    css: `background: #8b5cf6;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 20px;\nbox-shadow: inset -4px -4px 8px rgba(0,0,0,0.2), inset 4px 4px 8px rgba(255,255,255,0.4);\nfont-weight: 800;\ncursor: pointer;`
  },
  tactileSquareButton: {
    html: "Tactile Block",
    css: `background: #475569;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 4px;\nbox-shadow: 0 4px 0 #1e293b;\nfont-weight: 700;\ncursor: pointer;`
  },
  elevatedWhiteShadow: {
    html: "Floating Pure",
    css: `background: #ffffff;\ncolor: #0f172a;\nborder: none;\npadding: 12px 28px;\nborder-radius: 10px;\nbox-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 4. RETRO, BRUTALIST & POP ART (46-60)
  // ==========================================
  brutalistYellowBox: {
    html: "RAW_YELLOW",
    css: `background: #facc15;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistCyanBox: {
    html: "RAW_CYAN",
    css: `background: #06b6d4;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistPinkBox: {
    html: "RAW_PINK",
    css: `background: #ec4899;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistGreenBox: {
    html: "RAW_GREEN",
    css: `background: #22c55e;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistWhiteBox: {
    html: "RAW_WHITE",
    css: `background: #ffffff;\ncolor: #000000;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  brutalistPillShape: {
    html: "POP PILL!",
    css: `background: #a855f7;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 32px;\nborder-radius: 999px;\nfont-weight: 900;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  pixelArcadeRed: {
    html: "PRESS START",
    css: `background: #ef4444;\ncolor: #ffffff;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  pixelArcadeYellow: {
    html: "COIN [01]",
    css: `background: #eab308;\ncolor: #000000;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },
  synthwaveRetroPink: {
    html: "RETRO WAVE",
    css: `background: #2e1065;\ncolor: #f472b6;\nborder: 2px solid #f472b6;\npadding: 12px 28px;\nfont-weight: 800;\ntext-transform: uppercase;\nbox-shadow: 0 0 10px #f472b6;\ncursor: pointer;`
  },
  vintagePastelCream: {
    html: "Classic Cream",
    css: `background: #fef3c7;\ncolor: #78350f;\nborder: 2px solid #b45309;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 700;\ncursor: pointer;`
  },
  memphisPopBlue: {
    html: "POP WAVE!",
    css: `background: #3b82f6;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #facc15;\ncursor: pointer;`
  },
  comicSticker: {
    html: "ACTION ★",
    css: `background: #f43f5e;\ncolor: #ffffff;\nborder: 2px dashed #ffffff;\npadding: 10px 24px;\nborder-radius: 50px;\nfont-weight: 800;\ncursor: pointer;`
  },
  retroDottedBorder: {
    html: "VINTAGE DOTS",
    css: `background: #0f172a;\ncolor: #f8fafc;\nborder: 2px dotted #38bdf8;\npadding: 10px 24px;\nfont-weight: 600;\ncursor: pointer;`
  },
  brutalistPurpleBox: {
    html: "RAW_PURPLE",
    css: `background: #8b5cf6;\ncolor: #ffffff;\nborder: 3px solid #000000;\npadding: 12px 28px;\nfont-weight: 900;\nbox-shadow: 5px 5px 0 #000000;\ncursor: pointer;`
  },
  pixelArcadeGreen: {
    html: "LEVEL UP ↑",
    css: `background: #22c55e;\ncolor: #000000;\nborder: 4px solid #000000;\npadding: 10px 22px;\nfont-family: monospace;\nfont-weight: bold;\nbox-shadow: 4px 4px 0 #000000;\ncursor: pointer;`
  },

  // ==========================================
  // 5. MODERN CALL TO ACTION (CTA) (61-75)
  // ==========================================
  ctaGradientSunset: {
    html: "Get Started Now",
    css: `background: linear-gradient(135deg, #ff7e5f, #feb47b);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(255,126,95,0.4);\ncursor: pointer;`
  },
  ctaGradientPurplePink: {
    html: "Upgrade Pro ⚡",
    css: `background: linear-gradient(135deg, #a855f7, #ec4899);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(168,85,247,0.4);\ncursor: pointer;`
  },
  ctaGradientOcean: {
    html: "Launch Project 🚀",
    css: `background: linear-gradient(135deg, #06b6d4, #3b82f6);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(6,182,212,0.4);\ncursor: pointer;`
  },
  ctaGradientEmerald: {
    html: "Download Free",
    css: `background: linear-gradient(135deg, #10b981, #059669);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(16,185,129,0.4);\ncursor: pointer;`
  },
  ctaGradientFiery: {
    html: "Claim Access",
    css: `background: linear-gradient(135deg, #ef4444, #f97316);\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 15px rgba(239,68,68,0.4);\ncursor: pointer;`
  },
  ctaBuyNowOrange: {
    html: "Buy Now - $29",
    css: `background: #f97316;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 8px;\nfont-weight: 800;\nfont-size: 15px;\nbox-shadow: 0 4px 12px rgba(249,115,22,0.35);\ncursor: pointer;`
  },
  ctaCheckoutGold: {
    html: "Checkout 💳",
    css: `background: linear-gradient(180deg, #facc15, #ca8a04);\ncolor: #422006;\nborder: 1px solid #a16207;\npadding: 14px 32px;\nborder-radius: 6px;\nfont-weight: 800;\ncursor: pointer;`
  },
  ctaAddCartGreen: {
    html: "Add To Cart 🛒",
    css: `background: #16a34a;\ncolor: #ffffff;\nborder: none;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\nbox-shadow: 0 4px 12px rgba(22,163,74,0.35);\ncursor: pointer;`
  },
  ctaPillPrimary: {
    html: "Start Free Trial",
    css: `background: #2563eb;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 999px;\nfont-weight: 700;\nbox-shadow: 0 4px 14px rgba(37,99,235,0.4);\ncursor: pointer;`
  },
  ctaPillGlowCyan: {
    html: "Explore Features ➔",
    css: `background: #0891b2;\ncolor: #ffffff;\nborder: none;\npadding: 14px 36px;\nborder-radius: 999px;\nfont-weight: 700;\nbox-shadow: 0 0 20px rgba(8,145,178,0.5);\ncursor: pointer;`
  },
  ctaDarkLuxury: {
    html: "Join VIP Waitlist",
    css: `background: #09090b;\ncolor: #fef08a;\nborder: 1px solid #ca8a04;\npadding: 14px 32px;\nborder-radius: 8px;\nfont-weight: 700;\ncursor: pointer;`
  },
  ctaDiscordJoin: {
    html: "Join Discord Community",
    css: `background: #5865f2;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },
  ctaGitHubStar: {
    html: "★ Star on GitHub",
    css: `background: #24292e;\ncolor: #ffffff;\nborder: 1px solid #444c56;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 600;\ncursor: pointer;`
  },
  ctaSubscribeRed: {
    html: "SUBSCRIBE NOW",
    css: `background: #dc2626;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nborder-radius: 4px;\nfont-weight: 800;\nletter-spacing: 1px;\ncursor: pointer;`
  },
  ctaAppStoreStyle: {
    html: "Download on App Store",
    css: `background: #000000;\ncolor: #ffffff;\nborder: 1px solid #333333;\npadding: 12px 26px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 6. MINIMAL & OUTLINE STYLES (76-85)
  // ==========================================
  minimalWhiteBorder: {
    html: "Clean Outline",
    css: `background: transparent;\ncolor: #f8fafc;\nborder: 1px solid #475569;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalCyanBorder: {
    html: "Cyan Outline",
    css: `background: transparent;\ncolor: #38bdf8;\nborder: 1px solid #38bdf8;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalEmeraldBorder: {
    html: "Mint Outline",
    css: `background: transparent;\ncolor: #34d399;\nborder: 1px solid #34d399;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalPurpleBorder: {
    html: "Purple Outline",
    css: `background: transparent;\ncolor: #c084fc;\nborder: 1px solid #c084fc;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalRoseBorder: {
    html: "Rose Outline",
    css: `background: transparent;\ncolor: #fb7185;\nborder: 1px solid #fb7185;\npadding: 10px 24px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalDashedUpload: {
    html: "+ Drag & Drop File",
    css: `background: transparent;\ncolor: #94a3b8;\nborder: 2px dashed #475569;\npadding: 12px 28px;\nborder-radius: 8px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalTextUnderline: {
    html: "Read Documentation ➔",
    css: `background: transparent;\ncolor: #38bdf8;\nborder: none;\npadding: 8px 12px;\nfont-weight: 600;\nborder-bottom: 2px solid #38bdf8;\ncursor: pointer;`
  },
  minimalFlatDark: {
    html: "Flat Dark Tile",
    css: `background: #1e293b;\ncolor: #cbd5e1;\nborder: none;\npadding: 12px 28px;\nborder-radius: 6px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalGhostSubtle: {
    html: "Ghost Soft",
    css: `background: transparent;\ncolor: #94a3b8;\nborder: none;\npadding: 10px 20px;\nfont-weight: 500;\ncursor: pointer;`
  },
  minimalPillBorder: {
    html: "Pill Outline",
    css: `background: transparent;\ncolor: #f8fafc;\nborder: 1px solid #64748b;\npadding: 10px 26px;\nborder-radius: 999px;\nfont-weight: 500;\ncursor: pointer;`
  },

  // ==========================================
  // 7. STATUS, BADGES & TAGS (86-92)
  // ==========================================
  statusSuccessBadge: {
    html: "✔ Payment Received",
    css: `background: #064e3b;\ncolor: #34d399;\nborder: 1px solid #059669;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusWarningBadge: {
    html: "⚠ Action Required",
    css: `background: #451a03;\ncolor: #fbbf24;\nborder: 1px solid #b45309;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusDangerBadge: {
    html: "✖ Connection Failed",
    css: `background: #450a0a;\ncolor: #fca5a5;\nborder: 1px solid #b91c1c;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  statusInfoBadge: {
    html: "ℹ System Update",
    css: `background: #0c4a6e;\ncolor: #7dd3fc;\nborder: 1px solid #0284c7;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 600;\ncursor: pointer;`
  },
  tagCategoryPill: {
    html: "# DESIGN SYSTEM",
    css: `background: #312e81;\ncolor: #a5b4fc;\nborder: 1px solid #4338ca;\npadding: 6px 16px;\nborder-radius: 999px;\nfont-size: 12px;\nfont-weight: bold;\ncursor: pointer;`
  },
  tagLiveStream: {
    html: "● LIVE STREAM",
    css: `background: #881337;\ncolor: #fecdd3;\nborder: 1px solid #e11d48;\npadding: 8px 18px;\nborder-radius: 20px;\nfont-size: 13px;\nfont-weight: 800;\ncursor: pointer;`
  },
  badgeCountInbox: {
    html: "Messages (9+)",
    css: `background: #1e293b;\ncolor: #f8fafc;\nborder: 1px solid #334155;\npadding: 10px 20px;\nborder-radius: 8px;\nfont-weight: 600;\ncursor: pointer;`
  },

  // ==========================================
  // 8. CREATIVE & GEOMETRIC CLIPS (93-100)
  // ==========================================
  clipChevronAction: {
    html: "PROCEED ➔",
    css: `background: #4f46e5;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipRhombusBlue: {
    html: "RHOMBUS",
    css: `background: #0284c7;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipOctagonGreen: {
    html: "OCTA_PASS",
    css: `background: #15803d;\ncolor: #ffffff;\nborder: none;\npadding: 12px 28px;\nclip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipDiamondGold: {
    html: "DIAMOND CUT",
    css: `background: #ca8a04;\ncolor: #000000;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(15px 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 15px 100%, 0 50%);\nfont-weight: 900;\ncursor: pointer;`
  },
  clipSlantedRed: {
    html: "SPEED_RUN",
    css: `background: #dc2626;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\ntransform: skewX(-12deg);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipHexagonPill: {
    html: "HEXA_NODE",
    css: `background: #0d9488;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\nclip-path: polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%);\nfont-weight: 700;\ncursor: pointer;`
  },
  clipInvertedTrapezoid: {
    html: "TRAPEZOID",
    css: `background: #2563eb;\ncolor: #ffffff;\nborder: none;\npadding: 12px 32px;\nclip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%);\nfont-weight: 800;\ncursor: pointer;`
  },
  clipParallelOrange: {
    html: "PARALLEL",
    css: `background: #ea580c;\ncolor: #ffffff;\nborder: none;\npadding: 12px 30px;\ntransform: skewX(12deg);\nfont-weight: 800;\ncursor: pointer;`
  }


}

