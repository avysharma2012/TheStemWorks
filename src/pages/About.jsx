import { Link } from "react-router-dom";
import {
  ArrowRight,
  Hand,
  Users,
  ShieldCheck,
  Beaker,
  ListOrdered,
  Gift,
} from "lucide-react";

const VALUES = [
  {
    icon: Hand,
    title: "Hands-On Learning",
    description: "We believe science sticks best when you can touch, mix, build, and observe it yourself.",
  },
  {
    icon: Users,
    title: "All Ages Welcome",
    description: "From curious 5-year-olds to teens diving into real chemistry, there's something for everyone.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Every experiment includes clear safety guidelines so families can explore with confidence.",
  },
  {
    icon: Beaker,
    title: "Real Science",
    description: "Each experiment is paired with a genuine scientific explanation, not just a fun trick.",
  },
  {
    icon: ListOrdered,
    title: "Step by Step",
    description: "Clear, numbered instructions make every experiment easy to follow from start to finish.",
  },
  {
    icon: Gift,
    title: "Free Forever",
    description: "Our full experiment library is free to browse and use — no paywalls, no sign-up required.",
  },
];

export default function About() {
  return (
    <div>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 text-sm font-medium mb-6">
          About Me
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-2">The STEM Works</h1>
        <p className="text-slate-500 mb-10">Concepts for the curious mind</p>
        <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
          <p>
            {"Are you a young explorer with a burning curiosity for the mysteries of science? Look no further! Join me (Avyay Sharma), your fellow high schooler and science enthusiast, on an incredible journey through the fascinating world of scientific concepts."}
          </p>
          <p>
            {"I, just like you, had countless questions growing up. I couldn't help but wonder how and why things worked the way they did. Through trial and error, I discovered the best way to understand complex ideas. I am excited to share this knowledge and insights in a booklet for young minds like yours."}
          </p>
          <p>
            {"I have selected various topics to capture your imagination and stimulate your thirst for knowledge. Each concept is explained in a way that is easy to understand and fun to explore."}
          </p>
          <p>
            {"But I don't want to stop there! I want to hear from you. I encourage you to share your thoughts and suggest new concepts you'd like to learn about. This booklet is just the beginning of a lifelong journey of discovery and learning."}
          </p>
          <p>
            {"So, grab your magnifying glass, put on your thinking cap, and get ready to unlock the universe's secrets. Remember, keep exploring and never stop asking \"why\" and \"how\" things work. The world is full of wonders waiting to be discovered, and you have the power to unravel its mysteries!"}
          </p>
          <p className="font-semibold text-slate-900">Avyay Sharma</p>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl p-10 sm:p-14 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Experimenting?</h2>
          <p className="text-purple-100 mb-8 max-w-xl mx-auto">
            Dive into our full library of experiments and discover the science happening all around you.
          </p>
          <Link
            to="/experiments"
            className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-6 py-3 rounded-full hover:bg-purple-50 transition-colors"
          >
            Browse Experiments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
