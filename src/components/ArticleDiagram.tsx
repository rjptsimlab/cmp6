import type { ArticleDiagramId } from '../data/types';

interface ArticleDiagramProps {
  id: ArticleDiagramId;
}

export function ArticleDiagram({ id }: ArticleDiagramProps) {
  return (
    <figure className="my-8 bg-[#F7F4EE] border border-[#E9E5DE] p-5 md:p-7">
      {id === 'web-request-flow' && (
        <>
          <svg viewBox="0 0 760 150" fill="none" className="w-full h-auto" role="img" aria-label="Modern web request lifecycle from browser through DNS, CDN, application server, and database">
            {[
              { x: 16, label: 'Browser', sub: 'UI & State', fill: '#FFFFFF', stroke: '#252B3A', text: '#252B3A' },
              { x: 168, label: 'DNS & TLS', sub: 'Lookup & HTTPS', fill: '#FFFFFF', stroke: '#D9CBB9', text: '#252B3A' },
              { x: 320, label: 'Edge / CDN', sub: 'Cached Assets', fill: '#FFFFFF', stroke: '#D9CBB9', text: '#252B3A' },
              { x: 472, label: 'App Server', sub: 'Logic & Auth', fill: '#252B3A', stroke: '#252B3A', text: '#F7F4EE' },
              { x: 624, label: 'Database', sub: 'Persistent Data', fill: '#FFFFFF', stroke: '#252B3A', text: '#252B3A' },
            ].map((box, i) => (
              <g key={box.label}>
                <rect x={box.x} y="34" width="120" height="72" fill={box.fill} stroke={box.stroke} strokeWidth="1.2" />
                <text x={box.x + 60} y="66" textAnchor="middle" fill={box.text} fontSize="12" fontWeight="600" fontFamily="Manrope, sans-serif">{box.label}</text>
                <text x={box.x + 60} y="86" textAnchor="middle" fill={box.fill === '#252B3A' ? '#D9CBB9' : '#5D5C5A'} fontSize="10" fontFamily="Manrope, sans-serif">{box.sub}</text>
                {i < 4 && (
                  <g>
                    <line x1={box.x + 120} y1="70" x2={box.x + 152} y2="70" stroke="#B87955" strokeWidth="1.3" />
                    <polygon points={`${box.x + 148},66 ${box.x + 154},70 ${box.x + 148},74`} fill="#B87955" />
                  </g>
                )}
              </g>
            ))}
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            Conceptual request lifecycle: static assets often resolve at the edge while dynamic actions pass through server validation and storage.
          </figcaption>
        </>
      )}

      {id === 'api-gateway-flow' && (
        <>
          <svg viewBox="0 0 760 200" fill="none" className="w-full h-auto" role="img" aria-label="API-driven architecture linking web, mobile, and external clients through one contract layer to backend services">
            <rect x="20" y="24" width="144" height="44" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="92" y="51" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Web Client</text>
            <rect x="20" y="78" width="144" height="44" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="92" y="105" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Mobile App</text>
            <rect x="20" y="132" width="144" height="44" fill="#FFFFFF" stroke="#D9CBB9" strokeWidth="1.2" />
            <text x="92" y="159" textAnchor="middle" fill="#5D5C5A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Partner Systems</text>

            <line x1="164" y1="46" x2="254" y2="100" stroke="#B87955" strokeWidth="1.2" />
            <line x1="164" y1="100" x2="254" y2="100" stroke="#B87955" strokeWidth="1.2" />
            <line x1="164" y1="154" x2="254" y2="100" stroke="#B87955" strokeWidth="1.2" />

            <rect x="254" y="42" width="190" height="116" fill="#252B3A" />
            <text x="349" y="84" textAnchor="middle" fill="#F7F4EE" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">API Contract Layer</text>
            <text x="349" y="106" textAnchor="middle" fill="#D9CBB9" fontSize="10.5" fontFamily="Manrope, sans-serif">Auth · Validation · Versioning</text>
            <text x="349" y="126" textAnchor="middle" fill="#D9CBB9" fontSize="10.5" fontFamily="Manrope, sans-serif">JSON / OpenAPI Schemas</text>

            <line x1="444" y1="74" x2="532" y2="56" stroke="#252B3A" strokeWidth="1.2" />
            <line x1="444" y1="126" x2="532" y2="144" stroke="#252B3A" strokeWidth="1.2" />

            <rect x="532" y="28" width="206" height="58" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="635" y="54" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Domain Services</text>
            <text x="635" y="72" textAnchor="middle" fill="#5D5C5A" fontSize="10" fontFamily="Manrope, sans-serif">Orders · Users · Notifications</text>

            <rect x="532" y="114" width="206" height="58" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="635" y="140" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Primary Data Store</text>
            <text x="635" y="158" textAnchor="middle" fill="#5D5C5A" fontSize="10" fontFamily="Manrope, sans-serif">Single Source of Truth</text>
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            A clear API contract lets multiple interfaces share consistent validation, access rules, and underlying records.
          </figcaption>
        </>
      )}

      {id === 'ai-workflow-pipeline' && (
        <>
          <svg viewBox="0 0 760 154" fill="none" className="w-full h-auto" role="img" aria-label="Assisted AI business workflow pipeline with mandatory human review checkpoint">
            <rect x="18" y="34" width="148" height="76" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="92" y="66" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Unstructured Input</text>
            <text x="92" y="86" textAnchor="middle" fill="#5D5C5A" fontSize="10" fontFamily="Manrope, sans-serif">Emails · PDFs · Forms</text>

            <line x1="166" y1="72" x2="204" y2="72" stroke="#B87955" strokeWidth="1.3" />
            <rect x="204" y="34" width="154" height="76" fill="#252B3A" />
            <text x="281" y="66" textAnchor="middle" fill="#F7F4EE" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">AI Extraction</text>
            <text x="281" y="86" textAnchor="middle" fill="#D9CBB9" fontSize="10" fontFamily="Manrope, sans-serif">Classify · Summarize</text>

            <line x1="358" y1="72" x2="396" y2="72" stroke="#B87955" strokeWidth="1.3" />
            <rect x="396" y="34" width="160" height="76" fill="#FFFFFF" stroke="#B87955" strokeWidth="1.5" />
            <text x="476" y="66" textAnchor="middle" fill="#9B6140" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Human Review</text>
            <text x="476" y="86" textAnchor="middle" fill="#5D5C5A" fontSize="10" fontFamily="Manrope, sans-serif">Verify Exceptions</text>

            <line x1="556" y1="72" x2="594" y2="72" stroke="#B87955" strokeWidth="1.3" />
            <rect x="594" y="34" width="148" height="76" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="668" y="66" textAnchor="middle" fill="#252B3A" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Structured Record</text>
            <text x="668" y="86" textAnchor="middle" fill="#5D5C5A" fontSize="10" fontFamily="Manrope, sans-serif">ERP · CRM · Queue</text>
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            Practical automation keeps a clear verification step before committing high-impact entries into operational records.
          </figcaption>
        </>
      )}

      {id === 'sql-vs-nosql' && (
        <>
          <svg viewBox="0 0 760 190" fill="none" className="w-full h-auto" role="img" aria-label="Comparison between relational SQL tables and flexible NoSQL document storage">
            <rect x="24" y="22" width="336" height="146" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="46" y="48" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">Relational (SQL)</text>
            <rect x="46" y="66" width="128" height="78" fill="#F7F4EE" stroke="#D9CBB9" />
            <text x="58" y="88" fill="#252B3A" fontSize="10.5" fontWeight="600" fontFamily="Manrope, sans-serif">orders</text>
            <line x1="46" y1="96" x2="174" y2="96" stroke="#D9CBB9" />
            <text x="58" y="114" fill="#5D5C5A" fontSize="9.5" fontFamily="monospace">id · customer_id</text>
            <text x="58" y="130" fill="#5D5C5A" fontSize="9.5" fontFamily="monospace">total · status</text>
            <line x1="174" y1="108" x2="210" y2="108" stroke="#B87955" strokeWidth="1.3" />
            <rect x="210" y="66" width="128" height="78" fill="#F7F4EE" stroke="#D9CBB9" />
            <text x="222" y="88" fill="#252B3A" fontSize="10.5" fontWeight="600" fontFamily="Manrope, sans-serif">customers</text>
            <line x1="210" y1="96" x2="338" y2="96" stroke="#D9CBB9" />
            <text x="222" y="114" fill="#5D5C5A" fontSize="9.5" fontFamily="monospace">id · name</text>
            <text x="222" y="130" fill="#5D5C5A" fontSize="9.5" fontFamily="monospace">city · email</text>

            <rect x="400" y="22" width="336" height="146" fill="#FFFFFF" stroke="#252B3A" strokeWidth="1.2" />
            <text x="422" y="48" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">Document (NoSQL)</text>
            <rect x="422" y="66" width="292" height="78" fill="#F7F4EE" stroke="#D9CBB9" />
            <text x="438" y="88" fill="#9B6140" fontSize="10" fontFamily="monospace">{'{ "id": "ord_104", "status": "open",'}</text>
            <text x="438" y="108" fill="#5D5C5A" fontSize="10" fontFamily="monospace">{'  "items": [ { "sku": "A1", "qty": 2 } ],'}</text>
            <text x="438" y="128" fill="#5D5C5A" fontSize="10" fontFamily="monospace">{'  "metadata": { "note": "fragile" } }'}</text>
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            Relational databases enforce structured relationships and transactions; document stores group nested, variable attributes together.
          </figcaption>
        </>
      )}

      {id === 'cloud-topology' && (
        <>
          <svg viewBox="0 0 760 176" fill="none" className="w-full h-auto" role="img" aria-label="Three isolated cloud environments: Development, Staging, and Production with automated CI/CD and backups">
            {[
              { x: 24, title: 'Development', lines: ['Local / Feature branch', 'Test fixtures only', 'Rapid iteration'], dark: false },
              { x: 274, title: 'Staging', lines: ['Production-like build', 'QA & stakeholder review', 'No real customer data'], dark: false },
              { x: 524, title: 'Production', lines: ['Live traffic & TLS', 'Automated backups', 'Logs & uptime checks'], dark: true },
            ].map((env, i) => (
              <g key={env.title}>
                <rect x={env.x} y="30" width="212" height="114" fill={env.dark ? '#252B3A' : '#FFFFFF'} stroke={env.dark ? '#252B3A' : '#D9CBB9'} strokeWidth="1.2" />
                <text x={env.x + 20} y="60" fill={env.dark ? '#F7F4EE' : '#252B3A'} fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">{env.title}</text>
                {env.lines.map((line, li) => (
                  <text key={line} x={env.x + 20} y={86 + li * 20} fill={env.dark ? '#D9CBB9' : '#5D5C5A'} fontSize="10.5" fontFamily="Manrope, sans-serif">{line}</text>
                ))}
                {i < 2 && (
                  <g>
                    <line x1={env.x + 212} y1="86" x2={env.x + 250} y2="86" stroke="#B87955" strokeWidth="1.4" />
                    <polygon points={`${env.x + 245},82 ${env.x + 251},86 ${env.x + 245},90`} fill="#B87955" />
                  </g>
                )}
              </g>
            ))}
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            Separating development, staging, and production prevents unreviewed experiments from disrupting live operations.
          </figcaption>
        </>
      )}

      {id === 'prototype-to-production' && (
        <>
          <svg viewBox="0 0 760 144" fill="none" className="w-full h-auto" role="img" aria-label="Progression from prototype to production software across four hardening stages">
            {[
              { x: 18, step: '01', label: 'Prototype', sub: 'Validate flow & scope' },
              { x: 204, step: '02', label: 'Architecture', sub: 'Data & security rules' },
              { x: 390, step: '03', label: 'Hardening', sub: 'Errors, tests & load' },
              { x: 576, step: '04', label: 'Production', sub: 'Backups & ownership' },
            ].map((node, i) => (
              <g key={node.step}>
                <rect x={node.x} y="28" width="166" height="82" fill={i === 3 ? '#252B3A' : '#FFFFFF'} stroke={i === 3 ? '#252B3A' : '#D9CBB9'} strokeWidth="1.2" />
                <text x={node.x + 18} y="54" fill="#B87955" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">{node.step}</text>
                <text x={node.x + 18} y="76" fill={i === 3 ? '#F7F4EE' : '#252B3A'} fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">{node.label}</text>
                <text x={node.x + 18} y="96" fill={i === 3 ? '#D9CBB9' : '#5D5C5A'} fontSize="10" fontFamily="Manrope, sans-serif">{node.sub}</text>
                {i < 3 && <line x1={node.x + 166} y1="69" x2={node.x + 186} y2="69" stroke="#B87955" strokeWidth="1.3" />}
              </g>
            ))}
          </svg>
          <figcaption className="mt-3 text-[12.5px] text-[#6E6B66]">
            A working prototype confirms direction; production readiness adds validation, error recovery, testing, access controls, and backups.
          </figcaption>
        </>
      )}
    </figure>
  );
}
