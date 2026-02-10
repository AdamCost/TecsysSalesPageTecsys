import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, AlertCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { personas } from '../../data/personas';
import { valuePropositions } from '../../data/valuePropositions';
import { seismicLinks, commonObjections } from '../../data/seismicLinks';

export default function PersonaPitchView() {
  const { personaId } = useParams();
  const navigate = useNavigate();

  const persona = personas.find(p => p.id === personaId);

  if (!persona) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Persona not found</h1>
          <button
            onClick={() => navigate('/champion/stakeholders')}
            className="text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to stakeholders
          </button>
        </div>
      </div>
    );
  }

  // Get top 3 value propositions for this persona
  const topValueProps = valuePropositions
    .filter(vp => vp.personaPriority[persona.id] !== undefined)
    .sort((a, b) => {
      const priorityA = a.personaPriority[persona.id] || 99;
      const priorityB = b.personaPriority[persona.id] || 99;
      return priorityA - priorityB;
    })
    .slice(0, 3);

  // Get persona-specific metrics
  const getMetricsForPersona = () => {
    switch (persona.id) {
      case 'cfo':
        return [
          { label: 'Average impact on SC spend', value: '13%' },
          { label: 'CSC supply chain savings', value: '6-12%' },
          { label: 'Perioperative spend value', value: '8-10%' },
          { label: 'Fleet logistics savings', value: '3-7%' },
        ];
      case 'clinical':
        return [
          { label: 'Clinical labor recovery', value: 'Up to 10%' },
          { label: 'Perioperative spend value', value: '8-10%' },
          { label: 'Shrinkage reduction', value: '5-8%' },
          { label: 'Pharmacy inventory reduction', value: '25-40%' },
        ];
      case 'it':
        return [
          { label: 'Systems consolidated', value: '5+' },
          { label: 'Integration speed improvement', value: '60%' },
          { label: 'Maintenance reduction', value: 'Significant' },
          { label: 'Vendor count reduction', value: '30-40%' },
        ];
      case 'supply-chain':
        return [
          { label: 'Total SC spend impact', value: '13%' },
          { label: 'CSC savings', value: '6-12%' },
          { label: 'Picking efficiency gain', value: '40-60%' },
          { label: 'Inventory reduction', value: '25-40%' },
        ];
      case 'pharmacy':
        return [
          { label: 'Pharmacy inventory reduction', value: '25-40%' },
          { label: 'Shrinkage reduction', value: '5-8%' },
          { label: 'Price accuracy improvement', value: '5-7%' },
          { label: 'Pharmacy productivity gain', value: '20-30%' },
        ];
      default:
        return [];
    }
  };

  const metrics = getMetricsForPersona();
  const links = seismicLinks[persona.id] || [];
  const objections = commonObjections[persona.id] || [];

  // Get icon component
  const IconComponent = LucideIcons[persona.icon] || LucideIcons.Layers;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/champion/stakeholders')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to stakeholders
          </button>

          <div className="flex items-start gap-4">
            <div
              className="p-3 rounded-lg"
              style={{ backgroundColor: persona.color + '20' }}
            >
              <IconComponent
                className="w-8 h-8"
                style={{ color: persona.color }}
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {persona.label}
              </h1>
              <p className="text-lg text-slate-600 mt-2">
                {persona.coreMessage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Top 3 Value Propositions */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Why {persona.label} Should Care
          </h2>
          <div className="space-y-4">
            {topValueProps.map((vp, idx) => (
              <div
                key={vp.id}
                className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: persona.color }}
                  >
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {vp.statement}
                    </h3>
                    <p className="text-slate-600 mt-2">
                      {vp.howWeDeliver}
                    </p>
                    {vp.roiMetric && (
                      <div className="mt-3 inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {vp.roiMetric}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Metrics */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Key Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border border-slate-200 p-6"
              >
                <p className="text-slate-600 text-sm">{metric.label}</p>
                <p
                  className="text-3xl font-bold mt-2"
                  style={{ color: persona.color }}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Common Objections & Rebuttals */}
        {objections.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Common Objections
            </h2>
            <div className="space-y-4">
              {objections.map((item, idx) => (
                <details
                  key={idx}
                  className="bg-white rounded-lg border border-slate-200 p-6 group"
                >
                  <summary className="flex items-start gap-3 cursor-pointer">
                    <AlertCircle
                      className="w-5 h-5 flex-shrink-0 mt-0.5"
                      style={{ color: persona.color }}
                    />
                    <span className="font-semibold text-slate-900 text-left">
                      {item.objection}
                    </span>
                  </summary>
                  <div className="mt-4 pl-8 text-slate-600 leading-relaxed">
                    {item.rebuttal}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Seismic Links */}
        {links.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Sales Enablement Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg hover:border-slate-300 transition-all group"
                >
                  <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {link.title}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-blue-600">
                    <span className="text-sm">Open resource</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Sub-Personas Info */}
        {persona.subPersonas && persona.subPersonas.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Sub-Personas
            </h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <p className="text-slate-700 mb-4">
                This persona has multiple sub-personas with different priorities:
              </p>
              <ul className="space-y-2">
                {persona.subPersonas.map((sub) => (
                  <li key={sub.id} className="text-slate-700">
                    <span className="font-semibold">{sub.title}:</span>
                    <span className="text-slate-600 ml-2">
                      {sub.priorityShift}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
