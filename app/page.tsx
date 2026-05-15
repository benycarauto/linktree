'use client'
import { motion } from 'framer-motion'
import { 
  IconBrandInstagram, 
  IconBrandWhatsapp, 
  IconMapPin, 
  IconMail,
  IconSettings,
  IconEngine,
  IconTool
} from '@tabler/icons-react'
import Snowfall from 'react-snowfall'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" as const }
}

const links = [
  {
    title: "Agendamento / Orçamento",
    url: "https://wa.me/5531971518170",
    icon: <IconBrandWhatsapp size={24} />,
    color: "border-neutral-700/60 hover:border-emerald-500/70 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]",
    iconBg: "group-hover:bg-emerald-500/15",
    iconColor: "text-neutral-400 group-hover:text-emerald-400"
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/benycarauto/",
    icon: <IconBrandInstagram size={24} />,
    color: "border-neutral-700/60 hover:border-fuchsia-500/70 hover:shadow-[0_0_25px_rgba(217,70,239,0.25)]",
    iconBg: "group-hover:bg-fuchsia-500/15",
    iconColor: "text-neutral-400 group-hover:text-fuchsia-400"
  },
  {
    title: "Localização",
    url: "https://www.google.com/maps/place/R.+Itaparica,+758+-+Giovanini,+Cel.+Fabriciano+-+MG,+35170-101/data=!4m2!3m1!1s0xa55682fbbf8525:0xbf8f623191b5727d?sa=X&ved=1t:242&ictx=111",
    icon: <IconMapPin size={24} />,
    color: "border-neutral-700/60 hover:border-sky-500/70 hover:shadow-[0_0_25px_rgba(14,165,233,0.25)]",
    iconBg: "group-hover:bg-sky-500/15",
    iconColor: "text-neutral-400 group-hover:text-sky-400"
  },
  {
    title: "E-mail",
    url: "mailto:benycarauto@gmail.com",
    icon: <IconMail size={24} />,
    color: "border-neutral-700/60 hover:border-amber-500/70 hover:shadow-[0_0_25px_rgba(245,166,35,0.25)]",
    iconBg: "group-hover:bg-amber-500/15",
    iconColor: "text-neutral-400 group-hover:text-amber-400"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
}

const itemVariants = {
  hidden: { 
    opacity: 0,
    y: 20,
    scale: 0.95
  },
  show: { 
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      mass: 1
    }
  }
}

const SparkParticles = () => {
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const sparkColors = [
      'rgba(245, 166, 35, 1)',
      'rgba(224, 144, 0, 1)',
      'rgba(255, 215, 0, 1)',
      'rgba(200, 150, 50, 1)',
    ];
    
    const createSparkImage = () => {
      const img = document.createElement('img');
      const size = Math.floor(Math.random() * 6) + 3;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        const gradient = ctx.createRadialGradient(
          size/2, size/2, 0,
          size/2, size/2, size/2
        );
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.5, color.replace('1)', '0.6)'));
        gradient.addColorStop(1, color.replace('1)', '0)'));
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(size/2, size/2, size/2, 0, Math.PI * 2);
        ctx.fill();
        img.src = canvas.toDataURL();
        return img;
      }
      return img;
    };
    
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < 20; i++) {
      imgs.push(createSparkImage());
    }
    
    requestAnimationFrame(() => {
      setImages(imgs);
    });
  }, []);

  if (images.length === 0) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 rotate-180">
        <Snowfall
          snowflakeCount={60}
          images={images}
          radius={[1, 5]}
          speed={[0.5, 3]}
          wind={[-0.5, 2]}
          style={{
            position: 'fixed',
            width: '100vw',
            height: '100vh',
            background: 'transparent',
          }}
        />
      </div>
    </div>
  );
};

const MetalBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <motion.div 
        className="absolute w-[120vw] h-[120vh] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-radial from-amber-500/15 via-neutral-900/40 to-transparent rounded-full blur-3xl"
        animate={{ 
          opacity: [0.2, 0.35, 0.2],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />
      
      <motion.div 
        className="absolute w-[80vw] h-[80vh] -left-1/4 top-1/4 bg-gradient-radial from-yellow-600/10 via-amber-700/5 to-transparent rounded-full blur-3xl"
        animate={{ 
          opacity: [0.1, 0.25, 0.1],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 1
        }}
      />
      
      <motion.div 
        className="absolute w-[80vw] h-[80vh] -right-1/4 top-3/4 bg-gradient-radial from-neutral-600/15 via-neutral-700/10 to-transparent rounded-full blur-3xl"
        animate={{ 
          opacity: [0.15, 0.25, 0.15],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3.5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 0.5
        }}
      />

      <div className="absolute top-10 left-10 opacity-[0.07]">
        <IconSettings size={120} className="text-neutral-400 animate-gear" />
      </div>
      <div className="absolute top-20 right-16 opacity-[0.07]">
        <IconSettings size={80} className="text-neutral-500 animate-gear-reverse" />
      </div>
      <div className="absolute bottom-32 left-20 opacity-[0.07]">
        <IconSettings size={100} className="text-neutral-400 animate-gear" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-[0.07]">
        <IconSettings size={140} className="text-neutral-500 animate-gear-reverse" />
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white relative overflow-hidden">
      <MetalBackground />
      <SparkParticles />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/3 bg-amber-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full h-20 bg-gradient-to-b from-neutral-950/80 to-transparent relative" />

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex justify-center">
          <motion.div 
            className="w-40 h-40 rounded-full absolute transform -translate-y-20 overflow-hidden shadow-[0_0_40px_rgba(245,166,35,0.4)] group bg-white border-4 border-amber-500/50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <Image 
              src="/logo.png" 
              alt="BenyCar Logo" 
              fill 
              className="object-contain p-2 group-hover:scale-110 transition-transform duration-300" 
              priority
            />
          </motion.div>
        </div>

        <motion.div 
          className="text-center mt-24 mb-2"
          {...fadeInUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold uppercase bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(245,166,35,0.4)] font-[family-name:var(--font-rajdhani)] tracking-wide">
            BenyCar
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-neutral-400 ">
            Soluções Automotivas
          </h2>
          <p className="text-sm text-neutral-500 mt-2">
            Oficina Multimarcas Especializada Ford e Caoa Cherry
          </p>
        </motion.div>

        <motion.p
          className="text-center mb-10 text-neutral-500 flex items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <IconTool size={25} className="text-amber-500" />
          Seu carro nas mãos certas, <br className='md:hidden'/>com o padrão que ele merece!
          <IconEngine size={25} className="text-amber-500" />
        </motion.p>

        <motion.div 
          className="max-w-md flex flex-col gap-4 mx-auto relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {links.map((link) => (
            <motion.a
              key={link.title}
              href={link.url}
              target={link.url.startsWith('mailto:') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className={`flex items-center gap-4 w-full p-4 rounded-xl
                         bg-neutral-900/70 backdrop-blur-md border ${link.color}
                         shadow-lg shadow-black/40
                         transition-all duration-300
                         hover:bg-neutral-800/80 hover:shadow-xl
                         group`}
              variants={itemVariants}
              whileHover={{
                y: -4,
                transition: {
                  type: "spring",
                  stiffness: 400,
                  damping: 10
                }
              }}
              whileTap={{
                scale: 0.98,
                transition: {
                  type: "spring",
                  stiffness: 400,
                  damping: 10
                }
              }}
            >
              <div className={`p-2.5 rounded-lg bg-neutral-800/50 transition-all duration-300 ${link.iconBg} ${link.iconColor}`}> 
                {link.icon}
              </div>
              <span className="font-medium text-lg max-md:text-base tracking-wide text-neutral-200">{link.title}</span>
              <motion.div
                className="ml-auto text-neutral-600 group-hover:text-neutral-300 transition-colors"
                whileHover={{ x: 5 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </motion.div>
            </motion.a>
          ))}
        </motion.div>

        <motion.footer 
          className="mt-16 pb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="max-w-md mx-auto bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-6 border border-neutral-800/60">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/40" />
              <IconSettings size={20} className="text-amber-500/80 animate-gear" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/40" />
            </div>
            
            <div className="space-y-2 text-sm text-neutral-400">
              <p className="flex items-center justify-center gap-2">
                <span className="text-neutral-500">CNPJ:</span>
                <span className="text-neutral-300 font-mono">61.001.280/0001-47</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <IconMail size={14} className="text-amber-500/60" />
                <a href="mailto:benycarauto@gmail.com" className="hover:text-amber-400 transition-colors">
                  benycarauto@gmail.com
                </a>
              </p>
              <p className="flex items-center justify-center gap-2 text-center">
                <IconMapPin size={14} className="text-amber-500/60 flex-shrink-0" />
                <span>Rua Itaparica, 758, Giovanini, Cel. Fabriciano-MG, 35170-101</span>
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800/60">
              <p className="text-xs text-neutral-600">
                © {new Date().getFullYear()} BenyCar Soluções Automotivas
              </p>
            </div>
          </div>
        </motion.footer>
      </div>
    </main>
  );
}
