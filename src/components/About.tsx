import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const About = () => (
  <div className="page-width py-8 sm:py-12">
    <article className="panel mx-auto max-w-3xl space-y-8 sm:p-10">
      <div>
        <h1 className="mb-4 font-serif text-4xl sm:text-5xl">About our journey</h1>
        <p className="text-lg leading-relaxed text-muted">
          We’re Dan and Ben, a father and son exploring the highest point in each U.S. state.
          This site collects our photos and stories from the places we’ve visited.
        </p>
      </div>
      <section>
        <h2>Who are we?</h2>
        <p className="mt-3 leading-relaxed text-muted">
          We live in Minnesota, and decided on a whim in 2024 to see how many states high points we could hit. "It is good to have an end to journey toward; but it is the journey that matters, in the end." — Ursula K. Le Guin 
        </p>
      </section>
      <section>
        <h2>What is a high point?</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Each state has a highest natural point. It might be a mountain peak, a hilltop,
          or a gentle rise like those in Florida and Delaware. We measure elevation in
          feet above mean sea level.
        </p>
      </section>
      <Link to="/" className="inline-flex items-center gap-2 rounded-lg bg-pine px-5 py-3 font-semibold text-white hover:bg-ink">
        <ArrowLeft size={18} /> Back to the map
      </Link>
    </article>
  </div>
);

export default About;
