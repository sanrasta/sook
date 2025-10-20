'use client';

export default function TeamSlide() {
  const team = [
    { name: 'Adnan Aziz', role: 'Founder, CEO', color: 'from-[#47C0B6] to-[#3BA99F]' },
    { name: 'Omran "Momo" Shafique', role: 'US Operations', color: 'from-[#5BCCBF] to-[#47C0B6]' },
    { name: 'Naci Furkan', role: 'Head of Istanbul Ops', color: 'from-[#A855F7] to-[#EC4899]' },
    { name: 'Semih Korkmaz', role: 'Lead Engineer', color: 'from-[#EC4899] to-[#F97316]' },
  ];

  const advisors = [
    {
      name: 'Khurram Taji',
      title: 'Ex-Head EMEA LinkedIn',
      focus: 'Marketing & Growth',
    },
    {
      name: 'Rishi Bhat',
      title: 'Crypto & Blockchain',
      focus: 'De-fi & Tokens',
    },
    {
      name: 'Dr. (Abu) Boucetta',
      title: 'CEO of Datainsta',
      focus: 'AI & Automation',
    },
    {
      name: 'Vincent Martin',
      title: 'MD at Accenture Song',
      focus: 'Media & SE Asia',
    },
  ];

  return (
    <section className="slide relative bg-gradient-to-br from-gray-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(71,192,182,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 px-20 py-16 h-full flex flex-col justify-center">
        <div className="mb-10">
          <h2 className="text-7xl font-black mb-4 leading-tight">
            <span className="text-[#47C0B6]">Team & </span>
            <span className="bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
              Background
            </span>
          </h2>
          
          <p className="text-2xl text-gray-400 font-light">
            From a Venture Studio focused on the Global South
          </p>
        </div>

        {/* Team Grid - Centered */}
        <div className="flex justify-center mb-14">
          <div className="grid grid-cols-4 gap-16 max-w-6xl">
            {team.map((member, index) => (
              <div key={index} className="group flex flex-col items-center">
                <div className={`relative mb-5 w-48 h-48 rounded-[2rem] bg-gradient-to-br ${member.color} flex items-center justify-center transform group-hover:scale-110 transition-transform`}>
                  <div className="w-44 h-44 rounded-[1.75rem] bg-white/10 backdrop-blur-sm"></div>
                </div>
                <h3 className="text-xl font-bold text-white mb-1 text-center">{member.name}</h3>
                <p className="text-lg text-[#47C0B6] text-center">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Advisors - More Space */}
        <div>
          <h3 className="text-4xl font-black text-white mb-6">Advisors & Key Partners</h3>
          <div className="grid grid-cols-4 gap-8">
            {advisors.map((advisor, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
              >
                <h4 className="text-lg font-bold text-white mb-3">{advisor.name}</h4>
                <p className="text-base text-[#47C0B6] mb-2 font-semibold">{advisor.title}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{advisor.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
