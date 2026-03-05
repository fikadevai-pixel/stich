import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

const destinations = [
  { name: 'Machu Picchu', country: 'Peru', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClYGpGNogfyvotOEb2Sd4EKthRy4fiXNsBJhk_kD1kmSZj4own4_uExBKrkLIrFn11ZXyhHeXlkaG3oWlAmuB_M-iu6Xd_ssz5Yn5kUi-K4rgBBVRqxIksXlOs8rINgfMERUyyVKp1Lm-sUH1WQalRlqvucszYjvnw9ZsUZ8bZgDIN94uunqB0s90Ve523i2uwbLX5HY8BAwYe-92KOE57SgkhX5eSlDk8aZHjbJ1smF6L4YPqqnPRKytFWMrlSnRHQ77No-u36hA', desc: 'Ancient Incan citadel high in the Andes Mountains of Peru.' },
  { name: 'Taj Mahal', country: 'India', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_X8X7GGLvw0Ja2Nmfh36N_03MJmqhqNuJkeq0R7SpH06NlCArX5R7rks7DqMXHB0Zc1vDaauEB0U1shcb9iB2F5lvg691rLKAw5Xj9rxlUGqdnQTuiUP7ISqely8D5jrB5sLEnSCv7St8u9UfcKVX63OI7_q69aTOqf8eoD7M-wpmbwpOZh1loLJNcjQtyt4k6pj5NsxrNW24235d3xQDivmzLh0aM-zCMKkqvt6edFwu5IUlhBRhYPC7W3GT022sOfPRuokQJs8', desc: 'Iconic ivory-white marble mausoleum on the Yamuna river.' },
  { name: 'Cinque Terre', country: 'Italy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaoppLZ1Ia1MI7adC0ZVdKqoc1ZRp79E22MiN0SuR02EwYBCBTy9Eh7zvSoaB2R8l_Q_CW0R33ycsulSBmXoO2RwDtQU0O5mYP9BEsOBjNuXR44pYie-xGJ-8asRgLML_bjnzywuXdM7QAAPGjYF-Ku2PfxXJTevr_A3i4bhvObxnt76jXQn095NeEhEZoIeajjPQdbrKwOARukR2knUUbyRknHPwBZ4JTpAi9HQxbsxlnqJXk-h9URZ1wy4TP85-7zzXuACT3T2w', desc: 'String of seaside villages on the Italian Riviera.' },
  { name: 'Eiffel Tower', country: 'France', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaidraXPI2jfQqz5iDHzxWpL8YehZwblqQTcAPB_IpRTwsK393NkcmVXB3k4A7QAt4hxz7OUKya1WwMNJV2qA1KhVYD_TCJzyqL1VxjPgcGyYr214w0BWGeUgNLgL8y4efI_bqPmDxe65FZEit4lB313s_RoznrA6NUxCdYqXTP7aZ4ykSiwY0QKSkbHPT2vtKdpX-EVDJT96PLAsX7ANdv2vhluzJb4_0EvWWNVERp4c7U0bRXgIahn-RIlaLdQxYSo8wLVmuHik', desc: 'The iron heart of Paris and a global cultural icon of France.' },
];

export default function ExplorePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display">
      <Navbar />
      <main className="flex flex-col flex-1 max-w-[1280px] mx-auto w-full px-6 md:px-10">
        <section className="py-12 md:py-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-8 lg:w-1/2">
              <div className="flex flex-col gap-4">
                <h1 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                  Explore the World with <span className="text-primary-alt">TouristPass</span>
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-normal max-w-[540px]">
                  Unlock seamless access to iconic landmarks for you and your family. Experience travel like never before with all-in-one digital passes.
                </p>
              </div>
              <div className="flex w-full max-w-[500px]">
                <div className="relative flex w-full items-center">
                  <span className="material-symbols-outlined absolute left-4 text-slate-400">search</span>
                  <input className="w-full h-14 pl-12 pr-32 rounded-xl border-none bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 transition-all shadow-sm" placeholder="Search your next destination..." type="text"/>
                  <Button variant="primary-alt" size="lg" className="absolute right-2 h-10 px-6 rounded-lg text-sm">Search</Button>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-square md:aspect-video lg:aspect-square w-full bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden relative group">
                <img className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACcnCWeWBaShbCffJYQUF6omuB9yf5aEAiNC4onUWNqGp-IB4_cza4rOlanqJObu44ebBd7rElW9X5ar2xjqp_zCMVqWnCo52wHlZf2lwNigZVHHsn_dT2rglW5J_XiwZ5kWPHffLkSocOrP7aufPKZfWAbfsngH6V9pjv9UZUl83ZFUiHyKdihiiAUA_Qm0OEa7pePhVGZbyJeAtuMET9upC_phNlI8oZBRRFtdwzYDcFz8O-5D9yNUxfkDRNTpPhEchx9TQp4_Y" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col gap-8">
            <h2 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">Select Your Destination</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.map((dest) => (
                <div key={dest.name} className="flex flex-col bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/50 hover:shadow-xl transition-all group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={dest.image} />
                  </div>
                  <div className="p-5 flex flex-col flex-1 gap-3">
                    <div className="flex-1">
                      <h3 className="text-slate-900 dark:text-white text-lg font-bold">{dest.name}</h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 leading-relaxed">{dest.desc}</p>
                    </div>
                    <Button variant="outline" className="w-full py-2.5 bg-primary-alt/10 text-primary-alt border-none hover:bg-primary-alt hover:text-white">Buy Tickets</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="bg-primary-alt rounded-[2rem] p-8 md:p-16 text-center relative overflow-hidden group">
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-white text-3xl md:text-5xl font-black max-w-[720px] leading-tight">Planning a group visit?</h2>
              <p className="text-white/90 text-lg md:text-xl font-medium max-w-[600px]">Get special rates and dedicated support for groups of 10 or more. Make memories together without the hassle.</p>
              <Button variant="secondary" size="xl" className="bg-white text-primary-alt hover:bg-slate-50">Contact Group Sales</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
