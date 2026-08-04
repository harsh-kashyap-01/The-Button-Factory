
let buttons = {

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

}

