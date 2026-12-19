export const DRIVE_FOLDERS = {
  root: 'https://drive.google.com/drive/folders/1S0R3MrjcL0JpU0PbY1AkhcqCiXLBZM8e',
  'AI VIDEOS': 'https://drive.google.com/drive/folders/1BevvnRt63F61k9C5EstrZbZRDdn0-Pab',
  'Commercials': 'https://drive.google.com/drive/folders/1S0Ybnd639o9t7SnO810BpCCeEPJLaHzz',
  'Govt ads': 'https://drive.google.com/drive/folders/1S4RuPO3GonH1c5lrcBi2hSmjoK6QAe2j',
  'Info and Advrt Reels': 'https://drive.google.com/drive/folders/11Pf-s_JSwwOPGGe7KYmd6VpOKGnAsBFl',
  'Music video': 'https://drive.google.com/drive/folders/1S50zM6uPVHAOiwVPm1nlrrCBXC3Lgr3A',
};

export const FOLDER_ORDER = [
  'Showreel',
  'AI VIDEOS',
  'Commercials',
  'Govt ads',
  'Info and Advrt Reels',
  'Music video',
];

export const TOOLS = [
  { name: 'DaVinci Resolve', tag: 'Color & Finishing', glyph: 'DR', color: '#f59e0b' },
  { name: 'After Effects', tag: 'Motion & VFX', glyph: 'Ae', color: '#9999ff' },
  { name: 'Premiere Pro', tag: 'Timeline & Pace', glyph: 'Pr', color: '#ea77ff' },
  { name: 'Antigravity', tag: 'Agentic AI Studio', glyph: 'AG', color: '#00e5ff' },
  { name: 'Claude', tag: 'Creative Scripting', glyph: 'CL', color: '#60a5fa' },
  { name: 'ChatGPT', tag: 'Ideation & Copy', glyph: 'GP', color: '#10b981' },
  { name: 'OpenCode', tag: 'AI Automation', glyph: 'OC', color: '#38bdf8' },
  { name: 'AI Video Gen', tag: 'Visual Synthesis', glyph: 'AV', color: '#38bdf8' },
  { name: 'AI Image Gen', tag: 'Concept Frames', glyph: 'AI', color: '#a855f7' },
  { name: 'Color Grading', tag: 'Look Development', glyph: 'CG', color: '#fb923c' },
  { name: 'Multi-Version', tag: 'Fast Delivery', glyph: 'MV', color: '#22c55e' },
  { name: 'Sound & Rhythm', tag: 'Beat-Sync Cuts', glyph: 'SR', color: '#e2e8f0' },
];

export const MILESTONES = [
  {
    year: '2018',
    short: 'Engineering',
    title: 'B.E. Mechanical Engineering',
    brief: 'Bethlahem Institute of Engineering',
    desc: 'Graduated with B.E. in Mechanical Engineering (2018) — building the analytical precision and systems mindset behind every timeline and workflow today.',
  },
  {
    year: '2022',
    short: 'Omlight',
    title: 'Joined Omlight Creative Studio',
    brief: 'Video Editor & Colorist (Dec 2022)',
    desc: 'Began full-time post-production at Omlight Creative Studio — shaping commercial narratives, YouTube pacing, and DaVinci Resolve color grades.',
  },
  {
    year: '2023',
    short: '100+ Edits',
    title: 'Scaling Across Platforms',
    brief: 'Commercials, YouTube & Reels',
    desc: 'Edited and color-graded 100+ videos across digital platforms, developing rapid turnaround workflows for influencers and regional brands.',
  },
  {
    year: '2024',
    short: 'Music & Ads',
    title: 'Malayalam Music Videos',
    brief: 'Artistic Direction & Color',
    desc: 'Edited Malayalam music videos and high-impact commercial films — blending musical rhythm, visual storytelling, and theatrical color grading.',
  },
  {
    year: '2025',
    short: 'C-DIT Kerala',
    title: 'Video Editor | AI Specialist',
    brief: 'Govt. of Kerala (Mar 2025)',
    desc: 'Joined C-DIT, Thiruvananthapuram. Edited official Instagram reels for the Chief Minister of Kerala and handled on-site spot editing for major events.',
  },
  {
    year: '2026',
    short: 'AI Campaigns',
    title: 'AI-First Storytelling',
    brief: 'KSRTC · Lotteries · LSGD · Khelo',
    desc: 'Leading flagship AI video campaigns for Kerala State Lotteries, KSRTC, LSGD & Khelo Keralam CM’s Trophy with automated multi-version pipelines.',
  },
];

const BG_MAP = {
  'AI VIDEOS': 'radial-gradient(circle at 75% 28%, rgba(0,212,255,0.42), transparent 55%), linear-gradient(135deg, #06213d 0%, #020812 100%)',
  'Commercials': 'radial-gradient(circle at 30% 25%, rgba(56,189,248,0.4), transparent 55%), linear-gradient(135deg, #06263d 0%, #020710 100%)',
  'Govt ads': 'radial-gradient(circle at 70% 30%, rgba(0,136,255,0.44), transparent 55%), linear-gradient(135deg, #071b3b 0%, #020710 100%)',
  'Info and Advrt Reels': 'radial-gradient(circle at 50% 25%, rgba(14,165,233,0.42), transparent 56%), linear-gradient(135deg, #062033 0%, #02070d 100%)',
  'Music video': 'radial-gradient(circle at 48% 30%, rgba(99,102,241,0.44), transparent 56%), linear-gradient(135deg, #0f173b 0%, #020612 100%)',
};

const ROLE_MAP = {
  'AI VIDEOS': 'Lead Editor & AI Specialist',
  'Commercials': 'Commercial Editor & Colorist',
  'Govt ads': 'Video Editor & Finishing',
  'Info and Advrt Reels': 'Editor & Motion Graphics',
  'Music video': 'Lead Editor & Colorist',
};

const STACK_MAP = {
  'AI VIDEOS': 'DaVinci Resolve · AI Video Gen · Ae',
  'Commercials': 'Premiere Pro · DaVinci Resolve',
  'Govt ads': 'Premiere Pro · After Effects · DaVinci',
  'Info and Advrt Reels': 'After Effects · DaVinci Resolve',
  'Music video': 'DaVinci Resolve · Premiere Pro',
};

// Exact 1:1 mirror of Google Drive "Projects" folder (44 videos across 5 folders)
const RAW_DRIVE_VIDEOS = [
  // AI VIDEOS (18)
  ['1aqwTWTCk9XQr0GsH9RwB-LQ-sSfjYYu8', 'AI VIDEOS', '001 Khelo keralam'],
  ['1Hh4rMXxyJKmBMx3-C8DVm_znXcp8WKV-', 'AI VIDEOS', '01 KSLOT DIWALI WISH final.mp4'],
  ['1x13fcC8nPMRQwydSYNhO8wWaeJG2k1ae', 'AI VIDEOS', '01 Shabrimala PAMBA AI .mp4'],
  ['1PQ_-JXeZY5DkTtOABpL0-GdMCa2O7xEM', 'AI VIDEOS', '01.5 History Surendran sir 2.mp4'],
  ['1d8v7thOwH-7zqt9JXBthOqkb1jGwRPs8', 'AI VIDEOS', '02 Anganwadi superhero.mp4'],
  ['1MuyiDuCk25pDAoLw6T68w_cNGHnaHoN8', 'AI VIDEOS', '02 Anganwadi under wat.mp4'],
  ['1Z9xLUz_K20RbxuWqo8x6f6FdY8rbh01K', 'AI VIDEOS', '03 pennu kitunilla.mp4'],
  ['1tTzelJsHJdecRhvCLPtxDxraHgcinMkr', 'AI VIDEOS', '04 INTRO surendran .mp4'],
  ['1zyy1e-Kcw4RnFWtA45JoPz-XDcPihs1Z', 'AI VIDEOS', '05 world environment day cdit.mp4'],
  ['1qpjr73mIGS53d26WbemlIeUxbkPmUk-F', 'AI VIDEOS', '06 Vintage car.mp4'],
  ['1M9DMwkllyFePj3psn_UUz8fZ2xy9DjiD', 'AI VIDEOS', 'Club Showda title animation.mp4'],
  ['1aF7cYEQLM2W76S_pwQqJM0w6hADM43le', 'AI VIDEOS', 'krishna yt.mp4'],
  ['1__l_nAnQp4RtaN1CpnT8TF_rwDty0OdM', 'AI VIDEOS', 'MVD Chase.mp4'],
  ['1zLtet0LW380I2BDRSgdgXJNllCO2bar2', 'AI VIDEOS', 'ORU NORTHINDIAN PADAM.mp4'],
  ['1JAP6Qy9qBnSNvTaNji4zmOpviVgo9xQA', 'AI VIDEOS', 'Part 1 - “You brought the end… now face what comes next. He is coming.”#aifilmmaking#apocalypse#.mp4'],
  ['1Iy2cAzoSDot4hxGKAswz6JyZDTirKGT_', 'AI VIDEOS', 'Video 2 .mp4'],
  ['19KvBSNbyYJP62SMFSElaYpx-I9_IPimP', 'AI VIDEOS', 'video 3 new.mp4'],
  ['1r7RXPK1mAPIaBDkw1NuKMuYbO_4DL-0q', 'AI VIDEOS', 'video 5 mall muringaka.mp4'],

  // Commercials (10)
  ['1tRekX612xg6DZihJZL1fRD_P-anxbiMV', 'Commercials', 'Ahalya eye com.mp4'],
  ['1SLYDdDTPRshERqzr3ut_atEJSh26lGZm', 'Commercials', 'Asianet fiber 40sec'],
  ['1_Y6JRrBxvpBjt6QzlfeY_HRHtpD1B5_d', 'Commercials', 'Asianet star singer'],
  ['1VGB80v5QOHGAPkycBCfnXWppSzbPu1HT', 'Commercials', 'Asianet supersunday.mp4'],
  ['1UCFmM8ZgmJL73LH5lbRSH0PLwG_mZunf', 'Commercials', 'Josco 30 sec kerala hd.mov'],
  ['1SLFc_T3KkLLbZ54N_ks1Bi8dXv2pSMNI', 'Commercials', 'PEET AND JOE 45 SEC.mp4'],
  ['1E654NbqLT9pOyli5rGLiSsKX4rnOTco7', 'Commercials', 'Theertham  com.mp4'],
  ['156xxiTNkLz7xk72BO_CZlwxs0OdjEZ9U', 'Commercials', 'UGS group bhavana ad'],
  ['158xGDEIz2cC54BY8eU7i0vEdYq_2WO2G', 'Commercials', 'UGS group drumshop ad'],
  ['15A4slADMwfoSP8fnSJvKzQHs88y6_WYE', 'Commercials', 'UGS group Teashop ad'],

  // Govt ads (11)
  ['1YUFzfgvWIOik6741uDKg294c6w8_90uI', 'Govt ads', 'Aarogya shree andra com.mp4'],
  ['1SNJqeFCmGzwv_Gcf-9Q8NDt496-zrGgk', 'Govt ads', 'AP gov all education 60sec .mp4'],
  ['1SSbhGfj8124incoGue7rGrlAIBtKcrjQ', 'Govt ads', 'AP gov chaiyutha'],
  ['1H2CTj3ZEZfU9L_L5FUlxDA_GdHCXSi9z', 'Govt ads', 'civil supplies sanjarikunna r5eshan kada fhd.mov'],
  ['146_hl_6xUymhUoc1X5awSompanmJs8xZ', 'Govt ads', 'Education  com.mp4'],
  ['1G7JYVyGSdQuVo6v1cSApezPuzGJcxtLT', 'Govt ads', 'FAMILY  com.mp4'],
  ['1mIdnJAVVCOI1lYffYhX5fr9ziGjui2ke', 'Govt ads', 'Full HD Bumber Adv final.mp4'],
  ['1SYkdSWiVtrQvByt6jlQjgDfx1g2mS4KP', 'Govt ads', 'LDF education song 3 min.mp4'],
  ['1SXMaT2c3oUR5FsDgxf6S5qPD7h1ioSXa', 'Govt ads', 'LDF vigasanam song 3 min.mp4'],
  ['1q79FgLCOREAr4aMOcX0oss2Eb3BD1nT0', 'Govt ads', 'OORU MARINDI  com.mp4'],
  ['1FnGmvS3EEztm1-rAQcTw__UfqkzD-5eV', 'Govt ads', 'PORT  com.mp4'],

  // Info and Advrt Reels (3)
  ['1FU1fJPa4sJqF9D1EfqgVXBNP2xJFHhwb', 'Info and Advrt Reels', 'Aranyavedha new sample video.mp4'],
  ['1w0hDaLb3686C5RqpXq8E5jCnu3iDGyvR', 'Info and Advrt Reels', 'DK 01-Fluoride final.mp4'],
  ['1Zf1tAEOPEDnjV9nJBb02rwbldyVAUzo0', 'Info and Advrt Reels', 'RED BELT V2 KUNGFU 1410.mp4'],

  // Music video (2)
  ['1woLzGh3_zmnT3EK976PbP_Fe9GJ7W2IG', 'Music video', 'KSRTC DIWALI.mp4'],
  ['1Ts4DL6a1rkRgDzb9k4GI3qd3xRoK89n_', 'Music video', 'VID_20231213_150752_400.mp4'],
];

function cleanDisplayTitle(rawName) {
  return rawName
    .replace(/\.(mp4|mov|mkv|avi)$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const SHOWREEL_PROJECT = {
  id: '00',
  driveId: '',
  localVideo: 'public/video/showreel_2026.mp4',
  thumb: 'public/img/thumbs/showreel_2026.jpg',
  title: 'Sarath TC — Showreel 2026',
  fileName: 'showreel_2026.mp4',
  category: 'Showreel',
  client: 'Portfolio Reel',
  role: 'Video Editor | AI Specialist',
  tools: 'DaVinci Resolve · After Effects · AI Tools',
  summary: '40-second signature showreel highlighting C-DIT government campaigns, commercials, vertical 9:16 AI reels, music videos, and DaVinci Resolve color grades.',
  bg: 'radial-gradient(circle at 50% 40%, rgba(0,229,255,0.42), transparent 60%), linear-gradient(135deg, #041e3b 0%, #010409 100%)',
  link: DRIVE_FOLDERS.root,
};

export const PROJECTS = [
  SHOWREEL_PROJECT,
  ...RAW_DRIVE_VIDEOS.map(([driveId, category, rawName], i) => {
    const title = cleanDisplayTitle(rawName);
    return {
      id: String(i + 1).padStart(2, '0'),
      driveId,
      thumb: `public/img/thumbs/${driveId}.jpg`,
      title,
      fileName: rawName,
      category,
      client: `Drive / ${category}`,
      role: ROLE_MAP[category] || 'Video Editor',
      tools: STACK_MAP[category] || 'DaVinci Resolve · Premiere Pro',
      summary: `Project video from your Google Drive folder "${category}" (${rawName}). Click play above or open directly in Drive for full-resolution playback.`,
      bg: BG_MAP[category] || BG_MAP['AI VIDEOS'],
      link: DRIVE_FOLDERS[category] || DRIVE_FOLDERS.root,
    };
  }),
];

export const SHOWREEL_BEATS = [
  ['0:00 – 0:02.5', 'Intro DROP@2026 + 5 live video boxes (UGS Bhavana, Khelo Keralam, Asianet Fiber, Bumber Adv, KSRTC Diwali)'],
  ['0:02.5 – 0:05.0', 'Creative Energy pill expanding into MVD Chase (0:34) → Great edits start with AI.'],
  ['0:05.0 – 0:07.5', '100+ Videos Edited counter → dual-row scrolling marquee cards'],
  ['0:07.5 – 0:10.0', 'AI Editing kinetic type → 2×2 vertical 9:16 AI reels'],
  ['0:10.0 – 0:12.5', 'Orbiting tool logos (DaVinci Resolve, After Effects, Premiere Pro, AI)'],
  ['0:12.5 – 0:15.5', 'Curved 3D-arc portfolio carousel with live Drive clips'],
  ['0:15.5 – 0:21.5', 'Edit Without Limits ↗ → AI Powered ↗ → Pixel Perfect bento pills'],
  ['0:21.5 – 0:35.0', 'Extended fast-cut montage across 12 Govt, Commercial, AI & Music projects'],
  ['0:35.0 – 0:40.0', 'Portrait reveal as Video Editor | AI Specialist → SHOW REEL 2026 outro'],
];
