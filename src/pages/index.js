import React, {useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const projects = [
  {name: 'Structory', category: 'Multiblock structures', description: 'Custom crafting stations, generators, machines and interactive builds.', to: '/docs/structory/intro', releases: '/structory-changelog'},
  {name: 'DadaProgressions', category: 'Player progression', description: 'Goals, achievements, rewards, leaderboards and integrations.', to: '/docs/dadaprogressions/intro', releases: '/dadaprogressions-changelog'},
  {name: 'DadaGraves', category: 'Gravestones', description: 'Gravestone configuration, commands, GUIs and decorations.', to: '/docs/dadagraves/intro', releases: '/dadagraves-changelog'},
  {name: 'DND', category: 'Reference', description: 'Reference material and project documentation for Dada DND.', to: '/docs/dnd/intro'},
];

const guides = [
  {name: 'Install or update Structory', description: 'Requirements, first launch and safe upgrades', to: '/docs/structory/installation', keywords: 'minecraft paper spigot folia jar setup'},
  {name: 'Free access and licensing', description: '20-player limit, offline operation and keys', to: '/docs/structory/license', keywords: 'premium free online offline dadalicense'},
  {name: 'Build your first structure', description: 'A practical first altar walkthrough', to: '/docs/structory/create-a-structure', keywords: 'yaml layout tutorial check block'},
  {name: 'Configure recipes', description: 'Ingredients, crafting triggers and results', to: '/docs/structory/recipe/recipe', keywords: 'recipe craft items economy'},
  {name: 'Build a generator', description: 'Resources, fuel, production and storage', to: '/docs/structory/generators', keywords: 'copper machine output storage fuel'},
  {name: 'Manage your server', description: 'Editor, commands, persistence and troubleshooting', to: '/docs/structory/admin', keywords: 'permissions commands backups admin'},
  {name: 'Integrate with the Java API', description: 'Events, addons, item adapters and states', to: '/docs/structory/developer-api', keywords: 'api java plugin development events'},
  {name: 'Troubleshoot Structory', description: 'Diagnose structures, recipes and performance', to: '/docs/structory/troubleshooting', keywords: 'errors help bugs fix'},
];

function Arrow() {
  return <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M4 10h11m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function ProjectCard({project}) {
  return <article className={styles.card}>
    <p className={styles.eyebrow}>{project.category}</p>
    <Heading as="h3">{project.name}</Heading>
    <p>{project.description}</p>
    <div className={styles.cardActions}>
      <Link to={project.to} className={styles.cardLink}>Documentation <Arrow/></Link>
      {project.releases && <Link to={project.releases} className={styles.secondaryLink}>Release notes</Link>}
    </div>
  </article>;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const matching = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return guides.filter(guide => terms.every(term => [guide.name, guide.description, guide.keywords].join(' ').toLowerCase().includes(term)));
  }, [query]);
  return <Layout title="Documentation" description="Documentation for Dada plugins and server projects.">
    <header className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div>
          <p className={styles.eyebrow}>DadaWiki</p>
          <Heading as="h1" className={styles.heroTitle}>Build. Configure. Run.</Heading>
          <p className={styles.lead}>Practical documentation for Minecraft server administrators and plugin developers. Find your project, follow a guide, and keep your server running.</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/structory/intro">Explore Structory</Link>
            <Link className="button button--secondary button--outline button--lg" to="#projects">All projects</Link>
          </div>
        </div>
        <aside className={styles.release}>
          <p className={styles.eyebrow}>What's new</p>
          <Heading as="h2">Structory 26.3</Heading>
          <p>One distribution. Free access up to 20 concurrent players, offline availability, and new tools for building machines.</p>
          <Link className={styles.cardLink} to="/structory-changelog">Read the release notes <Arrow/></Link>
          <Link className={styles.secondaryLink} to="/docs/structory/license">Understand licensing</Link>
        </aside>
      </div>
    </header>
    <main className={styles.main}>
      <section id="projects" className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2">Projects</Heading>
          <p>Choose the documentation for your plugin or project.</p>
        </div>
        <div className={styles.grid}>{projects.map(project => <ProjectCard key={project.name} project={project}/>)}</div>
      </section>
      <section className={`container ${styles.guidesSection}`}>
        <div className={styles.sectionHeader}>
          <Heading as="h2">Popular Structory guides</Heading>
          <p>Find the right starting point without navigating the full reference.</p>
        </div>
        <div className={styles.searchBox}>
          <label htmlFor="guide-search">Filter guides</label>
          <input id="guide-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try: license, recipes, generator or API"/>
        </div>
        <div className={styles.guideGrid}>
          {matching.map(guide => <Link key={guide.to} to={guide.to} className={styles.guide}><div><strong>{guide.name}</strong><span>{guide.description}</span></div><Arrow/></Link>)}
        </div>
        {matching.length === 0 && <p role="status">No matching quick guide. <Link to="/docs/structory/intro">Browse all Structory documentation.</Link></p>}
        <div className={styles.support}>
          <div><Heading as="h3">Need a hand?</Heading><p>Check troubleshooting first, then ask the community. Include your Minecraft version and relevant logs, never license keys.</p></div>
          <Link className="button button--secondary button--outline" href="https://discord.gg/KBNDByfjuC">Discord support</Link>
        </div>
      </section>
    </main>
  </Layout>;
}
