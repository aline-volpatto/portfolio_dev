import Card from './card/Card'
import styles from './Projetos.module.css'

import skillmatchImagem from '../../assets/imagens/skillmatch.png'
import skillmatchVideo from '../../assets/videos/skillmatch.mp4'

import acroLogImagem from '../../assets/imagens/acrolog.png'
import acroLogVideo from '../../assets/videos/acrolog.mp4'

import servicosBosqueImagem from '../../assets/imagens/servicosdobairro.png'
import servicosBosqueVideo from '../../assets/videos/servicosbosque.mp4'

import closetExpressImagem from '../../assets/imagens/closetexpress.png'
import closetExpressVideo from '../../assets/videos/closetexpress.mp4'

import listaTarefasImagem from '../../assets/imagens/listatarefas.png'
import listaTarefasVideo from '../../assets/videos/listatarefas.mp4'

import nikaCafesImagem from '../../assets/imagens/nikacafes.png'
import nikaCafesVideo from '../../assets/videos/nikacafe.mp4'

import turegStoreImagem from '../../assets/imagens/tuaregstore.png'
import turegStoreVideo from '../../assets/videos/tuaregstore.mp4'

const projetos = [
    {
        id: 'acrolog',
        titulo: 'AcroLog',
        imagem: acroLogImagem,
        videoUrl: acroLogVideo,
        deployUrl: '',
        repoUrl: '',
        status: 'Em produção',
        tecnologias: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Neon', 'Better Auth', 'PWA'],
        descricao:
            'Aplicação full stack usada por instrutor de acrobacia aérea: horas de voo, manobras, avaliações e briefing. API REST no Render, PostgreSQL (Neon), login com Better Auth e migração de dados sem perdas.',
    },
    {
        id: 'servicos-bosque-da-mata',
        titulo: 'Serviços Bosque da Mata',
        imagem: servicosBosqueImagem,
        imagemAlt: 'Página inicial do catálogo de serviços do Bosque da Mata, com logo, busca e categorias',
        videoUrl: servicosBosqueVideo,
        deployUrl: 'https://servicosbosquedamata.netlify.app/',
        repoUrl: 'https://github.com/aline-volpatto/servicos-do-bairro',
        status: 'Em produção',
        tecnologias: ['React', 'Vite', 'Vitest', 'Agentes de IA', 'Claude Code', 'Netlify', 'Acessibilidade'],
        descricao:
            'O catálogo de empreendedores do bairro circulava como imagens no WhatsApp, difíceis de pesquisar e atualizar. Criei um site responsivo e acessível, com mais de 130 contatos em 80 categorias, busca inteligente (tolera acentos, plural e sinônimos) e atalhos diretos para WhatsApp e ligação. Desenvolvi como líder técnica de um time de agentes de IA (Claude Code): defini os requisitos e as permissões e revisei cada entrega. O projeto tem mais de 240 testes automatizados, CI no GitHub Actions, headers de segurança e deploy contínuo na Netlify.',
        sobre:
            'O problema: o catálogo de contatos dos empreendedores do bairro circulava como imagens no WhatsApp: difícil de pesquisar, de atualizar e de usar para entrar em contato. A solução: um site responsivo, com tema claro/escuro e foco em acessibilidade, usado pelos moradores no dia a dia. Busca por serviço, produto ou nome, tolerante a acentos e plural, com palavras-chave ocultas (quem busca "pães" encontra a padaria; "dentista" encontra as clínicas). 130+ contatos em 80 categorias, organizados de A a Z. Em cada telefone: celular com atalho para o WhatsApp e para ligar; fixo com atalho para ligar. Cadastro validado automaticamente: um contato com dados inválidos impede o deploy. Como usei IA: o projeto foi desenvolvido por agentes de IA (Claude Code), cada um com um papel: desenvolvedor, UX/UI, segurança e revisor de código. Eu atuei como líder técnica: defini requisitos e regras do projeto, configurei os agentes e suas permissões (eles podem criar branches e commits, mas não podem fazer push nem merge), conferi os dados e revisei e aprovei cada entrega. Os próprios agentes encontraram e corrigiram problemas reais, como contraste de foco abaixo do mínimo de acessibilidade, uma configuração de CI que permitiria merge sem aprovação e uma falha que fazia a busca perder letras ao digitar rápido. Qualidade: 240+ testes automatizados (Vitest e Testing Library), CI no GitHub Actions, Content Security Policy e headers de segurança, e deploy contínuo na Netlify.',
    },
    {
        id: 'skillmatch',
        titulo: 'SkillMatch',
        imagem: skillmatchImagem,
        videoUrl: skillmatchVideo,
        deployUrl: 'https://aline-volpatto.github.io/skillmatch-web/',
        repoUrl: 'https://github.com/aline-volpatto/skillmatch-web',
        tecnologias: ['React', 'JavaScript', 'CSS'],
        descricao:
            'Plataforma que conecta profissionais a oportunidades compatíveis com seu perfil técnico, usando correspondência de habilidades.',
    },
    {
        id: 'checkout-express',
        titulo: 'Closet Express',
        imagem: closetExpressImagem,
        videoUrl: closetExpressVideo,
        deployUrl: '',
        repoUrl: '',
        tecnologias: ['React', 'JavaScript', 'React Hook Form', 'Zod'],
        descricao:
            'Simulação de um checkout de uma loja virtual, com etapas objetivas, validação de dados e finalização rápida do pedido.',
    },
    {
        id: 'lista-de-tarefas',
        titulo: 'Lista de tarefas',
        imagem: listaTarefasImagem,
        videoUrl: listaTarefasVideo,
        deployUrl: 'https://aline-volpatto.github.io/listaTarefas/',
        repoUrl: 'https://github.com/aline-volpatto/listaTarefas',
        tecnologias: ['HTML', 'JavaScript', 'CSS'],
        descricao:
            'Aplicação de lista de tarefas com criação, edição, conclusão e remoção de itens, persistindo os dados localmente.',
    },
    {
        id: 'nika-cafes',
        titulo: 'Nika Cafés',
        imagem: nikaCafesImagem,
        videoUrl: nikaCafesVideo,
        deployUrl: 'https://aline-volpatto.github.io/nika-cafe-site/',
        repoUrl: 'https://github.com/aline-volpatto/nika-cafe-site',
        tecnologias: ['HTML', 'CSS', 'JavaScript'],
        descricao:
            'Landing page para a cafeteria Nika Cafés, com apresentação dos produtos, da marca e canais de contato.',
    },
    {
        id: 'tureg-store',
        titulo: 'Tuareg Store',
        imagem: turegStoreImagem,
        videoUrl: turegStoreVideo,
        deployUrl: 'https://tuareg-store.netlify.app/',
        repoUrl: 'https://github.com/aline-volpatto/tuareg_store',
        tecnologias: ['React', 'JavaScript', 'CSS'],
        descricao:
            'Simulação de uma loja virtual desenvolvida com React durante o curso do SCTEC.',
    },
]

function Projetos() {
  return (
    <section id="projetos" className={styles.projetos}>
      <div className={styles.container}>
        <h2 className={styles.titulo}>Projetos</h2>
        <p className={styles.subtitulo}>
          Alguns dos projetos que desenvolvi, do front-end ao back-end,
          incluindo aplicações em produção com usuários reais.
        </p>

        <div className={styles.grid}>
          {projetos.map((projeto) => (
            <Card
              key={projeto.id}
              titulo={projeto.titulo}
              imagem={projeto.imagem}
              imagemAlt={projeto.imagemAlt}
              videoUrl={projeto.videoUrl}
              textoSobre={projeto.sobre || projeto.descricao}
              deployUrl={projeto.deployUrl}
              repoUrl={projeto.repoUrl}
              status={projeto.status}
              tecnologias={projeto.tecnologias}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos
