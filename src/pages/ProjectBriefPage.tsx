import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Printer, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';

const platformOptions = ['Web Application', 'Responsive Website', 'Android App', 'iOS App', 'Internal Admin Panel', 'API / Automation'];

export default function ProjectBriefPage() {
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'Project Requirements Brief',
    description:
      'Build a structured software project requirements brief, review it clearly, save as PDF, download a copy, or carry it directly into your enquiry.',
    path: '/project-brief',
  });

  const [projectTitle, setProjectTitle] = useState('');
  const [objective, setObjective] = useState('');
  const [targetUsers, setTargetUsers] = useState('');
  const [platforms, setPlatforms] = useState<string[]>(['Web Application']);
  const [features, setFeatures] = useState('');
  const [integrations, setIntegrations] = useState('');
  const [existingSystems, setExistingSystems] = useState('');
  const [launchPeriod, setLaunchPeriod] = useState('Flexible / Exploratory');
  const [budgetRange, setBudgetRange] = useState('Prefer to discuss');
  const [constraints, setConstraints] = useState('');

  const togglePlatform = (label: string) => {
    setPlatforms((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const buildPlainTextBrief = () => {
    const lines = [
      `${siteConfig.name} — Project Requirements Brief`,
      `Generated: ${new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}`,
      '--------------------------------------------------',
      `Project Title: ${projectTitle.trim() || 'Untitled Project'}`,
      `Required Platforms: ${platforms.length ? platforms.join(', ') : 'To be determined'}`,
      `Expected Launch Period: ${launchPeriod}`,
      `Budget Range: ${budgetRange}`,
      '',
      `1. Project Objective\n${objective.trim() || 'Not specified yet.'}`,
      '',
      `2. Target Users\n${targetUsers.trim() || 'Not specified yet.'}`,
      '',
      `3. Essential Features\n${features.trim() || 'Not specified yet.'}`,
      '',
      `4. Third-Party Integrations\n${integrations.trim() || 'None listed.'}`,
      '',
      `5. Existing Systems\n${existingSystems.trim() || 'None listed.'}`,
      '',
      `6. Technical Constraints\n${constraints.trim() || 'None specified.'}`,
    ];
    return lines.join('\n');
  };

  const handlePrintPdf = () => {
    trackEvent('brief_print');
    window.print();
  };

  const handleDownloadText = () => {
    trackEvent('brief_export');
    const blob = new Blob([buildPlainTextBrief()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = (projectTitle.trim() || 'project-brief').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `${slug}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleUseInEnquiry = () => {
    navigate('/contact', {
      state: { briefSummary: buildPlainTextBrief() },
    });
  };

  const fieldBase =
    'w-full bg-[#FFFFFF] border border-[#D9CBB9] px-4 py-3 text-[14.5px] text-[#202124] placeholder:text-[#6E6B66]/70 focus:outline-none focus:border-[#252B3A] rounded-[2px]';

  return (
    <>
      <div className="no-print">
        <PageHeader
          kicker="Project Brief Generator"
          title="Organize Your Requirements Before We Talk."
          description="Fill out what you know today. Preview the structured brief alongside your inputs, save it as a PDF using your browser print dialog, download a text copy, or send it directly into our enquiry form."
          breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Project Brief' }]}
        />
      </div>

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Input form */}
          <div className="no-print lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <label htmlFor="brief-title" className="block text-[13.5px] font-medium text-[#252B3A]">
                Working Project Title
              </label>
              <input
                id="brief-title"
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="e.g. Clinic Appointment & Records Portal"
                className={fieldBase}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-objective" className="block text-[13.5px] font-medium text-[#252B3A]">
                Project Objective
              </label>
              <textarea
                id="brief-objective"
                rows={3}
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="What problem are you solving, and what would make this project a success?"
                className={fieldBase}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-users" className="block text-[13.5px] font-medium text-[#252B3A]">
                Target Users
              </label>
              <input
                id="brief-users"
                type="text"
                value={targetUsers}
                onChange={(e) => setTargetUsers(e.target.value)}
                placeholder="e.g. Reception staff, doctors, customers, branch managers"
                className={fieldBase}
              />
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-[13.5px] font-medium text-[#252B3A]">
                Required Platforms
              </legend>
              <div className="grid grid-cols-2 gap-2.5">
                {platformOptions.map((option) => {
                  const active = platforms.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => togglePlatform(option)}
                      aria-pressed={active}
                      className={`px-3.5 py-2.5 text-left text-[13px] font-medium border transition-colors rounded-[2px] ${
                        active
                          ? 'bg-[#252B3A] border-[#252B3A] text-[#F7F4EE]'
                          : 'bg-[#F7F4EE] border-[#E9E5DE] text-[#5D5C5A] hover:border-[#252B3A]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-2">
              <label htmlFor="brief-features" className="block text-[13.5px] font-medium text-[#252B3A]">
                Essential Features
              </label>
              <textarea
                id="brief-features"
                rows={4}
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                placeholder="List core capabilities needed in the first version."
                className={fieldBase}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="brief-integrations" className="block text-[13.5px] font-medium text-[#252B3A]">
                  Third-Party Integrations
                </label>
                <input
                  id="brief-integrations"
                  type="text"
                  value={integrations}
                  onChange={(e) => setIntegrations(e.target.value)}
                  placeholder="e.g. Payment gateway, SMS, Tally"
                  className={fieldBase}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="brief-existing" className="block text-[13.5px] font-medium text-[#252B3A]">
                  Existing Systems
                </label>
                <input
                  id="brief-existing"
                  type="text"
                  value={existingSystems}
                  onChange={(e) => setExistingSystems(e.target.value)}
                  placeholder="e.g. Excel sheets, legacy ERP"
                  className={fieldBase}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="brief-launch" className="block text-[13.5px] font-medium text-[#252B3A]">
                  Expected Launch Period
                </label>
                <select
                  id="brief-launch"
                  value={launchPeriod}
                  onChange={(e) => setLaunchPeriod(e.target.value)}
                  className={fieldBase}
                >
                  <option value="Flexible / Exploratory">Flexible / Exploratory</option>
                  <option value="Within 2 months">Within 2 months</option>
                  <option value="3–4 months">3–4 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="brief-budget" className="block text-[13.5px] font-medium text-[#252B3A]">
                  Budget Range
                </label>
                <select
                  id="brief-budget"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className={fieldBase}
                >
                  <option value="Prefer to discuss">Prefer to discuss</option>
                  <option value="Under ₹2 Lakh">Under ₹2 Lakh</option>
                  <option value="₹2 Lakh – ₹5 Lakh">₹2 Lakh – ₹5 Lakh</option>
                  <option value="₹5 Lakh – ₹15 Lakh">₹5 Lakh – ₹15 Lakh</option>
                  <option value="Above ₹15 Lakh">Above ₹15 Lakh</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-constraints" className="block text-[13.5px] font-medium text-[#252B3A]">
                Technical or Operational Constraints
              </label>
              <textarea
                id="brief-constraints"
                rows={2}
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder="e.g. Low-bandwidth environments, data residency, internal approval steps"
                className={fieldBase}
              />
            </div>
          </div>

          {/* Printable Live Brief Review */}
          <div className="lg:col-span-6 space-y-6">
            <div className="print-surface bg-[#F7F4EE] border border-[#E9E5DE] p-7 md:p-9 space-y-6">
              <div className="pb-5 border-b border-[#D9CBB9] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[12px] font-medium text-[#9B6140]">
                    {siteConfig.name} · Requirements Brief
                  </p>
                  <h2 className="text-[24px] font-medium text-[#252B3A]">
                    {projectTitle.trim() || 'Untitled Project Brief'}
                  </h2>
                </div>
                <span className="text-[12px] text-[#6E6B66] tabular-nums shrink-0">
                  {new Date().toLocaleDateString('en-IN')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px] pb-5 border-b border-[#E9E5DE]">
                <div>
                  <p className="text-[#6E6B66] text-[12px]">Platforms</p>
                  <p className="text-[#252B3A] font-medium">
                    {platforms.length ? platforms.join(', ') : 'To be determined'}
                  </p>
                </div>
                <div>
                  <p className="text-[#6E6B66] text-[12px]">Launch &amp; Budget</p>
                  <p className="text-[#252B3A]">
                    {launchPeriod} · {budgetRange}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-[14.5px] leading-relaxed">
                <div className="print-break-avoid">
                  <h3 className="text-[12.5px] font-semibold text-[#252B3A]">1. Objective</h3>
                  <p className="text-[#5D5C5A] whitespace-pre-wrap">
                    {objective.trim() || 'Describe your project objective on the left to populate this section.'}
                  </p>
                </div>
                <div className="print-break-avoid">
                  <h3 className="text-[12.5px] font-semibold text-[#252B3A]">2. Target Users</h3>
                  <p className="text-[#5D5C5A]">
                    {targetUsers.trim() || 'Not specified yet.'}
                  </p>
                </div>
                <div className="print-break-avoid">
                  <h3 className="text-[12.5px] font-semibold text-[#252B3A]">3. Essential Features</h3>
                  <p className="text-[#5D5C5A] whitespace-pre-wrap">
                    {features.trim() || 'Not specified yet.'}
                  </p>
                </div>
                <div className="print-break-avoid">
                  <h3 className="text-[12.5px] font-semibold text-[#252B3A]">
                    4. Integrations &amp; Existing Systems
                  </h3>
                  <p className="text-[#5D5C5A]">
                    Integrations: {integrations.trim() || 'None listed'} · Existing:{' '}
                    {existingSystems.trim() || 'None listed'}
                  </p>
                </div>
                <div className="print-break-avoid">
                  <h3 className="text-[12.5px] font-semibold text-[#252B3A]">5. Constraints</h3>
                  <p className="text-[#5D5C5A] whitespace-pre-wrap">
                    {constraints.trim() || 'None specified.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleUseInEnquiry}
                className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Carry Into Enquiry Form</span>
              </button>
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-medium text-[#252B3A] border border-[#252B3A] hover:bg-[#F7F4EE] transition-colors rounded-[2px]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Save as PDF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadText}
                className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-medium text-[#5D5C5A] border border-[#D9CBB9] hover:border-[#252B3A] hover:text-[#252B3A] transition-colors rounded-[2px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download .txt</span>
              </button>
            </div>
            <p className="no-print text-[12.5px] text-[#6E6B66]">
              Everything stays in your browser memory—nothing is uploaded automatically. Clicking
              “Save as PDF” opens your browser’s print dialog cleanly formatted for export.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
