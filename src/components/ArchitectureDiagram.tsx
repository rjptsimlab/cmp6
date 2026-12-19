/**
 * Minimal architectural system diagram illustrating how frontend, API,
 * data, security, and cloud infrastructure layers connect cleanly.
 */
export function ArchitectureDiagram() {
  return (
    <figure className="m-0 bg-[#FFFFFF] border border-[#E9E5DE] p-6 md:p-8">
      <svg
        viewBox="0 0 820 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Conceptual software architecture showing client interfaces, API and authentication gateway, business services, database and backup storage, and external integrations"
      >
        {/* Outer frame */}
        <rect x="8" y="8" width="804" height="244" stroke="#E9E5DE" strokeWidth="1" />

        {/* Column 1: Client Layer */}
        <rect x="34" y="42" width="150" height="72" fill="#F7F4EE" stroke="#252B3A" strokeWidth="1.2" />
        <text x="109" y="72" textAnchor="middle" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">Web Interfaces</text>
        <text x="109" y="92" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">React · Next.js · TypeScript</text>

        <rect x="34" y="142" width="150" height="72" fill="#F7F4EE" stroke="#252B3A" strokeWidth="1.2" />
        <text x="109" y="172" textAnchor="middle" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">Mobile Apps</text>
        <text x="109" y="192" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">React Native · Flutter</text>

        {/* Arrows Col 1 -> Col 2 */}
        <line x1="184" y1="78" x2="236" y2="128" stroke="#B87955" strokeWidth="1.2" />
        <line x1="184" y1="178" x2="236" y2="128" stroke="#B87955" strokeWidth="1.2" />

        {/* Column 2: API & Auth */}
        <rect x="236" y="64" width="160" height="128" fill="#252B3A" />
        <text x="316" y="106" textAnchor="middle" fill="#F7F4EE" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">API &amp; Security</text>
        <text x="316" y="128" textAnchor="middle" fill="#D9CBB9" fontSize="10.5" fontFamily="Manrope, sans-serif">Validation · Auth · Roles</text>
        <line x1="266" y1="145" x2="366" y2="145" stroke="#F7F4EE" strokeOpacity="0.2" strokeWidth="1" />
        <text x="316" y="166" textAnchor="middle" fill="#D9CBB9" fontSize="10.5" fontFamily="Manrope, sans-serif">Node.js · Express · Python</text>

        {/* Arrows Col 2 -> Col 3 */}
        <line x1="396" y1="100" x2="448" y2="82" stroke="#252B3A" strokeWidth="1.2" />
        <line x1="396" y1="156" x2="448" y2="174" stroke="#252B3A" strokeWidth="1.2" />

        {/* Column 3: Data & Services */}
        <rect x="448" y="42" width="162" height="76" fill="#F7F4EE" stroke="#252B3A" strokeWidth="1.2" />
        <text x="529" y="74" textAnchor="middle" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">Data &amp; Backups</text>
        <text x="529" y="94" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">PostgreSQL · MongoDB</text>

        <rect x="448" y="138" width="162" height="76" fill="#F7F4EE" stroke="#252B3A" strokeWidth="1.2" />
        <text x="529" y="170" textAnchor="middle" fill="#252B3A" fontSize="12.5" fontWeight="600" fontFamily="Manrope, sans-serif">External Adapters</text>
        <text x="529" y="190" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">Email · Payments · AI APIs</text>

        {/* Arrow Col 3 -> Col 4 */}
        <line x1="610" y1="128" x2="646" y2="128" stroke="#B87955" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Column 4: Operations */}
        <rect x="646" y="42" width="140" height="172" fill="#FFFFFF" stroke="#D9CBB9" strokeWidth="1.2" />
        <text x="716" y="88" textAnchor="middle" fill="#9B6140" fontSize="11.5" fontWeight="600" fontFamily="Manrope, sans-serif">Operations</text>
        <text x="716" y="114" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">Cloud Hosting</text>
        <text x="716" y="134" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">Docker · CI/CD</text>
        <text x="716" y="154" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">Error Logging</text>
        <text x="716" y="174" textAnchor="middle" fill="#5D5C5A" fontSize="10.5" fontFamily="Manrope, sans-serif">Recovery Checks</text>
      </svg>
      <figcaption className="mt-4 text-[12.5px] text-[#6E6B66]">
        Reference architecture diagram illustrating typical separation of concerns. Actual topology is selected per project requirement.
      </figcaption>
    </figure>
  );
}
