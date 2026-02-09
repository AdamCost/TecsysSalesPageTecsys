import ValuePropCard from './ValuePropCard';

export default function ValuePropList({ valueProps }) {
  if (!valueProps || valueProps.length === 0) {
    return <div className="text-center py-8 text-slate-500">No value propositions for this area.</div>;
  }

  return (
    <div className="space-y-4">
      {valueProps.map((vp, index) => (
        <ValuePropCard key={vp.id} valueProp={vp} priority={index + 1} />
      ))}
    </div>
  );
}
