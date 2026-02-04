
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { FACULTY, PROJECTS } from '../constants';

const ResearchImpactVisualization: React.FC = () => {
  const d3Container = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!d3Container.current) return;

    // Data Preparation
    const nodes: any[] = [];
    const links: any[] = [];

    // Domain nodes
    const domains = [...new Set(PROJECTS.map(p => p.category))];
    domains.forEach(domain => {
      nodes.push({ id: domain, group: 'domain', radius: 40, color: '#4f46e5' });
    });

    // Project nodes
    PROJECTS.forEach(project => {
      nodes.push({ id: project.title, group: 'project', radius: 25, color: '#1e1b4b', impact: project.impactScore });
      // Link Project to Domain
      links.push({ source: project.title, target: project.category });
    });

    // Faculty nodes
    FACULTY.forEach(faculty => {
      nodes.push({ id: faculty.name, group: 'faculty', radius: 15, color: '#94a3b8' });
      // Link Faculty to Projects they lead
      PROJECTS.forEach(project => {
        if (project.leads.includes(faculty.name)) {
          links.push({ source: faculty.name, target: project.title });
        }
      });
    });

    const width = d3Container.current.clientWidth || 800;
    const height = 600;

    const svg = d3.select(d3Container.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .html(""); // Clear previous

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius((d: any) => d.radius + 10));

    const link = svg.append("g")
      .attr("stroke", "#e2e8f0")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1.5);

    const node = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    // Outer circles for domains (glow effect)
    node.filter(d => d.group === 'domain')
      .append("circle")
      .attr("r", d => d.radius + 10)
      .attr("fill", d => d.color)
      .attr("opacity", 0.05);

    node.append("circle")
      .attr("r", d => d.radius)
      .attr("fill", d => d.color)
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .attr("class", "transition-all duration-300 hover:opacity-80 cursor-pointer");

    node.append("text")
      .attr("dy", d => d.radius + 20)
      .attr("text-anchor", "middle")
      .text(d => d.id)
      .attr("fill", d => d.group === 'domain' ? '#1e1b4b' : '#64748b')
      .attr("font-size", d => d.group === 'domain' ? "12px" : "10px")
      .attr("font-weight", d => d.group === 'domain' ? "700" : "500")
      .attr("class", "uppercase tracking-widest pointer-events-none");

    simulation.on("tick", () => {
      link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      node.attr("transform", d => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="w-full bg-slate-50/50 rounded-[3rem] border border-slate-100 shadow-inner overflow-hidden relative">
      <div className="absolute top-8 left-8 z-10">
        <span className="text-[10px] font-bold text-indigo-900/40 uppercase tracking-[0.4em] block mb-1">Global Interaction Map</span>
        <h4 className="text-xl font-serif text-slate-900 italic">Faculty x Domain Connectivity</h4>
      </div>
      <div className="absolute bottom-8 left-8 flex items-center space-x-6 z-10">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Core Domain</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#1e1b4b]"></div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Research Project</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-slate-400"></div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Lead Investigator</span>
        </div>
      </div>
      <svg ref={d3Container} className="w-full h-[600px]"></svg>
    </div>
  );
};

export default ResearchImpactVisualization;
