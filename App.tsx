
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { NavCategory, SearchGroup, SearchEngine, NavLink } from './types';
import { NAV_DATA, SEARCH_GROUPS } from './constants';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('night');
      if (saved !== null) return saved === '1';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('favorite');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchGroup, setActiveSearchGroup] = useState<SearchGroup>(SEARCH_GROUPS[0]);
  const [activeEngine, setActiveEngine] = useState<SearchEngine>(SEARCH_GROUPS[0].engines[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('night', '1');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('night', '0');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const filteredData = useMemo(() => {
    if (!searchQuery) return NAV_DATA;

    const query = searchQuery.toLowerCase();
    return NAV_DATA.map(category => {
      const filteredLinks = category.links?.filter(link => 
        link.title.toLowerCase().includes(query) || 
        link.description.toLowerCase().includes(query)
      ) || [];

      const filteredSubCategories = category.subCategories?.map(sub => ({
        ...sub,
        links: sub.links.filter(link => 
          link.title.toLowerCase().includes(query) || 
          link.description.toLowerCase().includes(query)
        )
      })).filter(sub => sub.links.length > 0) || [];

      if (filteredLinks.length > 0 || filteredSubCategories.length > 0) {
        return {
          ...category,
          links: filteredLinks,
          subCategories: filteredSubCategories
        };
      }
      return null;
    }).filter(cat => cat !== null) as NavCategory[];
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      window.open(`${activeEngine.url}${encodeURIComponent(searchQuery)}`, '_blank');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveCategory(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#111214] text-slate-700 dark:text-slate-300">
      {/* Sidebar */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#1a1b1e] border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0 
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <i className="fas fa-compass text-xl"></i>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">Web Nav</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-600">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-2">
            {NAV_DATA.map((cat) => (
              <div key={cat.id} className="space-y-1">
                <button
                  onClick={() => scrollToSection(cat.id)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group
                    ${activeCategory === cat.id 
                      ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-semibold' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'}
                  `}
                >
                  <i className={`fas ${cat.icon} w-5 text-center group-hover:scale-110 transition-transform`}></i>
                  <span className="text-sm">{cat.title}</span>
                </button>
                {cat.subCategories && (
                  <div className="pl-12 space-y-1">
                    {cat.subCategories.map(sub => (
                      <button
                        key={sub.id}
                        onClick={() => scrollToSection(sub.id)}
                        className="w-full text-left py-2 text-xs text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors block"
                      >
                        {sub.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <button 
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-slate-400`}></i>
                <span className="text-sm">{isDarkMode ? '日间模式' : '夜间模式'}</span>
              </div>
              <div className={`w-8 h-4 rounded-full relative transition-colors ${isDarkMode ? 'bg-indigo-500' : 'bg-slate-300'}`}>
                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${isDarkMode ? 'right-0.5' : 'left-0.5'}`}></div>
              </div>
            </button>
            <div className="text-[10px] text-slate-400 text-center pt-2">
              © 2024 Web Navigator Portal
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar relative">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#1a1b1e]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
            
            <div className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-sm font-medium text-slate-900 dark:text-white border-b-2 border-indigo-500 pb-5 mt-5">首页</a>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-500 pb-5 mt-5">关于</a>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-500 pb-5 mt-5">更新日志</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <i className="fas fa-search text-lg"></i>
              </button>
              <button className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                <img src="https://picsum.photos/32/32" alt="Avatar" />
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
          {/* Search Section */}
          <section className="bg-white dark:bg-[#1a1b1e] rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap gap-4 mb-6">
              {SEARCH_GROUPS.map(group => (
                <button
                  key={group.id}
                  onClick={() => {
                    setActiveSearchGroup(group);
                    setActiveEngine(group.engines[0]);
                  }}
                  className={`
                    px-5 py-2 rounded-full text-sm font-medium transition-all
                    ${activeSearchGroup.id === group.id 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' 
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'}
                  `}
                >
                  {group.name}
                </button>
              ))}
            </div>

            <div className="relative group">
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <div className="absolute left-6 flex items-center space-x-4">
                  <span className="text-indigo-500 font-semibold text-sm">{activeEngine.name}</span>
                  <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700"></div>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={activeEngine.placeholder}
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl py-5 pl-28 pr-16 text-lg transition-all outline-none text-slate-900 dark:text-white"
                />
                <button 
                  type="submit"
                  className="absolute right-4 p-3 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-colors"
                >
                  <i className="fas fa-arrow-right"></i>
                </button>
              </form>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {activeSearchGroup.engines.map(engine => (
                <button
                  key={engine.id}
                  onClick={() => setActiveEngine(engine)}
                  className={`
                    px-4 py-2 rounded-lg text-xs font-medium border transition-all
                    ${activeEngine.id === engine.id
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 dark:text-indigo-400'
                      : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 text-slate-500'}
                  `}
                >
                  {engine.name}
                </button>
              ))}
            </div>
          </section>

          {/* Categories Grid */}
          <div className="space-y-16 pb-20">
            {filteredData.length > 0 ? (
              filteredData.map(category => (
                <div key={category.id} id={category.id} className="scroll-mt-24 space-y-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
                      <i className={`fas ${category.icon} mr-3 text-indigo-500/80`}></i>
                      {category.title}
                    </h2>
                  </div>

                  {category.links && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {category.links.map(link => (
                        <LinkCard key={link.id} link={link} />
                      ))}
                    </div>
                  )}

                  {category.subCategories && category.subCategories.map(sub => (
                    <div key={sub.id} id={sub.id} className="scroll-mt-24 space-y-6">
                      <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 ml-5 border-l-2 border-slate-200 dark:border-slate-800 pl-4">
                        {sub.title}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {sub.links.map(link => (
                          <LinkCard key={link.id} link={link} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))
            ) : (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-search text-3xl text-slate-300"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">未找到匹配项</h3>
                <p className="text-slate-500">试试其他关键字，或者换个搜索引擎搜索</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white dark:bg-[#1a1b1e] border-t border-slate-200 dark:border-slate-800 py-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm text-slate-500">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <i className="fas fa-compass"></i>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">Web Nav</span>
              </div>
              <p className="leading-relaxed">
                致力于为用户提供一个美观、实用且高效的资源导航平台。本站收录的工具均经过精选，旨在提高您的工作效率。
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white">快速链接</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-indigo-500 transition-colors">关于本站</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">联系合作</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">免责声明</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">提交网址</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white">友情链接</h4>
              <div className="flex flex-wrap gap-3">
                <a href="https://csdn.net" target="_blank" className="hover:text-indigo-500">CSDN</a>
                <a href="https://github.com" target="_blank" className="hover:text-indigo-500">GitHub</a>
                <a href="https://v2ex.com" target="_blank" className="hover:text-indigo-500">V2EX</a>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <p>© 2024 Powered by React & Tailwind</p>
                <p className="mt-1">京ICP备2023018588号</p>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col space-y-4 z-50">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full shadow-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-500 transition-all hover:-translate-y-1"
        >
          <i className="fas fa-chevron-up"></i>
        </button>
      </div>
    </div>
  );
};

const LinkCard: React.FC<{ link: NavLink }> = ({ link }) => {
  return (
    <a 
      href={link.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group bg-white dark:bg-[#1f2023] p-5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col h-full"
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center p-2.5 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-colors">
          <img 
            src={link.icon} 
            alt={link.title} 
            className="max-w-full max-h-full object-contain grayscale-[20%] group-hover:grayscale-0 transition-all group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(link.title)}&background=random`;
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1 group-hover:text-indigo-500 transition-colors">
            {link.title}
          </h4>
          <div className="flex space-x-1 mt-1">
             <div className="w-1 h-1 rounded-full bg-slate-300"></div>
             <div className="w-1 h-1 rounded-full bg-slate-300"></div>
             <div className="w-1 h-1 rounded-full bg-slate-300"></div>
          </div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 text-indigo-500 transition-all translate-x-2 group-hover:translate-x-0">
          <i className="fas fa-external-link-alt text-xs"></i>
        </div>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed flex-1">
        {link.description}
      </p>
    </a>
  );
};

export default App;
