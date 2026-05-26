/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Trophy, 
  CalendarDays, 
  MessageCircle, 
  CarFront, 
  Percent, 
  Users, 
  CheckCircle2, 
  TrendingUp,
  MapPin,
  Clock,
  Instagram,
  Fuel,
  FileText,
  Tag,
  Gift
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-[#009C3B] selection:text-white pb-20">
      
      {/* SLIDE 1 - CAPA */}
      <section className="min-h-screen flex flex-col md:flex-row relative overflow-hidden bg-[#009C3B]">
        {/* Left Side */}
        <div className="flex-1 lg:flex-[1.2] flex flex-col justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden z-10">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFDF00]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
          
          <div className="max-w-3xl z-10 relative">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-2 bg-[#FFDF00] mb-8"></div>
              <h1 className="text-7xl md:text-[100px] lg:text-[120px] font-black text-[#FFDF00] uppercase tracking-tighter leading-[0.9] mb-8 font-[Montserrat,sans-serif] drop-shadow-sm">
                Copa da<br/>Nova Era
              </h1>
              <p className="text-3xl md:text-4xl text-white font-medium leading-tight max-w-xl opacity-90">
                A sua troca chegou no melhor momento
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          {/* Giant subtle text/icon */}
          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 text-[400px] font-black text-white/5 select-none z-0 tracking-tighter leading-none">
            26
          </div>
          <div className="absolute left-[-5%] bottom-[-5%] text-[200px] font-black text-white/5 select-none z-0 tracking-tighter leading-none rotate-3 opacity-50">
            HEXA
          </div>

          <motion.div 
            initial={{ opacity: 0, rotate: -5 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="z-10 text-white pointer-events-none"
          >
            <Trophy className="w-64 h-64 opacity-10" strokeWidth={1} />
          </motion.div>

          <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3">
            <div className="h-px w-12 bg-white/30"></div>
            <div className="text-sm tracking-widest text-white/80 uppercase font-medium">
              uma ideia AEG <span className="text-white/30">|</span> <span className="font-black text-[#FFDF00]">VENDA.IA</span>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 2 - MANIFESTO */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden flex items-center">
        {/* Diagonal Ribbon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-64 -rotate-12 bg-gradient-to-r from-[#009C3B] via-[#FFDF00] to-[#002776] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-[#002776] mb-8"
          >
            Uma nova era começou
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-2xl text-[#002776] leading-relaxed font-light"
          >
            2026 não é só o ano da Copa. É o ano em que o Brasil volta a sonhar grande, em que cada família escolhe o próximo capítulo da sua história. A <strong className="font-bold">SUA LOJA</strong> entra nessa nova era do seu lado: com o carro certo, na condição certa, no momento certo. A sua troca não precisa esperar o apito final.
          </motion.p>
        </div>
      </section>

      {/* SLIDE 3 - BRASIL GANHOU, VOCÊ TAMBÉM GANHA */}
      <section className="py-24 bg-[#009C3B] px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center md:text-left mb-16 text-white text-shadow-sm">
            <div className="text-sm font-bold tracking-widest text-[#FFDF00] uppercase mb-2">Campanha 01</div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-[#FFDF00]">Brasil ganhou.<br />Você também ganha.</h2>
            <p className="text-xl max-w-2xl opacity-90">
              A cada vitória da seleção, um benefício novo na sua compra. Quanto mais o Brasil avança, mais você leva.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div className="bg-[#FFDF00] p-6 rounded-t-2xl shadow-lg h-[200px] flex flex-col justify-end transform transition-transform hover:-translate-y-2">
              <Gift className="w-10 h-10 text-[#009C3B] mb-auto" />
              <div className="text-sm font-bold text-[#002776] opacity-70 mb-1">Fase de grupos</div>
              <div className="text-2xl font-black text-[#002776]">Kit Churrasco</div>
            </div>
            
            <div className="bg-[#FFDF00] p-6 rounded-t-2xl shadow-lg h-[240px] flex flex-col justify-end transform transition-transform hover:-translate-y-2 border-l-4 border-white/20">
              <Fuel className="w-10 h-10 text-[#009C3B] mb-auto" />
              <div className="text-sm font-bold text-[#002776] opacity-70 mb-1">Oitavas e quartas</div>
              <div className="text-2xl font-black text-[#002776]">Tanque cheio</div>
            </div>
            
            <div className="bg-[#FFDF00] p-6 rounded-t-2xl shadow-lg h-[280px] flex flex-col justify-end transform transition-transform hover:-translate-y-2 border-l-4 border-white/20">
              <FileText className="w-10 h-10 text-[#009C3B] mb-auto" />
              <div className="text-sm font-bold text-[#002776] opacity-70 mb-1">Semifinal</div>
              <div className="text-2xl font-black text-[#002776]">Transferência grátis</div>
            </div>

            <div className="bg-[#FFDF00] p-6 rounded-t-2xl shadow-lg h-[320px] flex flex-col justify-end transform transition-transform hover:-translate-y-2 border-l-4 border-white/20">
              <Tag className="w-10 h-10 text-[#009C3B] mb-auto" />
              <div className="text-sm font-bold text-[#002776] opacity-70 mb-1">Final (Bônus Hexa)</div>
              <div className="text-2xl font-black text-[#002776]">R$ 1.500 de desconto</div>
            </div>
          </div>
          <div className="mt-4 text-white/80 text-sm italic">
            * Válido para compras fechadas em até 72h após cada vitória.
          </div>

          {/* CRM Reactivation Callout */}
          <div className="mt-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-4xl">
            <h3 className="text-white font-bold text-2xl flex items-center gap-3 mb-4">
              <TrendingUp className="text-[#FFDF00]" /> Oportunidade de Reativação
            </h3>
            <p className="text-white text-lg leading-relaxed">
              Use essa cadência de ofertas para reaquecer o seu funil de vendas. Crie listas de disparo no WhatsApp focadas em:
            </p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-3 text-white"><CheckCircle2 className="w-5 h-5 text-[#FFDF00]" /> Clientes que entraram em contato e não visitaram.</li>
              <li className="flex items-center gap-3 text-white"><CheckCircle2 className="w-5 h-5 text-[#FFDF00]" /> Quem agendou visita e não compareceu.</li>
              <li className="flex items-center gap-3 text-white"><CheckCircle2 className="w-5 h-5 text-[#FFDF00]" /> Quem visitou a loja, mas ainda não comprou.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SLIDE 4 - CONDIÇÃO COMERCIAL */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="text-sm font-bold tracking-widest text-[#002776] opacity-70 uppercase mb-2">Campanha 02</div>
            <h2 className="text-4xl md:text-5xl font-black text-[#002776] mb-6">Primeira parcela só em outubro</h2>
            <p className="text-xl text-[#002776]/80 leading-relaxed max-w-lg mb-8">
              Compre seu seminovo até o dia da final (19/07) e comece a pagar só depois que o hexa for comemorado. Aproveite o melhor estoque agora, sem apertar o bolso no meio do ano.
            </p>
            <div className="text-[#002776]/50 text-sm font-medium">
              * Sujeito à análise de crédito. Condição válida em financiamento com nossos bancos parceiros.
            </div>
          </div>
          
          <div className="flex-1 w-full flex justify-center">
            {/* Stylized Calendar */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {['Junho', 'Julho', 'Agosto', 'Setembro'].map(month => (
                <div key={month} className="bg-slate-100 rounded-xl p-4 text-center border border-slate-200">
                  <div className="font-semibold text-slate-400">{month}</div>
                </div>
              ))}
              <div className="col-span-2 bg-[#FFDF00] rounded-xl p-6 text-center shadow-lg border-2 border-[#FFDF00] transform scale-105">
                <div className="font-black text-2xl text-[#002776] mb-1">Outubro</div>
                <div className="text-sm font-bold text-[#002776]/70 uppercase tracking-widest">1ª parcela aqui</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 5 - CALENDÁRIO DA COPA */}
      <section className="py-24 bg-[#FFDF00] px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#002776] mb-4">A agenda da Nova Era</h2>
            <p className="text-xl text-[#002776]/80">Marque na sua agenda — e na nossa.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center border border-[#FFDF00]/20">
              <div className="w-20 font-mono font-bold text-[#009C3B] text-lg">13/06</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="font-bold text-[#002776] text-xl">Brasil x Marrocos</div>
                <span className="text-slate-400 font-medium">19h</span>
              </div>
              <div className="hidden md:block bg-[#009C3B]/10 text-[#009C3B] px-3 py-1 rounded font-bold text-sm">
                Ação: Kit Churrasco
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center border border-[#FFDF00]/20">
              <div className="w-20 font-mono font-bold text-[#009C3B] text-lg">19/06</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="font-bold text-[#002776] text-xl">Brasil x Haiti</div>
                <span className="text-slate-400 font-medium">22h</span>
              </div>
              <div className="hidden md:block bg-[#009C3B]/10 text-[#009C3B] px-3 py-1 rounded font-bold text-sm">
                Ação: Kit Churrasco
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center border border-[#FFDF00]/20">
              <div className="w-20 font-mono font-bold text-[#009C3B] text-lg">24/06</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="font-bold text-[#002776] text-xl">Brasil x Escócia</div>
                <span className="text-slate-400 font-medium">19h</span>
              </div>
              <div className="hidden md:block bg-[#009C3B]/10 text-[#009C3B] px-3 py-1 rounded font-bold text-sm">
                Ação: Kit Churrasco
              </div>
            </div>
            
            <div className="my-8 py-8 border-b-2 border-dashed border-[#002776]/20 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFDF00] px-4 font-bold text-[#002776]">
                A partir de 29/06 — Mata-Mata
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-[#009C3B] flex items-center justify-between">
              <div>
                <div className="text-[#009C3B] font-black text-2xl mb-1">19/07 — A Grande Final</div>
                <div className="text-[#002776] font-medium">Último dia da condição "1ª parcela em outubro"</div>
              </div>
              <Trophy className="w-12 h-12 text-[#FFDF00]" />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 6 - BOLÃO */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="text-sm font-bold tracking-widest text-[#009C3B] opacity-70 uppercase mb-2">Campanha 03</div>
            <h2 className="text-4xl md:text-5xl font-black text-[#009C3B] mb-6">Bolão da Copa <br/><span className="text-[#002776]">SUA LOJA</span></h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Participe gratuitamente, palpite nos jogos e concorra ao prêmio final. Quem fizer test-drive na loja ganha palpite extra. Quem indicar um amigo que fizer test-drive, mais um palpite.
            </p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="mb-4">
                <strong className="text-[#002776] block mb-1">Como participar:</strong>
                <span className="text-slate-600">Passe na loja, preencha sua ficha no balcão ou preencha pelo WhatsApp.</span>
              </div>
              <div>
                <strong className="text-[#002776] block mb-1">Prêmio Final:</strong>
                <span className="text-[#009C3B] font-bold text-xl">TV 50" Smart 4K para o campeão</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="w-full max-w-sm aspect-[3/4] bg-slate-100 rounded-3xl border-8 border-slate-200 relative overflow-hidden flex flex-col items-center justify-center shadow-2xl">
              <div className="text-center text-slate-400 font-bold mb-8">Cartela do Bolão</div>
              <div className="flex items-center gap-4 text-3xl font-black text-slate-300">
                <span>0</span> <span className="text-sm text-slate-400">X</span> <span>0</span>
              </div>
              {/* TV Image placeholder */}
              <div className="absolute bottom-10 w-4/5 h-32 bg-slate-800 rounded-xl flex items-center justify-center outline outline-4 outline-slate-700">
                 <span className="text-slate-500 font-bold">Foto da TV</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 7 - QUARTAS DE TEST DRIVE */}
      <section className="py-32 bg-[#002776] px-6 relative overflow-hidden text-center md:text-left">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[400px] font-black text-[#FFDF00] opacity-5 pointer-events-none leading-none select-none">
          4ª
        </div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="text-sm font-bold tracking-widest text-[#FFDF00] opacity-80 uppercase mb-2">Campanha 04</div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Quartas de Test-Drive</h2>
            <p className="text-xl text-white/80 leading-relaxed mb-6">
              Toda quarta-feira durante a Copa, quem fizer test-drive ganha um brinde temático da campanha. Escolha o carro, faça o teste, leve a lembrança. E quem sabe, leve o carro também.
            </p>
            <div className="text-[#FFDF00] text-sm font-medium">
              * Brinde válido enquanto durarem os estoques. Necessário agendamento.
            </div>
          </div>
          <div className="w-64 h-64 bg-white/10 backdrop-blur-sm rounded-full flex justify-center items-center p-8 border-4 border-white/20">
             <CarFront className="w-full h-full text-white/50" />
          </div>
        </div>
      </section>

      {/* SLIDE 8 - SÁBADO DE TROCA */}
      <section className="py-24 bg-white px-6 border-x-[16px] border-[#009C3B]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold tracking-widest text-[#009C3B] uppercase mb-2">Campanha 05</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#002776] mb-8">Sábado de Troca no Pátio</h2>
          <p className="text-xl text-slate-600 leading-relaxed mb-12 max-w-2xl mx-auto">
            A SUA LOJA vira ponto de encontro das famílias do bairro. Traga as crianças, complete o álbum, tome um café por nossa conta. E enquanto a criançada troca figurinhas, você dá uma volta tranquila pelo pátio.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center text-center">
              <CalendarDays className="w-10 h-10 text-[#FFDF00] mb-4" />
              <strong className="text-[#002776] text-lg mb-1">Quando</strong>
              <span className="text-slate-600">Sábados de manhã<br/>(em dias sem jogo do Brasil)</span>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center text-center">
              <CheckCircle2 className="w-10 h-10 text-[#009C3B] mb-4" />
              <strong className="text-[#002776] text-lg mb-1">Bônus Especial</strong>
              <span className="text-slate-600">Cada test-drive feito no dia ganha 1 envelope de figurinhas para a criançada.</span>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 9 - PARCERIA DE BAIRRO */}
      <section className="py-24 bg-slate-900 px-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFDF00]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="text-sm font-bold tracking-widest text-[#FFDF00] opacity-80 uppercase mb-2">Campanha 06</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Parceria de Bairro</h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-6">
              Faça parceria com 2-3 bares/restaurantes próximos que transmitirão os jogos. Você fornece o prêmio do "bolão do bar" deles (ex: test-drive premium de fim de semana ou voucher de R$ 500 em revisão). 
            </p>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 mt-8">
              <div className="text-sm font-bold text-[#FFDF00] uppercase mb-2">A troca perfeita</div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Você ganha exposição via cartazes no bar, menção no microfone e panfetos no cardápio. Custo quase zero. O bar ganha um atrativo extra, e você ganha exposição direta para um público altamente qualificado (renda compatível com clientes de loja de carros).
              </p>
            </div>
          </div>
          <div className="w-64 h-64 shrink-0 bg-white/5 backdrop-blur-sm rounded-[32px] flex flex-col justify-center items-center p-8 border border-white/10 shadow-2xl rotate-3">
             <Trophy className="w-16 h-16 text-[#FFDF00] mb-4" />
             <div className="text-center font-bold text-white text-lg leading-tight">Prêmio do Bolão<br/><span className="text-[#009C3B]">Voucher SUA LOJA</span></div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS DE TECNOLOGIA (UPSELLS PRESENTS COMO SLIDES DE ESTRATÉGIA) */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-400 mb-2 tracking-widest uppercase text-sm">Serviços Adicionais</h2>
            <h3 className="text-4xl font-bold text-[#002776]">Aceleração Tecnológica VENDA.IA</h3>
          </div>

          <div className="space-y-12">
            {/* Upsell 1 */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl flex flex-col md:flex-row gap-8 items-center">
              <div className="w-20 h-20 bg-[#009C3B]/10 rounded-2xl flex items-center justify-center shrink-0">
                <MessageCircle className="w-10 h-10 text-[#009C3B]" />
              </div>
              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full mb-4">
                  Disponível
                </div>
                <h4 className="text-2xl font-bold text-[#002776] mb-3">Disparo de Leads via WhatsApp</h4>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Envie mensagens em massa para sua base de leads. Perfeito para comunicar os benefícios de cada fase da Copa, convites para test-drive e campanhas de reativação com rastreamento completo.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-1">Investimento</div>
                <div className="text-4xl font-black text-[#009C3B]">R$ 297<span className="text-xl">/mês</span></div>
              </div>
            </div>

            {/* Upsell 2 */}
            <div className="bg-[#002776] rounded-3xl p-8 md:p-12 border border-blue-900 shadow-xl flex flex-col md:flex-row gap-8 items-center text-white">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <Percent className="w-10 h-10 text-[#FFDF00]" />
              </div>
              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full mb-4">
                  Integração Credere
                </div>
                <h4 className="text-2xl font-bold text-[#FFDF00] mb-3">Simulação de Financiamento em Tempo Real</h4>
                <p className="text-white/80 text-lg leading-relaxed">
                  Integre com a plataforma Credere para oferecer simulações de crédito imediatas. Aumente a taxa de conversão convertendo o desejo gerado pela campanha em propostas reais e analisadas na hora.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-bold text-white/50 uppercase tracking-wide mb-1">Investimento</div>
                <div className="text-4xl font-black text-white">R$ 797<span className="text-xl">/mês</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 11 - CALL TO ACTION INFO */}
      <section className="py-32 bg-[#FFDF00] px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-[#002776] mb-6">Venha pra Copa da Nova Era</h2>
          <p className="text-2xl text-[#002776]/80 font-medium">
            A loja tá aberta. O estoque tá pronto. O Brasil tá em campo. Falta só você.
          </p>
        </div>
      </section>

      {/* SLIDE 12 - FECHAMENTO */}
      <section className="h-[40vh] min-h-[300px] flex flex-col">
        <div className="flex-1 bg-[#009C3B]"></div>
        <div className="flex-1 bg-[#FFDF00] relative flex items-center justify-center">
          <div className="absolute bg-white px-12 py-6 rounded-2xl shadow-2xl flex flex-col items-center">
             <div className="font-black text-4xl text-[#002776] mb-2">SUA LOJA</div>
             <div className="text-slate-500 font-medium uppercase tracking-widest text-sm">A nova era da sua troca</div>
          </div>
        </div>
        <div className="flex-1 bg-[#002776]"></div>
      </section>

    </div>
  );
}


