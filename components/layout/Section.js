// The one grid every page shares: labels in the left column, content in the right
const Section = ({ id, title, children }) => (
  <section id={id} className="grid-page scroll-mt-6 border-t border-line py-10 md:py-14">
    <h2 className="mb-6 text-[17px] md:mb-0">{title}</h2>
    <div className="min-w-0">{children}</div>
  </section>
);

export default Section;
