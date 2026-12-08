// Sorgenti provvisorie: gli asset compressi citati nel PDF non erano allegati.
const heroVideo = "https://videos.pexels.com/video-files/29502078/12699578_1920_1080_30fps.mp4";
const costaVideo = "https://videos.pexels.com/video-files/39258878/16703932_3840_2160_60fps.mp4";
const baroccoVideo = "https://videos.pexels.com/video-files/40556614/17329979_3840_2160_60fps.mp4";
const liveVideo = "https://videos.pexels.com/video-files/39204687/16681866_1920_1080_24fps.mp4";
const sposiVideo = "https://videos.pexels.com/video-files/29036550/12552968_1920_1080_25fps.mp4";
const notteVideo = "https://videos.pexels.com/video-files/34059053/14445443_1920_1080_30fps.mp4";
const heroPoster = "https://images.pexels.com/videos/10234380/beach-cliff-drone-ocean-10234380.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";
const costaPoster = heroPoster;
const baroccoPoster = "https://images.pexels.com/videos/6056199/city-at-night-city-background-city-of-london-england-6056199.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200";
const livePoster = "https://images.pexels.com/videos/39204687/pexels-photo-39204687.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200";
const sposiPoster = heroPoster;
const nottePoster = livePoster;

export const media = {
  hero: { video: heroVideo, poster: heroPoster },
  costa: { video: costaVideo, poster: costaPoster },
};

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  place: string;
  role: string;
  desc: string;
  video: string;
  poster: string;
}

export const projects: Project[] = [
  {
    id: "mare-d-inverno",
    index: "01",
    title: "Mare d'Inverno",
    category: "Aerial / Documentario",
    year: "2026",
    place: "Torre Sant'Andrea, Melendugno",
    role: "Regia, riprese drone, color grading",
    desc: "Il Salento fuori stagione: scogliere, archi di roccia e un mare che sembra un'altra cosa. Un corto contemplativo girato quasi interamente dall'alto.",
    video: costaVideo,
    poster: costaPoster,
  },
  {
    id: "pietra-viva",
    index: "02",
    title: "Pietra Viva",
    category: "Architettura / Short film",
    year: "2025",
    place: "Lecce, centro storico",
    role: "Regia, riprese, montaggio",
    desc: "Il barocco leccese raccontato come fosse un personaggio: luce radente, dettagli scolpiti e il silenzio delle prime ore del mattino.",
    video: baroccoVideo,
    poster: baroccoPoster,
  },
  {
    id: "notte-rossa",
    index: "03",
    title: "Notte Rossa",
    category: "Live / Concerto",
    year: "2025",
    place: "Salento",
    role: "Riprese multicamera, montaggio, color",
    desc: "Un aftermovie che prova a restituire l'energia del palco, non solo le immagini: luci, pubblico e battiti.",
    video: liveVideo,
    poster: livePoster,
  },
  {
    id: "si-qui",
    index: "04",
    title: "Sì, qui",
    category: "Wedding film",
    year: "2025",
    place: "Costa adriatica",
    role: "Regia, riprese, sound design",
    desc: "Un matrimonio sul mare, raccontato per frammenti: sguardi, mani, il vento tra i capelli. Niente posa, solo vita.",
    video: sposiVideo,
    poster: sposiPoster,
  },
  {
    id: "dopo-mezzanotte",
    index: "05",
    title: "Dopo Mezzanotte",
    category: "Video musicale / Nightlife",
    year: "2024",
    place: "Lecce",
    role: "Regia, DOP, montaggio",
    desc: "Viola, strobo e ritmo. Un video musicale girato di notte, con la città che resta fuori dalla porta.",
    video: notteVideo,
    poster: nottePoster,
  },
];

export const services = [
  {
    n: "01",
    title: "Brand & Commercial",
    desc: "Film per aziende, hotel, masserie e attività del territorio. Storie vere, non spot rumorosi.",
    tags: ["Brand film", "Spot", "Social"],
  },
  {
    n: "02",
    title: "Matrimoni & Eventi",
    desc: "Cinematografia di giornate che non tornano. Discreto, rapido, sempre nel posto giusto.",
    tags: ["Wedding", "Aftermovie", "Cerimonie"],
  },
  {
    n: "03",
    title: "Musica & Live",
    desc: "Videoclip, live session e concerti. Dalla preproduzione al color, con un occhio al ritmo.",
    tags: ["Videoclip", "Live", "Multicam"],
  },
  {
    n: "04",
    title: "Drone & Aerial",
    desc: "Riprese aeree in 4K per raccontare il Salento da un punto di vista che non si dimentica.",
    tags: ["Drone 4K", "Costa", "Territorio"],
  },
  {
    n: "05",
    title: "Post-produzione",
    desc: "Montaggio, color grading, sound design e motion. Tutto sotto lo stesso sguardo.",
    tags: ["Montaggio", "Color", "Audio"],
  },
];
