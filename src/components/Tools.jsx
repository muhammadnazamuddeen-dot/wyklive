import VehicleLog from '../tools/daily/VehicleLog';
import ContentCalendar from '../tools/daily/ContentCalendar';
import Mistakes from '../tools/daily/Mistakes';
import Shots from '../tools/daily/Shots';
import Decisions from '../tools/daily/Decisions';
import Subscriptions from '../tools/daily/Subscriptions';
import Deadlines from '../tools/daily/Deadlines';
import Tracker from '../tools/daily/Tracker';
import Gate from '../tools/gate/Gate';
import Weekly from '../tools/daily/Weekly';
import Checklist from '../tools/daily/Checklist';
import Builder from "../tools/daily/Builder";
import Ledger from '../tools/daily/Ledger';
import Planner from '../tools/daily/Planner';
import Inkcraft from '../tools/inkcraft/index.jsx';
import Workflow from '../tools/daily/Workflow';
import Daily from '../tools/daily/Daily';
import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { tools } from '../data/tools';
import CipherLab from '../tools/cipherlab/index.jsx';
import CodeMotionLab from '../tools/codemotion/index.jsx';
import UtilityForm from '../tools/utility/UtilityForm.jsx';
import '../tools/tools.css';

export default function Tools({ path }) {
  const tool = tools.find(t => t.slug === (path === '/tool' ? 'cipherlab' : path.split('/')[2]));
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(tools.map(item => item.category))];
  const filtered = tools.filter(item => (category === 'All' || category === item.category) && (item.name + ' ' + item.description + ' ' + item.category).toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section className={tool?.slug === 'codemotion' ? 'wrap wy-tools wy-codemotion' : 'wrap wy-tools'}>
      <div className="wt-title">
        <div>
          <a href="/tools" className="eyebrow"><span className="dash" />{tool ? '← All tools' : 'Wyklive tools'}</a>
          <h1>{tool?.name || 'Free online tools'}<span className="dot">.</span></h1>
        </div>
        <p className="lead">{tool?.description || 'Practical calculators and utilities for study, business, marketing, writing, development, design, home improvement, planning and data analysis.'}</p>
      </div>
      {tool ? (
        tool.vehicleLog ? <VehicleLog /> : tool.contentCalendar ? <ContentCalendar /> : tool.mistakes ? <Mistakes /> : tool.shots ? <Shots /> : tool.decisions ? <Decisions /> : tool.subscriptions ? <Subscriptions /> : tool.slug === 'farewell-gate' ? <Gate /> : tool.slug === 'text-to-handwriting' ? <Inkcraft /> : tool.deadlines ? <Deadlines key={tool.slug} kind={tool.deadlines} /> : tool.tracker ? <Tracker key={tool.slug} kind={tool.tracker} /> : tool.weekly ? <Weekly key={tool.slug} kind={tool.weekly} /> : tool.checklist ? <Checklist key={tool.slug} kind={tool.checklist} /> : tool.builder ? <Builder key={tool.slug} kind={tool.builder} /> : tool.ledger ? <Ledger key={tool.slug} kind={tool.ledger} /> : tool.planner ? <Planner key={tool.slug} kind={tool.planner} /> : tool.workflow ? <Workflow key={tool.slug} kind={tool.workflow} /> : tool.daily ? <Daily key={tool.slug} split={tool.daily === 'split'} /> : tool.slug === 'cipherlab' ? <CipherLab /> : tool.slug === 'codemotion' ? <CodeMotionLab /> : <UtilityForm tool={tool} />
      ) : (
        <>
          <div className="tools-search">
            <label htmlFor="tool-search"><Search size={19}/> Search tools</label>
            <input id="tool-search" value={query} placeholder="Search by name or purpose" onChange={event => setQuery(event.target.value)} />
            <label htmlFor="tool-category">Category</label>
            <select id="tool-category" value={category} onChange={event => setCategory(event.target.value)}>
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <p className="tools-count" role="status">{filtered.length} of {tools.length} tools</p>
          <div className="tools-grid">
            {filtered.map(item => (
              <a className="tool-card" key={item.slug} href={'/tools/' + item.slug}>
                <small>{item.category}</small>
                <h2>{item.name}<ArrowUpRight size={22}/></h2>
                <p>{item.description}</p>
                <span>Open tool</span>
              </a>
            ))}
          </div>
          {!filtered.length && <p>No tools match your search. Try another keyword or category.</p>}
        </>
      )}
    </section>
  );
}
