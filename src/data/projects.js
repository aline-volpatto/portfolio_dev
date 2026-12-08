import acrologImage from '../assets/imagens/acrolog.png'
import acrologVideo from '../assets/videos/acrolog.mp4'
import bosqueImage from '../assets/imagens/servicosdobairro.png'
import bosqueVideo from '../assets/videos/servicosbosque.mp4'
import skillmatchImage from '../assets/imagens/skillmatch.png'
import skillmatchVideo from '../assets/videos/skillmatch.mp4'
import tuaregImage from '../assets/imagens/tuaregstore.png'
import tuaregVideo from '../assets/videos/tuaregstore.mp4'
import closetImage from '../assets/imagens/closetexpress.png'
import closetVideo from '../assets/videos/closetexpress.mp4'

export const projects = [
  {
    id: 'acrolog',
    name: 'AcroLog',
    status: 'Em produção',
    description: 'Diário de bordo digital de um instrutor de acrobacia aérea, com API, banco de dados e login.',
    stack: 'React · Node.js · PostgreSQL',
    image: acrologImage,
    video: acrologVideo,
    imageFit: 'contain',
    background: '#262626',
    panelColor: '#2E2A26',
    displayUrl: 'acrolog · acesso restrito',
    privateCode: true,
  },
  {
    id: 'servicos-bosque-da-mata',
    name: 'Serviços Bosque da Mata',
    status: 'Em produção',
    description: 'Catálogo de 130+ serviços do bairro, feito com agentes de IA e 240+ testes automatizados.',
    stack: 'React · Vitest · Claude Code',
    image: bosqueImage,
    video: bosqueVideo,
    imageFit: 'cover',
    background: '#F5F7F2',
    panelColor: '#DCE5D3',
    displayUrl: 'servicosbosquedamata.netlify.app',
    website: 'https://servicosbosquedamata.netlify.app/',
    github: 'https://github.com/aline-volpatto/servicos-do-bairro',
  },
  {
    id: 'skillmatch',
    name: 'SkillMatch',
    status: 'Projeto acadêmico',
    description: 'Compara candidatos e vagas front-end por habilidades e distância.',
    stack: 'JavaScript · POO · localStorage',
    image: skillmatchImage,
    video: skillmatchVideo,
    imageFit: 'cover',
    background: '#4A1C8C',
    panelColor: '#D9CFEA',
    displayUrl: 'aline-volpatto.github.io/skillmatch-web',
    website: 'https://aline-volpatto.github.io/skillmatch-web/',
    github: 'https://github.com/aline-volpatto/skillmatch-web',
  },
  {
    id: 'tuareg-store',
    name: 'Tuareg Store',
    status: 'Projeto acadêmico',
    description: 'Loja virtual em React, inspirada numa marca real de camisetas.',
    stack: 'React · JavaScript · CSS',
    image: tuaregImage,
    video: tuaregVideo,
    imageFit: 'cover',
    background: '#231F20',
    panelColor: '#E3D9C9',
    displayUrl: 'tuareg-store.netlify.app',
    website: 'https://tuareg-store.netlify.app/',
    github: 'https://github.com/aline-volpatto/tuareg_store',
  },
  {
    id: 'closet-express',
    name: 'Closet Express',
    status: 'Projeto acadêmico',
    description: 'Checkout em etapas com validação de dados.',
    stack: 'React · React Hook Form · Zod',
    image: closetImage,
    video: closetVideo,
    imageFit: 'cover',
    background: '#FAF6EE',
    panelColor: '#E9E1D3',
    displayUrl: 'closet-express · demonstração',
  },
]
