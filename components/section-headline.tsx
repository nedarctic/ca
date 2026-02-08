export function SectionHeadline ({title, color}: {title: string; color: string}) {
    return (
        <div className="flex items-center justify-center space-x-4 w-full py-40"><hr className="border border-yellow-400 w-1/3" /> <p className={`font-bold text-${color} text-4xl`}>{title}</p><hr className="border border-yellow-400 w-1/3" /></div>
    );
}